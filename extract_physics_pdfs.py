import os
import sys
from pathlib import Path

# Try to import pdfplumber, otherwise use PyPDF2
try:
    import pdfplumber
    use_pdfplumber = True
except ImportError:
    use_pdfplumber = False
    try:
        from PyPDF2 import PdfReader
        use_pypdf2 = True
    except ImportError:
        use_pypdf2 = False

# Fallback to basic pdf reading if available
try:
    import pypdf
    use_pypdf = True
except ImportError:
    use_pypdf = False

pdf_dir = r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS"
output_file = r"D:\Projects\GlenVault\physics_pdfs_extracted_text.txt"

# List of PDFs we need to extract
required_pdfs = [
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
    "Transfer of Thermal Energy.pdf",
]

def extract_text_pdfplumber(pdf_path):
    """Extract text using pdfplumber"""
    try:
        with pdfplumber.open(pdf_path) as pdf:
            text = ""
            for page in pdf.pages:
                text += page.extract_text() or ""
            return text
    except Exception as e:
        return f"Error extracting with pdfplumber: {str(e)}"

def extract_text_pypdf2(pdf_path):
    """Extract text using PyPDF2"""
    try:
        reader = PdfReader(pdf_path)
        text = ""
        for page in reader.pages:
            text += page.extract_text() or ""
        return text
    except Exception as e:
        return f"Error extracting with PyPDF2: {str(e)}"

def extract_text_pypdf(pdf_path):
    """Extract text using pypdf"""
    try:
        reader = pypdf.PdfReader(pdf_path)
        text = ""
        for page in reader.pages:
            text += page.extract_text() or ""
        return text
    except Exception as e:
        return f"Error extracting with pypdf: {str(e)}"

# Determine which method to use
if use_pdfplumber:
    extract_fn = extract_text_pdfplumber
    method = "pdfplumber"
elif use_pypdf2:
    extract_fn = extract_text_pypdf2
    method = "PyPDF2"
elif use_pypdf:
    extract_fn = extract_text_pypdf
    method = "pypdf"
else:
    print("ERROR: No PDF extraction library found!")
    print("Please install one of: pdfplumber, PyPDF2, or pypdf")
    sys.exit(1)

print(f"Using {method} for PDF extraction\n")

# Extract text from all PDFs
results = {}
for pdf_name in required_pdfs:
    pdf_path = os.path.join(pdf_dir, pdf_name)
    
    if os.path.exists(pdf_path):
        print(f"Extracting: {pdf_name}...")
        text = extract_fn(pdf_path)
        results[pdf_name] = text
    else:
        print(f"MISSING: {pdf_name}")
        results[pdf_name] = "FILE NOT FOUND"

# Write results to output file
with open(output_file, 'w', encoding='utf-8') as f:
    f.write("=" * 80 + "\n")
    f.write("PHYSICS PDF TEXT EXTRACTION RESULTS\n")
    f.write("=" * 80 + "\n\n")
    
    for pdf_name in required_pdfs:
        text = results[pdf_name]
        f.write(f"\n{'=' * 80}\n")
        f.write(f"FILE: {pdf_name}\n")
        f.write(f"{'=' * 80}\n\n")
        f.write(text)
        f.write("\n\n")

print(f"\n✓ Extraction complete! Results saved to: {output_file}")

# Print summary to console
print("\nSUMMARY:")
print("-" * 80)
for pdf_name in required_pdfs:
    text = results[pdf_name]
    if text == "FILE NOT FOUND":
        status = "MISSING"
    elif text.startswith("Error"):
        status = "ERROR"
    else:
        char_count = len(text)
        status = f"✓ ({char_count} chars)"
    print(f"{pdf_name:<50} {status}")
