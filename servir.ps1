$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $root

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host ""
  Write-Host "Node.js nao encontrado. Abra o arquivo index.html diretamente." -ForegroundColor Yellow
  Write-Host "O site funciona offline; apenas a biblioteca de PDFs pode abrir em outra aba."
  Read-Host "Pressione Enter para sair"
  exit 1
}

$port = 4598
Write-Host ""
Write-Host "  PPR, sem misterio" -ForegroundColor Green
Write-Host "  Abrindo http://localhost:$port" -ForegroundColor Gray
Write-Host "  Mantenha esta janela aberta. Feche para parar o servidor." -ForegroundColor DarkGray
Write-Host ""

Start-Process powershell -ArgumentList "-NoProfile", "-Command", "Start-Sleep -Seconds 1; Start-Process 'http://localhost:$port/'"
node "$root\servir.mjs"
