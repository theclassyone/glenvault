#!/usr/bin/env python3
"""
Physics PDF Text Extraction Script
Extracts text from 18 Physics PDF files and saves to organized output files
"""

import os
import sys
import subprocess
from pathlib import Path

# Ensure required libraries are installed
def ensure_libraries():
    """Install required libraries if not present"""
    libraries_to_check = {
        'pdfplumber': 'pdfplumber',
        'PyPDF2': 'PyPDF2',
        'pypdf': 'pypdf'
    }
    
    installed = []
    for import_name, package_name in libraries_to_check.items():
        try:
            __import__(import_name)
            installed.append(import_name)
            print(f"✓ {package_name} is available")
        except ImportError:
            print(f"✗ {package_name} not found, attempting to install...")
            try:
                subprocess.check_call([sys.executable, "-m", "pip", "install", package_name, "-q"])
                print(f"✓ {package_name} installed successfully")
                installed.append(import_name)
            except subprocess.CalledProcessError:
                print(f"✗ Failed to install {package_name}")
    
    return installed

# PDF paths and configuration
PDF_DIR = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
OUTPUT_DIR = r"D:\Projects\GlenVault\tmp_pdf_extracts"
COMBINED_OUTPUT = r"D:\Projects\GlenVault\physics_pdfs_extracted_text.txt"

REQUIRED_PDFS = [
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
        import pdfplumber
        with pdfplumber.open(pdf_path) as pdf:
            text = ""
            for page_num, page in enumerate(pdf.pages, 1):
                extracted = page.extract_text()
                if extracted:
                    text += f"--- Page {page_num} ---\n{extracted}\n"
            return text if text else ""
    except Exception as e:
        return f"[Error with pdfplumber: {str(e)}]"

def extract_with_pypdf2(pdf_path):
    """Extract text using PyPDF2"""
    try:
        from PyPDF2 import PdfReader
        reader = PdfReader(pdf_path)
        text = ""
        for page_num, page in enumerate(reader.pages, 1):
            extracted = page.extract_text()
            if extracted:
                text += f"--- Page {page_num} ---\n{extracted}\n"
        return text if text else ""
    except Exception as e:
        return f"[Error with PyPDF2: {str(e)}]"

def extract_with_pypdf(pdf_path):
    """Extract text using pypdf"""
    try:
        import pypdf
        reader = pypdf.PdfReader(pdf_path)
        text = ""
        for page_num, page in enumerate(reader.pages, 1):
            extracted = page.extract_text()
            if extracted:
                text += f"--- Page {page_num} ---\n{extracted}\n"
        return text if text else ""
    except Exception as e:
        return f"[Error with pypdf: {str(e)}]"

def extract_text(pdf_path):
    """Extract text from PDF using available library"""
    # Try pdfplumber first (best results)
    try:
        import pdfplumber
        return extract_with_pdfplumber(pdf_path)
    except ImportError:
        pass
    
    # Try PyPDF2
    try:
        from PyPDF2 import PdfReader
        return extract_with_pypdf2(pdf_path)
    except ImportError:
        pass
    
    # Try pypdf
    try:
        import pypdf
        return extract_with_pypdf(pdf_path)
    except ImportError:
        return "[Error: No PDF extraction library available]"

def main():
    print("=" * 80)
    print("PHYSICS PDF TEXT EXTRACTION")
    print("=" * 80)
    print()
    
    # Ensure output directories exist
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    
    # Check for required libraries
    print("Checking for PDF extraction libraries...")
    installed = ensure_libraries()
    
    if not installed:
        print("\nERROR: No PDF extraction libraries available!")
        print("Please install at least one: pip install pdfplumber PyPDF2 pypdf")
        sys.exit(1)
    
    print(f"Using: {', '.join(installed)}\n")
    
    # Extract text from PDFs
    print("Extracting text from PDFs...")
    print("-" * 80)
    
    results = {}
    combined_text = []
    
    for pdf_name in REQUIRED_PDFS:
        pdf_path = os.path.join(PDF_DIR, pdf_name)
        
        if not os.path.exists(pdf_path):
            print(f"✗ MISSING: {pdf_name}")
            results[pdf_name] = {"status": "MISSING", "chars": 0, "error": "File not found"}
            continue
        
        print(f"✓ Extracting: {pdf_name}...", end=" ")
        
        try:
            text = extract_text(pdf_path)
            
            if text.startswith("[Error"):
                print(f"ERROR")
                results[pdf_name] = {"status": "ERROR", "chars": 0, "error": text}
            else:
                char_count = len(text)
                print(f"OK ({char_count} characters)")
                results[pdf_name] = {"status": "SUCCESS", "chars": char_count, "text": text}
                
                # Save individual file
                txt_name = pdf_name.replace(".pdf", ".txt")
                txt_path = os.path.join(OUTPUT_DIR, txt_name)
                with open(txt_path, 'w', encoding='utf-8') as f:
                    f.write(f"Source: {pdf_name}\n")
                    f.write("=" * 80 + "\n\n")
                    f.write(text)
                
                # Add to combined output
                combined_text.append(f"\n{'=' * 80}\n")
                combined_text.append(f"FILE: {pdf_name}\n")
                combined_text.append(f"{'=' * 80}\n\n")
                combined_text.append(text)
        
        except Exception as e:
            print(f"ERROR - {str(e)}")
            results[pdf_name] = {"status": "ERROR", "chars": 0, "error": str(e)}
    
    # Write combined output file
    print("\nWriting combined output file...")
    with open(COMBINED_OUTPUT, 'w', encoding='utf-8') as f:
        f.write("=" * 80 + "\n")
        f.write("PHYSICS PDF TEXT EXTRACTION RESULTS\n")
        f.write("=" * 80 + "\n")
        f.write(f"Output Directory: {OUTPUT_DIR}\n")
        f.write(f"Total Files Processed: {len(REQUIRED_PDFS)}\n")
        f.write("=" * 80 + "\n")
        f.writelines(combined_text)
    
    # Print summary
    print("\n" + "=" * 80)
    print("EXTRACTION SUMMARY")
    print("=" * 80)
    
    successful = 0
    failed = 0
    missing = 0
    total_chars = 0
    
    for pdf_name in REQUIRED_PDFS:
        result = results[pdf_name]
        status = result["status"]
        
        if status == "SUCCESS":
            successful += 1
            total_chars += result["chars"]
            print(f"✓ {pdf_name:<50} {result['chars']:>10,} chars")
        elif status == "MISSING":
            missing += 1
            print(f"✗ {pdf_name:<50} MISSING")
        else:
            failed += 1
            print(f"✗ {pdf_name:<50} ERROR")
    
    print("-" * 80)
    print(f"Successfully extracted:  {successful}/{len(REQUIRED_PDFS)}")
    print(f"Failed extractions:      {failed}/{len(REQUIRED_PDFS)}")
    print(f"Missing files:           {missing}/{len(REQUIRED_PDFS)}")
    print(f"Total characters saved:  {total_chars:,}")
    print(f"\nResults saved to:")
    print(f"  - Individual files: {OUTPUT_DIR}")
    print(f"  - Combined file:    {COMBINED_OUTPUT}")
    print("=" * 80)

if __name__ == "__main__":
    main()
