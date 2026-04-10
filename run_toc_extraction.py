#!/usr/bin/env python3
import os
import sys
import subprocess
import re
from pathlib import Path

# Install pdfplumber if needed
try:
    import pdfplumber
except ImportError:
    print("Installing pdfplumber...")
    subprocess.run([sys.executable, "-m", "pip", "install", "pdfplumber"], 
                   capture_output=True)
    import pdfplumber

PDF_DIR = Path(r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS")
OUTPUT = Path(r"D:\Projects\GlenVault\PHYSICS_TOC_EXTRACTION.txt")

pdfs = [
    "Energy Sources.pdf",
    "Energy Work and Transfers.pdf",
    "General Properties of Waves.pdf",
    "Kinetic Particle Model of Matter.pdf",
    "Light.pdf",
    "Mass, Weight And Density.pdf",
    "Moments.pdf",
    "Momentum.pdf",
    "Motion.pdf",
    "Physical Quantities & Measurement.pdf",
    "Pressure.pdf",
    "Radioactivity.pdf",
    "Simple Phenomena of Magnetism.pdf",
    "Sound.pdf",
    "Stars and The Universe.pdf",
    "The Nuclear Model of the Atom.pdf",
    "Thermal Properties and Temperature.pdf",
    "Transfer of Thermal Energy.pdf"
]

def get_toc(pdf_path):
    try:
        with pdfplumber.open(pdf_path) as pdf:
            text = "\n".join(
                page.extract_text() or "" 
                for page in pdf.pages[:10]
            )
            lines = text.split('\n')
            toc = []
            in_toc = False
            
            for line in lines:
                if re.search(r'\b(table\s+of\s+)?contents\b', line, re.I):
                    in_toc = True
                    continue
                
                if in_toc:
                    s = line.strip()
                    if not s or len(s) < 3:
                        if len(toc) > 2:
                            break
                        continue
                    if re.match(r'^\.+$|^\d+$', s):
                        continue
                    s = re.sub(r'\s+\.+\s*\d+\s*$', '', s)
                    s = re.sub(r'\s+\d+\s*$', '', s).strip()
                    if len(s) > 3 and not re.match(r'^\.{3,}', s):
                        toc.append(s)
            
            return toc
    except Exception as e:
        print(f"Error processing {pdf_path}: {e}")
        return None

print("Starting TOC extraction...")
print(f"PDF Directory: {PDF_DIR}")
print(f"Output File: {OUTPUT}")
print(f"Processing {len(pdfs)} PDFs...\n")

with open(OUTPUT, "w", encoding="utf-8") as f:
    f.write("=" * 100 + "\n")
    f.write("PHYSICS PDFS - TABLE OF CONTENTS EXTRACTION\n")
    f.write("=" * 100 + "\n\n")
    
    for i, pdf in enumerate(pdfs, 1):
        path = PDF_DIR / pdf
        print(f"[{i}/{len(pdfs)}] Processing: {pdf}")
        f.write(f"PDF: {pdf}\n")
        
        if path.exists():
            toc = get_toc(path)
            if toc:
                f.write("Subtopics:\n")
                for t in toc:
                    f.write(f"- {t}\n")
                print(f"  ✓ Found {len(toc)} subtopics")
            else:
                f.write("Subtopics: No table of contents found\n")
                print(f"  - No TOC found")
        else:
            f.write("Error: File not found\n")
            print(f"  ✗ File not found")
        
        f.write("\n")

print(f"\n✓ Extraction complete!")
print(f"Output saved to: {OUTPUT}")
