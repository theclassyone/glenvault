import sys
import os
from pathlib import Path

# Simple test to verify environment
print("Python Execution Test")
print("=" * 50)
print(f"Python Version: {sys.version}")
print(f"Python Executable: {sys.executable}")
print(f"Current Directory: {os.getcwd()}")
print(f"PATH (first 3 entries):")
for p in sys.path[:3]:
    print(f"  - {p}")
print("=" * 50)

# Check if PDF directory exists
pdf_dir = Path(r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS")
print(f"\nPDF Directory exists: {pdf_dir.exists()}")
if pdf_dir.exists():
    pdfs = list(pdf_dir.glob("*.pdf"))
    print(f"PDFs found: {len(pdfs)}")
    for pdf in sorted(pdfs)[:3]:
        print(f"  - {pdf.name}")
    if len(pdfs) > 3:
        print(f"  ... and {len(pdfs) - 3} more")

# Check pdfplumber
try:
    import pdfplumber
    print(f"\npdfplumber is installed: {pdfplumber.__version__}")
except ImportError:
    print("\npdfplumber is NOT installed")
    print("Run: pip install pdfplumber")

print("\n✓ Environment check complete")
