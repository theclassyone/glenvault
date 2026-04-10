@echo off
REM Physics PDF TOC Extraction Runner
REM This batch file installs dependencies and extracts TOCs from Physics PDFs

echo.
echo ============================================
echo Physics PDF TOC Extraction Tool
echo ============================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python from https://www.python.org
    pause
    exit /b 1
)

echo Python found. Checking dependencies...
echo.

REM Install pdfplumber if not already installed
python -m pip install pdfplumber -q
if errorlevel 1 (
    echo WARNING: Could not install pdfplumber via pip
    echo Attempting alternative installation method...
    python -m pip install --user pdfplumber -q
)

echo.
echo Running extraction script...
echo.

REM Change to project directory
cd /d D:\Projects\GlenVault

REM Run the extraction script
python direct_toc_extractor.py

if errorlevel 1 (
    echo.
    echo ERROR: Extraction failed
    pause
    exit /b 1
)

echo.
echo ============================================
echo Extraction completed successfully!
echo Output file: D:\Projects\GlenVault\PHYSICS_TOC_EXTRACTION.txt
echo ============================================
echo.

pause
