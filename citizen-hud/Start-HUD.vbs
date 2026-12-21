Set shell = CreateObject("WScript.Shell")
Set fs = CreateObject("Scripting.FileSystemObject")
folder = fs.GetParentFolderName(WScript.ScriptFullName)
command = "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File " & Chr(34) & folder & "\Start-HUD.ps1" & Chr(34)
result = shell.Run(command, 0, True)
If result <> 0 Then
  MsgBox "Citizen HUD konnte nicht gestartet werden. Bitte README.md und %LOCALAPPDATA%\CitizenHUD\error.log pruefen.", 48, "Citizen HUD"
End If
