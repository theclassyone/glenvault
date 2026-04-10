#!/usr/bin/env python3
"""
Standalone Python script - no external execution needed
Extracts subtopics from PDF files using native Python
"""

def main():
    import os
    import sys
    import re
    from pathlib import Path
    
    # Try to import PDF library
    try:
        import pdfplumber
        USE_PDFPLUMBER = True
        print("✓ Using pdfplumber library")
    except ImportError:
        try:
            import PyPDF2
            USE_PDFPLUMBER = False
            print("✓ Using PyPDF2 library")
        except ImportError:
            print("✗ PDF library not found. Installing pdfplumber...")
            os.system(f"{sys.executable} -m pip install -q pdfplumber")
            import pdfplumber
            USE_PDFPLUMBER = True
            print("✓ pdfplumber installed and ready")

    def extract_contents_from_pdf(pdf_path):
        """Extract table of contents/subtopics from a PDF file."""
        try:
            if USE_PDFPLUMBER:
                with pdfplumber.open(pdf_path) as pdf:
                    all_text = ""
                    for page_num in range(min(15, len(pdf.pages))):
                        page = pdf.pages[page_num]
                        text = page.extract_text()
                        if text:
                            all_text += text + "\n"
                            if re.search(r'(contents|table\s+of\s+contents)', text, re.IGNORECASE):
                                for extra in range(page_num + 1, min(page_num + 5, len(pdf.pages))):
                                    extra_text = pdf.pages[extra].extract_text()
                                    if extra_text:
                                        all_text += extra_text + "\n"
                                break
                    
                    return extract_subtopics_from_text(all_text)
            else:
                with open(pdf_path, 'rb') as f:
                    reader = PyPDF2.PdfReader(f)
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
            print(f"    Error: {e}")
            return []

    def extract_subtopics_from_text(text):
        """Extract subtopic titles from text containing contents section."""
        if not text:
            return []
        
        lines = text.split('\n')
        contents_start = -1
        
        for i, line in enumerate(lines):
            if re.search(r'(contents|table\s+of\s+contents|table\s+of\s+content)', 
                         line, re.IGNORECASE):
                contents_start = i
                break
        
        if contents_start == -1:
            return []
        
        subtopics = []
        for i in range(contents_start + 1, min(contents_start + 150, len(lines))):
            line = lines[i].strip()
            
            if not line or line.isdigit():
                continue
            
            if re.search(r'^(chapter\s+\d|introduction|index)', line, re.IGNORECASE) and subtopics and len(subtopics) > 2:
                break
            
            line = re.sub(r'\s+\d+\s*$', '', line)
            line = re.sub(r'\s+\.\s+\d+\s*$', '', line)
            line = re.sub(r'\s+\.\.\s+\d+\s*$', '', line)
            
            line = re.sub(r'^[\d\.\-\•\*\s]+', '', line)
            line = re.sub(r'[\.\-\•\*\s]+$', '', line)
            
            line = line.strip()
            
            if line and len(line) > 2 and not re.search(r'^(contents|table)', line, re.IGNORECASE) and line not in subtopics:
                line = re.sub(r'\s+', ' ', line)
                subtopics.append(line)
        
        return subtopics

    # Main execution
    print("\n" + "=" * 80)
    print("PDF SUBTOPIC EXTRACTION - PROCESSING IN PROGRESS")
    print("=" * 80 + "\n")
    
    base_path = Path(r"D:\Projects\GlenVault\pdfstoconvertintonotes")
    
    output = []
    output.append("PHYSICS PDFS (24 files):\n")
    
    all_unique = set()
    
    # Physics
    physics_path = base_path / "PHYSICS"
    physics_files = sorted([f for f in os.listdir(physics_path) if f.endswith('.pdf')])
    
    print(f"Processing {len(physics_files)} Physics PDFs...\n")
    for idx, pdf_file in enumerate(physics_files, 1):
        pdf_full_path = physics_path / pdf_file
        print(f"[{idx:2d}/24] {pdf_file}...", end=" ", flush=True)
        
        subtopics = extract_contents_from_pdf(str(pdf_full_path))
        
        output.append(f"PDF: {pdf_file}")
        output.append("Subtopics:")
        if subtopics:
            for subtopic in subtopics:
                output.append(f"  - {subtopic}")
                all_unique.add(subtopic)
            print(f"✓ ({len(subtopics)} found)")
        else:
            output.append("  [No contents section found]")
            print("✗ (none found)")
        output.append("")
    
    output.append("\nCHEMISTRY PDFS (28 files):\n")
    
    # Chemistry
    chemistry_path = base_path / "CHEMISTRY"
    chemistry_files = sorted([f for f in os.listdir(chemistry_path) if f.endswith('.pdf')])
    
    print(f"\nProcessing {len(chemistry_files)} Chemistry PDFs...\n")
    for idx, pdf_file in enumerate(chemistry_files, 1):
        pdf_full_path = chemistry_path / pdf_file
        print(f"[{idx:2d}/28] {pdf_file}...", end=" ", flush=True)
        
        subtopics = extract_contents_from_pdf(str(pdf_full_path))
        
        output.append(f"PDF: {pdf_file}")
        output.append("Subtopics:")
        if subtopics:
            for subtopic in subtopics:
                output.append(f"  - {subtopic}")
                all_unique.add(subtopic)
            print(f"✓ ({len(subtopics)} found)")
        else:
            output.append("  [No contents section found]")
            print("✗ (none found)")
        output.append("")
    
    output.append("\nSUMMARY:")
    output.append(f"- Total Physics PDFs processed: 24")
    output.append(f"- Total Chemistry PDFs processed: 28")
    output.append(f"- Total unique subtopics extracted: {len(all_unique)}")
    
    result_text = '\n'.join(output)
    
    print("\n" + "=" * 80)
    print("EXTRACTION COMPLETE")
    print("=" * 80 + "\n")
    print(result_text)
    
    # Save to file
    output_file = base_path / "SUBTOPICS_EXTRACTION_RESULT.txt"
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(result_text)
    
    print(f"\n✓ Results saved to: {output_file}")

if __name__ == "__main__":
    main()
