#!/usr/bin/env python3
import pdfplumber
import re

# Test with one PDF
pdf_path = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS\Light.pdf"

try:
    with pdfplumber.open(pdf_path) as pdf:
        print(f"Total pages: {len(pdf.pages)}\n")
        
        # Get text from first 5 pages
        for page_num in range(min(5, len(pdf.pages))):
            page = pdf.pages[page_num]
            text = page.extract_text()
            print(f"--- PAGE {page_num + 1} ---")
            if text:
                for line in text.split('\n')[:40]:
                    print(line)
            print()
except Exception as e:
    print(f"Error: {e}")
