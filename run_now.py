import subprocess
import sys

result = subprocess.run([sys.executable, r"D:\Projects\GlenVault\execute_pdf_analysis.py"], capture_output=True, text=True)
print(result.stdout)
if result.stderr:
    print("STDERR:", result.stderr)
sys.exit(result.returncode)
