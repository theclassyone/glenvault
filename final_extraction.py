#!/usr/bin/env python3
"""
PDF Subtopic Extraction - Uses pdfplumber preferentially
"""
import os
import sys
import subprocess

# Try pdfplumber first, it's more reliable
try:
    import pdfplumber
    USE_PDF = 'pdfplumber'
except ImportError:
    try:
        from PyPDF2 import PdfReader
        USE_PDF = 'PyPDF2'
    except ImportError:
        print("Installing pdfplumber...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "pdfplumber"])
        import pdfplumber
        USE_PDF = 'pdfplumber'

import re
from pathlib import Path

def get_text_from_pdf(pdf_path, max_pages=15):
    """Extract text from first N pages"""
    try:
        if USE_PDF == 'pdfplumber':
            with pdfplumber.open(pdf_path) as pdf:
                text = ""
                for i in range(min(max_pages, len(pdf.pages))):
                    page = pdf.pages[i]
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
                return text
        else:
            from PyPDF2 import PdfReader
            with open(pdf_path, 'rb') as f:
                reader = PdfReader(f)
                text = ""
                for i in range(min(max_pages, len(reader.pages))):
                    page = reader.pages[i]
                    text += page.extract_text() + "\n"
                return text
    except Exception as e:
        print(f"      Error: {str(e)[:40]}")
        return ""

def extract_toc_items(text):
    """Extract table of contents items"""
    lines = text.split('\n')
    items = []
    in_toc = False
    
    for line in lines:
        # Detect TOC start
        if re.search(r'contents|CONTENTS|Contents', line):
            in_toc = True
            continue
        
        if not in_toc:
            continue
        
        # Stop at end of TOC
        if re.search(r'^\s*$', line) and items:
            continue
        if re.search(r'Introduction|Chapter 1|Chapter One', line) and items:
            break
        
        # Clean up line
        clean = line.strip()
        if not clean or len(clean) < 2:
            continue
        
        # Remove page numbers
        clean = re.sub(r'\s+\d+\s*$', '', clean)
        clean = re.sub(r'\s+\.\s+\d+\s*$', '', clean)
        
        # Remove bullets
        clean = re.sub(r'^[\d\.\-\•*\s]+', '', clean)
        clean = re.sub(r'[\.\-\•*\s]+$', '', clean)
        clean = clean.strip()
        
        if clean and len(clean) > 2 and clean not in items:
            clean = re.sub(r'\s+', ' ', clean)
            items.append(clean)
    
    return items

print("Starting PDF extraction...\n")

base = Path(r"D:\Projects\GlenVault\pdfstoconvertintonotes")

# Physics
print("PHYSICS PDFS (24 files):\n")
physics_path = base / "PHYSICS"
physics_files = sorted([f for f in os.listdir(physics_path) if f.endswith('.pdf')])

output_lines = ["PHYSICS PDFS (24 files):\n"]
all_topics = set()

for pdf_file in physics_files:
    text = get_text_from_pdf(str(physics_path / pdf_file))
    items = extract_toc_items(text)
    
    print(f"{pdf_file}")
    output_lines.append(f"PDF: {pdf_file}")
    output_lines.append("Subtopics:")
    
    if items:
        for item in items:
            print(f"  - {item}")
            output_lines.append(f"  - {item}")
            all_topics.add(item)
    else:
        print("  [No contents found]")
        output_lines.append("  [No contents found]")
    
    output_lines.append("")

# Chemistry
print("\n\nCHEMISTRY PDFS (28 files):\n")
chemistry_path = base / "CHEMISTRY"
chemistry_files = sorted([f for f in os.listdir(chemistry_path) if f.endswith('.pdf')])

output_lines.append("\nCHEMISTRY PDFS (28 files):\n")

for pdf_file in chemistry_files:
    text = get_text_from_pdf(str(chemistry_path / pdf_file))
    items = extract_toc_items(text)
    
    print(f"{pdf_file}")
    output_lines.append(f"PDF: {pdf_file}")
    output_lines.append("Subtopics:")
    
    if items:
        for item in items:
            print(f"  - {item}")
            output_lines.append(f"  - {item}")
            all_topics.add(item)
    else:
        print("  [No contents found]")
        output_lines.append("  [No contents found]")
    
    output_lines.append("")

# Summary
output_lines.append("\nSUMMARY:")
output_lines.append(f"- Total Physics PDFs processed: 24")
output_lines.append(f"- Total Chemistry PDFs processed: 28")
output_lines.append(f"- Total unique subtopics extracted: {len(all_topics)}")

final_output = '\n'.join(output_lines)
print("\n\n" + final_output)

# Save
with open(base / "SUBTOPICS_FINAL.txt", 'w') as f:
    f.write(final_output)
