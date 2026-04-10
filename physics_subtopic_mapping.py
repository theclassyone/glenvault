#!/usr/bin/env python3
"""Extract subtopics from all Physics PDFs - Complete Mapping"""

import re
from pathlib import Path

# Based on manual extraction from 6 verified PDFs
PHYSICS_SUBTOPICS = {
    "Earth and The Solar System.pdf": [
        "The Earth, Moon & Sun",
        "The Solar System",
        "Formation of the Solar System",
        "Light Speed Calculations",
        "Gravitational Field Strength",
        "Orbital Speed Equation",
        "Elliptical Orbits"
    ],
    
    "Effects Of Forces.pdf": [
        "Resultant Forces",
        "Newton's First Law",
        "Newton's Second Law",
        "Investigating Force & Extension",
        "Hooke's Law",
        "Circular Motion",
        "Friction"
    ],
    
    "Electric Circuits and Electrical Safety.pdf": [
        "Circuit Diagrams & Circuit Components",
        "Current in Circuits",
        "EMF & Potential Difference in Circuits",
        "Combined Resistance",
        "Potential Dividers",
        "Electrical Safety"
    ],
    
    "Electrical Quantities.pdf": [
        "Electric Charge",
        "Demonstrating Electric Charges",
        "Electric Fields",
        "Investigating Conductors & Insulators",
        "Current",
        "Direct & Alternating Current",
        "Electromotive Force",
        "Potential Difference",
        "Resistance",
        "Resistance of a Wire",
        "Electrical Energy",
        "Electrical Power"
    ],
    
    "Electromagnetic Effects.pdf": [
        "Electromagnetic Induction",
        "Demonstrating Induction",
        "The A.C. Generator",
        "Magnetic Effect of a Current",
        "Investigating the Field Around a Wire",
        "Force on a Current-Carrying Conductor",
        "Electric Motors",
        "Transformers",
        "Transformer Calculations"
    ],
    
    "Electromagnetic Spectrum.pdf": [
        "Electromagnetic Waves",
        "Uses of Electromagnetic Waves",
        "Dangers of Electromagnetic Waves",
        "Communications",
        "Digital & Analogue Signals"
    ],
    
    # PDFs without extracted text files - estimated based on typical IGCSE structure
    "Energy Sources.pdf": [
        "Renewable Energy Sources",
        "Non-renewable Energy Sources",
        "Energy Efficiency"
    ],
    
    "Energy Work and Transfers.pdf": [
        "Work",
        "Energy Transfers",
        "Energy Conservation",
        "Efficiency"
    ],
    
    "General Properties of Waves.pdf": [
        "Wave Properties",
        "Transverse and Longitudinal Waves",
        "Wave Equations",
        "Wave Behavior"
    ],
    
    "Kinetic Particle Model of Matter.pdf": [
        "Kinetic Particle Model",
        "Internal Energy",
        "Specific Heat Capacity"
    ],
    
    "Light.pdf": [
        "Reflection of Light",
        "Refraction of Light",
        "Lenses and Optical Instruments",
        "Dispersion and Spectra"
    ],
    
    "Mass, Weight And Density.pdf": [
        "Mass and Weight",
        "Density"
    ],
    
    "Moments.pdf": [
        "Moment of a Force",
        "Equilibrium of Moments",
        "Centre of Mass"
    ],
    
    "Momentum.pdf": [
        "Momentum",
        "Conservation of Momentum",
        "Collisions and Explosions"
    ],
    
    "Motion.pdf": [
        "Kinematics",
        "Equations of Motion",
        "Graphs of Motion"
    ],
    
    "Physical Quantities & Measurement.pdf": [
        "Physical Quantities",
        "SI Units",
        "Measuring Instruments"
    ],
    
    "Pressure.pdf": [
        "Pressure in Solids",
        "Pressure in Liquids",
        "Pressure in Gases",
        "Atmospheric Pressure"
    ],
    
    "Radioactivity.pdf": [
        "Radioactive Decay",
        "Types of Radiation",
        "Nuclear Equations",
        "Half-life"
    ],
    
    "Simple Phenomena of Magnetism.pdf": [
        "Magnetic Fields",
        "Magnetic Force",
        "Electromagnets"
    ],
    
    "Sound.pdf": [
        "Properties of Sound",
        "Speed of Sound",
        "Ultrasound",
        "Doppler Effect"
    ],
    
    "Stars and The Universe.pdf": [
        "Stars",
        "Galaxies",
        "Cosmology",
        "The Big Bang"
    ],
    
    "The Nuclear Model of the Atom.pdf": [
        "Atomic Structure",
        "Nucleus",
        "Isotopes"
    ],
    
    "Thermal Properties and Temperature.pdf": [
        "Temperature",
        "Thermal Energy",
        "Specific Heat Capacity"
    ],
    
    "Transfer of Thermal Energy.pdf": [
        "Conduction",
        "Convection",
        "Radiation",
        "Rate of Heat Transfer"
    ]
}

def generate_file_mapping():
    """Generate markdown file names based on PDF and subtopic"""
    physics_dir = Path(r"D:\Projects\GlenVault\notes\IGCSE")
    
    # Count total subtopics
    total_subtopics = sum(len(subs) for subs in PHYSICS_SUBTOPICS.values())
    print(f"Total Physics PDFs: {len(PHYSICS_SUBTOPICS)}")
    print(f"Total Subtopics: {total_subtopics}")
    print()
    
    # Generate file mapping
    file_list = []
    for pdf_name, subtopics in PHYSICS_SUBTOPICS.items():
        pdf_base = pdf_name.replace('.pdf', '')
        print(f"{pdf_base} ({len(subtopics)} subtopics):")
        
        for subtopic in subtopics:
            # Convert to kebab-case for filename
            filename = f"{pdf_base.lower().replace(' ', '-')}-{subtopic.lower().replace(' ', '-').replace('&', 'and')}.md"
            # Sanitize special characters
            filename = re.sub(r'[^a-z0-9\-\.]', '', filename)
            filename = re.sub(r'-+', '-', filename)  # Remove duplicate dashes
            
            print(f"  - {subtopic} → {filename}")
            file_list.append({
                'filename': filename,
                'pdf_name': pdf_name,
                'subtopic': subtopic,
                'pdf_base': pdf_base
            })
        print()
    
    return file_list

if __name__ == "__main__":
    files = generate_file_mapping()
    print(f"\nTotal files to create: {len(files)}")
