using System;
namespace SCDDB {
    internal static class DesktopTests {
        private static void Check(bool condition) { if(!condition)throw new Exception("Desktop policy regression"); }
        private static int Main() {
            var token=new string('a',64);
            Check(Policy.IsSession("http://127.0.0.1:29420/#"+token,29420));
            foreach(var value in new[]{"http://127.0.0.1:29421/#"+token,"http://127.0.0.1:29420@evil.example/#"+token,"http://localhost:29420/#"+token,"http://127.0.0.1:29420/overlay#"+token,"http://127.0.0.1:29420/?x=1#"+token,"http://127.0.0.1:29420/#short"}) Check(!Policy.IsSession(value,29420));
            Check(Policy.IsExternal(Policy.Donation));
            Check(Policy.Donation.EndsWith("hosted_button_id=UEJWNQLDVGCX2"));
            foreach(var value in new[]{"http://www.paypal.com/donate","https://www.paypal.com.evil.example/donate","file:///C:/Windows/notepad.exe","javascript:alert(1)","https://evil.example/","https://www.paypal.com:444/","https://username@www.paypal.com/"}) Check(!Policy.IsExternal(value));
            NativeText.Language="fr";Check(NativeText.T("Öffnen")=="Ouvrir");Check(NativeText.T("Beenden")=="Quitter");NativeText.Language="en";Check(NativeText.T("Schließen")=="Close");NativeText.Language="de";
            Console.WriteLine("Desktop: session origin, token, external navigation and PayPal recipient checks passed.");
            return 0;
        }
    }
}
