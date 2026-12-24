using System;
namespace SCDDB {
    internal static class DesktopTests {
        private static void Check(bool condition) { if(!condition)throw new Exception("Desktop policy regression"); }
        private static int Main() {
            var transparent=new DashboardAppearance{TransparencyEnabled=true,Transparency=100,Topmost=true,ClickThrough=false};Check(DashboardAppearance.SurfaceAlpha(transparent)==1);transparent.ClickThrough=true;Check(DashboardAppearance.SurfaceAlpha(transparent)==0);transparent.Transparency=50;Check(DashboardAppearance.SurfaceAlpha(transparent)==128);
            Check(Policy.IsExternal("http://discord.projekt1492.de/"));Check(Policy.IsExternal("https://discord.projekt1492.de/"));Check(!Policy.IsExternal("http://discord.projekt1492.de.evil.example/"));Check(!Policy.IsExternal("http://github.com/"));
            uint modifiers,key;
            Check(OverlayHotkeys.Parse("Ctrl+Shift+#",out modifiers,out key)&&modifiers==6&&key>0);
            Check(OverlayHotkeys.Parse("Ctrl+Alt+F9",out modifiers,out key)&&modifiers==3&&key==120);
            foreach(var shortcut in new[]{"A","Shift+A","Ctrl+F25","Ctrl+Enter","Ctrl+"})Check(!OverlayHotkeys.Parse(shortcut,out modifiers,out key));
            var token=new string('a',64);
            Check(Policy.IsSession("http://127.0.0.1:29420/#"+token,29420));
            foreach(var value in new[]{"http://127.0.0.1:29421/#"+token,"http://127.0.0.1:29420@evil.example/#"+token,"http://localhost:29420/#"+token,"http://127.0.0.1:29420/overlay#"+token,"http://127.0.0.1:29420/?x=1#"+token,"http://127.0.0.1:29420/#short"}) Check(!Policy.IsSession(value,29420));
            Check(Policy.IsExternal(Policy.Donation));
            Check(Policy.Donation.EndsWith("hosted_button_id=UEJWNQLDVGCX2"));
            foreach(var value in new[]{"http://www.paypal.com/donate","https://www.paypal.com.evil.example/donate","file:///C:/Windows/notepad.exe","javascript:alert(1)","https://evil.example/","https://www.paypal.com:444/","https://username@www.paypal.com/"}) Check(!Policy.IsExternal(value));
            NativeText.Language="fr";Check(NativeText.T("Öffnen")=="Ouvrir");Check(NativeText.T("Beenden")=="Quitter");NativeText.Language="en";Check(NativeText.T("Schließen")=="Close");NativeText.Language="de";
            var appearance=DashboardAppearance.Read(new System.Web.Script.Serialization.JavaScriptSerializer().Deserialize<System.Collections.Generic.Dictionary<string,object>>("{\"dashboardAppearance\":{\"backgroundTransparency\":65,\"topmost\":true,\"clickThrough\":true}}"));Check(appearance.Transparency==65&&appearance.Topmost&&appearance.ClickThrough);var defaults=DashboardAppearance.Read(null);Check(defaults.Transparency==0&&!defaults.Topmost&&!defaults.ClickThrough);
            var legacy=new System.Web.Script.Serialization.JavaScriptSerializer().Deserialize<System.Collections.Generic.Dictionary<string,object>>("{\"dashboardAppearance\":{\"backgroundTransparency\":65,\"topmost\":true,\"clickThrough\":true}}");var normal=DashboardAppearance.ReadWindow(legacy,"window-1");Check(!normal.ClickThrough&&!normal.Topmost&&normal.TransparencyEnabled);var separate=new System.Web.Script.Serialization.JavaScriptSerializer().Deserialize<System.Collections.Generic.Dictionary<string,object>>("{\"dashboardWindowPreferences\":{\"window-1\":{\"transparencyEnabled\":true,\"backgroundTransparency\":80,\"topmost\":true,\"clickThrough\":true},\"window-2\":{\"transparencyEnabled\":false,\"backgroundTransparency\":20,\"topmost\":false,\"clickThrough\":false}}}");Check(DashboardAppearance.ReadWindow(separate,"window-1").ClickThrough);Check(!DashboardAppearance.ReadWindow(separate,"window-2").ClickThrough);
            Console.WriteLine("Desktop: session origin, token, external navigation and PayPal recipient checks passed.");
            return 0;
        }
    }
}
