using System;
using System.Diagnostics;
using System.Drawing;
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
  private Rectangle previousBounds;
  private FormWindowState previousState;
  internal event Action LanguageChanged;
  internal DashboardWindow(string url,int localPort,CoreWebView2Environment shared,Icon icon) {
   address=url;port=localPort;environment=shared;Icon=icon;
   Text=NativeText.T("SCDDB Dashboard");Size=new Size(1440,960);MinimumSize=new Size(640,480);StartPosition=FormStartPosition.CenterScreen;
   BackColor=Color.FromArgb(7,18,25);web=new WebView2 {Dock=DockStyle.Fill,DefaultBackgroundColor=BackColor};Controls.Add(web);
   Shown+=async delegate {
    try {
     await web.EnsureCoreWebView2Async(environment);if(IsDisposed)return;
     web.CoreWebView2.Settings.AreDevToolsEnabled=false;web.CoreWebView2.Settings.AreDefaultContextMenusEnabled=false;
     web.CoreWebView2.NavigationStarting+=delegate(object sender,CoreWebView2NavigationStartingEventArgs e){if(e.Uri!="about:blank"&&!Policy.IsLocal(e.Uri,port))e.Cancel=true;};
     web.CoreWebView2.NewWindowRequested+=delegate(object sender,CoreWebView2NewWindowRequestedEventArgs e){e.Handled=true;if(e.IsUserInitiated&&Policy.IsExternal(e.Uri))try{Process.Start(new ProcessStartInfo(e.Uri){UseShellExecute=true});}catch{}};
     web.CoreWebView2.WebMessageReceived+=delegate(object sender,CoreWebView2WebMessageReceivedEventArgs e){if(!Policy.IsLocal(e.Source,port)||new Uri(e.Source).AbsolutePath!="/dashboard")return;string value;try{value=e.TryGetWebMessageAsString();}catch{return;}if(value=="fullscreen")ToggleFullScreen();else if(value=="language:de"||value=="language:en"||value=="language:fr"){if(LanguageChanged!=null)LanguageChanged();RefreshLanguage();}};
     web.CoreWebView2.Navigate(address);
    }catch{if(!IsDisposed){MessageBox.Show(this,NativeText.T("Das Dashboard konnte nicht geöffnet werden."),"SCDDB",MessageBoxButtons.OK,MessageBoxIcon.Error);Close();}}
   };
  }
  internal void RefreshLanguage(){Text=NativeText.T("SCDDB Dashboard");}
  private void ToggleFullScreen(){
   if(!fullScreen){previousBounds=WindowState==FormWindowState.Normal?Bounds:RestoreBounds;previousState=WindowState;WindowState=FormWindowState.Normal;FormBorderStyle=FormBorderStyle.None;WindowState=FormWindowState.Maximized;fullScreen=true;}
   else{WindowState=FormWindowState.Normal;FormBorderStyle=FormBorderStyle.Sizable;Bounds=previousBounds;WindowState=previousState;fullScreen=false;}
   web.CoreWebView2.PostWebMessageAsString(fullScreen?"fullscreen-on":"fullscreen-off");
  }
 }
}
