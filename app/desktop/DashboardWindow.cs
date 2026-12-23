using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
namespace SCDDB {
 internal sealed class DashboardWindow : Form {
  private readonly WebView2 web;
  private readonly string address;
  private readonly int port;
  private readonly CoreWebView2Environment environment;
  private bool fullScreen;
  private bool clickThrough;
  private string appearanceSignature;
  private readonly string settingsFile;
  private readonly System.Windows.Forms.Timer appearanceTimer;
  private readonly DashboardBackdrop backdrop;
  private Rectangle previousBounds;
  private FormWindowState previousState;
  internal event Action LanguageChanged;
  internal DashboardWindow(string url,int localPort,CoreWebView2Environment shared,Icon icon) {
   address=url;port=localPort;environment=shared;Icon=icon;
   Text=NativeText.T("SCDDB Dashboard");Size=new Size(1440,960);MinimumSize=new Size(640,480);StartPosition=FormStartPosition.CenterScreen;
   // The foreground keeps text and instruments opaque. A separate, non-activating
   // backdrop supplies desktop alpha for the background only.
   BackColor=Color.FromArgb(255,0,255);TransparencyKey=BackColor;
   web=new WebView2 {Dock=DockStyle.Fill,DefaultBackgroundColor=Color.Transparent};Controls.Add(web);
   backdrop=new DashboardBackdrop();
   var directory=Environment.GetEnvironmentVariable("SCDDB_DATA")??Environment.GetEnvironmentVariable("CITIZEN_HUD_DATA")??Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"SCDDB");
   settingsFile=Path.Combine(directory,"display-settings.json");
   appearanceTimer=new System.Windows.Forms.Timer {Interval=400};appearanceTimer.Tick+=delegate{RefreshAppearance();};
   RefreshAppearance();appearanceTimer.Start();
   LocationChanged+=delegate{PositionBackdrop();};SizeChanged+=delegate{PositionBackdrop();};Activated+=delegate{PositionBackdrop();};VisibleChanged+=delegate{PositionBackdrop();};
   FormClosed+=delegate{appearanceTimer.Stop();backdrop.Close();};
   Shown+=async delegate {
    try {
     await web.EnsureCoreWebView2Async(environment);if(IsDisposed)return;
     web.CoreWebView2.Settings.AreDevToolsEnabled=false;web.CoreWebView2.Settings.AreDefaultContextMenusEnabled=false;
     web.CoreWebView2.NavigationStarting+=delegate(object sender,CoreWebView2NavigationStartingEventArgs e){if(e.Uri!="about:blank"&&!Policy.IsLocal(e.Uri,port))e.Cancel=true;};
     web.CoreWebView2.NewWindowRequested+=delegate(object sender,CoreWebView2NewWindowRequestedEventArgs e){e.Handled=true;if(e.IsUserInitiated&&Policy.IsExternal(e.Uri))try{Process.Start(new ProcessStartInfo(e.Uri){UseShellExecute=true});}catch{}};
     web.CoreWebView2.WebMessageReceived+=delegate(object sender,CoreWebView2WebMessageReceivedEventArgs e){if(!Policy.IsLocal(e.Source,port)||new Uri(e.Source).AbsolutePath!="/dashboard")return;string value;try{value=e.TryGetWebMessageAsString();}catch{return;}if(value=="fullscreen")ToggleFullScreen();else if(value=="language:de"||value=="language:en"||value=="language:fr"){if(LanguageChanged!=null)LanguageChanged();RefreshLanguage();}};
     web.CoreWebView2.Navigate(address);
     PositionBackdrop();
    }catch{if(!IsDisposed){MessageBox.Show(this,NativeText.T("Das Dashboard konnte nicht geöffnet werden."),"SCDDB",MessageBoxButtons.OK,MessageBoxIcon.Error);Close();}}
   };
  }
  internal void RefreshLanguage(){Text=NativeText.T("SCDDB Dashboard");}
  protected override bool ShowWithoutActivation {get{return clickThrough;}}
  protected override CreateParams CreateParams {get{var value=base.CreateParams;if(clickThrough)value.ExStyle|=0x00000020|0x08000000|0x00080000;return value;}}
  protected override void WndProc(ref Message message){if(clickThrough&&message.Msg==0x0084){message.Result=new IntPtr(-1);return;}base.WndProc(ref message);}
  private void RefreshAppearance(){
   try{
    var text=File.Exists(settingsFile)?File.ReadAllText(settingsFile):"{}";if(text==appearanceSignature)return;
    var root=new JavaScriptSerializer().Deserialize<Dictionary<string,object>>(text);
    object raw;DashboardAppearance options=DashboardAppearance.Read(root);
    clickThrough=options.ClickThrough;TopMost=options.Topmost;FormBorderStyle=fullScreen||clickThrough?FormBorderStyle.None:FormBorderStyle.Sizable;
    UpdateStyles();backdrop.BackColor=DashboardAppearance.Panel(root.TryGetValue("globalTheme",out raw)?raw as string:null);
    backdrop.Opacity=(100-options.Transparency)/100.0;backdrop.TopMost=options.Topmost;appearanceSignature=text;PositionBackdrop();
   }catch(IOException){}catch(ArgumentException){}catch(InvalidOperationException){}
  }
  private void PositionBackdrop(){
   if(backdrop==null||backdrop.IsDisposed||!IsHandleCreated)return;
   if(!Visible||WindowState==FormWindowState.Minimized||backdrop.Opacity==0){backdrop.Hide();return;}
   var bounds=RectangleToScreen(ClientRectangle);backdrop.Bounds=bounds;
   if(!backdrop.Visible)backdrop.Show();
   DashboardBackdrop.PlaceBehind(backdrop.Handle,Handle,bounds,(byte)Math.Round(backdrop.Opacity*255));
  }
  protected override void Dispose(bool disposing){if(disposing){if(appearanceTimer!=null)appearanceTimer.Dispose();if(backdrop!=null)backdrop.Dispose();}base.Dispose(disposing);}
  private void ToggleFullScreen(){
   if(!fullScreen){previousBounds=WindowState==FormWindowState.Normal?Bounds:RestoreBounds;previousState=WindowState;WindowState=FormWindowState.Normal;FormBorderStyle=FormBorderStyle.None;WindowState=FormWindowState.Maximized;fullScreen=true;}
   else{WindowState=FormWindowState.Normal;FormBorderStyle=clickThrough?FormBorderStyle.None:FormBorderStyle.Sizable;Bounds=previousBounds;WindowState=previousState;fullScreen=false;}
   PositionBackdrop();
   web.CoreWebView2.PostWebMessageAsString(fullScreen?"fullscreen-on":"fullscreen-off");
  }
 }
 internal sealed class DashboardAppearance {
  internal int Transparency;internal bool Topmost;internal bool ClickThrough;
  internal static DashboardAppearance Read(Dictionary<string,object> root){
   var result=new DashboardAppearance();object raw;
   if(root==null||!root.TryGetValue("dashboardAppearance",out raw))return result;
   var values=raw as Dictionary<string,object>;if(values==null)return result;
   if(values.TryGetValue("backgroundTransparency",out raw)&&raw is int)result.Transparency=Math.Max(0,Math.Min(100,(int)raw));
   if(values.TryGetValue("topmost",out raw)&&raw is bool)result.Topmost=(bool)raw;
   if(values.TryGetValue("clickThrough",out raw)&&raw is bool)result.ClickThrough=(bool)raw;
   return result;
  }
  internal static Color Panel(string theme){switch(theme){case "drake":return ColorTranslator.FromHtml("#1A2119");case "aegis":return ColorTranslator.FromHtml("#171C23");case "anvil":return ColorTranslator.FromHtml("#18201A");case "origin":return ColorTranslator.FromHtml("#182027");case "misc":return ColorTranslator.FromHtml("#18232A");case "crusader":return ColorTranslator.FromHtml("#11213B");case "argo":return ColorTranslator.FromHtml("#201B18");case "uee":return ColorTranslator.FromHtml("#101C35");case "ninetails":return ColorTranslator.FromHtml("#201329");default:return ColorTranslator.FromHtml("#081920");}}
 }
 internal sealed class DashboardBackdrop:Form {
  [DllImport("user32.dll")]private static extern bool SetWindowPos(IntPtr window,IntPtr after,int x,int y,int width,int height,uint flags);
  [DllImport("user32.dll")]private static extern bool SetLayeredWindowAttributes(IntPtr window,uint key,byte alpha,uint flags);
  internal DashboardBackdrop(){FormBorderStyle=FormBorderStyle.None;ShowInTaskbar=false;Text="SCDDB Dashboard Background";StartPosition=FormStartPosition.Manual;BackColor=Color.FromArgb(8,25,32);Opacity=1;}
  protected override bool ShowWithoutActivation{get{return true;}}
  protected override CreateParams CreateParams{get{var value=base.CreateParams;value.ExStyle|=0x00000020|0x08000000|0x00080000|0x00000080;return value;}}
  internal static void PlaceBehind(IntPtr window,IntPtr foreground,Rectangle bounds,byte alpha){SetLayeredWindowAttributes(window,0,alpha,2);SetWindowPos(window,foreground,bounds.X,bounds.Y,bounds.Width,bounds.Height,0x0010);}
 }
}
