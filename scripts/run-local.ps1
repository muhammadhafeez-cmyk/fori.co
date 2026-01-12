Set-Location -Path (Split-Path -Parent $MyInvocation.MyCommand.Definition)
Set-Location .. 
Write-Host "Installing dependencies..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
  Write-Host "npm install failed." -ForegroundColor Red
  exit $LASTEXITCODE
}
Write-Host "Starting dev server..." -ForegroundColor Cyan
npm start
