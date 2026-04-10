#!/usr/bin/env python3
"""
Standalone TOC Extraction Tool
Auto-installs dependencies and extracts TOCs from Physics PDFs
"""

if __name__ == "__main__":
    import os
    import sys
    import subprocess
    import re
    import json
    from pathlib import Path
    
    # Install pdfplumber
    try:
        import pdfplumber
    except ImportError:
        print("Installing pdfplumber...")
        subprocess.run([sys.executable, "-m", "pip", "install", "pdfplumber"], 
                      capture_output=True)
        import pdfplumber
    
    PDF_DIR = Path(r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS")
    OUTPUT = Path(r"D:\Projects\GlenVault\PHYSICS_TOC_EXTRACTION.txt")
    
    pdfs = [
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
    
    def get_toc(pdf_path):
        try:
            with pdfplumber.open(pdf_path) as pdf:
                text = "\n".join(
                    page.extract_text() or "" 
                    for page in pdf.pages[:10]
                )
                lines = text.split('\n')
                toc = []
                in_toc = False
                
                for line in lines:
                    if re.search(r'\b(table\s+of\s+)?contents\b', line, re.I):
                        in_toc = True
                        continue
                    
                    if in_toc:
                        s = line.strip()
                        if not s or len(s) < 3:
                            if len(toc) > 2:
                                break
                            continue
                        if re.match(r'^\.+$|^\d+$', s):
                            continue
                        s = re.sub(r'\s+\.+\s*\d+\s*$', '', s)
                        s = re.sub(r'\s+\d+\s*$', '', s).strip()
                        if len(s) > 3 and not re.match(r'^\.{3,}', s):
                            toc.append(s)
                
                return toc
        except Exception as e:
            return None
    
    with open(OUTPUT, "w", encoding="utf-8") as f:
        f.write("=" * 100 + "\n")
        f.write("PHYSICS PDFS - TABLE OF CONTENTS EXTRACTION\n")
        f.write("=" * 100 + "\n\n")
        
        for pdf in pdfs:
            path = PDF_DIR / pdf
            f.write(f"PDF: {pdf}\n")
            
            if path.exists():
                toc = get_toc(path)
                if toc:
                    f.write("Subtopics:\n")
                    for t in toc:
                        f.write(f"- {t}\n")
                else:
                    f.write("Subtopics: No table of contents found\n")
            else:
                f.write("Error: File not found\n")
            
            f.write("\n")
    
    print("Extraction complete: " + str(OUTPUT))
