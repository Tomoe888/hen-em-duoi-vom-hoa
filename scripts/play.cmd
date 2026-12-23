@echo off
setlocal
rem Run the local server in VS Code's Node runtime, without debugger injection.
set "NODE_OPTIONS="
set "ELECTRON_RUN_AS_NODE=1"
"%GAME_CODE_EXE%" "%~dp0dev.mjs"
exit /b %errorlevel%
