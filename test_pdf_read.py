#!/usr/bin/env python3
"""Quick test - extract TOC from one PDF"""

import os
import sys
import subprocess
import re

# Ensure pdfplumber is installed
try:
    import pdfplumber
    print("pdfplumber already installed")
except ImportError:
    print("Installing pdfplumber...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber"])
    import pdfplumber
    print("pdfplumber installed successfully")

PDF_PATH = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS\Light.pdf"

print(f"\nOpening: {PDF_PATH}")

try:
    with pdfplumber.open(PDF_PATH) as pdf:
        print(f"Total pages: {len(pdf.pages)}")
        
        # Extract first 5 pages
        print("\nExtracting first 5 pages...\n")
        for page_num in range(min(5, len(pdf.pages))):
            page = pdf.pages[page_num]
            text = page.extract_text()
            print(f"--- PAGE {page_num + 1} ---")
            if text:
                lines = text.split('\n')[:30]  # First 30 lines only
                for line in lines:
                    print(line)
            print()

except Exception as e:
    print(f"ERROR: {e}")
    import traceback
    traceback.print_exc()

print("Test complete.")
