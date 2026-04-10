#!/usr/bin/env python3
"""
Physics PDF Table of Contents Extractor
========================================

This script extracts Table of Contents from Physics PDFs and generates
a formatted output file.

Installation:
    pip install pdfplumber

Usage:
    python physics_toc_extractor.py

Output:
    PHYSICS_TOC_EXTRACTION.txt
"""

import sys
import re
from pathlib import Path
from typing import Optional, List

def check_pdfplumber():
    """Check if pdfplumber is installed, provide installation instructions if not."""
    try:
        import pdfplumber
        return pdfplumber
    except ImportError:
        print("ERROR: pdfplumber is not installed")
        print("\nInstall it with one of these commands:")
        print("  pip install pdfplumber")
        print("  python -m pip install pdfplumber")
        print("  python -m pip install --user pdfplumber")
        sys.exit(1)

def extract_toc_from_pdf(pdf_path: Path, pdfplumber) -> Optional[List[str]]:
    """
    Extract table of contents from a PDF file.
    
    Args:
        pdf_path: Path to the PDF file
        pdfplumber: The pdfplumber module
        
    Returns:
        List of subtopic titles, or None if extraction failed
    """
    try:
        with pdfplumber.open(str(pdf_path)) as pdf:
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
                        if len(toc_items) > 2:
                            break
                        continue
                    
                    # Skip lines that are just dots or numbers
                    if re.match(r'^\.+$|^\d+$', stripped):
                        continue
                    
                    # Remove page numbers and dots at the end
                    # Pattern: "... dots page_number"
                    cleaned = re.sub(r'\s+\.+\s*\d+\s*$', '', stripped)
                    # Pattern: "... page_number" (without dots)
                    cleaned = re.sub(r'\s+\d+\s*$', '', cleaned).strip()
                    
                    # Add if it's a valid subtopic
                    if len(cleaned) > 3 and not re.match(r'^\.{3,}', cleaned):
                        toc_items.append(cleaned)
            
            return toc_items if toc_items else None
            
    except Exception as e:
        print(f"    ERROR reading PDF: {str(e)}")
        return None

def main():
    """Main extraction routine."""
    
    # Check pdfplumber availability
    pdfplumber = check_pdfplumber()
    
    # Define paths and PDFs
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
    
    # Display header
    print("=" * 80)
    print("PHYSICS PDF TABLE OF CONTENTS EXTRACTION")
    print("=" * 80)
    print(f"PDF Directory: {PDF_DIR}")
    print(f"Output File:   {OUTPUT}")
    print(f"PDFs to process: {len(pdfs)}")
    print("=" * 80)
    print()
    
    # Verify PDF directory exists
    if not PDF_DIR.exists():
        print(f"ERROR: PDF directory not found: {PDF_DIR}")
        sys.exit(1)
    
    # Create output file
    try:
        with open(OUTPUT, "w", encoding="utf-8") as f:
            # Write header
            f.write("=" * 100 + "\n")
            f.write("PHYSICS PDFS - TABLE OF CONTENTS EXTRACTION\n")
            f.write("=" * 100 + "\n\n")
            
            # Process each PDF
            successful = 0
            failed = 0
            
            for i, pdf_name in enumerate(pdfs, 1):
                pdf_path = PDF_DIR / pdf_name
                print(f"[{i:2d}/{len(pdfs)}] {pdf_name:45s}", end=" ", flush=True)
                
                # Write to output file
                f.write(f"PDF: {pdf_name}\n")
                
                if not pdf_path.exists():
                    print("✗ NOT FOUND")
                    f.write("Error: File not found\n\n")
                    failed += 1
                    continue
                
                # Extract TOC
                toc = extract_toc_from_pdf(pdf_path, pdfplumber)
                
                if toc:
                    print(f"✓ ({len(toc)} topics)")
                    f.write("Subtopics:\n")
                    for item in toc:
                        f.write(f"- {item}\n")
                    successful += 1
                else:
                    print("- NO TOC")
                    f.write("Subtopics: No table of contents found\n")
                    failed += 1
                
                f.write("\n")
        
        # Display summary
        print()
        print("=" * 80)
        print(f"EXTRACTION COMPLETE")
        print(f"  Successfully processed: {successful}/{len(pdfs)}")
        print(f"  Failed/No TOC found:    {failed}/{len(pdfs)}")
        print(f"  Output file: {OUTPUT}")
        print("=" * 80)
        
        # Verify output file was created
        if OUTPUT.exists():
            file_size = OUTPUT.stat().st_size
            print(f"\n✓ Output file created successfully ({file_size} bytes)")
            return 0
        else:
            print("\n✗ ERROR: Output file was not created")
            return 1
            
    except IOError as e:
        print(f"\nERROR writing output file: {e}")
        return 1
    except Exception as e:
        print(f"\nUNEXPECTED ERROR: {e}")
        return 1

if __name__ == "__main__":
    sys.exit(main())
