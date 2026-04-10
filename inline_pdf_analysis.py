#!/usr/bin/env python3
"""
Inline PDF Analysis - Direct execution
"""

import os
import sys
import re
import subprocess

# Ensure pdfplumber is installed
print("Checking pdfplumber installation...")
try:
    import pdfplumber
    print("✓ pdfplumber is already installed")
except ImportError:
    print("Installing pdfplumber...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber", "-q"])
    import pdfplumber
    print("✓ pdfplumber installed successfully")

def extract_pdf_text(pdf_path):
    """Extract all text from a PDF file"""
    content = []
    try:
        with pdfplumber.open(pdf_path) as pdf:
            num_pages = len(pdf.pages)
            for page_num in range(num_pages):
                page = pdf.pages[page_num]
                text = page.extract_text()
                if text:
                    content.append({
                        'page': page_num + 1,
                        'text': text
                    })
        return content
    except Exception as e:
        print(f"ERROR extracting {pdf_path}: {str(e)}")
        return None

def find_subtopics(content):
    """Find all subtopic sections in the extracted content"""
    subtopics = {}
    
    if not content:
        return subtopics
    
    for page_data in content:
        page_num = page_data['page']
        text = page_data['text']
        lines = text.split('\n')
        
        for line in lines:
            line_stripped = line.strip()
            
            # Skip empty or very short lines
            if len(line_stripped) < 4:
                continue
            
            # Pattern 1: Numbered sections like "1.1 Title" or "2 Title"
            match = re.match(r'^(\d+(?:\.\d+)?)\s+([A-Z].{3,})$', line_stripped)
            if match:
                num_part = match.group(1)
                title_part = match.group(2)
                key = f"{num_part} {title_part}"
                if key not in subtopics:
                    subtopics[key] = page_num
                continue
            
            # Pattern 2: ALL CAPS headers (minimum length check)
            if line_stripped.isupper() and len(line_stripped) > 10:
                word_count = len(line_stripped.split())
                # Require at least 2 words and not just numbers
                if word_count >= 2 and not re.match(r'^\d+$', line_stripped):
                    if line_stripped not in subtopics:
                        subtopics[line_stripped] = page_num
    
    return subtopics

def analyze_single_pdf(pdf_path):
    """Analyze a single PDF file"""
    pdf_name = os.path.basename(pdf_path)
    
    print(f"   Processing: {pdf_name}...", end=' ', flush=True)
    
    # Extract text
    content = extract_pdf_text(pdf_path)
    if content is None:
        print("FAILED")
        return None
    
    if not content:
        print("FAILED (empty)")
        return None
    
    # Get total pages
    total_pages = max(c['page'] for c in content)
    
    # Combine all text
    full_text = '\n\n=== PAGE BREAK ===\n\n'.join(c['text'] for c in content)
    
    # Find subtopics
    subtopics = find_subtopics(content)
    
    print("OK")
    
    return {
        'name': pdf_name,
        'total_pages': total_pages,
        'subtopics': subtopics,
        'full_text': full_text
    }

def main():
    """Main execution function"""
    
    print("="*80)
    print("PHYSICS PDF STRUCTURE ANALYSIS")
    print("="*80)
    print()
    
    # Configuration
    pdf_directory = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
    target_pdfs = [
        "Light.pdf",
        "Motion.pdf",
        "Sound.pdf",
        "Energy Work and Transfers.pdf"
    ]
    output_file = r"D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt"
    
    # Step 1: Verify pdfplumber is available
    print("[1/3] Verifying dependencies...")
    try:
        import pdfplumber as pdf_lib
        print("   ✓ pdfplumber available")
    except ImportError:
        print("   ✗ pdfplumber not available")
        return 1
    print()
    
    # Step 2: Verify PDF files exist
    print("[2/3] Verifying PDF files...")
    missing = []
    for pdf_name in target_pdfs:
        pdf_path = os.path.join(pdf_directory, pdf_name)
        if os.path.exists(pdf_path):
            print(f"   ✓ {pdf_name}")
        else:
            print(f"   ✗ {pdf_name}")
            missing.append(pdf_name)
    
    if missing:
        print(f"\nERROR: {len(missing)} PDF file(s) not found!")
        return 1
    print()
    
    # Step 3: Extract and analyze PDFs
    print("[3/3] Extracting and analyzing...")
    analyses = []
    
    for pdf_name in target_pdfs:
        pdf_path = os.path.join(pdf_directory, pdf_name)
        result = analyze_single_pdf(pdf_path)
        if result:
            analyses.append(result)
    
    print()
    
    if not analyses:
        print("ERROR: No PDFs were successfully analyzed!")
        return 1
    
    # Step 4: Write output file
    print("Writing output file...")
    
    try:
        with open(output_file, 'w', encoding='utf-8') as f:
            # Header
            f.write("="*80 + "\n")
            f.write("PHYSICS PDFs STRUCTURE ANALYSIS\n")
            f.write("="*80 + "\n\n")
            
            # Process each PDF
            for analysis in analyses:
                f.write(f"PDF: {analysis['name']}\n")
                f.write(f"Total Pages: {analysis['total_pages']}\n")
                f.write(f"Subtopics Found: {len(analysis['subtopics'])}\n")
                f.write("-"*80 + "\n")
                
                # List subtopics
                if analysis['subtopics']:
                    f.write("SUBTOPICS:\n")
                    for idx, (topic, page) in enumerate(sorted(analysis['subtopics'].items()), 1):
                        f.write(f"{idx}. {topic} (Page {page})\n")
                    f.write("\n")
                else:
                    f.write("No structured subtopics identified\n\n")
                
                # Full text
                f.write("-"*80 + "\n")
                f.write("FULL EXTRACTED TEXT:\n")
                f.write("-"*80 + "\n")
                f.write(analysis['full_text'])
                f.write("\n\n")
                f.write("="*80 + "\n\n")
            
            # Summary section
            f.write("SUMMARY\n")
            f.write("="*80 + "\n")
            total_subtopics = sum(len(a['subtopics']) for a in analyses)
            f.write(f"Total PDFs Analyzed: {len(analyses)}\n")
            f.write(f"Total Subtopics Found: {total_subtopics}\n")
            f.write("\nBreakdown by PDF:\n")
            for analysis in analyses:
                f.write(f"  - {analysis['name']}: {len(analysis['subtopics'])} subtopics, {analysis['total_pages']} pages\n")
        
        # Verify file was created
        if os.path.exists(output_file):
            file_size = os.path.getsize(output_file)
            print(f"   ✓ Output file created: {output_file}")
            print(f"   ✓ File size: {file_size:,} bytes")
        else:
            print(f"   ✗ Output file not created!")
            return 1
        
        print()
        print("="*80)
        print("✓ PDF EXTRACTION AND ANALYSIS COMPLETED SUCCESSFULLY")
        print("="*80)
        print()
        print(f"Results saved to: {output_file}")
        print(f"Total PDFs processed: {len(analyses)}")
        print(f"Total subtopics found: {total_subtopics}")
        
        return 0
        
    except Exception as e:
        print(f"ERROR: Failed to write output file: {str(e)}")
        return 1

if __name__ == "__main__":
    exit_code = main()
    sys.exit(exit_code)
