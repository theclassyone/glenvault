The repo contains two deletion helper scripts to remove incorrectly-created physics markdown files from notes\IGCSE.

Files created:
  - delete_physics_files.ps1  (PowerShell)  -- safe script that skips chemistry and user-created files
  - delete_physics_files.bat  (Batch)       -- simple batch script that deletes listed files

How to run:
  PowerShell (recommended):
    1. Open PowerShell as Administrator.
    2. (Optional) Allow script for this session: Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
    3. Run: D:\\Projects\\GlenVault\\delete_physics_files.ps1

  Batch file (works without changing execution policy):
    1. Open Command Prompt.
    2. Run: D:\\Projects\\GlenVault\\delete_physics_files.bat

After running, please confirm here and I will continue with extracting subtopics and recreating per-subtopic MD files.