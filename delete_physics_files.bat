@echo off
REM Batch script to delete incorrectly-created physics markdown files from notes\IGCSE
SET IGCDIR=D:\Projects\GlenVault\notes\IGCSE
echo Deleting incorrect physics markdown files from %IGCDIR% 

echo.
del "%IGCDIR%\motion.md" >nul 2>&1 && echo Deleted: motion.md || echo Not found: motion.md
del "%IGCDIR%\momentum.md" >nul 2>&1 && echo Deleted: momentum.md || echo Not found: momentum.md
del "%IGCDIR%\pressure.md" >nul 2>&1 && echo Deleted: pressure.md || echo Not found: pressure.md
del "%IGCDIR%\moments.md" >nul 2>&1 && echo Deleted: moments.md || echo Not found: moments.md
del "%IGCDIR%\energy-sources.md" >nul 2>&1 && echo Deleted: energy-sources.md || echo Not found: energy-sources.md
del "%IGCDIR%\energy-work-and-transfers.md" >nul 2>&1 && echo Deleted: energy-work-and-transfers.md || echo Not found: energy-work-and-transfers.md
del "%IGCDIR%\kinetic-particle-model-of-matter.md" >nul 2>&1 && echo Deleted: kinetic-particle-model-of-matter.md || echo Not found: kinetic-particle-model-of-matter.md
del "%IGCDIR%\thermal-properties-and-temperature.md" >nul 2>&1 && echo Deleted: thermal-properties-and-temperature.md || echo Not found: thermal-properties-and-temperature.md
del "%IGCDIR%\transfer-of-thermal-energy.md" >nul 2>&1 && echo Deleted: transfer-of-thermal-energy.md || echo Not found: transfer-of-thermal-energy.md
del "%IGCDIR%\general-properties-of-waves.md" >nul 2>&1 && echo Deleted: general-properties-of-waves.md || echo Not found: general-properties-of-waves.md
del "%IGCDIR%\sound.md" >nul 2>&1 && echo Deleted: sound.md || echo Not found: sound.md
del "%IGCDIR%\light.md" >nul 2>&1 && echo Deleted: light.md || echo Not found: light.md
del "%IGCDIR%\simple-phenomena-of-magnetism.md" >nul 2>&1 && echo Deleted: simple-phenomena-of-magnetism.md || echo Not found: simple-phenomena-of-magnetism.md
del "%IGCDIR%\mass-weight-and-density.md" >nul 2>&1 && echo Deleted: mass-weight-and-density.md || echo Not found: mass-weight-and-density.md
del "%IGCDIR%\radioactivity.md" >nul 2>&1 && echo Deleted: radioactivity.md || echo Not found: radioactivity.md
del "%IGCDIR%\physical-quantities-and-measurement.md" >nul 2>&1 && echo Deleted: physical-quantities-and-measurement.md || echo Not found: physical-quantities-and-measurement.md
del "%IGCDIR%\the-nuclear-model-of-the-atom.md" >nul 2>&1 && echo Deleted: the-nuclear-model-of-the-atom.md || echo Not found: the-nuclear-model-of-the-atom.md
del "%IGCDIR%\stars-and-the-universe.md" >nul 2>&1 && echo Deleted: stars-and-the-universe.md || echo Not found: stars-and-the-universe.md
del "%IGCDIR%\earth-and-the-solar-system.md" >nul 2>&1 && echo Deleted: earth-and-the-solar-system.md || echo Not found: earth-and-the-solar-system.md
del "%IGCDIR%\effects-of-forces.md" >nul 2>&1 && echo Deleted: effects-of-forces.md || echo Not found: effects-of-forces.md
del "%IGCDIR%\electromagnetic-spectrum.md" >nul 2>&1 && echo Deleted: electromagnetic-spectrum.md || echo Not found: electromagnetic-spectrum.md
del "%IGCDIR%\electromagnetic-effects.md" >nul 2>&1 && echo Deleted: electromagnetic-effects.md || echo Not found: electromagnetic-effects.md
del "%IGCDIR%\electrical-quantities.md" >nul 2>&1 && echo Deleted: electrical-quantities.md || echo Not found: electrical-quantities.md
del "%IGCDIR%\electric-circuits-and-electrical-safety.md" >nul 2>&1 && echo Deleted: electric-circuits-and-electrical-safety.md || echo Not found: electric-circuits-and-electrical-safety.md
del "%IGCDIR%\solids-liquids-and-gases.md" >nul 2>&1 && echo Deleted: solids-liquids-and-gases.md || echo Not found: solids-liquids-and-gases.md

echo.
echo Remaining .md files in %IGCDIR%:
@echo off
dir /b "%IGCDIR%\*.md" | sort
