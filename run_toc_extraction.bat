@echo off
REM TOC Extraction Batch Script
REM This script extracts table of contents from Physics PDFs

cd /d "D:\Projects\GlenVault"

REM Check if Python is available
python --version >nul 2>&1
if errorlevel 1 (
    echo Python not found!
    exit /b 1
)

REM Run the extraction script
python toc_extractor_standalone.py

REM If successful, show the output file
if exist "PHYSICS_TOC_EXTRACTION.txt" (
    echo.
    echo Extraction completed successfully!
    echo Output file: PHYSICS_TOC_EXTRACTION.txt
    type "PHYSICS_TOC_EXTRACTION.txt"
) else (
    echo Error: Output file not created
    exit /b 1
)

pause
