#!/usr/bin/env python3
import os
import sys
import re

# Try to import pdfplumber, install if not available
try:
    import pdfplumber
except ImportError:
    print("Installing pdfplumber...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber", "-q"])
    import pdfplumber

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
    "Transfer of Thermal Energy.pdf"
]

pdf_dir = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"

def extract_toc_from_pdf(pdf_path):
    """Extract table of contents from PDF"""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            toc_text = ""
            for page_num in range(min(10, len(pdf.pages))):
                page = pdf.pages[page_num]
                text = page.extract_text()
                if text:
                    toc_text += text + "\n"
            return toc_text
    except Exception as e:
        return f"Error: {e}"

def parse_toc_section(text):
    """Parse TOC text to extract subtopic titles"""
    lines = text.split('\n')
    subtopics = []
    in_toc = False
    found_contents = False
    
    for line in lines:
        # Look for Contents or Table of Contents
        if re.search(r'\b(contents?|table\s+of\s+contents)\b', line, re.IGNORECASE):
            in_toc = True
            found_contents = True
            continue
        
        if in_toc:
            stripped = line.strip()
            
            # End TOC at blank lines or page break indicators
            if not stripped:
                if len(subtopics) > 3:  # Only break if we have some content
                    break
                continue
            
            # Skip if line is just dots or numbers
            if re.match(r'^\.+$', stripped) or re.match(r'^\d+$', stripped):
                continue
            
            # Remove trailing page numbers (pattern: space + dots + numbers or just numbers)
            cleaned = re.sub(r'\s+\.+\s*\d+\s*$', '', stripped)
            cleaned = re.sub(r'\s+\d+\s*$', '', cleaned).strip()
            
            # Skip if too short or mostly whitespace/dots
            if len(cleaned) > 3 and not re.match(r'^\.{3,}', cleaned):
                subtopics.append(cleaned)
    
    return subtopics if found_contents else []

# Main execution
all_results = []

for pdf_file in pdf_files:
    pdf_path = os.path.join(pdf_dir, pdf_file)
    
    if not os.path.exists(pdf_path):
        all_results.append((pdf_file, None, "File not found"))
        print(f"✗ {pdf_file}")
        continue
    
    print(f"Processing: {pdf_file}...", end="")
    sys.stdout.flush()
    
    try:
        toc_text = extract_toc_from_pdf(pdf_path)
        subtopics = parse_toc_section(toc_text)
        all_results.append((pdf_file, subtopics, None))
        print(" ✓")
    except Exception as e:
        all_results.append((pdf_file, None, str(e)))
        print(f" ✗")

# Print results
print("\n" + "=" * 80 + "\n")

for pdf_file, subtopics, error in all_results:
    print(f"PDF: {pdf_file}")
    if error:
        print(f"Error: {error}\n")
    elif subtopics:
        print("Subtopics:")
        for topic in subtopics:
            print(f"- {topic}")
        print()
    else:
        print("Subtopics: No table of contents found in first 10 pages\n")

# Save to file
output_path = os.path.join(pdf_dir, "..", "PHYSICS_TOC_EXTRACTION.txt")
with open(output_path, "w", encoding="utf-8") as f:
    for pdf_file, subtopics, error in all_results:
        f.write(f"PDF: {pdf_file}\n")
        if error:
            f.write(f"Error: {error}\n\n")
        elif subtopics:
            f.write("Subtopics:\n")
            for topic in subtopics:
                f.write(f"- {topic}\n")
            f.write("\n")
        else:
            f.write("Subtopics: No table of contents found in first 10 pages\n\n")

print("=" * 80)
print(f"Results saved to: {output_path}")
