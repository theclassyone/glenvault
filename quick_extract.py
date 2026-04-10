#!/usr/bin/env python3
import os
import sys
import subprocess

# Ensure pdfplumber is installed
try:
    import pdfplumber
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber", "-q"])
    import pdfplumber

PDF_DIR = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
OUTPUT_FILE = r"D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt"

# Target PDFs
targets = ["Light.pdf", "Motion.pdf", "Sound.pdf", "Energy Work and Transfers.pdf"]

def get_text(pdf_name):
    path = os.path.join(PDF_DIR, pdf_name)
    if not os.path.exists(path):
        return None
    
    with pdfplumber.open(path) as pdf:
        text = ""
        for page in pdf.pages:
            t = page.extract_text()
            if t:
                text += t + "\n\n"
        return text

print("Extracting PDFs...")
results = {}

for pdf_name in targets:
    print(f"  {pdf_name}...", end=" ", flush=True)
    text = get_text(pdf_name)
    if text:
        results[pdf_name] = text
        print(f"OK ({len(text)} chars)")
    else:
        print("FAILED")

print(f"\nWriting to {OUTPUT_FILE}...")
with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
    f.write("=" * 100 + "\n")
    f.write("PHYSICS PDF STRUCTURE ANALYSIS\n")
    f.write("=" * 100 + "\n\n")
    
    for pdf_name in targets:
        if pdf_name in results:
            f.write(f"\n{'=' * 100}\n")
            f.write(f"PDF: {pdf_name}\n")
            f.write(f"{'=' * 100}\n\n")
            f.write(results[pdf_name])
        else:
            f.write(f"\n{pdf_name}: FAILED TO EXTRACT\n")

print(f"Done! Results in {OUTPUT_FILE}")
