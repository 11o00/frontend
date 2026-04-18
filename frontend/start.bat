@echo off
echo Starting MiTan Project...

set UNI_CLI_CONTEXT=%~dp0
set UNI_PLATFORM=h5
set UNI_INPUT_DIR=%~dp0src

npx vite --host 0.0.0.0 --port 8080

pause
