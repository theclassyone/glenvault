import subprocess
import sys

# Check Python version
print(f"Python version: {sys.version}")

# Try to check what libraries are available
try:
    import pdfplumber
    print("✓ pdfplumber is installed")
except ImportError:
    print("✗ pdfplumber NOT installed")

try:
    from PyPDF2 import PdfReader
    print("✓ PyPDF2 is installed")
except ImportError:
    print("✗ PyPDF2 NOT installed")

try:
    import pypdf
    print("✓ pypdf is installed")
except ImportError:
    print("✗ pypdf NOT installed")

# Check if PDF directory exists
import os
pdf_dir = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
if os.path.exists(pdf_dir):
    pdfs = [f for f in os.listdir(pdf_dir) if f.endswith('.pdf')]
    print(f"\n✓ PDF directory found with {len(pdfs)} PDF files:")
    for pdf in sorted(pdfs):
        print(f"  - {pdf}")
else:
    print(f"\n✗ PDF directory not found: {pdf_dir}")
