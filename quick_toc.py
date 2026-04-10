import os, sys, subprocess, re
try:
    import pdfplumber
except:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pdfplumber", "-q"])
    import pdfplumber

pdfs = ["Energy Sources.pdf","Energy Work and Transfers.pdf","General Properties of Waves.pdf","Kinetic Particle Model of Matter.pdf","Light.pdf","Mass, Weight And Density.pdf","Moments.pdf","Momentum.pdf","Motion.pdf","Physical Quantities & Measurement.pdf","Pressure.pdf","Radioactivity.pdf","Simple Phenomena of Magnetism.pdf","Sound.pdf","Stars and The Universe.pdf","The Nuclear Model of the Atom.pdf","Thermal Properties and Temperature.pdf","Transfer of Thermal Energy.pdf"]
pdf_dir = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"

def get_toc(pdf_path):
    try:
        with pdfplumber.open(pdf_path) as pdf:
            text = "\n".join(page.extract_text() or "" for page in pdf.pages[:10])
            lines = text.split('\n')
            toc = []
            in_toc = False
            for line in lines:
                if re.search(r'\bcontents?\b', line, re.I):
                    in_toc = True
                    continue
                if in_toc:
                    s = line.strip()
                    if not s or len(s) < 3:
                        if len(toc) > 2: break
                        continue
                    if re.match(r'^\.+$|^\d+$', s):
                        continue
                    s = re.sub(r'\s+\.+\s*\d+\s*$', '', s)
                    s = re.sub(r'\s+\d+\s*$', '', s).strip()
                    if len(s) > 3 and not re.match(r'^\.{3,}', s):
                        toc.append(s)
            return toc
    except Exception as e:
        return [f"ERROR: {e}"]

with open(r"D:\Projects\GlenVault\PHYSICS_TOC_EXTRACTION.txt", "w", encoding="utf-8") as f:
    for pdf in pdfs:
        path = os.path.join(pdf_dir, pdf)
        if os.path.exists(path):
            toc = get_toc(path)
            f.write(f"PDF: {pdf}\nSubtopics:\n")
            if toc and not toc[0].startswith("ERROR"):
                for t in toc:
                    f.write(f"- {t}\n")
            f.write("\n")
        else:
            f.write(f"PDF: {pdf}\nError: File not found\n\n")
print("Done")
