param(
    [string]$Version = "1.0.0"
)

$ErrorActionPreference = "Stop"
$DesktopRoot = Split-Path -Parent $PSScriptRoot
$ProjectFile = Join-Path $DesktopRoot "BeroLand.Desktop\BeroLand.Desktop.csproj"
$PublishDir = Join-Path $DesktopRoot "publish\win-x64"
$OutRoot = Join-Path $DesktopRoot "publish"
$PortableZip = Join-Path $OutRoot "BeroLand-Portable-$Version-x64.zip"

if (Test-Path $PublishDir) { Remove-Item -Recurse -Force $PublishDir }
New-Item -ItemType Directory -Force -Path $OutRoot | Out-Null

Write-Host "Publishing BeroLand v$Version (win-x64 single-file)..." -ForegroundColor Cyan
dotnet publish $ProjectFile `
    -c Release `
    -r win-x64 `
    --self-contained false `
    -p:PublishSingleFile=true `
    -p:IncludeNativeLibrariesForSelfExtract=true `
    -p:Version=$Version `
    -o $PublishDir

if (Test-Path $PortableZip) { Remove-Item -Force $PortableZip }
Compress-Archive -Path "$PublishDir\*" -DestinationPath $PortableZip -Force
Write-Host "Portable ZIP created: $PortableZip" -ForegroundColor Green

$iscc = Get-Command iscc -ErrorAction SilentlyContinue
$isccPath = if ($iscc) { $iscc.Source } elseif (Test-Path "C:\Program Files (x86)\Inno Setup 6\ISCC.exe") { "C:\Program Files (x86)\Inno Setup 6\ISCC.exe" } else { $null }

if ($isccPath) {
    $issFile = Join-Path $DesktopRoot "installer\BeroLand.iss"
    Write-Host "Building Installer EXE via Inno Setup..." -ForegroundColor Cyan
    & $isccPath "/DMyAppVersion=$Version" $issFile
    Write-Host "Installer EXE created in: $OutRoot" -ForegroundColor Green
} else {
    Write-Host "Inno Setup (ISCC.exe) tidak ditemukan di lokal. Portable ZIP sudah siap; Installer EXE dapat dibangun otomatis lewat GitHub Actions atau setelah memasang JRSoftware.InnoSetup." -ForegroundColor Yellow
}
