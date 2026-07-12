$ErrorActionPreference = "Stop"

$project = Resolve-Path (Join-Path $PSScriptRoot "..")
$electronDist = Join-Path $project "node_modules\electron\dist"
$release = Join-Path $project "release\Ask Many AI"
$appResources = Join-Path $release "resources\app"
$targetExe = Join-Path $release "Ask Many AI.exe"
$electronExe = Join-Path $release "electron.exe"
$iconSource = Join-Path $project "app\assets\branding\app-icon.ico"
$releaseIcon = Join-Path $release "Ask Many AI.ico"
$rcedit = Join-Path $project "scripts\tools\rcedit-x64.exe"
$reuseRuntime = -not (Test-Path -LiteralPath $electronDist)

if ($reuseRuntime -and -not (Test-Path -LiteralPath $targetExe)) {
  throw "Electron runtime not found: $electronDist"
}

New-Item -ItemType Directory -Force -Path $release | Out-Null
if (-not $reuseRuntime) {
  Copy-Item -Path (Join-Path $electronDist "*") -Destination $release -Recurse -Force

  if (Test-Path -LiteralPath $targetExe) {
    Remove-Item -LiteralPath $targetExe -Force
  }

  if (Test-Path -LiteralPath $electronExe) {
    Rename-Item -LiteralPath $electronExe -NewName "Ask Many AI.exe"
  }
} else {
  Write-Host "Reusing packaged Electron runtime"
}

if (Test-Path -LiteralPath $appResources) {
  Remove-Item -LiteralPath $appResources -Recurse -Force
}
New-Item -ItemType Directory -Force -Path $appResources | Out-Null
Copy-Item -LiteralPath (Join-Path $project "app") -Destination $appResources -Recurse -Force
Copy-Item -LiteralPath (Join-Path $project "electron") -Destination $appResources -Recurse -Force
Copy-Item -LiteralPath (Join-Path $project "package.json") -Destination $appResources -Force

$unusedFiles = @(
  "LICENSES.chromium.html",
  "vk_swiftshader.dll",
  "vk_swiftshader_icd.json",
  "vulkan-1.dll"
)

foreach ($file in $unusedFiles) {
  $path = Join-Path $release $file
  if (Test-Path -LiteralPath $path) {
    Remove-Item -LiteralPath $path -Force
  }
}

$locales = Join-Path $release "locales"
if (Test-Path -LiteralPath $locales) {
  Get-ChildItem -LiteralPath $locales -File |
    Where-Object { $_.Name -notin @("en-US.pak", "zh-CN.pak", "zh-TW.pak") } |
    Remove-Item -Force
}

if (-not (Test-Path -LiteralPath $iconSource)) {
  throw "Application icon not found: $iconSource"
}
if (-not (Test-Path -LiteralPath $rcedit)) {
  throw "Windows resource editor not found: $rcedit"
}

Copy-Item -LiteralPath $iconSource -Destination $releaseIcon -Force
& $rcedit $targetExe --set-icon $iconSource --set-version-string "ProductName" "Ask Many AI" --set-version-string "FileDescription" "Ask Many AI"
if ($LASTEXITCODE -ne 0) {
  throw "Failed to apply the application icon"
}

$desktop = [Environment]::GetFolderPath("Desktop")
$shortcutPath = Join-Path $desktop "Ask Many AI.lnk"
$wsh = New-Object -ComObject WScript.Shell
$shortcut = $wsh.CreateShortcut($shortcutPath)
$shortcut.TargetPath = $targetExe
$shortcut.WorkingDirectory = $release
$shortcut.IconLocation = "$releaseIcon,0"
$shortcut.Description = "Ask Many AI 多模型回答工作台"
$shortcut.Save()

Write-Host "Created $targetExe"
Write-Host "Updated $shortcutPath"
