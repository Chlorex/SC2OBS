param([Parameter(Mandatory=$true)][string]$ArchivePath,[Parameter(Mandatory=$true)][string]$DestinationDirectory)
$ErrorActionPreference='Stop'
Expand-Archive -LiteralPath $ArchivePath -DestinationPath $DestinationDirectory -Force
