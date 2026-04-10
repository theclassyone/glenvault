#!/usr/bin/env python3
import sys
import os

# Try to import pdfplumber
try:
    import pdfplumber
    print("✓ pdfplumber is already installed")
except ImportError:
    print("✗ pdfplumber not found. Installing...")
    os.system(f"{sys.executable} -m pip install pdfplumber -q")
    try:
        import pdfplumber
        print("✓ pdfplumber successfully installed")
    except ImportError:
        print("✗ Failed to install pdfplumber")
        sys.exit(1)

# Now run the main extraction script
print("\nExecuting extract_pdfs.py...\n")
os.system(f"{sys.executable} D:\\Projects\\GlenVault\\extract_pdfs.py")
