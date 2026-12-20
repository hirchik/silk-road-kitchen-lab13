@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -Command "$node = (Get-Command node.exe -ErrorAction SilentlyContinue).Source; if (!$node) { $node = Get-AppxPackage 'OpenAI.CodexPrimaryRuntime*' | Sort-Object Version -Descending | ForEach-Object { Join-Path $_.InstallLocation 'dependencies\node\bin\node.exe' } | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1 }; if (!$node) { Write-Host 'Please install Node.js 24 LTS.'; exit 1 }; & $node preview.cjs --open; exit $LASTEXITCODE"
if errorlevel 1 pause
