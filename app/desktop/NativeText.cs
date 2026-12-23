using System;
using System.Collections.Generic;
using System.IO;
using System.Reflection;
using System.Web.Script.Serialization;
namespace SCDDB {
 internal static class NativeText {
  private static Dictionary<string,Dictionary<string,string>> dictionaries;
  internal static string Language="de";
  internal static void Refresh(string directory) {
   try { var value=DashboardAppearance.ReadText(Path.Combine(directory,"language.txt")).Trim();if(value=="de"||value=="en"||value=="fr")Language=value; } catch { }
  }
  internal static string T(string key) {
   try {
    if(dictionaries==null)using(var stream=Assembly.GetExecutingAssembly().GetManifestResourceStream("SCDDB.locales.json"))using(var reader=new StreamReader(stream))dictionaries=new JavaScriptSerializer().Deserialize<Dictionary<string,Dictionary<string,string>>>(reader.ReadToEnd());
    string value;if(dictionaries[Language].TryGetValue(key,out value))return value;
   } catch { }
   return key;
  }
 }
}
