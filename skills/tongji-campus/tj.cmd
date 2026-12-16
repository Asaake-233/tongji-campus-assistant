@echo off
setlocal
if "%TONGJI_ONLINE_HOME%"=="" set "TONGJI_ONLINE_HOME=%USERPROFILE%\.dsh\state\tongji-online"
if "%TONGJI_ONLINE_CHROME_SANDBOX%"=="" set "TONGJI_ONLINE_CHROME_SANDBOX=0"
node "%~dp0scripts\run.mjs" %*
