#!/usr/bin/env python3
"""
Quick Setup Checker and Automatic PDF Extraction
This script verifies your environment and extracts physics PDFs
"""

import os
import sys
import subprocess
from pathlib import Path

def print_header(title):
    print("\n" + "=" * 80)
    print(title.center(80))
    print("=" * 80)

def check_python():
    """Check Python version"""
    print_header("PYTHON ENVIRONMENT CHECK")
    print(f"Python Executable: {sys.executable}")
    print(f"Python Version: {sys.version}")
    print(f"Platform: {sys.platform}")
    return True

def check_directories():
    """Check if required directories exist"""
    print_header("DIRECTORY CHECK")
    
    pdf_dir = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
    output_dir = r"D:\Projects\GlenVault\tmp_pdf_extracts"
    
    # Check PDF directory
    if os.path.isdir(pdf_dir):
        pdf_count = len([f for f in os.listdir(pdf_dir) if f.endswith('.pdf')])
        print(f"✓ PDF Directory: {pdf_dir}")
        print(f"  Found {pdf_count} PDF files")
        
        # List PDFs
        pdfs = sorted([f for f in os.listdir(pdf_dir) if f.endswith('.pdf')])
        for i, pdf in enumerate(pdfs[:5], 1):
            print(f"    {i}. {pdf}")
        if len(pdfs) > 5:
            print(f"    ... and {len(pdfs) - 5} more")
    else:
        print(f"✗ PDF Directory NOT FOUND: {pdf_dir}")
        return False
    
    # Check/Create output directory
    if not os.path.isdir(output_dir):
        try:
            os.makedirs(output_dir, exist_ok=True)
            print(f"✓ Created output directory: {output_dir}")
        except Exception as e:
            print(f"✗ Could not create output directory: {e}")
            return False
    else:
        print(f"✓ Output directory exists: {output_dir}")
    
    return True

def check_pdf_libraries():
    """Check and install PDF libraries"""
    print_header("PDF LIBRARY CHECK")
    
    libraries = {
        'pdfplumber': 'pdfplumber',
        'PyPDF2': 'PyPDF2',
        'pypdf': 'pypdf'
    }
    
    available = []
    
    for import_name, package_name in libraries.items():
        try:
            __import__(import_name)
            print(f"✓ {package_name:20} INSTALLED")
            available.append(import_name)
        except ImportError:
            print(f"✗ {package_name:20} Not found")
            print(f"  Installing {package_name}...")
            try:
                subprocess.check_call(
                    [sys.executable, "-m", "pip", "install", package_name, "-q"],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL
                )
                print(f"  ✓ {package_name} installed successfully")
                available.append(import_name)
            except Exception as e:
                print(f"  ✗ Could not install {package_name}: {e}")
    
    if not available:
        print("\n⚠ WARNING: No PDF libraries available!")
        print("Please manually install: pip install pdfplumber")
        return False
    
    print(f"\n✓ {len(available)} PDF library/libraries available: {', '.join(available)}")
    return True

def extract_pdfs():
    """Run the actual PDF extraction"""
    print_header("RUNNING PDF EXTRACTION")
    
    # Import and run the extraction
    sys.path.insert(0, r"D:\Projects\GlenVault")
    
    try:
        # Try importing the enhanced version
        from extract_physics_pdfs_v2 import (
            REQUIRED_PDFS, PDF_DIR, OUTPUT_DIR, COMBINED_OUTPUT,
            extract_text
        )
    except ImportError:
        try:
            # Fallback to original version
            from extract_physics_pdfs import (
                REQUIRED_PDFS, PDF_DIR, OUTPUT_DIR, COMBINED_OUTPUT,
                extract_fn as extract_text
            )
        except ImportError as e:
            print(f"✗ Could not import extraction module: {e}")
            return False
    
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    results = {}
    combined = []
    successful = 0
    failed = 0
    
    print(f"\nExtracting {len(REQUIRED_PDFS)} PDF files...\n")
    
    for pdf_name in REQUIRED_PDFS:
        pdf_path = os.path.join(PDF_DIR, pdf_name)
        
        if not os.path.exists(pdf_path):
            print(f"✗ {pdf_name:<50} [NOT FOUND]")
            continue
        
        try:
            print(f"  Processing: {pdf_name:<45}", end=" ", flush=True)
            text = extract_text(pdf_path)
            
            if isinstance(text, str) and not text.startswith("Error"):
                char_count = len(text)
                print(f"✓ ({char_count:,} chars)")
                results[pdf_name] = (True, char_count)
                successful += 1
                
                # Save individual file
                txt_name = pdf_name.replace(".pdf", ".txt")
                txt_path = os.path.join(OUTPUT_DIR, txt_name)
                with open(txt_path, 'w', encoding='utf-8') as f:
                    f.write(f"Source: {pdf_name}\n")
                    f.write("=" * 80 + "\n\n")
                    f.write(text)
                
                # Add to combined
                combined.append(f"\n{'=' * 80}\n")
                combined.append(f"FILE: {pdf_name}\n")
                combined.append(f"{'=' * 80}\n\n")
                combined.append(text)
            else:
                print(f"✗ (Extraction failed)")
                results[pdf_name] = (False, 0)
                failed += 1
        
        except Exception as e:
            print(f"✗ (Error: {str(e)[:30]}...)")
            results[pdf_name] = (False, 0)
            failed += 1
    
    # Save combined output
    try:
        with open(COMBINED_OUTPUT, 'w', encoding='utf-8') as f:
            f.write("=" * 80 + "\n")
            f.write("PHYSICS PDF TEXT EXTRACTION RESULTS\n")
            f.write("=" * 80 + "\n")
            f.writelines(combined)
        print(f"\n✓ Combined output saved to: {COMBINED_OUTPUT}")
    except Exception as e:
        print(f"\n✗ Could not save combined output: {e}")
    
    # Print summary
    print_header("EXTRACTION SUMMARY")
    print(f"Successfully extracted: {successful}/{len(REQUIRED_PDFS)}")
    print(f"Failed extractions:     {failed}/{len(REQUIRED_PDFS)}")
    print(f"\nOutput files:")
    print(f"  - Individual files: {OUTPUT_DIR}")
    print(f"  - Combined file:    {COMBINED_OUTPUT}")
    
    return successful > 0

def main():
    print_header("PHYSICS PDF EXTRACTION UTILITY")
    print("Version 2.0 - Automated Setup and Extraction")
    
    # Run checks
    check_python()
    
    if not check_directories():
        print("\n✗ Directory check failed!")
        input("Press Enter to exit...")
        return False
    
    if not check_pdf_libraries():
        print("\n⚠ PDF library check found issues")
        print("Attempting to install missing libraries...")
    
    # Run extraction
    if extract_pdfs():
        print_header("SUCCESS")
        print("✓ PDF extraction completed successfully!")
        print("\nYou can now:")
        print("  1. View extracted text in physics_pdfs_extracted_text.txt")
        print("  2. Process individual topic files from tmp_pdf_extracts/")
        print("  3. Use the text for creating notes or study materials")
    else:
        print_header("EXTRACTION FAILED")
        print("✗ PDF extraction did not complete successfully")
        print("\nTroubleshooting:")
        print("  1. Check that PDFs exist in the PHYSICS folder")
        print("  2. Ensure at least one PDF library is installed")
        print("  3. Check available disk space")
    
    input("\nPress Enter to exit...")

if __name__ == "__main__":
    main()
