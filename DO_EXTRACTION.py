#!/usr/bin/env python3
"""
Minimal PDF extraction script with no external deps initially
Then upgrades to pdfplumber if available
"""
import os
import sys
import re
from pathlib import Path

print("=" * 80)
print("PDF SUBTOPIC EXTRACTION SYSTEM")
print("=" * 80)
print("\nInitializing PDF processing library...")

# Try pdfplumber first
try:
    import pdfplumber
    print("✓ pdfplumber is available")
    USE_PDFPLUMBER = True
except ImportError:
    print("✗ pdfplumber not available, installing...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "pdfplumber"])
    import pdfplumber
    print("✓ pdfplumber installed successfully")
    USE_PDFPLUMBER = True

def safe_extract(pdf_path):
    """Safely extract subtopics from PDF"""
    try:
        return extract_from_pdf(pdf_path)
    except Exception as e:
        print(f"    ERROR: {str(e)[:50]}")
        return []

def extract_from_pdf(pdf_path):
    """Extract table of contents from PDF"""
    with pdfplumber.open(pdf_path) as pdf:
        full_text = ""
        # Extract from first 20 pages to find TOC
        for idx in range(min(20, len(pdf.pages))):
            page = pdf.pages[idx]
            text = page.extract_text() or ""
            full_text += text + "\n"
            # Once we have TOC, we can stop reading
            if "contents" in text.lower() and idx > 1:
                # Get a few more pages to ensure we have full TOC
                for extra_idx in range(idx+1, min(idx+4, len(pdf.pages))):
                    full_text += pdf.pages[extra_idx].extract_text() or ""
                break
        
        return parse_toc(full_text)

def parse_toc(text):
    """Parse table of contents from extracted text"""
    lines = text.split('\n')
    
    # Find TOC section
    toc_start = -1
    for i, line in enumerate(lines):
        if re.search(r'\b(contents?|table of contents?)\b', line, re.I):
            toc_start = i
            break
    
    if toc_start < 0:
        return []
    
    # Extract TOC items
    items = []
    for i in range(toc_start + 1, min(toc_start + 200, len(lines))):
        line = lines[i].strip()
        
        # Skip empty or numeric-only lines
        if not line or line.isdigit():
            continue
        
        # Stop if we hit the next major section
        if re.search(r'^(?:Chapter|Introduction|Index|Appendix|References)', line, re.I):
            if items:  # Only break if we already found items
                break
        
        # Remove page numbers from end
        line = re.sub(r'\s*\.+\s*\d+\s*$', '', line)  # "...123" format
        line = re.sub(r'\s+\d+\s*$', '', line)  # "   123" format
        
        # Remove leading numbering/bullets
        line = re.sub(r'^[\s\d\.\-•*]+', '', line)
        
        # Remove trailing dots/dashes
        line = re.sub(r'[\.\-•*\s]+$', '', line)
        
        line = line.strip()
        
        # Validate
        if len(line) > 2 and not re.search(r'^(contents?|table)', line, re.I):
            if line not in items:
                items.append(line)
    
    return items

# Main execution
print("\nStarting extraction...\n")

base_dir = Path(r"D:\Projects\GlenVault\pdfstoconvertintonotes")
output = []
all_topics_set = set()

# Process Physics
output.append("PHYSICS PDFS (24 files):\n")
physics_dir = base_dir / "PHYSICS"
physics_files = sorted([f for f in os.listdir(physics_dir) if f.endswith('.pdf')])

print("Processing Physics PDFs:")
for idx, fname in enumerate(physics_files, 1):
    fpath = physics_dir / fname
    print(f"  [{idx:2d}/24] {fname:50s}", end=" ")
    sys.stdout.flush()
    
    topics = safe_extract(str(fpath))
    
    output.append(f"PDF: {fname}")
    output.append("Subtopics:")
    if topics:
        for topic in topics:
            output.append(f"  - {topic}")
            all_topics_set.add(topic)
        print(f"✓ ({len(topics)} found)")
    else:
        output.append("  [No contents section found]")
        print("✗ (no contents)")
    output.append("")

# Process Chemistry
output.append("\nCHEMISTRY PDFS (28 files):\n")
chemistry_dir = base_dir / "CHEMISTRY"
chemistry_files = sorted([f for f in os.listdir(chemistry_dir) if f.endswith('.pdf')])

print("\nProcessing Chemistry PDFs:")
for idx, fname in enumerate(chemistry_files, 1):
    fpath = chemistry_dir / fname
    print(f"  [{idx:2d}/28] {fname:50s}", end=" ")
    sys.stdout.flush()
    
    topics = safe_extract(str(fpath))
    
    output.append(f"PDF: {fname}")
    output.append("Subtopics:")
    if topics:
        for topic in topics:
            output.append(f"  - {topic}")
            all_topics_set.add(topic)
        print(f"✓ ({len(topics)} found)")
    else:
        output.append("  [No contents section found]")
        print("✗ (no contents)")
    output.append("")

# Add summary
output.append("\nSUMMARY:")
output.append(f"- Total Physics PDFs processed: 24")
output.append(f"- Total Chemistry PDFs processed: 28")
output.append(f"- Total unique subtopics extracted: {len(all_topics_set)}")

# Output
result = '\n'.join(output)
print("\n" + "=" * 80)
print("RESULTS:")
print("=" * 80)
print(result)

# Save to file
out_file = base_dir / "SUBTOPICS_EXTRACTION_FINAL.txt"
with open(out_file, 'w', encoding='utf-8') as f:
    f.write(result)

print(f"\n✓ Results saved to: {out_file}")
