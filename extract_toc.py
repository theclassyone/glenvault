#!/usr/bin/env python3
import os
import re
from pathlib import Path

try:
    import pdfplumber
except ImportError:
    print("Installing pdfplumber...")
    import subprocess
    subprocess.check_call(['python', '-m', 'pip', 'install', 'pdfplumber', '-q'])
    import pdfplumber

def extract_toc_from_pdf(pdf_path):
    """Extract table of contents from a PDF file."""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            # Extract text from first 10 pages to find TOC
            full_text = ""
            for i, page in enumerate(pdf.pages[:10]):
                full_text += page.extract_text() or ""
                # Stop if we've found enough content
                if len(full_text) > 5000:
                    break
            
            return full_text
    except Exception as e:
        print(f"Error reading {pdf_path}: {e}")
        return None

def find_toc_section(text):
    """Find and extract the Contents/Table of Contents section."""
    if not text:
        return []
    
    # Split by common TOC markers
    lines = text.split('\n')
    
    # Find where Contents/Table of Contents starts
    toc_start = -1
    for i, line in enumerate(lines):
        if re.search(r'(contents?|table of contents)', line.strip(), re.IGNORECASE):
            toc_start = i
            break
    
    if toc_start == -1:
        return []
    
    # Extract lines after the Contents header
    toc_lines = []
    for i in range(toc_start + 1, len(lines)):
        line = lines[i].strip()
        
        # Stop at common section endings
        if re.search(r'^(introduction|chapter|page|copyright|disclaimer)', line, re.IGNORECASE):
            if toc_start > 0 and i > toc_start + 2:  # Make sure we have some content
                break
        
        # Skip empty lines and page numbers
        if line and not re.match(r'^[\d\s.]+$', line):
            # Remove page numbers at the end
            line = re.sub(r'\s*\d+\s*$', '', line).strip()
            if line and not re.search(r'^\d+$', line):
                toc_lines.append(line)
    
    return toc_lines

def main():
    pdf_dir = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
    
    if not os.path.exists(pdf_dir):
        print(f"Directory not found: {pdf_dir}")
        return
    
    # List of PDFs to process
    pdf_files = [
        "Energy Sources.pdf",
        "Energy Work and Transfers.pdf",
        "General Properties of Waves.pdf",
        "Kinetic Particle Model of Matter.pdf",
        "Light.pdf",
        "Mass, Weight And Density.pdf",
        "Moments.pdf",
        "Momentum.pdf",
        "Motion.pdf",
        "Physical Quantities & Measurement.pdf",
        "Pressure.pdf",
        "Radioactivity.pdf",
        "Simple Phenomena of Magnetism.pdf",
        "Sound.pdf",
        "Stars and The Universe.pdf",
        "The Nuclear Model of the Atom.pdf",
        "Thermal Properties and Temperature.pdf",
        "Transfer of Thermal Energy.pdf",
    ]
    
    results = []
    
    for pdf_file in pdf_files:
        pdf_path = os.path.join(pdf_dir, pdf_file)
        
        if not os.path.exists(pdf_path):
            print(f"File not found: {pdf_file}")
            continue
        
        print(f"Processing: {pdf_file}...", end=" ", flush=True)
        
        text = extract_toc_from_pdf(pdf_path)
        toc_items = find_toc_section(text)
        
        results.append({
            'filename': pdf_file,
            'subtopics': toc_items
        })
        
        print(f"Found {len(toc_items)} subtopics")
    
    # Print formatted output
    print("\n" + "="*80)
    print("PHYSICS PDF TABLE OF CONTENTS EXTRACTION")
    print("="*80 + "\n")
    
    for result in results:
        print(f"PDF: {result['filename']}")
        print("Subtopics:")
        if result['subtopics']:
            for subtopic in result['subtopics']:
                print(f"  - {subtopic}")
        else:
            print("  (No subtopics found)")
        print()

if __name__ == "__main__":
    main()
