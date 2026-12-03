@echo off
REM Levanta la rueda en modo desarrollo y la abre en el navegador
cd /d "%~dp0"
if not exist node_modules (
  echo Instalando dependencias...
  call npm install
)
call npm run dev -- --open
pause
