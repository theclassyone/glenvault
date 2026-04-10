#!/usr/bin/env python3
"""
Combined PDF Extraction Runner with Validation
Executes extract_pdfs.py and verifies output
"""

import os
import sys
import subprocess

def main():
    print("="*80)
    print("PDF EXTRACTION SCRIPT RUNNER")
    print("="*80)
    
    # Step 1: Check Python environment
    print(f"\n[1/5] Python Environment Check")
    print(f"      Python: {sys.executable}")
    print(f"      Version: {sys.version.split()[0]}")
    
    # Step 2: Check pdfplumber
    print(f"\n[2/5] Checking pdfplumber...")
    try:
        import pdfplumber
        print(f"      ✓ pdfplumber is installed (version: {pdfplumber.__version__ if hasattr(pdfplumber, '__version__') else 'unknown'})")
    except ImportError:
        print(f"      ✗ pdfplumber not found. Installing...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber", "-q"])
        try:
            import pdfplumber
            print(f"      ✓ pdfplumber successfully installed")
        except ImportError:
            print(f"      ✗ Failed to install pdfplumber")
            return False
    
    # Step 3: Verify PDF files exist
    print(f"\n[3/5] Verifying PDF files...")
    pdf_dir = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
    target_pdfs = [
        "Light.pdf",
        "Motion.pdf",
        "Sound.pdf",
        "Energy Work and Transfers.pdf"
    ]
    
    all_exist = True
    for pdf in target_pdfs:
        pdf_path = os.path.join(pdf_dir, pdf)
        if os.path.exists(pdf_path):
            size = os.path.getsize(pdf_path)
            print(f"      ✓ {pdf} ({size:,} bytes)")
        else:
            print(f"      ✗ {pdf} NOT FOUND")
            all_exist = False
    
    if not all_exist:
        print("\n      ERROR: Not all required PDFs were found!")
        return False
    
    # Step 4: Run the extraction script
    print(f"\n[4/5] Running extract_pdfs.py...")
    extraction_script = r"D:\Projects\GlenVault\extract_pdfs.py"
    
    try:
        result = subprocess.run(
            [sys.executable, extraction_script],
            cwd=r"D:\Projects\GlenVault",
            capture_output=True,
            text=True,
            timeout=300
        )
        
        if result.stdout:
            print(f"      Output:\n{result.stdout}")
        
        if result.stderr:
            print(f"      Errors:\n{result.stderr}")
        
        if result.returncode != 0:
            print(f"      ✗ Script failed with return code {result.returncode}")
            return False
        
        print(f"      ✓ Script executed successfully")
    
    except subprocess.TimeoutExpired:
        print(f"      ✗ Script timed out after 300 seconds")
        return False
    except Exception as e:
        print(f"      ✗ Error running script: {e}")
        return False
    
    # Step 5: Verify output file
    print(f"\n[5/5] Verifying output file...")
    output_file = r"D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt"
    
    if os.path.exists(output_file):
        size = os.path.getsize(output_file)
        print(f"      ✓ Output file created: {output_file}")
        print(f"      File size: {size:,} bytes")
        
        # Show first 500 characters
        try:
            with open(output_file, 'r', encoding='utf-8') as f:
                content = f.read(500)
                print(f"\n      First 500 characters:")
                print(f"      {'-'*76}")
                print(f"      {content[:500]}")
                print(f"      {'-'*76}")
        except Exception as e:
            print(f"      Could not read file: {e}")
        
        return True
    else:
        print(f"      ✗ Output file NOT created at: {output_file}")
        return False

if __name__ == "__main__":
    print()
    success = main()
    print("\n" + "="*80)
    if success:
        print("✓ PDF EXTRACTION COMPLETED SUCCESSFULLY")
    else:
        print("✗ PDF EXTRACTION FAILED")
    print("="*80)
    sys.exit(0 if success else 1)
