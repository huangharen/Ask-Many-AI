$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$project = Resolve-Path (Join-Path $PSScriptRoot "..")
$iconPath = Join-Path $project "app\assets\branding\app-icon.png"
$assetDir = Join-Path $project "installer\assets"
$outputPath = Join-Path $assetDir "wizard-side.png"

if (-not (Test-Path -LiteralPath $iconPath)) {
  throw "Application icon not found: $iconPath"
}

New-Item -ItemType Directory -Force -Path $assetDir | Out-Null

$width = 480
$height = 920
$bitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$icon = [System.Drawing.Image]::FromFile($iconPath)

try {
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $graphics.Clear([System.Drawing.ColorTranslator]::FromHtml("#0B1020"))

  $gridPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(18, 132, 149, 255), 1)
  try {
    for ($x = 0; $x -lt $width; $x += 32) { $graphics.DrawLine($gridPen, $x, 0, $x, $height) }
    for ($y = 0; $y -lt $height; $y += 32) { $graphics.DrawLine($gridPen, 0, $y, $width, $y) }
  } finally {
    $gridPen.Dispose()
  }

  $accentPen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#7167E8"), 5)
  try {
    $graphics.DrawLine($accentPen, 54, 92, 160, 92)
  } finally {
    $accentPen.Dispose()
  }

  $graphics.DrawImage($icon, 56, 154, 368, 368)

  $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
  $mutedBrush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#AEB9D8"))
  $titleFont = New-Object System.Drawing.Font("Segoe UI", 31, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $subtitleFont = New-Object System.Drawing.Font("Microsoft YaHei UI", 20, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $smallFont = New-Object System.Drawing.Font("Segoe UI", 13, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $center = New-Object System.Drawing.StringFormat
  $center.Alignment = [System.Drawing.StringAlignment]::Center
  $subtitle = [string]::Concat(
    [char]0x591A, [char]0x6A21, [char]0x578B, [char]0x56DE,
    [char]0x7B54, [char]0x5DE5, [char]0x4F5C, [char]0x53F0
  )
  $tagline = "ONE QUESTION $([char]0x00B7) MANY PERSPECTIVES"

  try {
    $graphics.DrawString("ASK MANY AI", $titleFont, $whiteBrush, (New-Object System.Drawing.RectangleF(24, 570, 432, 52)), $center)
    $graphics.DrawString($subtitle, $subtitleFont, $mutedBrush, (New-Object System.Drawing.RectangleF(24, 626, 432, 42)), $center)
    $graphics.DrawString($tagline, $smallFont, $mutedBrush, (New-Object System.Drawing.RectangleF(24, 812, 432, 30)), $center)
  } finally {
    $center.Dispose()
    $smallFont.Dispose()
    $subtitleFont.Dispose()
    $titleFont.Dispose()
    $mutedBrush.Dispose()
    $whiteBrush.Dispose()
  }

  $bitmap.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
} finally {
  $icon.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
}

Write-Host "Created $outputPath"
