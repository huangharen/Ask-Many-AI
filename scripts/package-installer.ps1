$ErrorActionPreference = "Stop"

$project = Resolve-Path (Join-Path $PSScriptRoot "..")
$packageJson = Get-Content -LiteralPath (Join-Path $project "package.json") -Raw | ConvertFrom-Json
$version = [string]$packageJson.version
$installerScript = Join-Path $project "installer\AskManyAI.iss"
$languageFile = Join-Path $project "installer\languages\ChineseSimplified.isl"
$releaseApp = Join-Path $project "release\Ask Many AI\Ask Many AI.exe"
$outputDir = Join-Path $project "release\installer"
$outputFile = Join-Path $outputDir "Ask-Many-AI-Setup-$version-x64.exe"
$checksumFile = "$outputFile.sha256"

$compilerCandidates = @(
  (Join-Path $env:LOCALAPPDATA "Programs\Inno Setup 6\ISCC.exe"),
  "C:\Program Files\Inno Setup 6\ISCC.exe",
  "C:\Program Files (x86)\Inno Setup 6\ISCC.exe"
)
$compiler = $compilerCandidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1

if (-not (Test-Path -LiteralPath $releaseApp)) { throw "Packaged application not found: $releaseApp" }
if (-not (Test-Path -LiteralPath $installerScript)) { throw "Installer script not found: $installerScript" }
if (-not (Test-Path -LiteralPath $languageFile)) { throw "Chinese language file not found: $languageFile" }
if (-not $compiler) { throw "Inno Setup 6 compiler was not found" }

& (Join-Path $PSScriptRoot "New-InstallerAssets.ps1")

New-Item -ItemType Directory -Force -Path $outputDir | Out-Null
if (Test-Path -LiteralPath $outputFile) { Remove-Item -LiteralPath $outputFile -Force }
if (Test-Path -LiteralPath $checksumFile) { Remove-Item -LiteralPath $checksumFile -Force }

& $compiler "/DMyAppVersion=$version" $installerScript
if ($LASTEXITCODE -ne 0) { throw "Installer compilation failed with exit code $LASTEXITCODE" }
if (-not (Test-Path -LiteralPath $outputFile)) { throw "Installer output was not created: $outputFile" }

$hash = (Get-FileHash -LiteralPath $outputFile -Algorithm SHA256).Hash.ToLowerInvariant()
Set-Content -LiteralPath $checksumFile -Value "$hash  $(Split-Path -Leaf $outputFile)" -Encoding ascii

[pscustomobject]@{
  Installer = $outputFile
  SizeMB = [math]::Round((Get-Item -LiteralPath $outputFile).Length / 1MB, 2)
  SHA256 = $hash
  Checksum = $checksumFile
} | Format-List

