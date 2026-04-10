#!/usr/bin/env python3
import os
import sys
import re
from pathlib import Path

try:
    import pdfplumber
    USE_PDFPLUMBER = True
except ImportError:
    try:
        import PyPDF2
        USE_PDFPLUMBER = False
    except ImportError:
        print("Installing pdfplumber...")
        os.system("pip install pdfplumber")
        import pdfplumber
        USE_PDFPLUMBER = True

def extract_contents_from_pdf(pdf_path):
    """Extract table of contents/subtopics from a PDF file."""
    try:
        if USE_PDFPLUMBER:
            return extract_with_pdfplumber(pdf_path)
        else:
            return extract_with_pypdf2(pdf_path)
    except Exception as e:
        print(f"Error reading {pdf_path}: {e}", file=sys.stderr)
        return []

def extract_with_pdfplumber(pdf_path):
    """Extract contents using pdfplumber."""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            # Check first 15 pages for contents section
            all_text = ""
            for page_num in range(min(15, len(pdf.pages))):
                page = pdf.pages[page_num]
                text = page.extract_text()
                if text:
                    all_text += text + "\n"
                    # Stop searching if we found contents
                    if re.search(r'(contents|table\s+of\s+contents)', text, re.IGNORECASE):
                        break
            
            return extract_subtopics_from_text(all_text)
    except Exception as e:
        print(f"  pdfplumber error for {pdf_path}: {e}", file=sys.stderr)
        return []

def extract_with_pypdf2(pdf_path):
    """Extract contents using PyPDF2."""
    try:
        with open(pdf_path, 'rb') as file:
            reader = PyPDF2.PdfReader(file)
            
            # Try to get the table of contents
            if reader.outline:
                toc_items = []
                
                def extract_toc(outline, level=0):
                    for item in outline:
                        if isinstance(item, dict):
                            title = item.get('/Title', '')
                            if title:
                                toc_items.append(title)
                        elif hasattr(item, 'title'):
                            toc_items.append(item.title)
                        if isinstance(item, list):
                            extract_toc(item, level + 1)
                
                try:
                    extract_toc(reader.outline)
                except:
                    pass
                
                if toc_items:
                    return toc_items
            
            # Fallback: search in text of first few pages for "Contents"
            all_text = ""
            for page_num in range(min(15, len(reader.pages))):
                page = reader.pages[page_num]
                text = page.extract_text()
                if text:
                    all_text += text + "\n"
                    if re.search(r'(contents|table\s+of\s+contents)', text, re.IGNORECASE):
                        break
            
            return extract_subtopics_from_text(all_text)
    except Exception as e:
        print(f"  PyPDF2 error for {pdf_path}: {e}", file=sys.stderr)
        return []

def extract_subtopics_from_text(text):
    """Extract subtopic titles from text containing contents section."""
    if not text:
        return []
    
    # Find the contents section
    lines = text.split('\n')
    contents_start = -1
    
    for i, line in enumerate(lines):
        if re.search(r'(contents|table\s+of\s+contents|table\s+of\s+content)', 
                     line, re.IGNORECASE):
            contents_start = i
            break
    
    if contents_start == -1:
        return []
    
    # Extract lines after contents header
    subtopics = []
    for i in range(contents_start + 1, len(lines)):
        line = lines[i].strip()
        
        # Stop if we hit another major section
        if re.search(r'^(introduction|chapter|page\s+\d|appendix)', line, re.IGNORECASE) and subtopics:
            break
        
        # Skip empty lines
        if not line or line.isdigit():
            continue
        
        # Remove page numbers from end (e.g., "Some Topic    123")
        line = re.sub(r'\s+\d+\s*$', '', line)
        line = re.sub(r'\s+\.\s+\d+\s*$', '', line)
        
        # Remove leading bullet points, dots, numbers, etc.
        line = re.sub(r'^[\d\.\-\•\*\s]+', '', line)
        
        # Remove trailing bullets and dots
        line = re.sub(r'[\.\-\•\*\s]+$', '', line)
        
        line = line.strip()
        
        # Filter
        if (line and len(line) > 2 and 
            not re.search(r'^(contents|table|chapter)', line, re.IGNORECASE) and
            line not in subtopics):
            
            # Clean multiple spaces
            line = re.sub(r'\s+', ' ', line)
            subtopics.append(line)
    
    return subtopics

def main():
    base_path = Path("D:\\Projects\\GlenVault\\pdfstoconvertintonotes")
    
    print("=" * 80)
    print("PDF SUBTOPIC EXTRACTION TOOL")
    print(f"Using library: {'pdfplumber' if USE_PDFPLUMBER else 'PyPDF2'}")
    print("=" * 80)
    
    output = []
    output.append("PHYSICS PDFS (24 files):\n")
    
    all_unique_subtopics = set()
    
    # Process Physics PDFs
    physics_path = base_path / "PHYSICS"
    physics_files = sorted([f for f in os.listdir(physics_path) if f.endswith('.pdf')])
    
    print(f"\nProcessing {len(physics_files)} Physics PDFs...")
    physics_subtopics_total = 0
    for pdf_file in physics_files:
        pdf_full_path = physics_path / pdf_file
        print(f"  {pdf_file}...", end=" ")
        subtopics = extract_contents_from_pdf(str(pdf_full_path))
        
        output.append(f"PDF: {pdf_file}")
        output.append("Subtopics:")
        if subtopics:
            for subtopic in subtopics:
                output.append(f"  - {subtopic}")
                all_unique_subtopics.add(subtopic)
                physics_subtopics_total += 1
            print(f"({len(subtopics)} found)")
        else:
            output.append("  [No contents section found]")
            print("(none found)")
        output.append("")
    
    output.append("\nCHEMISTRY PDFS (28 files):\n")
    
    # Process Chemistry PDFs
    chemistry_path = base_path / "CHEMISTRY"
    chemistry_files = sorted([f for f in os.listdir(chemistry_path) if f.endswith('.pdf')])
    
    print(f"\nProcessing {len(chemistry_files)} Chemistry PDFs...")
    chemistry_subtopics_total = 0
    for pdf_file in chemistry_files:
        pdf_full_path = chemistry_path / pdf_file
        print(f"  {pdf_file}...", end=" ")
        subtopics = extract_contents_from_pdf(str(pdf_full_path))
        
        output.append(f"PDF: {pdf_file}")
        output.append("Subtopics:")
        if subtopics:
            for subtopic in subtopics:
                output.append(f"  - {subtopic}")
                all_unique_subtopics.add(subtopic)
                chemistry_subtopics_total += 1
            print(f"({len(subtopics)} found)")
        else:
            output.append("  [No contents section found]")
            print("(none found)")
        output.append("")
    
    total = physics_subtopics_total + chemistry_subtopics_total
    
    output.append("\nSUMMARY:")
    output.append(f"- Total Physics PDFs processed: 24")
    output.append(f"- Total Chemistry PDFs processed: 28")
    output.append(f"- Total unique subtopics extracted: {len(all_unique_subtopics)}")
    
    # Write to file
    output_file = base_path / "SUBTOPICS_MAPPING.txt"
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write('\n'.join(output))
    
    print(f"\n\n{'=' * 80}")
    print(f"Output saved to {output_file}")
    print('=' * 80)
    print('\n'.join(output))

if __name__ == "__main__":
    main()
