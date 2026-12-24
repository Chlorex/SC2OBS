using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net.Http;
using System.Reflection;
using System.Security.Principal;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly: AssemblyTitle("SCDDB")]
[assembly: AssemblyProduct("SCDDB")]
[assembly: AssemblyCompany("www.Projekt1492.de")]
[assembly: AssemblyVersion("0.8.5.0")]
[assembly: AssemblyFileVersion("0.8.5.0")]

namespace SCDDB {
    internal static class Policy {
        internal const string Version = "0.8.5-beta";
        internal const string Donation = "https://www.paypal.com/donate/?hosted_button_id=UEJWNQLDVGCX2";
        internal static bool IsLocal(string value, int port) {
            Uri u;
            return Uri.TryCreate(value, UriKind.Absolute, out u) && u.Scheme == "http" &&
                u.Host == "127.0.0.1" && u.Port == port && u.UserInfo == "";
        }
        internal static bool IsSession(string value, int port) {
            if (!IsLocal(value, port)) return false;
            var u = new Uri(value);
            return u.AbsolutePath == "/" && u.Query == "" && Regex.IsMatch(u.Fragment, "^#[a-f0-9]{64}$");
        }
        internal static bool IsExternal(string value) {
            Uri u;
            if (!Uri.TryCreate(value, UriKind.Absolute, out u) || (u.Scheme != "https" && !(u.Scheme == "http" && u.Host == "discord.projekt1492.de")) || u.UserInfo != "" || !u.IsDefaultPort) return false;
            return u.Host == "www.paypal.com" || u.Host == "www.projekt1492.de" || u.Host == "projekt1492.de" || u.Host == "discord.projekt1492.de" ||
                u.Host == "robertsspaceindustries.com" || u.Host == "github.com";
        }
    }

    internal static class Program {
        [STAThread]
        private static int Main(string[] args) {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            int port;
            if (!Int32.TryParse(Environment.GetEnvironmentVariable("SCDDB_PORT") ?? Environment.GetEnvironmentVariable("CITIZEN_HUD_PORT") ?? "29420", out port) || port < 1 || port > 65535) return 2;
            var identity = WindowsIdentity.GetCurrent().User.Value + "." + port;
            var suffix = "SCDDB.Desktop." + identity;
            var dashboardOnly=Array.IndexOf(args,"--dashboard")>=0;
            bool created;
            using (var mutex = new Mutex(true, "Local\\" + suffix, out created))
            using (var open = new EventWaitHandle(false, EventResetMode.AutoReset, "Local\\" + suffix + ".Open"))
            using (var dashboard = new EventWaitHandle(false, EventResetMode.AutoReset, "Local\\" + suffix + ".Dashboard")) {
                if (!created) { if(dashboardOnly)dashboard.Set();else open.Set(); return 0; }
                try { using (var window = new MainWindow(port, open,dashboard,dashboardOnly)) Application.Run(window); }
                catch { MessageBox.Show(NativeText.T("SCDDB konnte nicht gestartet werden. Bitte das vollständige ZIP neu entpacken und erneut versuchen."), "SCDDB", MessageBoxButtons.OK, MessageBoxIcon.Error); return 1; }
                finally { mutex.ReleaseMutex(); }
            }
            return 0;
        }
    }

    internal sealed class MainWindow : Form {
        private readonly int port;
        private readonly EventWaitHandle reopen;
        private readonly EventWaitHandle dashboardSignal;
        private readonly bool dashboardOnly;
        private bool pendingDashboard;
        private DashboardWindow dashboardWindow;
        private readonly System.Collections.Generic.List<DashboardWindow> dashboardWindows=new System.Collections.Generic.List<DashboardWindow>();
        private readonly string origin;
        private readonly string dataDir;
        private readonly HttpClient http;
        private readonly NotifyIcon tray;
        private readonly ContextMenuStrip menu;
        private readonly Label loading;
        private readonly System.Windows.Forms.Timer monitor;
        private RegisteredWaitHandle registration;
        private RegisteredWaitHandle dashboardRegistration;
        private WebView2 web;
        private Process child;
        private string sessionUrl;
        private bool ready, exiting, promptOpen, initialized, checking;
        private int failures;

