#!/usr/bin/env python3
"""Delete incorrectly created single-topic physics markdown files"""

from pathlib import Path

# Physics files to delete (one per PDF from the first incomplete conversion)
PHYSICS_FILES_TO_DELETE = [
    "earth-and-the-solar-system.md",
    "effects-of-forces.md",
    "electric-circuits-and-electrical-safety.md",
    "electrical-quantities.md",
    "electromagnetic-effects.md",
    "electromagnetic-spectrum.md",
    "energy-sources.md",
    "energy-work-and-transfers.md",
    "general-properties-of-waves.md",
    "kinetic-particle-model-of-matter.md",
    "light.md",
    "mass-weight-and-density.md",
    "moments.md",
    "momentum.md",
    "motion.md",
    "pressure.md",
    "radioactivity.md",
    "simple-phenomena-of-magnetism.md",
    "sound.md",
    "stars-and-the-universe.md",
    "the-nuclear-model-of-the-atom.md",
    "thermal-properties-and-temperature.md",
    "transfer-of-thermal-energy.md"
]

# Files to PRESERVE (user-created)
PRESERVE_FILES = [
    "measurements.md",
    "computers-and-binary.md"
]

# All other files are chemistry files - preserve them
CHEMISTRY_FILES = [
    "air-quality-and-climate.md",
    "applications-of-electrolysis.md",
    "atomic-structure-and-the-periodic-table.md",
    "chemical-change-and-rate-of-reaction.md",
    "electrolysis.md",
    "exothermic-and-endothermic-reactions.md",
    "experimental-techniques.md",
    "extraction-of-metals.md",
    "formulae-and-relative-masses.md",
    "formulae-functional-groups-and-terminology.md",
    "giant-structures.md",
    "group-properties-and-trends.md",
    "identification-of-ions-and-gases.md",
    "ions-and-ionic-bonds.md",
    "organic-families.md",
    "polymers.md",
    "preparation-of-salts.md",
    "properties-uses-and-alloys-of-metals.md",
    "reactivity-series-and-corrosion-of-metals.md",
    "redox.md",
    "reversible-reactions-and-equilibrium.md",
    "seperation-and-purification.md",
    "simple-molecules-and-covalent-bonds.md",
    "solids-liquids-and-gases.md",
    "the-characteristic-properties-of-acids-and-bases.md",
    "the-mole-and-the-avogadro-constant.md",
    "the-periodic-table-and-trends.md",
    "water-and-water-pollution.md"
]

def main():
    """Delete files"""
    igcse_dir = Path(r"D:\Projects\GlenVault\notes\IGCSE")
    
    if not igcse_dir.exists():
        print(f"Error: {igcse_dir} does not exist")
        return False
    
    deleted_count = 0
    errors = []
    
    print("Deleting incorrectly created physics files...")
    print()
    
    for filename in PHYSICS_FILES_TO_DELETE:
        filepath = igcse_dir / filename
        if filepath.exists():
            try:
                filepath.unlink()
                print(f"✓ Deleted: {filename}")
                deleted_count += 1
            except Exception as e:
                print(f"✗ Failed to delete {filename}: {e}")
                errors.append((filename, str(e)))
        else:
            print(f"⊘ Not found: {filename}")
    
    print()
    print(f"Deleted {deleted_count} files")
    
    # Verify preserved files still exist
    print()
    print("Verifying preserved files...")
    for filename in PRESERVE_FILES:
        filepath = igcse_dir / filename
        if filepath.exists():
            print(f"✓ Preserved: {filename}")
        else:
            print(f"✗ Missing: {filename}")
            errors.append((filename, "File was deleted or missing"))
    
    if errors:
        print()
        print("ERRORS:")
        for filename, error in errors:
            print(f"  {filename}: {error}")
        return False
    
    return True

if __name__ == "__main__":
    success = main()
    exit(0 if success else 1)
