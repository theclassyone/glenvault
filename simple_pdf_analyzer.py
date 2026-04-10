#!/usr/bin/env python3
"""
Simplified PDF Structure Analyzer
Extracts and analyzes one PDF at a time
"""

import os
import sys

# Install and import pdfplumber
try:
    import pdfplumber
except ImportError:
    print("Installing pdfplumber...")
    os.system("pip install pdfplumber -q")
    import pdfplumber

PDF_DIR = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"

def analyze_pdf_file(pdf_name):
    """Analyze a single PDF file"""
    pdf_path = os.path.join(PDF_DIR, pdf_name)
    
    if not os.path.exists(pdf_path):
        print(f"ERROR: {pdf_path} not found")
        return None
    
    print(f"\nAnalyzing: {pdf_name}")
    print("=" * 100)
    
    try:
        with pdfplumber.open(pdf_path) as pdf:
            print(f"Total pages: {len(pdf.pages)}\n")
            
            # Extract all text
            all_text = []
            subtopics = []
            
            for page_num, page in enumerate(pdf.pages, 1):
                text = page.extract_text()
                if text:
                    all_text.append(f"--- Page {page_num} ---\n{text}")
                    
                    # Look for potential subtopics (lines in ALL CAPS or numbered headers)
                    for line in text.split('\n'):
                        line = line.strip()
                        if line and len(line) > 5:
                            # Check if line is ALL CAPS (typical for section headers)
                            if line.isupper() and not line.replace(' ', '').replace('.', '').isdigit():
                                subtopics.append((line, page_num, 'ALL_CAPS'))
                            # Check for numbered headers
                            elif line[0].isdigit() and '.' in line[:5]:
                                subtopics.append((line, page_num, 'NUMBERED'))
            
            # Remove duplicates
            seen = set()
            unique_subtopics = []
            for sub in subtopics:
                if sub[0] not in seen:
                    seen.add(sub[0])
                    unique_subtopics.append(sub)
            
            return {
                'name': pdf_name,
                'pages': len(pdf.pages),
                'text': '\n\n'.join(all_text),
                'subtopics': unique_subtopics
            }
    
    except Exception as e:
        print(f"ERROR: {str(e)}")
        return None

# Analyze the four target PDFs
target_pdfs = [
    "Light.pdf",
    "Motion.pdf",
    "Sound.pdf",
    "Energy Work and Transfers.pdf"
]

print("PHYSICS PDF STRUCTURE ANALYSIS")
print("=" * 100)

output_file = r"D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt"

with open(output_file, 'w', encoding='utf-8') as out:
    out.write("=" * 100 + "\n")
    out.write("PHYSICS PDF STRUCTURE ANALYSIS - SUBTOPIC IDENTIFICATION\n")
    out.write("=" * 100 + "\n\n")
    
    for pdf_name in target_pdfs:
        result = analyze_pdf_file(pdf_name)
        
        if result:
            print(f"\nFound {len(result['subtopics'])} potential subtopics in {pdf_name}\n")
            
            if result['subtopics']:
                print("Subtopics:")
                for sub_text, page_num, sub_type in result['subtopics'][:15]:  # Show first 15
                    print(f"  Page {page_num} [{sub_type}]: {sub_text[:80]}")
            
            # Write to output file
            out.write(f"\n{'=' * 100}\n")
            out.write(f"PDF: {result['name']}\n")
            out.write(f"{'=' * 100}\n")
            out.write(f"Total Pages: {result['pages']}\n\n")
            
            out.write("IDENTIFIED SUBTOPICS:\n")
            out.write("-" * 100 + "\n")
            
            if result['subtopics']:
                for i, (sub_text, page_num, sub_type) in enumerate(result['subtopics'], 1):
                    out.write(f"\n{i}. {sub_text}\n")
                    out.write(f"   Location: Page {page_num} | Type: {sub_type}\n")
            else:
                out.write("No clear subtopics identified\n")
            
            out.write(f"\n{'=' * 100}\n")
            out.write("FULL TEXT CONTENT:\n")
            out.write(f"{'=' * 100}\n\n")
            out.write(result['text'])
            out.write("\n\n")
        else:
            print(f"Failed to analyze {pdf_name}")
            out.write(f"\nFailed to analyze {pdf_name}\n\n")

print(f"\n\nAnalysis complete!")
print(f"Output saved to: {output_file}")
