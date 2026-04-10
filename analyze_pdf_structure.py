#!/usr/bin/env python3
"""
Analyze Physics PDF structure to identify subtopics
Focuses on Light.pdf, Motion.pdf, Sound.pdf, and Energy Work and Transfers.pdf
"""

import os
import sys
import re

# Try to import PDF libraries
try:
    import pdfplumber
    PDF_LIB = 'pdfplumber'
except ImportError:
    try:
        from PyPDF2 import PdfReader
        PDF_LIB = 'PyPDF2'
    except ImportError:
        try:
            import pypdf
            PDF_LIB = 'pypdf'
        except ImportError:
            print("Installing pdfplumber...")
            os.system("pip install pdfplumber -q")
            import pdfplumber
            PDF_LIB = 'pdfplumber'

PDF_DIR = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
OUTPUT_FILE = r"D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt"

# Target PDFs for detailed analysis
TARGET_PDFS = [
    "Light.pdf",
    "Motion.pdf",
    "Sound.pdf",
    "Energy Work and Transfers.pdf"
]

def extract_text_with_pdfplumber(pdf_path):
    """Extract text from PDF with pdfplumber, preserving structure"""
    pages_data = []
    try:
        with pdfplumber.open(pdf_path) as pdf:
            for page_num, page in enumerate(pdf.pages, 1):
                text = page.extract_text()
                if text:
                    pages_data.append({
                        'page_num': page_num,
                        'text': text,
                        'lines': text.split('\n')
                    })
        return pages_data
    except Exception as e:
        print(f"Error with pdfplumber: {e}")
        return []

def extract_text_with_pypdf2(pdf_path):
    """Extract text from PDF with PyPDF2"""
    pages_data = []
    try:
        from PyPDF2 import PdfReader
        reader = PdfReader(pdf_path)
        for page_num, page in enumerate(reader.pages, 1):
            text = page.extract_text()
            if text:
                pages_data.append({
                    'page_num': page_num,
                    'text': text,
                    'lines': text.split('\n')
                })
        return pages_data
    except Exception as e:
        print(f"Error with PyPDF2: {e}")
        return []

def extract_text(pdf_path):
    """Extract text using available library"""
    if PDF_LIB == 'pdfplumber':
        return extract_text_with_pdfplumber(pdf_path)
    elif PDF_LIB == 'PyPDF2':
        return extract_text_with_pypdf2(pdf_path)
    else:
        return []

def identify_subtopics(pages_data):
    """
    Identify subtopics in the PDF
    Subtopics are typically:
    - Lines in ALL CAPS
    - Lines that are bold/prominent (indicated by repeated spacing)
    - Lines at the start of pages
    """
    subtopics = []
    
    for page in pages_data:
        page_num = page['page_num']
        lines = page['lines']
        
        for line_idx, line in enumerate(lines):
            stripped = line.strip()
            
            # Skip empty lines
            if not stripped:
                continue
            
            # Check for subtopic indicators:
            # 1. ALL CAPS (but not just numbers or very short)
            if len(stripped) > 5 and stripped.isupper() and not stripped.replace(' ', '').isdigit():
                subtopics.append({
                    'text': stripped,
                    'page': page_num,
                    'type': 'ALL_CAPS'
                })
            # 2. Numbered section headers like "1.1 Something" or "1. Something"
            elif re.match(r'^[\d\.]+\s+[A-Z]', stripped):
                subtopics.append({
                    'text': stripped,
                    'page': page_num,
                    'type': 'NUMBERED'
                })
    
    # Remove duplicates while preserving order
    seen = set()
    unique_subtopics = []
    for sub in subtopics:
        key = sub['text']
        if key not in seen:
            seen.add(key)
            unique_subtopics.append(sub)
    
    return unique_subtopics

def analyze_pdf(pdf_name):
    """Analyze a single PDF"""
    pdf_path = os.path.join(PDF_DIR, pdf_name)
    
    if not os.path.exists(pdf_path):
        return None
    
    print(f"  Extracting: {pdf_name}...", end=" ", flush=True)
    pages_data = extract_text(pdf_path)
    
    if not pages_data:
        print("FAILED")
        return None
    
    print(f"OK ({len(pages_data)} pages)")
    
    # Get all text
    full_text = '\n\n'.join([p['text'] for p in pages_data])
    
    # Identify subtopics
    subtopics = identify_subtopics(pages_data)
    
    return {
        'name': pdf_name,
        'pages': len(pages_data),
        'total_chars': len(full_text),
        'subtopics': subtopics,
        'full_text': full_text,
        'pages_data': pages_data
    }

def main():
    print("=" * 90)
    print("PHYSICS PDF STRUCTURE ANALYSIS")
    print("=" * 90)
    print(f"\nUsing PDF library: {PDF_LIB}\n")
    
    print("Analyzing target PDFs:")
    print("-" * 90)
    
    results = {}
    for pdf_name in TARGET_PDFS:
        result = analyze_pdf(pdf_name)
        if result:
            results[pdf_name] = result
    
    print("\n" + "=" * 90)
    print("DETAILED STRUCTURE ANALYSIS")
    print("=" * 90)
    
    # Write comprehensive analysis
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        f.write("=" * 90 + "\n")
        f.write("PHYSICS PDF STRUCTURE ANALYSIS - SUBTOPIC IDENTIFICATION\n")
        f.write("=" * 90 + "\n\n")
        
        for pdf_name in TARGET_PDFS:
            if pdf_name not in results:
                f.write(f"\n{'=' * 90}\n")
                f.write(f"PDF: {pdf_name}\n")
                f.write(f"{'=' * 90}\n")
                f.write("STATUS: EXTRACTION FAILED\n\n")
                continue
            
            result = results[pdf_name]
            f.write(f"\n{'=' * 90}\n")
            f.write(f"PDF: {result['name']}\n")
            f.write(f"{'=' * 90}\n")
            f.write(f"Total Pages: {result['pages']}\n")
            f.write(f"Total Characters: {result['total_chars']:,}\n")
            f.write(f"Subtopics Found: {len(result['subtopics'])}\n\n")
            
            f.write("-" * 90 + "\n")
            f.write("IDENTIFIED SUBTOPICS:\n")
            f.write("-" * 90 + "\n")
            
            if result['subtopics']:
                for i, sub in enumerate(result['subtopics'], 1):
                    f.write(f"\n{i}. {sub['text']}\n")
                    f.write(f"   Type: {sub['type']} | Page: {sub['page']}\n")
            else:
                f.write("\nNo subtopics identified (may require manual inspection)\n")
            
            f.write(f"\n{'-' * 90}\n")
            f.write("FULL TEXT CONTENT:\n")
            f.write(f"{'-' * 90}\n\n")
            f.write(result['full_text'])
            f.write("\n\n")
    
    # Print summary
    print("\nSUMMARY OF FINDINGS:\n")
    for pdf_name in TARGET_PDFS:
        if pdf_name in results:
            result = results[pdf_name]
            print(f"\n📄 {result['name']}")
            print(f"   Pages: {result['pages']}")
            print(f"   Subtopics identified: {len(result['subtopics'])}")
            if result['subtopics']:
                print("   Subtopics:")
                for sub in result['subtopics']:
                    print(f"     - {sub['text'][:70]}")
        else:
            print(f"\n❌ {pdf_name} - FAILED")
    
    print(f"\n{'=' * 90}")
    print(f"Full analysis saved to: {OUTPUT_FILE}")
    print("=" * 90)

if __name__ == "__main__":
    main()
