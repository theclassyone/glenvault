#!/usr/bin/env python3
"""
Direct Physics PDF Text Extraction
Extracts text from 18 Physics PDFs and saves to organized output
"""

import os
import sys
from pathlib import Path

# Try multiple PDF libraries
pdf_library = None

try:
    import pdfplumber
    pdf_library = 'pdfplumber'
except ImportError:
    pass

if not pdf_library:
    try:
        from PyPDF2 import PdfReader
        pdf_library = 'PyPDF2'
    except ImportError:
        pass

if not pdf_library:
    try:
        import pypdf
        pdf_library = 'pypdf'
    except ImportError:
        pass

if not pdf_library:
    print("ERROR: No PDF library found!")
    print("Installing pdfplumber...")
    os.system("pip install pdfplumber")
    import pdfplumber
    pdf_library = 'pdfplumber'

print(f"Using PDF library: {pdf_library}\n")

# Configuration
PDF_DIR = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
OUTPUT_FILE = r"D:\Projects\GlenVault\physics_pdfs_text_extracted.txt"

# List of 18 Physics PDFs
PHYSICS_PDFS = [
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
    "Transfer of Thermal Energy.pdf",
]

def extract_with_pdfplumber(pdf_path):
    """Extract text using pdfplumber"""
    try:
        text_content = ""
        with pdfplumber.open(pdf_path) as pdf:
            for page_num, page in enumerate(pdf.pages, 1):
                extracted = page.extract_text()
                if extracted:
                    text_content += extracted + "\n"
        return text_content
    except Exception as e:
        return f"[ERROR: {str(e)}]"

def extract_with_pypdf2(pdf_path):
    """Extract text using PyPDF2"""
    try:
        from PyPDF2 import PdfReader
        reader = PdfReader(pdf_path)
        text_content = ""
        for page in reader.pages:
            extracted = page.extract_text()
            if extracted:
                text_content += extracted + "\n"
        return text_content
    except Exception as e:
        return f"[ERROR: {str(e)}]"

def extract_with_pypdf(pdf_path):
    """Extract text using pypdf"""
    try:
        import pypdf
        reader = pypdf.PdfReader(pdf_path)
        text_content = ""
        for page in reader.pages:
            extracted = page.extract_text()
            if extracted:
                text_content += extracted + "\n"
        return text_content
    except Exception as e:
        return f"[ERROR: {str(e)}]"

# Select extraction function based on available library
if pdf_library == 'pdfplumber':
    extract_func = extract_with_pdfplumber
elif pdf_library == 'PyPDF2':
    extract_func = extract_with_pypdf2
elif pdf_library == 'pypdf':
    extract_func = extract_with_pypdf
else:
    print("ERROR: Unknown PDF library")
    sys.exit(1)

# Extract text from all PDFs
results = {}
successful = 0
failed = 0

print("=" * 80)
print("EXTRACTING TEXT FROM PHYSICS PDFS")
print("=" * 80)

for i, pdf_name in enumerate(PHYSICS_PDFS, 1):
    pdf_path = os.path.join(PDF_DIR, pdf_name)
    print(f"\n[{i}/18] Extracting: {pdf_name}...", end=" ")
    
    if not os.path.exists(pdf_path):
        print("❌ FILE NOT FOUND")
        results[pdf_name] = "[FILE NOT FOUND]"
        failed += 1
    else:
        try:
            text = extract_func(pdf_path)
            results[pdf_name] = text
            char_count = len(text)
            print(f"✓ ({char_count} characters)")
            successful += 1
        except Exception as e:
            print(f"❌ ERROR: {str(e)}")
            results[pdf_name] = f"[ERROR: {str(e)}]"
            failed += 1

# Write combined output
print(f"\nWriting results to: {OUTPUT_FILE}")
with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
    f.write("=" * 80 + "\n")
    f.write("PHYSICS IGCSE PDF TEXT EXTRACTION\n")
    f.write("=" * 80 + "\n")
    f.write(f"Extraction Tool: {pdf_library}\n")
    f.write(f"Total PDFs: {len(PHYSICS_PDFS)}\n")
    f.write(f"Successful: {successful}\n")
    f.write(f"Failed: {failed}\n")
    f.write("=" * 80 + "\n\n")
    
    for pdf_name in PHYSICS_PDFS:
        text = results[pdf_name]
        f.write("\n")
        f.write("=" * 80 + "\n")
        f.write(f"📄 FILENAME: {pdf_name}\n")
        f.write("=" * 80 + "\n\n")
        f.write(text)
        f.write("\n\n")

# Print summary
print("\n" + "=" * 80)
print("EXTRACTION SUMMARY")
print("=" * 80)
print(f"\nSuccessfully extracted: {successful}/{len(PHYSICS_PDFS)}")
print(f"Failed: {failed}/{len(PHYSICS_PDFS)}")
print(f"\nOutput file: {OUTPUT_FILE}")
print(f"File size: {os.path.getsize(OUTPUT_FILE) / 1024 / 1024:.2f} MB")

print("\n" + "-" * 80)
print("DETAILED STATUS:")
print("-" * 80)
for pdf_name in PHYSICS_PDFS:
    text = results[pdf_name]
    if "[FILE NOT FOUND]" in text:
        status = "❌ MISSING"
    elif "[ERROR:" in text:
        status = "❌ ERROR"
    else:
        char_count = len(text)
        status = f"✓ {char_count} chars"
    print(f"{pdf_name:<50} {status}")

print("\n✅ EXTRACTION COMPLETE!")