        internal MainWindow(int value, EventWaitHandle signal,EventWaitHandle dashboardEvent,bool startDashboard) {
            port=value; reopen=signal; origin="http://127.0.0.1:"+port;
            dashboardSignal=dashboardEvent;dashboardOnly=startDashboard;pendingDashboard=startDashboard;
            dataDir=Environment.GetEnvironmentVariable("SCDDB_DATA") ?? Environment.GetEnvironmentVariable("CITIZEN_HUD_DATA") ?? Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"SCDDB");
            Directory.CreateDirectory(dataDir);
            NativeText.Refresh(dataDir);
            http=new HttpClient(new HttpClientHandler { UseProxy=false }); http.Timeout=TimeSpan.FromSeconds(1.5);
            Text="SCDDB"; Size=new Size(1140,940); MinimumSize=new Size(760,640);
            StartPosition=FormStartPosition.CenterScreen; BackColor=Color.FromArgb(8,18,24);
            using(var stream=Assembly.GetExecutingAssembly().GetManifestResourceStream("SCDDB.ico")) Icon=new Icon(stream);
            loading=new Label { Dock=DockStyle.Fill, ForeColor=Color.FromArgb(117,233,241), TextAlign=ContentAlignment.MiddleCenter, Font=new Font("Segoe UI",12), Text=NativeText.T("SCDDB wird gestartet …") }; Controls.Add(loading);
            menu=new ContextMenuStrip();
            menu.Items.Add(NativeText.T("Öffnen"),null,delegate { ShowMain(); });
            menu.Items.Add(NativeText.T("Dashboard"),null,delegate { OpenDashboard(); });
            var reactivate=menu.Items.Add(NativeText.T("Overlay reaktivieren"),null,async delegate { await ReactivateOverlay(); });
            reactivate.ToolTipText=NativeText.T("Mit diesem Button wird das Menü des Vollbild-Overlay wieder bedienbar");
            menu.Items.Add(NativeText.T("Spenden"),null,delegate { OpenExternal(Policy.Donation); });
            menu.Items.Add(NativeText.T("Schließen"),null,async delegate { await ExitApplication(); });
            tray=new NotifyIcon { Icon=Icon, Text=NativeText.T("SCDDB · Telemetrie für OBS"), ContextMenuStrip=menu, Visible=true };
            tray.DoubleClick+=delegate { ShowMain(); };
            monitor=new System.Windows.Forms.Timer { Interval=1500 }; monitor.Tick+=async delegate { await MonitorBackend(); };
            Shown+=async delegate { if(initialized)return;initialized=true;await Initialize(); };
            FormClosing+=OnClosing;
            HandleCreated+=delegate {
                if(registration!=null)registration.Unregister(null);
                if(dashboardRegistration!=null)dashboardRegistration.Unregister(null);
                registration=ThreadPool.RegisterWaitForSingleObject(reopen,delegate {
                    if(!IsDisposed && IsHandleCreated) try { BeginInvoke((Action)ShowMain); } catch(InvalidOperationException) { }
                },null,Timeout.Infinite,false);
                dashboardRegistration=ThreadPool.RegisterWaitForSingleObject(dashboardSignal,delegate {if(!IsDisposed&&IsHandleCreated)try{BeginInvoke((Action)OpenDashboard);}catch(InvalidOperationException){}},null,Timeout.Infinite,false);
            };
        }

