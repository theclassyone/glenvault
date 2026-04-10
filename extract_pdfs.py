#!/usr/bin/env python3
"""
PDF Extraction and Analysis Script
Extracts text from Physics PDFs and analyzes their structure
"""

import os
import re
import sys

try:
    import pdfplumber
except ImportError:
    print("pdfplumber not found. Installing...")
    os.system("pip install pdfplumber")
    import pdfplumber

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

def identify_subtopics(all_text):
    """
    Identify main subtopic sections from extracted text.
    Looks for:
    - Lines that are ALL CAPS (section headers)
    - Numbered sections (e.g., "1.2 Topic Name")
    - Lines with common header indicators
    """
    subtopics = {}
    lines = all_text.split('\n')
    
    for page_num, line in lines:
        line_text = line.strip()
        
        # Skip empty lines and very short lines
        if len(line_text) < 3:
            continue
        
        # Check for all caps headers (with at least 3 words or specific patterns)
        if line_text.isupper() and len(line_text) > 5:
            # Exclude single words or common non-header text
            if not any(word in line_text for word in ['THE', 'AND', 'OR', 'OF', 'IN', 'IS', 'TO', 'A', 'AN']):
                if line_text not in subtopics:
                    subtopics[line_text] = page_num
        
        # Check for numbered sections (e.g., "1.1", "1.2", "2.1")
        match = re.match(r'^(\d+\.?\d*)\s+(.+)$', line_text)
        if match:
            section_num = match.group(1)
            section_title = match.group(2)
            # Only include if it looks like a real section
            if len(section_title) > 3:
                key = f"{section_num} {section_title}"
                if key not in subtopics:
                    subtopics[key] = page_num
    
    return subtopics

def analyze_pdf_structure(pdf_path):
    """Analyze a single PDF and extract its structure"""
    pdf_name = os.path.basename(pdf_path)
    print(f"Processing: {pdf_name}")
    
    # Extract text
    text_with_pages = extract_text_with_pages(pdf_path)
    if not text_with_pages:
        return None
    
    # Combine all text
    all_text = '\n'.join([text for _, text in text_with_pages])
    
    # Identify subtopics with page tracking
    subtopics_with_pages = {}
    lines_with_pages = []
    
    current_page = 1
    for page_num, text in text_with_pages:
        for line in text.split('\n'):
            lines_with_pages.append((page_num, line))
    
    # Find subtopics with better logic
    for page_num, line in lines_with_pages:
        line_text = line.strip()
        
        if len(line_text) < 3:
            continue
        
        # Look for numbered sections first
        match = re.match(r'^(\d+\.?\d*)\s+(.+)$', line_text)
        if match and len(line_text) > 5:
            section_num = match.group(1)
            section_title = match.group(2)
            if len(section_title) > 3 and section_title not in [k.split(' ', 1)[1] if ' ' in k else k for k in subtopics_with_pages.keys()]:
                key = f"{section_num} {section_title}"
                if key not in subtopics_with_pages:
                    subtopics_with_pages[key] = page_num
        
        # Also look for all caps headers
        elif line_text.isupper() and len(line_text) > 8:
            word_count = len(line_text.split())
            # More lenient with all caps - include if 2+ words
            if word_count >= 2 and line_text not in subtopics_with_pages:
                # Check it's not all numbers or common words
                if not re.match(r'^\d+$', line_text):
                    subtopics_with_pages[line_text] = page_num
    
    return {
        'name': pdf_name,
        'total_pages': len(text_with_pages),
        'subtopics': subtopics_with_pages,
        'full_text': all_text
    }

def main():
    """Main execution"""
    pdf_dir = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
    target_pdfs = [
        "Light.pdf",
        "Motion.pdf",
        "Sound.pdf",
        "Energy Work and Transfers.pdf"
    ]
    
    output_file = r"D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt"
    
    results = []
    
    for pdf_name in target_pdfs:
        pdf_path = os.path.join(pdf_dir, pdf_name)
        if os.path.exists(pdf_path):
            analysis = analyze_pdf_structure(pdf_path)
            if analysis:
                results.append(analysis)
        else:
            print(f"WARNING: {pdf_name} not found at {pdf_path}")
    
    # Write comprehensive analysis to file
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
    
    print(f"\nAnalysis complete! Results saved to: {output_file}")
    print(f"Total PDFs processed: {len(results)}")

if __name__ == "__main__":
    main()
