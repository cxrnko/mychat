@echo off
setlocal
if not exist "Veyra-Setup.exe.part00" goto missing
if not exist "Veyra-Setup.exe.part01" goto missing
if not exist "Veyra-Setup.exe.part02" goto missing
copy /b "Veyra-Setup.exe.part00"+"Veyra-Setup.exe.part01"+"Veyra-Setup.exe.part02" "Veyra-Setup.exe" >nul
for %%A in ("Veyra-Setup.exe") do set size=%%~zA
if not "%size%"=="128896234" (
  echo The installer size is incorrect: %size%
  pause
  exit /b 1
)
echo Veyra-Setup.exe is ready. You can run it now.
pause
exit /b 0
:missing
echo Download all three Veyra-Setup.exe.part files first.
pause