        private async Task Initialize() {
            try {
                // Detect the runtime before starting the background service.
                CoreWebView2Environment.GetAvailableBrowserVersionString();
                web=new WebView2 { Dock=DockStyle.Fill, DefaultBackgroundColor=BackColor };
                Controls.Add(web); web.BringToFront();
                var legacyProfile=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"CitizenHUD","WebView2");
                var profilePath=Directory.Exists(legacyProfile)&&Environment.GetEnvironmentVariable("SCDDB_DATA")==null&&Environment.GetEnvironmentVariable("CITIZEN_HUD_DATA")==null?legacyProfile:Path.Combine(dataDir,"WebView2");
                var environment=await CoreWebView2Environment.CreateAsync(null,profilePath);
                await web.EnsureCoreWebView2Async(environment);
                if(exiting)return;
                web.CoreWebView2.Settings.AreDevToolsEnabled=false;
                web.CoreWebView2.Settings.AreDefaultContextMenusEnabled=false;
                web.CoreWebView2.Settings.IsStatusBarEnabled=false;
                web.CoreWebView2.Settings.IsWebMessageEnabled=true;
                web.CoreWebView2.NavigationStarting+=delegate(object sender,CoreWebView2NavigationStartingEventArgs e) {
                    if(e.Uri=="about:blank")return;
                    if(!Policy.IsLocal(e.Uri,port)){ e.Cancel=true; if(e.IsUserInitiated)OpenExternal(e.Uri); }
                };
                web.CoreWebView2.NewWindowRequested+=delegate(object sender,CoreWebView2NewWindowRequestedEventArgs e) {
                    e.Handled=true; if(e.IsUserInitiated) OpenExternal(e.Uri);
                };
                web.CoreWebView2.WebMessageReceived+=async delegate(object sender,CoreWebView2WebMessageReceivedEventArgs e) {
                    if(!Policy.IsLocal(e.Source,port) || new Uri(e.Source).AbsolutePath!="/")return;
                    string message; try { message=e.TryGetWebMessageAsString(); } catch { return; }
                    if(message=="donate")OpenExternal(Policy.Donation);
                    else if(message=="quit")await ExitApplication();
                    else if(message=="dashboard-browser")try{Process.Start(new ProcessStartInfo(origin+"/dashboard"){UseShellExecute=true});}catch{MessageBox.Show(this,NativeText.T("Der Standardbrowser konnte nicht geöffnet werden."),"SCDDB");}
                    else if(message=="language:de"||message=="language:en"||message=="language:fr")UpdateNativeLanguage();
                };
                web.CoreWebView2.WindowCloseRequested+=delegate { Close(); };
                sessionUrl=await GetSession();
                if(exiting)return;
                if(sessionUrl==null) {
                    var exe=Path.Combine(AppDomain.CurrentDomain.BaseDirectory,"SCDDB.Telemetry.exe");
                    if(!File.Exists(exe))throw new IOException("Telemetriedienst fehlt");
                    child=Process.Start(new ProcessStartInfo(exe,"--headless") { UseShellExecute=false, CreateNoWindow=true, WorkingDirectory=AppDomain.CurrentDomain.BaseDirectory });
                    for(int i=0;i<100 && !exiting;i++) {
                        sessionUrl=await GetSession(); if(sessionUrl!=null)break;
                        await Task.Delay(150);
                    }
                }
                if(exiting)return;
                if(sessionUrl==null)throw new IOException("Telemetriedienst antwortet nicht");
                ready=true; loading.Visible=false; web.CoreWebView2.Navigate(sessionUrl); monitor.Start();
                if(pendingDashboard){OpenDashboard();if(dashboardOnly){Hide();ShowInTaskbar=false;}}return;
            } catch(WebView2RuntimeNotFoundException) {
                MessageBox.Show(this,NativeText.T("Microsoft Edge WebView2 Runtime fehlt. Bitte die Runtime von https://developer.microsoft.com/microsoft-edge/webview2/ installieren und SCDDB erneut starten."),NativeText.T("SCDDB – WebView2 erforderlich"),MessageBoxButtons.OK,MessageBoxIcon.Information);
            } catch {
                if(!exiting)MessageBox.Show(this,NativeText.T("Das Anwendungsfenster oder der lokale Telemetriedienst konnte nicht gestartet werden. Bitte das vollständige ZIP entpacken und prüfen, ob Port {port} frei ist.").Replace("{port}",port.ToString()),NativeText.T("SCDDB – Start fehlgeschlagen"),MessageBoxButtons.OK,MessageBoxIcon.Error);
            }
            await ExitApplication();
        }

        private async Task<string> GetSession() {
            try {
                var serializer=new JavaScriptSerializer();
                var health=serializer.Deserialize<Health>(await http.GetStringAsync(origin+"/health"));
                if(health.app!="scddb" || health.version!=Policy.Version)return null;
                var session=serializer.Deserialize<Session>(DashboardAppearance.ReadText(Path.Combine(dataDir,"session.json")));
                return Policy.IsSession(session.url,port) ? session.url : null;
            } catch { return null; }
        }

        private void OpenDashboard(){
            if(exiting)return;if(!ready){pendingDashboard=true;return;}pendingDashboard=false;dashboardWindows.RemoveAll(w=>w.IsDisposed);if(dashboardWindow==null||dashboardWindow.IsDisposed)dashboardWindow=dashboardWindows.Count>0?dashboardWindows[0]:null;
            if(dashboardWindow!=null&&!dashboardWindow.IsDisposed){bool multiple=false;try{var settings=new JavaScriptSerializer().Deserialize<System.Collections.Generic.Dictionary<string,object>>(DashboardAppearance.ReadText(Path.Combine(dataDir,"display-settings.json")));multiple=settings.ContainsKey("multiDashboard")&&(bool)settings["multiDashboard"];}catch{}if(multiple&&dashboardWindow.ConfirmAdditionalWindow()){var extra=CreateDashboardWindow();extra.LanguageChanged+=UpdateNativeLanguage;dashboardWindows.Add(extra);extra.Show(this);return;}dashboardWindow.PresentInteractive();return;}
            dashboardWindow=CreateDashboardWindow();dashboardWindow.LanguageChanged+=UpdateNativeLanguage;dashboardWindows.Add(dashboardWindow);dashboardWindow.Show(this);
        }

        private DashboardWindow CreateDashboardWindow(){int index=1;while(dashboardWindows.Exists(w=>!w.IsDisposed&&w.WindowKey=="window-"+index))index++;if(index>32)throw new InvalidOperationException("Too many dashboard windows");return new DashboardWindow(origin+"/dashboard",port,web.CoreWebView2.Environment,Icon,"window-"+index);}

        private async Task ReactivateOverlay(){
            if(exiting)return;
            try{
                using(var request=new HttpRequestMessage(HttpMethod.Post,origin+"/api/ui-session")){
                    request.Headers.Add("Origin",origin);request.Headers.Add("X-SCDDB-UI","1");
                    using(var response=await http.SendAsync(request)){
                        response.EnsureSuccessStatusCode();var session=new JavaScriptSerializer().Deserialize<System.Collections.Generic.Dictionary<string,object>>(await response.Content.ReadAsStringAsync());
                        using(var restore=new HttpRequestMessage(HttpMethod.Post,origin+"/api/settings")){
                            restore.Headers.Add("Origin",origin);restore.Headers.Add("X-Settings-Token",(string)session["token"]);restore.Content=new StringContent("{\"op\":\"window-recover\"}",Encoding.UTF8,"application/json");
                            using(var result=await http.SendAsync(restore))result.EnsureSuccessStatusCode();
                        }
                    }
                }
            }catch{MessageBox.Show(this,NativeText.T("Overlay-Steuerung nicht erreichbar. Geöffnete Fenster werden lokal reaktiviert."),"SCDDB",MessageBoxButtons.OK,MessageBoxIcon.Information);}
            var existing=dashboardWindows.FindAll(w=>!w.IsDisposed);if(existing.Count==0){OpenDashboard();return;}foreach(var dashboard in existing)dashboard.PresentInteractive();
        }

        private void UpdateNativeLanguage(){NativeText.Refresh(dataDir);menu.Items[0].Text=NativeText.T("Öffnen");menu.Items[1].Text=NativeText.T("Dashboard");menu.Items[2].Text=NativeText.T("Overlay reaktivieren");menu.Items[2].ToolTipText=NativeText.T("Mit diesem Button wird das Menü des Vollbild-Overlay wieder bedienbar");menu.Items[3].Text=NativeText.T("Spenden");menu.Items[4].Text=NativeText.T("Schließen");tray.Text=NativeText.T("SCDDB · Telemetrie für OBS");if(dashboardWindow!=null&&!dashboardWindow.IsDisposed)dashboardWindow.RefreshLanguage();}

        private void ShowMain() {
            if(exiting)return;
            ShowInTaskbar=true; Show(); if(WindowState==FormWindowState.Minimized)WindowState=FormWindowState.Normal; Activate();
        }

        private void OpenExternal(string value) {
            if(!Policy.IsExternal(value))return;
            try { Process.Start(new ProcessStartInfo(value) { UseShellExecute=true }); }
            catch { MessageBox.Show(this,NativeText.T("Der Standardbrowser konnte nicht geöffnet werden."),"SCDDB",MessageBoxButtons.OK,MessageBoxIcon.Information); }
        }

        private void OnClosing(object sender,FormClosingEventArgs e) {
            if(exiting)return;
            if(e.CloseReason==CloseReason.WindowsShutDown || e.CloseReason==CloseReason.TaskManagerClosing) {
                // Let Windows shut down; the service is also ended in this user session.
                exiting=true; tray.Visible=false; return;
            }
            e.Cancel=true;
            if(promptOpen)return;
            promptOpen=true;
            try {
                using(var dialog=new CloseChoice(Icon)) {
                    var choice=dialog.ShowDialog(this);
                    if(choice==DialogResult.No){ Hide(); ShowInTaskbar=false; tray.ShowBalloonTip(3000,NativeText.T("SCDDB läuft weiter"),NativeText.T("Telemetrie und OBS-Quellen bleiben aktiv. Rechtsklick auf das SCDDB-Symbol zum Öffnen oder Beenden."),ToolTipIcon.Info); }
                    else if(choice==DialogResult.Yes) BeginInvoke((Action)(async delegate { await ExitApplication(); }));
                }
            } finally { promptOpen=false; }
        }

        private async Task MonitorBackend() {
            if(checking || exiting || !ready)return;
            checking=true;
            try {
                UpdateNativeLanguage();
                if(await GetSession()!=null){ failures=0;return; }
                if(++failures<3)return;
                ShowMain();
                MessageBox.Show(this,NativeText.T("Der Telemetriedienst wurde beendet. SCDDB wird geschlossen. Bitte neu starten, um die Verbindung wiederherzustellen."),"SCDDB",MessageBoxButtons.OK,MessageBoxIcon.Information);
                await ExitApplication();
            } finally { checking=false; }
        }

        private async Task ExitApplication() {
            if(exiting)return;
            exiting=true; monitor.Stop(); menu.Enabled=false;
            foreach(var dashboard in dashboardWindows.ToArray())if(!dashboard.IsDisposed)dashboard.Close();
            try {
                var current=await GetSession();
                if(current!=null) {
                    using(var request=new HttpRequestMessage(HttpMethod.Post,origin+"/api/stop")) {
                        request.Headers.Add("X-Admin-Token",new Uri(current).Fragment.Substring(1)); request.Content=new StringContent("{}",Encoding.UTF8,"application/json");
                        await http.SendAsync(request);
                    }
                    for(int i=0;i<20;i++){ if(await GetSession()==null)break; await Task.Delay(100); }
                }
            } catch { }
            // Only our own child is eligible for forced cleanup; never terminate an unrelated service.
            if(child!=null)try { if(!child.HasExited) { if(!child.WaitForExit(1000))child.Kill(); } } catch { }
            tray.Visible=false; Close();
        }

        protected override void Dispose(bool disposing) {
            if(disposing) { if(registration!=null)registration.Unregister(null);if(dashboardRegistration!=null)dashboardRegistration.Unregister(null);if(dashboardWindow!=null)dashboardWindow.Dispose(); monitor.Dispose(); tray.Dispose(); menu.Dispose(); http.Dispose(); if(child!=null)child.Dispose(); }
            base.Dispose(disposing);
        }
        private sealed class Health { public string app { get; set; } public string version { get; set; } }
        private sealed class Session { public string url { get; set; } }
    }

    internal sealed class CloseChoice : Form {
        internal CloseChoice(Icon icon) {
            Text=NativeText.T("SCDDB schließen"); Icon=icon; FormBorderStyle=FormBorderStyle.FixedDialog;
            StartPosition=FormStartPosition.CenterParent; MaximizeBox=false; MinimizeBox=false; ShowInTaskbar=false;
            AutoScaleMode=AutoScaleMode.Dpi; ClientSize=new Size(560,170); Font=new Font("Segoe UI",10);
            var label=new Label { Text=NativeText.T("Soll SCDDB beendet werden oder im Systemtray weiterlaufen?\n\nIm Tray bleiben Telemetrie und OBS-Quellen aktiv."), AutoSize=false, Location=new Point(20,18), Size=new Size(520,82) }; Controls.Add(label);
            var buttons=new FlowLayoutPanel { Dock=DockStyle.Bottom, Height=54, Padding=new Padding(8), FlowDirection=FlowDirection.RightToLeft };
            var cancel=new Button { Text=NativeText.T("Abbrechen"), DialogResult=DialogResult.Cancel, AutoSize=true, Padding=new Padding(5) };
            var tray=new Button { Text=NativeText.T("Im Tray weiterlaufen"), DialogResult=DialogResult.No, AutoSize=true, Padding=new Padding(5) };
            var exit=new Button { Text=NativeText.T("Beenden"), DialogResult=DialogResult.Yes, AutoSize=true, Padding=new Padding(5) };
            buttons.Controls.Add(cancel); buttons.Controls.Add(tray); buttons.Controls.Add(exit); Controls.Add(buttons);
            CancelButton=cancel; AcceptButton=tray;
        }
    }
}
