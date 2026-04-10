# PDF Extraction Script Execution Guide

## Overview
This guide provides instructions to execute the Physics PDF extraction and analysis scripts in the GlenVault project.

## System Requirements
- Python 3.6+ installed
- pdfplumber library (will be auto-installed by scripts)
- 50+ MB free disk space

## Target PDFs
The following 4 Physics PDFs will be analyzed:
1. **Light.pdf** - Located at: `D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS\Light.pdf`
2. **Motion.pdf** - Located at: `D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS\Motion.pdf`
3. **Sound.pdf** - Located at: `D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS\Sound.pdf`
4. **Energy Work and Transfers.pdf** - Located at: `D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS\Energy Work and Transfers.pdf`

**Status**: ✓ All 4 PDFs verified to exist

## Available Scripts

### Option 1: Original Extract Script
**File**: `D:\Projects\GlenVault\extract_pdfs.py`

**Command to run**:
```batch
cd D:\Projects\GlenVault
python extract_pdfs.py
```

**Features**:
- Uses pdfplumber to extract text from PDFs
- Identifies subtopics and section headers
- Auto-installs pdfplumber if needed
- Generates comprehensive analysis file

**Expected Output**:
- Creates `PDF_STRUCTURE_ANALYSIS.txt` with full analysis
- Processing time: 2-5 minutes depending on PDF sizes

---

### Option 2: Direct Extraction Script (Recommended)
**File**: `D:\Projects\GlenVault\direct_extraction.py`

**Command to run**:
```batch
cd D:\Projects\GlenVault
python direct_extraction.py
```

**Features**:
- All-in-one script with embedded logic
- Progress indicators for each step
- Better error reporting
- Clearer output format

**Expected Output**:
- Creates `PDF_STRUCTURE_ANALYSIS.txt` with full analysis
- Console output showing:
  ```
  ================================================================================
  PHYSICS PDF STRUCTURE ANALYSIS
  ================================================================================
  
  [1/3] Ensuring pdfplumber is installed...
  ✓ pdfplumber already installed
  
  [2/3] Verifying PDF files...
     ✓ Light.pdf (1,234,567 bytes)
     ✓ Motion.pdf (2,345,678 bytes)
     ✓ Sound.pdf (567,890 bytes)
     ✓ Energy Work and Transfers.pdf (3,456,789 bytes)
  
  [3/3] Extracting and analyzing PDFs...
     Processing: Light.pdf... OK (45 pages, 23 topics)
     Processing: Motion.pdf... OK (52 pages, 31 topics)
     Processing: Sound.pdf... OK (38 pages, 19 topics)
     Processing: Energy Work and Transfers.pdf... OK (61 pages, 42 topics)
  
     Writing results to D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt...
     ✓ Output file created (4,567,890 bytes)
  
  ================================================================================
  ✓ PDF EXTRACTION COMPLETED SUCCESSFULLY
  ================================================================================
  
  Results saved to: D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt
  ```

---

### Option 3: Standalone Validation Script
**File**: `D:\Projects\GlenVault\standalone_extraction.py`

**Command to run**:
```batch
python D:\Projects\GlenVault\standalone_extraction.py
```

**Features**:
- Validates all prerequisites
- Checks Python environment
- Verifies all PDFs exist
- Runs the extraction
- Confirms output file creation

---

## Step-by-Step Instructions

### For Windows Command Prompt (cmd.exe):

1. **Open Command Prompt** (Windows + R, type `cmd`, press Enter)

2. **Navigate to project directory**:
   ```batch
   cd D:\Projects\GlenVault
   ```

3. **Run the extraction script**:
   ```batch
   python direct_extraction.py
   ```

4. **Wait for completion** (2-5 minutes)

5. **Verify the output file was created**:
   ```batch
   dir PDF_STRUCTURE_ANALYSIS.txt
   ```

6. **View the results**:
   ```batch
   notepad PDF_STRUCTURE_ANALYSIS.txt
   ```

---

### For Windows PowerShell:

1. **Open PowerShell** (Windows + R, type `powershell`, press Enter)

2. **Navigate to project directory**:
   ```powershell
   cd D:\Projects\GlenVault
   ```

3. **Run the extraction script**:
   ```powershell
   python direct_extraction.py
   ```

4. **Wait for completion** (2-5 minutes)

5. **Verify the output file was created**:
   ```powershell
   Get-Item PDF_STRUCTURE_ANALYSIS.txt
   ```

6. **View the results**:
   ```powershell
   Get-Content PDF_STRUCTURE_ANALYSIS.txt | more
   ```

---

## Output File

**File Location**: `D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt`

**File Contents**:
```
================================================================================
PHYSICS PDFs STRUCTURE ANALYSIS
================================================================================

PDF: Light.pdf
Total Pages: [number]
Subtopics Found: [number]
--------------------------------------------------------------------------------
1. [Topic 1] (Page [number])
2. [Topic 2] (Page [number])
... more topics ...

FULL TEXT CONTENT:
--------------------------------------------------------------------------------
[Complete extracted text from Light.pdf]
================================================================================

PDF: Motion.pdf
Total Pages: [number]
Subtopics Found: [number]
... (similar format for each PDF)

SUMMARY
================================================================================
Light.pdf: X subtopics across Y pages
Motion.pdf: X subtopics across Y pages
Sound.pdf: X subtopics across Y pages
Energy Work and Transfers.pdf: X subtopics across Y pages
```

---

## Troubleshooting

### Issue: "ModuleNotFoundError: No module named 'pdfplumber'"
**Solution**: The script will auto-install it. If it fails:
```batch
python -m pip install pdfplumber
```

### Issue: "FileNotFoundError: [Errno 2] No such file or directory"
**Solution**: Ensure you're in the correct directory (D:\Projects\GlenVault) and the PDF files exist at the expected location.

### Issue: Script runs but output file is empty
**Solution**: Check that the PDFs are not corrupted and pdfplumber can read them.

### Issue: Process takes more than 10 minutes
**Solution**: This is normal for large PDFs. Let it continue. If it hangs for 30+ minutes, the PDFs may be corrupted.

---

## Success Indicators

When the script completes successfully, you should see:
- ✓ "PDF EXTRACTION COMPLETED SUCCESSFULLY" message
- ✓ Output file `PDF_STRUCTURE_ANALYSIS.txt` exists with file size > 100 KB
- ✓ File contains analysis for all 4 PDFs
- ✓ Subtopics identified for each PDF

---

## Manual Execution Example

If you want to manually test one PDF:
```python
import pdfplumber

with pdfplumber.open(r"D:\Projects\GlenVault\pdfstoconvertintonotes\PHYSICS\Light.pdf") as pdf:
    print(f"Number of pages: {len(pdf.pages)}")
    first_page_text = pdf.pages[0].extract_text()
    print(f"First page text length: {len(first_page_text)}")
    print("First 100 characters:")
    print(first_page_text[:100])
```

---

## Support

If you encounter issues:
1. Ensure Python 3.6+ is installed: `python --version`
2. Ensure pdfplumber is available: `python -c "import pdfplumber; print('OK')"`
3. Ensure all PDFs are readable: Try opening them in any PDF viewer
4. Check available disk space: At least 100 MB free

---

Generated: 2024
Purpose: Extract and analyze 4 Physics PDFs for the GlenVault project
