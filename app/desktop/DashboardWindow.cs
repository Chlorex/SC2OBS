using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Web.Script.Serialization;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.Wpf;
using W=System.Windows;
using C=System.Windows.Controls;
using M=System.Windows.Media;
using I=System.Windows.Interop;
namespace SCDDB {
 // Composition control renders into WPF's per-pixel surface, so transparent
 // backgrounds do not turn the entire browser HWND into a click-through hole.
 internal sealed class DashboardWindow:IDisposable {
  private readonly W.Window window;
  private readonly WebView2CompositionControl web;
  private readonly C.Grid grid;
  private readonly C.RowDefinition chromeRow;
  private readonly C.TextBlock caption;
  private readonly string address,settingsFile;
  private readonly int port;
  private readonly CoreWebView2Environment environment;
  private readonly System.Windows.Forms.Timer timer;
  private string signature;
  private DashboardAppearance options=new DashboardAppearance();
  private bool fullScreen,initialized,recoveryRequested,manuallyHidden,gameSuppressed;
  private string registeredShortcut;
  private W.Rect previousBounds;
  private W.WindowState previousState;
  internal bool IsDisposed {get;private set;}
  internal string WindowKey {get;private set;}
  internal event Action LanguageChanged;
  [DllImport("user32.dll",EntryPoint="GetWindowLongPtrW")]static extern IntPtr GetWindowLongPtr(IntPtr h,int index);
  [DllImport("user32.dll",EntryPoint="SetWindowLongPtrW")]static extern IntPtr SetWindowLongPtr(IntPtr h,int index,IntPtr value);
  [DllImport("user32.dll")]static extern bool SetWindowPos(IntPtr h,IntPtr after,int x,int y,int width,int height,uint flags);
  internal DashboardWindow(string url,int localPort,CoreWebView2Environment shared,Icon icon,string key="window-1") {
   WindowKey=key;address=url+(url.Contains("?")?"&":"?")+"window="+Uri.EscapeDataString(key);port=localPort;environment=shared;
   var directory=Environment.GetEnvironmentVariable("SCDDB_DATA")??Environment.GetEnvironmentVariable("CITIZEN_HUD_DATA")??Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"SCDDB");
   settingsFile=Path.Combine(directory,"display-settings.json");
   window=new W.Window {Width=1440,Height=960,MinWidth=640,MinHeight=480,WindowStartupLocation=W.WindowStartupLocation.CenterScreen,WindowStyle=W.WindowStyle.None,AllowsTransparency=true,ResizeMode=W.ResizeMode.CanResizeWithGrip,UseLayoutRounding=true};
   window.Icon=I.Imaging.CreateBitmapSourceFromHIcon(icon.Handle,W.Int32Rect.Empty,System.Windows.Media.Imaging.BitmapSizeOptions.FromEmptyOptions());
   grid=new C.Grid();chromeRow=new C.RowDefinition{Height=new W.GridLength(30)};grid.RowDefinitions.Add(chromeRow);grid.RowDefinitions.Add(new C.RowDefinition{Height=new W.GridLength(1,W.GridUnitType.Star)});window.Content=grid;
   var chrome=new C.Grid{Background=new M.SolidColorBrush(M.Color.FromRgb(8,25,32))};chrome.ColumnDefinitions.Add(new C.ColumnDefinition{Width=new W.GridLength(1,W.GridUnitType.Star)});
   caption=new C.TextBlock{Foreground=M.Brushes.White,VerticalAlignment=W.VerticalAlignment.Center,Margin=new W.Thickness(10,0,0,0)};
   caption.MouseLeftButtonDown+=(sender,e)=>{if(e.ClickCount==2)window.WindowState=window.WindowState==W.WindowState.Maximized?W.WindowState.Normal:W.WindowState.Maximized;else window.DragMove();};chrome.Children.Add(caption);
   AddChromeButton(chrome,"—",()=>window.WindowState=W.WindowState.Minimized);AddChromeButton(chrome,"□",()=>window.WindowState=window.WindowState==W.WindowState.Maximized?W.WindowState.Normal:W.WindowState.Maximized);AddChromeButton(chrome,"×",Close);
   grid.Children.Add(chrome);
   web=new WebView2CompositionControl{DefaultBackgroundColor=Color.Transparent};C.Grid.SetRow(web,1);grid.Children.Add(web);
   var grip=new System.Windows.Controls.Primitives.ResizeGrip{HorizontalAlignment=W.HorizontalAlignment.Right,VerticalAlignment=W.VerticalAlignment.Bottom,Width=14,Height=14};C.Grid.SetRow(grip,1);grid.Children.Add(grip);
   RefreshLanguage();
   window.Activated+=delegate{if(!options.ClickThrough&&web.CoreWebView2!=null)web.Focus();};
   web.PreviewMouseDown+=delegate{if(!options.ClickThrough)web.Focus();};
   window.SourceInitialized+=delegate{var source=(I.HwndSource)W.PresentationSource.FromVisual(window);source.AddHook(Hook);ApplyNativeStyles();};
   window.Loaded+=async delegate{if(initialized)return;initialized=true;try{
    await web.EnsureCoreWebView2Async(environment);if(IsDisposed)return;
    web.CoreWebView2.Settings.AreDevToolsEnabled=false;web.CoreWebView2.Settings.AreDefaultContextMenusEnabled=false;
    web.CoreWebView2.NavigationStarting+=(sender,e)=>{if(e.Uri!="about:blank"&&!Policy.IsLocal(e.Uri,port))e.Cancel=true;};
    web.CoreWebView2.NewWindowRequested+=(sender,e)=>{e.Handled=true;if(e.IsUserInitiated&&Policy.IsExternal(e.Uri))try{Process.Start(new ProcessStartInfo(e.Uri){UseShellExecute=true});}catch{}};
    web.CoreWebView2.WebMessageReceived+=(sender,e)=>{if(!Policy.IsLocal(e.Source,port)||new Uri(e.Source).AbsolutePath!="/dashboard")return;string value;try{value=e.TryGetWebMessageAsString();}catch{return;}if(value=="window-reactivate")PresentInteractive(false);else if(value=="overlay-suppress-on")SuppressGame(true);else if(value=="overlay-suppress-off")SuppressGame(false);else if(value=="fullscreen")ToggleFullScreen();else if(value=="language:de"||value=="language:en"||value=="language:fr"){if(LanguageChanged!=null)LanguageChanged();RefreshLanguage();}};
    web.CoreWebView2.Navigate(address);
   }catch{if(!IsDisposed){System.Windows.Forms.MessageBox.Show(NativeText.T("Das Dashboard konnte nicht geöffnet werden."),"SCDDB");Close();}}};
   window.Deactivated+=delegate{if(options.Topmost)ApplyNativeStyles();};
   window.StateChanged+=delegate{ApplyNativeStyles();};
   window.Closed+=delegate{IsDisposed=true;OverlayHotkeys.Remove(this);timer.Stop();web.Dispose();};
   timer=new System.Windows.Forms.Timer{Interval=400};timer.Tick+=delegate{RefreshAppearance();if(options.Topmost&&!IsDisposed)ApplyNativeStyles();};RefreshAppearance();timer.Start();
   System.Windows.Forms.Integration.ElementHost.EnableModelessKeyboardInterop(window);
  }
  private void AddChromeButton(C.Grid chrome,string label,Action action){int column=chrome.ColumnDefinitions.Count;chrome.ColumnDefinitions.Add(new C.ColumnDefinition{Width=new W.GridLength(42)});var button=new C.Button{Content=label,Foreground=M.Brushes.White,Background=M.Brushes.Transparent,BorderThickness=new W.Thickness(0),Focusable=false};button.Click+=delegate{action();};C.Grid.SetColumn(button,column);chrome.Children.Add(button);}
  internal void Show(System.Windows.Forms.Form owner){Show();}
  internal bool ConfirmAdditionalWindow(){return W.MessageBox.Show(window,NativeText.T("Neues Dashboard-Fenster öffnen? Nein öffnet das vorhandene Fenster."),"SCDDB",W.MessageBoxButton.YesNo,W.MessageBoxImage.Question)==W.MessageBoxResult.Yes;}
  internal void Show(){if(IsDisposed)return;window.ShowActivated=!options.ClickThrough;window.Show();ApplyVisibility();}
  internal void PresentInteractive(){PresentInteractive(true);}
  private void PresentInteractive(bool notify){manuallyHidden=false;gameSuppressed=false;recoveryRequested=true;signature=null;RefreshAppearance();Show();if(window.WindowState==W.WindowState.Minimized)window.WindowState=W.WindowState.Normal;window.Activate();if(notify&&web.CoreWebView2!=null)web.CoreWebView2.PostWebMessageAsString("window-recover");}
  internal void ToggleOverlay(){manuallyHidden=!manuallyHidden;ApplyVisibility();}
  private void ApplyVisibility(){if(IsDisposed)return;bool hidden=manuallyHidden||gameSuppressed;window.Opacity=hidden?0:1;window.ShowInTaskbar=!hidden;ApplyNativeStyles();}
  private void SuppressGame(bool value){gameSuppressed=value&&(options.Topmost||options.ClickThrough||options.TransparencyEnabled);ApplyVisibility();}
  internal void Activate(){if(!options.ClickThrough)window.Activate();}
  internal void Close(){if(!IsDisposed)window.Close();}
  public void Dispose(){Close();timer.Dispose();}
  internal void RefreshLanguage(){window.Title=NativeText.T("SCDDB Dashboard")+" #"+WindowKey.Substring(7);caption.Text=window.Title;}
  private void RefreshAppearance(){try{
   var text=File.Exists(settingsFile)?DashboardAppearance.ReadText(settingsFile):"{}";if(text==signature)return;
   var root=new JavaScriptSerializer().Deserialize<Dictionary<string,object>>(text);options=DashboardAppearance.ReadWindow(root,WindowKey);
   if(recoveryRequested){if(!options.ClickThrough)recoveryRequested=false;options.ClickThrough=false;}
   object raw;var panel=DashboardAppearance.Panel(root!=null&&root.TryGetValue("globalTheme",out raw)?raw as string:null);
   // Alpha-zero pixels of layered windows pass input through even without
   // WS_EX_TRANSPARENT. Keep a 1/255 input surface in interactive windows.
   byte alpha=DashboardAppearance.SurfaceAlpha(options);
   window.Background=new M.SolidColorBrush(M.Color.FromArgb(alpha,panel.R,panel.G,panel.B));
   chromeRow.Height=new W.GridLength(fullScreen||options.ClickThrough?0:30);
   window.Topmost=options.Topmost;window.ShowActivated=!options.ClickThrough;web.IsHitTestVisible=!options.ClickThrough;
   string wanted=options.Topmost||options.ClickThrough||options.TransparencyEnabled?options.Hotkey:null;
   if(registeredShortcut!=wanted){OverlayHotkeys.Remove(this);registeredShortcut=wanted;if(wanted!=null&&!OverlayHotkeys.Add(this,wanted)&&web.CoreWebView2!=null)web.CoreWebView2.PostWebMessageAsString("hotkey-unavailable");}
   if(wanted==null){manuallyHidden=false;gameSuppressed=false;}
   signature=text;ApplyVisibility();
  }catch(IOException){}catch(ArgumentException){}catch(InvalidOperationException){}}
  private void ApplyNativeStyles(){var handle=new I.WindowInteropHelper(window).Handle;if(handle==IntPtr.Zero)return;long previous=GetWindowLongPtr(handle,-20).ToInt64(),style=previous&~(0x20L|0x08000000L);if(options.ClickThrough||manuallyHidden||gameSuppressed)style|=0x20L|0x08000000L;if(style!=previous)SetWindowLongPtr(handle,-20,new IntPtr(style));if(((previous&8)!=0)!=options.Topmost)SetWindowPos(handle,new IntPtr(options.Topmost?-1:-2),0,0,0,0,0x0013);}
  private IntPtr Hook(IntPtr h,int message,IntPtr w,IntPtr l,ref bool handled){
   if(message==0x0084&&!options.ClickThrough&&!fullScreen&&window.WindowState==W.WindowState.Normal){long value=l.ToInt64();var point=window.PointFromScreen(new W.Point((short)(value&0xffff),(short)((value>>16)&0xffff)));bool left=point.X<6,right=point.X>window.ActualWidth-6,top=point.Y<6,bottom=point.Y>window.ActualHeight-6;int hit=top?(left?13:right?14:12):bottom?(left?16:right?17:15):left?10:right?11:0;if(hit!=0){handled=true;return new IntPtr(hit);}}
   return IntPtr.Zero;
  }
  private void ToggleFullScreen(){if(!fullScreen){previousBounds=new W.Rect(window.Left,window.Top,window.Width,window.Height);previousState=window.WindowState;window.WindowState=W.WindowState.Normal;window.WindowState=W.WindowState.Maximized;fullScreen=true;}else{window.WindowState=W.WindowState.Normal;window.Left=previousBounds.Left;window.Top=previousBounds.Top;window.Width=previousBounds.Width;window.Height=previousBounds.Height;window.WindowState=previousState;fullScreen=false;}chromeRow.Height=new W.GridLength(fullScreen||options.ClickThrough?0:30);web.CoreWebView2.PostWebMessageAsString(fullScreen?"fullscreen-on":"fullscreen-off");}
 }
 internal sealed class DashboardAppearance {
  internal static byte SurfaceAlpha(DashboardAppearance a){int alpha=(int)Math.Round((100-(a.TransparencyEnabled?a.Transparency:0))*255.0/100);return (byte)Math.Max(a.ClickThrough?0:1,Math.Min(255,alpha));}
  internal static string ReadText(string file){using(var input=new FileStream(file,FileMode.Open,FileAccess.Read,FileShare.ReadWrite|FileShare.Delete))using(var reader=new StreamReader(input))return reader.ReadToEnd();}
  internal int Transparency;internal bool TransparencyEnabled,Topmost,ClickThrough;internal string Hotkey="Ctrl+Shift+#";
  internal static DashboardAppearance From(Dictionary<string,object> values){var result=new DashboardAppearance();object raw;if(values==null)return result;if(values.TryGetValue("backgroundTransparency",out raw)&&raw is int)result.Transparency=Math.Max(0,Math.Min(100,(int)raw));result.TransparencyEnabled=values.TryGetValue("transparencyEnabled",out raw)&&raw is bool?(bool)raw:result.Transparency>0;if(values.TryGetValue("topmost",out raw)&&raw is bool)result.Topmost=(bool)raw;if(values.TryGetValue("clickThrough",out raw)&&raw is bool)result.ClickThrough=(bool)raw;if(values.TryGetValue("hotkey",out raw)&&raw is string)result.Hotkey=(string)raw;return result;}
  internal static DashboardAppearance Read(Dictionary<string,object> root){object raw;return From(root!=null&&root.TryGetValue("dashboardAppearance",out raw)?raw as Dictionary<string,object>:null);}
  internal static DashboardAppearance ReadWindow(Dictionary<string,object> root,string key){object raw;var windows=root!=null&&root.TryGetValue("dashboardWindowPreferences",out raw)?raw as Dictionary<string,object>:null;if(windows!=null&&windows.TryGetValue(key,out raw))return From(raw as Dictionary<string,object>);var result=Read(root);result.Topmost=false;result.ClickThrough=false;return result;}
  internal static Color Panel(string theme){switch(theme){case "drake":return ColorTranslator.FromHtml("#1A2119");case "aegis":return ColorTranslator.FromHtml("#171C23");case "anvil":return ColorTranslator.FromHtml("#18201A");case "origin":return ColorTranslator.FromHtml("#182027");case "misc":return ColorTranslator.FromHtml("#18232A");case "crusader":return ColorTranslator.FromHtml("#11213B");case "argo":return ColorTranslator.FromHtml("#201B18");case "uee":return ColorTranslator.FromHtml("#101C35");case "ninetails":return ColorTranslator.FromHtml("#201329");default:return ColorTranslator.FromHtml("#081920");}}
 }
 // One message-only HWND owns each shortcut once, shared by matching windows.
 // This remains available while the game has focus and while an overlay is hidden.
 internal sealed class OverlayHotkeys:System.Windows.Forms.NativeWindow {
  private sealed class Binding {internal int Id;internal string Text;internal List<DashboardWindow> Windows=new List<DashboardWindow>();}
  private static OverlayHotkeys instance;
  private readonly Dictionary<string,Binding> bindings=new Dictionary<string,Binding>();
  private int nextId=1;
  [DllImport("user32.dll")]static extern bool RegisterHotKey(IntPtr h,int id,uint modifiers,uint key);
  [DllImport("user32.dll")]static extern bool UnregisterHotKey(IntPtr h,int id);
  [DllImport("user32.dll",CharSet=CharSet.Unicode)]static extern short VkKeyScan(char ch);
  private OverlayHotkeys(){CreateHandle(new System.Windows.Forms.CreateParams{Caption="SCDDB overlay shortcuts",Parent=new IntPtr(-3)});}
  internal static bool Parse(string text,out uint modifiers,out uint key){
   modifiers=0;key=0;if(String.IsNullOrEmpty(text)||text.Length>60)return false;
   var parts=text.Split('+');for(int i=0;i<parts.Length-1;i++){switch(parts[i]){case "Ctrl":modifiers|=2;break;case "Shift":modifiers|=4;break;case "Alt":modifiers|=1;break;default:return false;}}
   if((modifiers&3)==0)return false;string last=parts[parts.Length-1];int f;
   if(last=="Space")key=32;else if(last.StartsWith("F")&&Int32.TryParse(last.Substring(1),out f)&&f>=1&&f<=24)key=(uint)(111+f);
   else if(last.Length==1){short scan=VkKeyScan(last[0]);if(scan==-1)return false;key=(uint)(scan&255);}else return false;
   return true;
  }
  internal static bool Add(DashboardWindow owner,string text){
   uint modifiers,key;if(!Parse(text,out modifiers,out key))return false;
   if(instance==null)instance=new OverlayHotkeys();string signature=modifiers+":"+key;Binding b;
   if(!instance.bindings.TryGetValue(signature,out b)){b=new Binding{Id=instance.nextId++,Text=text};if(!RegisterHotKey(instance.Handle,b.Id,modifiers|0x4000,key))return false;instance.bindings.Add(signature,b);}
   if(!b.Windows.Contains(owner))b.Windows.Add(owner);return true;
  }
  internal static void Remove(DashboardWindow owner){if(instance==null)return;foreach(var entry in new List<KeyValuePair<string,Binding>>(instance.bindings)){entry.Value.Windows.Remove(owner);if(entry.Value.Windows.Count==0){UnregisterHotKey(instance.Handle,entry.Value.Id);instance.bindings.Remove(entry.Key);}}}
  protected override void WndProc(ref System.Windows.Forms.Message m){if(m.Msg==0x0312){foreach(var b in bindings.Values)if(b.Id==m.WParam.ToInt32()){foreach(var w in b.Windows.ToArray())if(!w.IsDisposed)w.ToggleOverlay();break;}}base.WndProc(ref m);}
 }

}
