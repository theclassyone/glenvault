#!/usr/bin/env python3
"""
Direct PDF extraction implementation - embedded in one script
"""

import os
import re
import sys
import subprocess

# Install pdfplumber first
print("[1/3] Ensuring pdfplumber is installed...")
try:
    import pdfplumber
    print("✓ pdfplumber already installed")
except ImportError:
    print("Installing pdfplumber...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber", "-q"])
    import pdfplumber
    print("✓ pdfplumber installed successfully")

def extract_text_with_pages(pdf_path):
    """Extract text from PDF and track page numbers"""
    text_with_pages = []
    try:
        with pdfplumber.open(pdf_path) as pdf:
            for page_num, page in enumerate(pdf.pages, 1):
                text = page.extract_text()
                if text:
                    text_with_pages.append((page_num, text))
    except Exception as e:
        print(f"Error extracting {pdf_path}: {e}")
        return []
    return text_with_pages

def analyze_pdf_structure(pdf_path):
    """Analyze a single PDF and extract its structure"""
    pdf_name = os.path.basename(pdf_path)
    print(f"   Processing: {pdf_name}...", end=" ")
    
    # Extract text
    text_with_pages = extract_text_with_pages(pdf_path)
    if not text_with_pages:
        print("FAILED (no text extracted)")
        return None
    
    # Combine all text
    all_text = '\n'.join([text for _, text in text_with_pages])
    
    # Find subtopics
    subtopics_with_pages = {}
    lines_with_pages = []
    
    for page_num, text in text_with_pages:
        for line in text.split('\n'):
            lines_with_pages.append((page_num, line))
    
    for page_num, line in lines_with_pages:
        line_text = line.strip()
        
        if len(line_text) < 3:
            continue
        
        # Look for numbered sections
        match = re.match(r'^(\d+\.?\d*)\s+(.+)$', line_text)
        if match and len(line_text) > 5:
            section_num = match.group(1)
            section_title = match.group(2)
            if len(section_title) > 3:
                key = f"{section_num} {section_title}"
                if key not in subtopics_with_pages:
                    subtopics_with_pages[key] = page_num
        
        # Also look for all caps headers
        elif line_text.isupper() and len(line_text) > 8:
            word_count = len(line_text.split())
            if word_count >= 2 and line_text not in subtopics_with_pages:
                if not re.match(r'^\d+$', line_text):
                    subtopics_with_pages[line_text] = page_num
    
    print(f"OK ({len(text_with_pages)} pages, {len(subtopics_with_pages)} topics)")
    
    return {
        'name': pdf_name,
        'total_pages': len(text_with_pages),
        'subtopics': subtopics_with_pages,
        'full_text': all_text
    }

def main():
    """Main execution"""
    print("\n" + "="*80)
    print("PHYSICS PDF STRUCTURE ANALYSIS")
    print("="*80 + "\n")
    
    pdf_dir = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
    target_pdfs = [
        "Light.pdf",
        "Motion.pdf",
        "Sound.pdf",
        "Energy Work and Transfers.pdf"
    ]
    
    output_file = r"D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt"
    
    # Verify PDFs exist
    print("[2/3] Verifying PDF files...")
    missing = []
    for pdf_name in target_pdfs:
        pdf_path = os.path.join(pdf_dir, pdf_name)
        if os.path.exists(pdf_path):
            size = os.path.getsize(pdf_path)
            print(f"   ✓ {pdf_name} ({size:,} bytes)")
        else:
            print(f"   ✗ {pdf_name} NOT FOUND")
            missing.append(pdf_name)
    
    if missing:
        print(f"\n✗ ERROR: {len(missing)} PDF(s) missing. Cannot proceed.")
        return False
    
    # Extract and analyze
    print("\n[3/3] Extracting and analyzing PDFs...")
    results = []
    
    for pdf_name in target_pdfs:
        pdf_path = os.path.join(pdf_dir, pdf_name)
        analysis = analyze_pdf_structure(pdf_path)
        if analysis:
            results.append(analysis)
    
    if not results:
        print("\n✗ ERROR: No PDFs were successfully processed.")
        return False
    
    # Write comprehensive analysis to file
    print(f"\n   Writing results to {output_file}...")
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write("="*80 + "\n")
        f.write("PHYSICS PDFs STRUCTURE ANALYSIS\n")
        f.write("="*80 + "\n\n")
        
        for analysis in results:
            f.write(f"PDF: {analysis['name']}\n")
            f.write(f"Total Pages: {analysis['total_pages']}\n")
            f.write(f"Subtopics Found: {len(analysis['subtopics'])}\n")
            f.write("-"*80 + "\n")
            
            if analysis['subtopics']:
                for idx, (topic, page) in enumerate(analysis['subtopics'].items(), 1):
                    f.write(f"{idx}. {topic} (Page {page})\n")
            else:
                f.write("No structured subtopics found\n")
            
            f.write("\n" + "-"*80 + "\n")
            f.write("FULL TEXT CONTENT:\n")
            f.write("-"*80 + "\n")
            f.write(analysis['full_text'])
            f.write("\n\n")
            f.write("="*80 + "\n\n")
        
        # Summary
        f.write("SUMMARY\n")
        f.write("="*80 + "\n")
        for analysis in results:
            f.write(f"{analysis['name']}: {len(analysis['subtopics'])} subtopics across {analysis['total_pages']} pages\n")
    
    # Verify output
    if os.path.exists(output_file):
        size = os.path.getsize(output_file)
        print(f"   ✓ Output file created ({size:,} bytes)")
        print("\n" + "="*80)
        print("✓ PDF EXTRACTION COMPLETED SUCCESSFULLY")
        print("="*80)
        print(f"\nResults saved to: {output_file}\n")
        return True
    else:
        print(f"   ✗ Output file not created")
        return False

if __name__ == "__main__":
    try:
        success = main()
        sys.exit(0 if success else 1)
    except Exception as e:
        print(f"\n✗ FATAL ERROR: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
