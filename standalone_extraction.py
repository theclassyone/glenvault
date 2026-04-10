#!/usr/bin/env python3
"""
Standalone PDF Extraction - No external dependencies for validation
"""

import os
import sys
import subprocess
import json

def check_file_exists(path):
    """Check if file exists and return info"""
    if os.path.exists(path):
        size = os.path.getsize(path)
        return {"exists": True, "size": size, "path": path}
    return {"exists": False, "path": path}

def main():
    results = {
        "python_version": sys.version,
        "executable": sys.executable,
        "pdfs_verified": {},
        "script_executed": False,
        "output_file_created": False,
        "output_file_size": 0
    }
    
    # Check PDFs
    pdf_dir = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
    target_pdfs = {
        "Light.pdf": os.path.join(pdf_dir, "Light.pdf"),
        "Motion.pdf": os.path.join(pdf_dir, "Motion.pdf"),
        "Sound.pdf": os.path.join(pdf_dir, "Sound.pdf"),
        "Energy Work and Transfers.pdf": os.path.join(pdf_dir, "Energy Work and Transfers.pdf")
    }
    
    for name, path in target_pdfs.items():
        results["pdfs_verified"][name] = check_file_exists(path)
    
    # Try to import/install pdfplumber
    pdfplumber_available = False
    try:
        import pdfplumber
        pdfplumber_available = True
        results["pdfplumber"] = "installed"
    except ImportError:
        results["pdfplumber"] = "not_installed"
        print("Installing pdfplumber...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber", "-q"])
        try:
            import pdfplumber
            pdfplumber_available = True
            results["pdfplumber"] = "installed_now"
        except:
            results["pdfplumber"] = "installation_failed"
    
    # Execute extraction script
    if pdfplumber_available:
        try:
            subprocess.run(
                [sys.executable, r"D:\Projects\GlenVault\extract_pdfs.py"],
                cwd=r"D:\Projects\GlenVault",
                check=True,
                timeout=300
            )
            results["script_executed"] = True
        except Exception as e:
            results["script_executed"] = False
            results["script_error"] = str(e)
    
    # Check output file
    output_file = r"D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt"
    if os.path.exists(output_file):
        results["output_file_created"] = True
        results["output_file_size"] = os.path.getsize(output_file)
    
    # Print results
    print("\n" + "="*80)
    print("PDF EXTRACTION RESULTS")
    print("="*80)
    print(f"Python: {results['python_version'].split()[0]}")
    print(f"Executable: {results['executable']}")
    print(f"\nPDFs Status:")
    for pdf, info in results["pdfs_verified"].items():
        status = "✓" if info["exists"] else "✗"
        size = f" ({info['size']:,} bytes)" if info["exists"] else ""
        print(f"  {status} {pdf}{size}")
    print(f"\npdfplumber: {results['pdfplumber']}")
    print(f"Script Executed: {'✓ Yes' if results['script_executed'] else '✗ No'}")
    print(f"Output File Created: {'✓ Yes' if results['output_file_created'] else '✗ No'}")
    if results["output_file_created"]:
        print(f"Output File Size: {results['output_file_size']:,} bytes")
    print("="*80)
    
    return results

if __name__ == "__main__":
    main()
