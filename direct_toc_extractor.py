#!/usr/bin/env python3
"""
Direct TOC Extraction - No subprocess calls
Extracts TOCs from Physics PDFs and creates formatted output
"""

import re
import sys
from pathlib import Path

# Try to import pdfplumber, provide guidance if not installed
try:
    import pdfplumber
except ImportError:
    print("ERROR: pdfplumber is not installed.")
    print("Please install it with: pip install pdfplumber")
    print("Or: python -m pip install pdfplumber")
    sys.exit(1)

PDF_DIR = Path(r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS")
OUTPUT = Path(r"D:\Projects\GlenVault\PHYSICS_TOC_EXTRACTION.txt")

# List of Physics PDFs to process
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

def extract_toc_from_pdf(pdf_path):
    """
    Extract table of contents from a PDF file.
    Returns a list of subtopic titles.
    """
    try:
        with pdfplumber.open(pdf_path) as pdf:
            # Extract text from first 10 pages
            text = "\n".join(
                page.extract_text() or "" 
                for page in pdf.pages[:10]
            )
            
            lines = text.split('\n')
            toc_items = []
            in_toc = False
            
            # Find the TOC section
            for line in lines:
                # Look for "Contents" or "Table of Contents"
                if re.search(r'\b(table\s+of\s+)?contents\b', line, re.I):
                    in_toc = True
                    continue
                
                if in_toc:
                    stripped = line.strip()
                    
                    # Empty lines or very short lines might mark end of TOC
                    if not stripped or len(stripped) < 3:
                        if len(toc_items) > 2:  # If we have enough items, we've found the TOC
                            break
                        continue
                    
                    # Skip lines that are just dots or numbers
                    if re.match(r'^\.+$|^\d+$', stripped):
                        continue
                    
                    # Remove page numbers and dots
                    cleaned = re.sub(r'\s+\.+\s*\d+\s*$', '', stripped)
                    cleaned = re.sub(r'\s+\d+\s*$', '', cleaned).strip()
                    
                    # Add if it's a valid subtopic (min 3 chars, not just dots)
                    if len(cleaned) > 3 and not re.match(r'^\.{3,}', cleaned):
                        toc_items.append(cleaned)
            
            return toc_items if toc_items else None
            
    except Exception as e:
        print(f"  ERROR: {str(e)}")
        return None

def main():
    """Main extraction routine"""
    print("=" * 80)
    print("PHYSICS PDF TABLE OF CONTENTS EXTRACTION")
    print("=" * 80)
    print(f"PDF Directory: {PDF_DIR}")
    print(f"Output File: {OUTPUT}")
    print(f"PDFs to process: {len(pdfs)}")
    print("=" * 80)
    print()
    
    # Create output file
    with open(OUTPUT, "w", encoding="utf-8") as f:
        f.write("=" * 100 + "\n")
        f.write("PHYSICS PDFS - TABLE OF CONTENTS EXTRACTION\n")
        f.write("Extracted: " + str(Path.cwd()) + "\n")
        f.write("=" * 100 + "\n\n")
        
        # Process each PDF
        for i, pdf_name in enumerate(pdfs, 1):
            pdf_path = PDF_DIR / pdf_name
            print(f"[{i:2d}/{len(pdfs)}] Processing: {pdf_name}")
            
            # Write to output file
            f.write(f"PDF: {pdf_name}\n")
            
            if not pdf_path.exists():
                print(f"         ✗ FILE NOT FOUND")
                f.write(f"Error: File not found\n\n")
                continue
            
            # Extract TOC
            toc = extract_toc_from_pdf(pdf_path)
            
            if toc:
                print(f"         ✓ Found {len(toc)} subtopics")
                f.write("Subtopics:\n")
                for item in toc:
                    f.write(f"- {item}\n")
            else:
                print(f"         - No TOC found or extraction failed")
                f.write("Subtopics: No table of contents found\n")
            
            f.write("\n")
    
    print()
    print("=" * 80)
    print(f"✓ EXTRACTION COMPLETE")
    print(f"  Output saved to: {OUTPUT}")
    print("=" * 80)

if __name__ == "__main__":
    main()
