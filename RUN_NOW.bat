@echo off
setlocal enabledelayedexpansion

REM Check if Python is available
for /f "tokens=*" %%i in ('where python 2^>nul') do (
    set "PYTHON_PATH=%%i"
)

if defined PYTHON_PATH (
    echo Found Python at: !PYTHON_PATH!
    "!PYTHON_PATH!" "%~dp0final_extraction.py"
) else (
    echo Python not found in PATH
    python "%~dp0final_extraction.py"
)

pause
