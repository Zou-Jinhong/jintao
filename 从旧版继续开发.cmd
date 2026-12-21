@echo off
setlocal
chcp 65001 >nul
node "%~dp0tools\restore-version.cjs"
pause
