import subprocess
import sys
import os

# Add the project directory to path
sys.path.insert(0, r"D:\Projects\GlenVault")

# Import and run the standalone script
if __name__ == "__main__":
    try:
        # Try to run using subprocess
        result = subprocess.run(
            [sys.executable, r"D:\Projects\GlenVault\run_extraction_standalone.py"],
            capture_output=False,
            text=True,
            cwd=r"D:\Projects\GlenVault"
        )
        sys.exit(result.returncode)
    except Exception as e:
        print(f"Error running subprocess: {e}")
        print("Falling back to direct import...")
        
        # Fallback: Direct execution
        os.chdir(r"D:\Projects\GlenVault")
        exec(open(r"D:\Projects\GlenVault\run_extraction_standalone.py").read())
