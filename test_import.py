#!/usr/bin/env python
import sys
print("Python test started")
print(f"Python path: {sys.executable}")
print(f"Python version: {sys.version}")

# Test imports
libraries = ['pdfplumber', 'PyPDF2', 'pypdf', 'pdf2image']
for lib in libraries:
    try:
        __import__(lib)
        print(f"✓ {lib} available")
    except ImportError as e:
        print(f"✗ {lib} not available: {e}")
