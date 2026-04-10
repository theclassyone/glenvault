#!/usr/bin/env python3
import os
import sys
import re
from pathlib import Path

# Ensure pdfplumber is installed
try:
    import pdfplumber
except ImportError:
    print("Installing pdfplumber...")
    os.system(f"{sys.executable} -m pip install -q pdfplumber")
    import pdfplumber

print("\n" + "=" * 80)
print("EXTRACTING SUBTOPICS FROM 52 PDF FILES")
print("=" * 80 + "\n")

def extract_subtopics(pdf_path):
    try:
        with pdfplumber.open(pdf_path) as pdf:
            all_text = ""
            for page_num in range(min(15, len(pdf.pages))):
                page = pdf.pages[page_num]
                text = page.extract_text()
                if text:
                    all_text += text + "\n"
                    if re.search(r'(contents|table\s+of\s+contents)', text, re.IGNORECASE):
                        for extra in range(page_num + 1, min(page_num + 5, len(pdf.pages))):
                            ext_text = pdf.pages[extra].extract_text()
                            if ext_text:
                                all_text += ext_text + "\n"
                        break
            
            return extract_from_text(all_text)
    except Exception as e:
        return []

def extract_from_text(text):
    if not text:
        return []
    
    lines = text.split('\n')
    start = -1
    
    for i, line in enumerate(lines):
        if re.search(r'(contents|table\s+of\s+contents)', line, re.IGNORECASE):
            start = i
            break
    
    if start == -1:
        return []
    
    subtopics = []
    for i in range(start + 1, min(start + 150, len(lines))):
        line = lines[i].strip()
        
        if not line or line.isdigit():
            continue
        
        if re.search(r'^(chapter|introduction|index)', line, re.IGNORECASE) and len(subtopics) > 2:
            break
        
        line = re.sub(r'\s+\d+\s*$', '', line)
        line = re.sub(r'\s+\.\s+\d+\s*$', '', line)
        line = re.sub(r'^[\d\.\-\•\*\s]+', '', line)
        line = re.sub(r'[\.\-\•\*\s]+$', '', line)
        line = line.strip()
        
        if line and len(line) > 2 and line not in subtopics:
            line = re.sub(r'\s+', ' ', line)
            subtopics.append(line)
    
    return subtopics

# Process directories
base_path = Path(r"D:\Projects\GlenVault\pdfstoconvertintonotes")
physics_path = base_path / "PHYSICS"
chemistry_path = base_path / "CHEMISTRY"

output = []
output.append("PHYSICS PDFS (24 files):\n")

all_unique = set()
total_physics_topics = 0
total_chemistry_topics = 0

# Physics
print("Processing Physics PDFs...")
physics_files = sorted([f for f in os.listdir(physics_path) if f.endswith('.pdf')])

for idx, pdf_file in enumerate(physics_files, 1):
    print(f"  [{idx:2d}/24] {pdf_file[:50]:50s} ...", end=" ", flush=True)
    
    subtopics = extract_subtopics(str(physics_path / pdf_file))
    
    output.append(f"PDF: {pdf_file}")
    output.append("Subtopics:")
    if subtopics:
        for subtopic in subtopics:
            output.append(f"  - {subtopic}")
            all_unique.add(subtopic)
            total_physics_topics += 1
        print(f"✓ ({len(subtopics)})")
    else:
        output.append("  [No contents section found]")
        print("✗")
    output.append("")

output.append("\nCHEMISTRY PDFS (28 files):\n")

# Chemistry
print("\nProcessing Chemistry PDFs...")
chemistry_files = sorted([f for f in os.listdir(chemistry_path) if f.endswith('.pdf')])

for idx, pdf_file in enumerate(chemistry_files, 1):
    print(f"  [{idx:2d}/28] {pdf_file[:50]:50s} ...", end=" ", flush=True)
    
    subtopics = extract_subtopics(str(chemistry_path / pdf_file))
    
    output.append(f"PDF: {pdf_file}")
    output.append("Subtopics:")
    if subtopics:
        for subtopic in subtopics:
            output.append(f"  - {subtopic}")
            all_unique.add(subtopic)
            total_chemistry_topics += 1
        print(f"✓ ({len(subtopics)})")
    else:
        output.append("  [No contents section found]")
        print("✗")
    output.append("")

output.append("\nSUMMARY:")
output.append(f"- Total Physics PDFs processed: 24")
output.append(f"- Total Chemistry PDFs processed: 28")
output.append(f"- Total unique subtopics extracted: {len(all_unique)}")

result = '\n'.join(output)

print("\n" + "=" * 80)
print("RESULTS:")
print("=" * 80 + "\n")
print(result)

# Save
output_file = base_path / "SUBTOPICS_EXTRACTION_RESULT.txt"
with open(output_file, 'w', encoding='utf-8') as f:
    f.write(result)

print(f"\n✓ Saved to: {output_file}")
