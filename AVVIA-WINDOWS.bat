@echo off
setlocal
cd /d "%~dp0"
title Convertitore Universale - Avvio
where node >nul 2>nul
if errorlevel 1 (
  echo ERRORE: Node.js non e' installato.
  echo Installa Node.js 20 o superiore da https://nodejs.org/ e riapri questo file.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Prima installazione delle dipendenze...
  call npm install
  if errorlevel 1 (
    echo ERRORE durante npm install. Controlla la connessione e riprova.
    pause
    exit /b 1
  )
)
start "Convertitore Universale - API" cmd /k "cd /d "%~dp0" && npm run server"
timeout /t 2 /nobreak >nul
start "Convertitore Universale - Web" cmd /k "cd /d "%~dp0" && npm run dev"
timeout /t 4 /nobreak >nul
start "" http://localhost:5173
echo.
echo Applicazione in avvio. Non chiudere le due finestre del terminale.
echo Indirizzo: http://localhost:5173
echo Per arrestare l'app, chiudi entrambe le finestre.
pause
