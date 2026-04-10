# PowerShell script to delete incorrectly-created physics markdown files from notes\IGCSE
# Run this from PowerShell (open as Administrator if necessary)
# Recommended: Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned

$igcseDir = "D:\Projects\GlenVault\notes\IGCSE"

$filesToDelete = @(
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
    "earth-and-the-solar-system.md",
    "effects-of-forces.md",
    "electromagnetic-spectrum.md",
    "electromagnetic-effects.md",
    "electrical-quantities.md",
    "electric-circuits-and-electrical-safety.md",
    "solids-liquids-and-gases.md"
)

$keepFiles = @("measurements.md", "computers-and-binary.md")

$chemistryFiles = @(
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
    "water-and-water-pollution.md"
)

Write-Host "=" * 60
Write-Host "Deleting incorrectly-created physics markdown files from:`n  $igcseDir"
Write-Host "=" * 60

$deletedCount = 0
foreach ($file in $filesToDelete) {
    $filePath = Join-Path $igcseDir $file
    if (Test-Path $filePath -PathType Leaf -and -not ($chemistryFiles -contains $file) -and -not ($keepFiles -contains $file)) {
        try {
            Remove-Item -LiteralPath $filePath -Force -ErrorAction Stop
            $deletedCount++
            Write-Host "✓ Deleted: $file"
        } catch {
            Write-Host "✗ Failed to delete $file: $_"
        }
    } elseif ($chemistryFiles -contains $file) {
        Write-Host "⊘ Skipped (Chemistry): $file"
    } elseif ($keepFiles -contains $file) {
        Write-Host "⊘ Skipped (User-created): $file"
    } elseif (-not (Test-Path $filePath -PathType Leaf)) {
        Write-Host "⊘ Already deleted: $file"
    }
}

Write-Host "`n" + "=" * 60
Write-Host "Total deleted: $deletedCount"
Write-Host "=" * 60

Write-Host "`nRemaining .md files in $igcseDir:" 
Get-ChildItem -Path $igcseDir -Filter "*.md" | Sort-Object Name | ForEach-Object { Write-Host $_.Name }
