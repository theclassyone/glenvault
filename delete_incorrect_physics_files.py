import os
from pathlib import Path

# Files to delete (the ones I incorrectly created)
files_to_delete = [
    "motion.md",
    "momentum.md",
    "pressure.md",
    "moments.md",
    "energy-sources.md",
    "energy-work-and-transfers.md",
    "kinetic-particle-model-of-matter.md",
    "thermal-properties-and-temperature.md",
    "transfer-of-thermal-energy.md",
    "general-properties-of-waves.md",
    "sound.md",
    "light.md",
    "simple-phenomena-of-magnetism.md",
    "mass-weight-and-density.md",
    "radioactivity.md",
    "physical-quantities-and-measurement.md",
    "the-nuclear-model-of-the-atom.md",
    "stars-and-the-universe.md",
    "earth-and-the-solar-system.md",  # Already existed
    "effects-of-forces.md",  # Already existed
    "electromagnetic-spectrum.md",  # Already existed
    "electromagnetic-effects.md",  # Already existed
    "electrical-quantities.md",  # Already existed
    "electric-circuits-and-electrical-safety.md",  # Already existed
    "solids-liquids-and-gases.md",  # Already existed
]

# Files to KEEP (user-created)
keep_files = [
    "measurements.md",
    "computers-and-binary.md",
]

# Chemistry files to keep (already properly formatted)
chemistry_files = [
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
    "the-characteristic-properties-of-acids-and-bases.md",
    "the-mole-and-the-avogadro-constant.md",
    "the-periodic-table-and-trends.md",
    "water-and-water-pollution.md",
]

igcse_dir = Path(r"D:\Projects\GlenVault\notes\IGCSE")

print("=" * 80)
print("DELETING INCORRECTLY CREATED PHYSICS MARKDOWN FILES")
print("=" * 80)
print()

deleted_count = 0
for file in files_to_delete:
    file_path = igcse_dir / file
    if file_path.exists() and file not in chemistry_files and file not in keep_files:
        try:
            file_path.unlink()
            deleted_count += 1
            print(f"✓ Deleted: {file}")
        except Exception as e:
            print(f"✗ Failed to delete {file}: {e}")
    elif file in chemistry_files:
        print(f"⊘ Skipped (Chemistry): {file}")
    elif file in keep_files:
        print(f"⊘ Skipped (User-created): {file}")
    elif not file_path.exists():
        print(f"⊘ Already deleted: {file}")

print()
print("=" * 80)
print(f"Total deleted: {deleted_count}")
print("=" * 80)
print()
print("REMAINING FILES:")
print("-" * 80)
remaining_files = sorted([f.name for f in igcse_dir.glob("*.md")])
for i, file in enumerate(remaining_files, 1):
    print(f"{i:2d}. {file}")
