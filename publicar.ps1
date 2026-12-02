$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

git add -A
git diff --cached --quiet
if ($LASTEXITCODE -eq 0) {
  Write-Host "Nada novo para publicar." -ForegroundColor Yellow
  exit 0
}

$msg = if ($args.Count -gt 0) { $args -join " " } else { "Atualiza o caderno de PPR" }
git commit -m $msg
git push origin main

Write-Host ""
Write-Host "Publicado. O GitHub Pages atualiza em alguns instantes:" -ForegroundColor Green
Write-Host "https://mdudanasci.github.io/ppr-sem-misterio/" -ForegroundColor Cyan
