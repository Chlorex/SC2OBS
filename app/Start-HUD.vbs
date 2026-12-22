Set shell = CreateObject("WScript.Shell")
Set fs = CreateObject("Scripting.FileSystemObject")
folder = fs.GetParentFolderName(WScript.ScriptFullName)
command = "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File " & Chr(34) & folder & "\Start-HUD.ps1" & Chr(34)
result = shell.Run(command, 0, True)
If result <> 0 Then
  MsgBox "SCDDB konnte nicht gestartet werden. Bitte README.md und %LOCALAPPDATA%\SCDDB\error.log pruefen.", 48, "SCDDB"
End If
