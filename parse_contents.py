#!/usr/bin/env python3
import os
import re
from pathlib import Path

def extract_contents(file_path):
    """Extract Contents section from a text file."""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
    except UnicodeDecodeError:
        with open(file_path, 'r', encoding='latin-1') as f:
            content = f.read()
    
    # Find Contents section
    contents_match = re.search(r'Contents\s*\n+', content, re.IGNORECASE)
    if not contents_match:
        return None
    
    contents_start = contents_match.end()
    
    # Find where Contents section ends (before "Your notes" or page break indicators)
    end_patterns = [
        r'\n(?:Your notes|Note|Page \d|www\.|©)',
        r'\n\s*\n\s*\n',  # Multiple blank lines
    ]
    
    contents_end = len(content)
    for pattern in end_patterns:
        match = re.search(pattern, content[contents_start:], re.IGNORECASE)
        if match:
            contents_end = contents_start + match.start()
            break
    
    contents_section = content[contents_start:contents_end].strip()
    
    # Extract subtopics - main items only (not heavily indented subsections)
    subtopics = []
    lines = contents_section.split('\n')
    
    for line in lines:
        line = line.strip()
        
        # Skip empty lines
        if not line:
            continue
        
        # Skip lines that are just page numbers or metadata
        if re.match(r'^[\d\s]+$', line):
            continue
        
        # Skip lines that look like subsections (overly indented or started with •)
        if line.startswith('•') or line.startswith('-') and len(line) > 1 and line[1] == '-':
            continue
        
        # Extract text before page numbers
        # Pattern: "Topic Name" optionally followed by spaces and page number
        match = re.match(r'^([^0-9]+?)\s*(?:\d+\s*)?$', line)
        if match:
            topic = match.group(1).strip()
            
            # Filter out subsection indicators and very short entries
            if len(topic) > 2 and not re.match(r'^[\s•\-]+$', topic):
                subtopics.append(topic)
    
    return subtopics if subtopics else None

def main():
    extract_dir = Path(r"D:\Projects\GlenVault\tmp_pdf_extracts")
    txt_files = sorted(extract_dir.glob("*.txt"))
    
    print(f"Found {len(txt_files)} text files\n")
    print("="*80)
    
    all_results = {}
    total_subtopics = 0
    
    for txt_file in txt_files:
        pdf_name = txt_file.stem
        subtopics = extract_contents(txt_file)
        
        if subtopics:
            all_results[pdf_name] = subtopics
            total_subtopics += len(subtopics)
            
            print(f"\nPDF: {pdf_name}")
            print(f"Subtopics:")
            for i, subtopic in enumerate(subtopics, 1):
                print(f"  {i}. {subtopic}")
            print(f"Count: {len(subtopics)}")
            print("-"*80)
    
    # Summary
    print("\n" + "="*80)
    print("SUMMARY")
    print("="*80)
    print(f"\nTotal PDFs processed: {len(txt_files)}")
    print(f"PDFs with Contents sections: {len(all_results)}")
    print(f"Total subtopics identified: {total_subtopics}")
    
    # List all PDFs with counts
    print("\n" + "="*80)
    print("COMPLETE MAPPING")
    print("="*80)
    
    for pdf_name, subtopics in sorted(all_results.items()):
        print(f"\n{pdf_name} ({len(subtopics)} subtopics)")
        for subtopic in subtopics:
            print(f"  - {subtopic}")

if __name__ == "__main__":
    main()
