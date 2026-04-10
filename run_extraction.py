#!/usr/bin/env python3
import subprocess
import sys

# Run the extract_pdfs.py script
result = subprocess.run([sys.executable, "D:\\Projects\\GlenVault\\extract_pdfs.py"], cwd="D:\\Projects\\GlenVault", capture_output=True, text=True)

print("STDOUT:")
print(result.stdout)

if result.stderr:
    print("\nSTDERR:")
    print(result.stderr)

print(f"\nReturn code: {result.returncode}")

# Check if output file was created
import os
output_file = r"D:\Projects\GlenVault\PDF_STRUCTURE_ANALYSIS.txt"
if os.path.exists(output_file):
    file_size = os.path.getsize(output_file)
    print(f"\n✓ Output file created: {output_file}")
    print(f"  File size: {file_size} bytes")
else:
    print(f"\n✗ Output file NOT created at: {output_file}")

sys.exit(result.returncode)
