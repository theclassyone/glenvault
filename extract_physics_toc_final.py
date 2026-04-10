#!/usr/bin/env python3
"""Extract Table of Contents from Physics PDFs"""

import os
import sys
import subprocess
import re

# Ensure pdfplumber is installed
try:
    import pdfplumber
except ImportError:
    print("Installing pdfplumber...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber", "-q"])
    import pdfplumber

PDF_DIR = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
OUTPUT_FILE = r"D:\Projects\GlenVault\PHYSICS_TOC_EXTRACTION.txt"

# All 18 target PDFs
pdf_targets = [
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

def extract_toc(pdf_path):
    """Extract table of contents from first 10 pages of PDF"""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            full_text = ""
            num_pages = min(10, len(pdf.pages))
            for page_num in range(num_pages):
                page = pdf.pages[page_num]
                text = page.extract_text()
                if text:
                    full_text += text + "\n"
            return full_text
    except Exception as e:
        return f"ERROR: {str(e)}"

def parse_toc_section(text):
    """Parse TOC text to extract subtopic titles"""
    lines = text.split('\n')
    subtopics = []
    in_toc = False
    found_contents = False
    
    for i, line in enumerate(lines):
        # Look for Contents or Table of Contents
        if re.search(r'\b(contents?|table\s+of\s+contents)\b', line, re.IGNORECASE):
            in_toc = True
            found_contents = True
            continue
        
        if in_toc:
            stripped = line.strip()
            
            # End TOC at blank lines after we have some content
            if not stripped:
                if len(subtopics) > 2:
                    break
                continue
            
            # Skip lines that are just dots or numbers
            if re.match(r'^\.+$', stripped) or re.match(r'^\d+\s*$', stripped):
                continue
            
            # Remove trailing page numbers and dots
            # Handle patterns like "Topic........5" or "Topic 5" or "Topic......."
            cleaned = re.sub(r'\s+\.+\s*\d+\s*$', '', stripped)  # Remove ...5
            cleaned = re.sub(r'\s+\d+\s*$', '', cleaned)  # Remove trailing number
            cleaned = re.sub(r'\s+\.+\s*$', '', cleaned)  # Remove trailing dots
            cleaned = cleaned.strip()
            
            # Add if valid (not too short, not just dots)
            if len(cleaned) > 3 and not re.match(r'^\.{3,}', cleaned):
                subtopics.append(cleaned)
    
    return subtopics if found_contents else []

print("Extracting Table of Contents from Physics PDFs...\n")
results = {}

for pdf_name in pdf_targets:
    pdf_path = os.path.join(PDF_DIR, pdf_name)
    
    if not os.path.exists(pdf_path):
        print(f"  ✗ {pdf_name} - FILE NOT FOUND")
        results[pdf_name] = None
        continue
    
    print(f"  Processing: {pdf_name}...", end=" ", flush=True)
    
    try:
        toc_text = extract_toc(pdf_path)
        subtopics = parse_toc_section(toc_text)
        results[pdf_name] = subtopics
        
        if subtopics:
            print(f"✓ ({len(subtopics)} topics found)")
        else:
            print("✗ (no TOC found)")
    except Exception as e:
        print(f"✗ ERROR: {e}")
        results[pdf_name] = None

print(f"\nWriting results to {OUTPUT_FILE}...")

# Write formatted output
with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
    f.write("=" * 100 + "\n")
    f.write("PHYSICS PDFS - TABLE OF CONTENTS EXTRACTION\n")
    f.write("=" * 100 + "\n\n")
    
    for pdf_name in pdf_targets:
        subtopics = results.get(pdf_name)
        
        f.write(f"PDF: {pdf_name}\n")
        
        if subtopics is None:
            f.write("Subtopics: Error or file not found\n\n")
        elif subtopics:
            f.write("Subtopics:\n")
            for topic in subtopics:
                f.write(f"- {topic}\n")
            f.write("\n")
        else:
            f.write("Subtopics: No table of contents found in first 10 pages\n\n")

print(f"\n✓ Extraction complete! Results saved to:\n   {OUTPUT_FILE}")

# Summary
success_count = sum(1 for v in results.values() if v is not None and v)
print(f"\n Summary: {success_count}/{len(pdf_targets)} PDFs had TOC extracted successfully")
