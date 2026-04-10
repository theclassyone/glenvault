#!/usr/bin/env python3
import subprocess
import sys

result = subprocess.run([sys.executable, r"D:\Projects\GlenVault\pdf_extraction_runner.py"])
sys.exit(result.returncode)
