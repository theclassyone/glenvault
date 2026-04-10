import os
import sys
import re
import json

# Add current directory to path
sys.path.insert(0, r'D:\Projects\GlenVault')

# Try import with auto-install
try:
    import pdfplumber
except ImportError:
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

def extract_and_parse_toc(pdf_path):
    """Extract and parse table of contents from PDF"""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            # Extract text from first 10 pages
            full_text = ""
            for page_num in range(min(10, len(pdf.pages))):
                page = pdf.pages[page_num]
                text = page.extract_text()
                if text:
                    full_text += text + "\n"
            
            # Find and extract TOC
            subtopics = []
            lines = full_text.split('\n')
            in_toc = False
            
            for line in lines:
                # Look for Contents header
                if re.search(r'\b(contents?|table\s+of\s+contents)\b', line, re.IGNORECASE):
                    in_toc = True
                    continue
                
                if in_toc:
                    stripped = line.strip()
                    
                    # Stop at empty lines after we have content
                    if not stripped:
                        if len(subtopics) > 3:
                            break
                        continue
                    
                    # Skip pure numbers or dots
                    if re.match(r'^\.+$', stripped) or re.match(r'^\d+$', stripped):
                        continue
                    
                    # Remove page numbers
                    cleaned = re.sub(r'\s+\.+\s*\d+\s*$', '', stripped)
                    cleaned = re.sub(r'\s+\d+\s*$', '', cleaned).strip()
                    
                    # Add if valid
                    if len(cleaned) > 3 and not re.match(r'^\.{3,}', cleaned):
                        subtopics.append(cleaned)
            
            return subtopics if subtopics else None
    except Exception as e:
        return f"ERROR: {str(e)}"

# Process all PDFs
results = {}

for pdf_file in pdf_files:
    pdf_path = os.path.join(pdf_dir, pdf_file)
    
    if not os.path.exists(pdf_path):
        results[pdf_file] = "FILE_NOT_FOUND"
        continue
    
    subtopics = extract_and_parse_toc(pdf_path)
    results[pdf_file] = subtopics

# Save results as JSON for reliable retrieval
output_json = os.path.join(pdf_dir, "..", "PHYSICS_TOC_DATA.json")
with open(output_json, "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2, ensure_ascii=False)

# Also save as formatted text
output_txt = os.path.join(pdf_dir, "..", "PHYSICS_TOC_EXTRACTION.txt")
with open(output_txt, "w", encoding="utf-8") as f:
    for pdf_file, subtopics in sorted(results.items()):
        f.write(f"PDF: {pdf_file}\n")
        if isinstance(subtopics, str):
            f.write(f"{subtopics}\n\n")
        elif subtopics:
            f.write("Subtopics:\n")
            for topic in subtopics:
                f.write(f"- {topic}\n")
            f.write("\n")
        else:
            f.write("Subtopics: No table of contents found\n\n")

print("Complete!")
print(f"JSON output: {output_json}")
print(f"Text output: {output_txt}")
