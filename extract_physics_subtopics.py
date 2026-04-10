#!/usr/bin/env python3
"""Extract subtopics from Physics PDFs using PyPDF2"""

import os
import re
from pathlib import Path

try:
    from PyPDF2 import PdfReader
except ImportError:
    print("PyPDF2 not installed. Installing...")
    import subprocess
    subprocess.check_call(['pip', 'install', 'PyPDF2', '-q'])
    from PyPDF2 import PdfReader

PHYSICS_PDF_DIR = Path(r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS")

def extract_pdf_text(pdf_path):
    """Extract text from PDF"""
    try:
        reader = PdfReader(pdf_path)
        text = ""
        # Extract from first 3 pages to find Contents section
        for page_num in range(min(3, len(reader.pages))):
            page = reader.pages[page_num]
            text += page.extract_text() + "\n"
        return text
    except Exception as e:
        print(f"  Error reading {pdf_path.name}: {e}")
        return ""

def extract_contents_section(text):
    """Extract the Contents section from PDF text"""
    # Look for "Contents" header followed by lines until we hit "Your notes" or a page marker
    contents_match = re.search(r'Contents\s*(.*?)(?:Your notes|--- PAGE|\Z)', text, re.DOTALL | re.IGNORECASE)
    
    if not contents_match:
        return []
    
    contents_text = contents_match.group(1).strip()
    
    # Split by newlines and filter out empty lines
    lines = [line.strip() for line in contents_text.split('\n')]
    lines = [line for line in lines if line and not line.startswith('©')]
    
    # Remove page numbers and other artifacts
    subtopics = []
    for line in lines:
        # Skip lines that are just numbers or copyright info
        if re.match(r'^[\d\s\.]+$', line) or '©' in line or 'Save My Exams' in line:
            continue
        # Skip empty lines
        if not line:
            continue
        subtopics.append(line)
    
    return subtopics

def main():
    """Extract subtopics from all Physics PDFs"""
    if not PHYSICS_PDF_DIR.exists():
        print(f"Error: {PHYSICS_PDF_DIR} does not exist")
        return
    
    pdfs = sorted([f for f in PHYSICS_PDF_DIR.glob("*.pdf")])
    print(f"Found {len(pdfs)} Physics PDFs\n")
    
    results = {}
    
    for pdf_path in pdfs:
        print(f"Processing: {pdf_path.name}")
        text = extract_pdf_text(pdf_path)
        subtopics = extract_contents_section(text)
        
        if subtopics:
            print(f"  Subtopics found: {len(subtopics)}")
            for i, subtopic in enumerate(subtopics, 1):
                print(f"    {i}. {subtopic}")
            results[pdf_path.name] = subtopics
        else:
            print(f"  No subtopics found")
            results[pdf_path.name] = []
        print()
    
    # Summary
    print("\n" + "="*80)
    print("SUMMARY")
    print("="*80)
    total_subtopics = sum(len(subs) for subs in results.values())
    print(f"Total PDFs: {len(pdfs)}")
    print(f"Total Subtopics: {total_subtopics}")
    print(f"Average subtopics per PDF: {total_subtopics/len(pdfs):.1f}")
    
    # Return results as JSON-like output for easy parsing
    print("\n" + "="*80)
    print("DETAILED MAPPING")
    print("="*80)
    for pdf_name, subtopics in results.items():
        topic_name = pdf_name.replace('.pdf', '')
        print(f"\n{topic_name}:")
        if not subtopics:
            print("  [No subtopics found]")
        else:
            for subtopic in subtopics:
                print(f"  - {subtopic}")

if __name__ == "__main__":
    main()
