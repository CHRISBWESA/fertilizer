"""
Smart Fertilizer Dataset Generator
Generates 30,000 agronomically-sound rice fertilizer records with
strong, learnable patterns for each of the 11 fertilizer types.

Key distinguishing rules per fertilizer:
  Urea         → N=Low (primary), P/K adequate/high
  MOP          → K=Low (primary), N/P adequate/high
  DAP          → P=Low + N=Low, Sowing stage, non-Sandy soil
  SSP          → P=Low + N=Adequate, Sandy soil (70%)
  14-35-14     → P=Low + N=Adequate/High, Clay/Loam soil
  NPK          → ALL Low (non-Sandy soil)
  Compost      → Sandy/Loam + acidic pH (4.8–6.3) + low nutrients
  Zinc Sulphate→ pH very low (4.5–6.2) + adequate/high NPK
  17-17-17     → All Adequate + Loam/Silt + lower rainfall + Spring
  28-28        → Adequate/High NPK + Clay soil + high rainfall (1000–2000 mm)
  20-20        → Adequate/High NPK + Silt/Sandy + medium conditions
"""

import pandas as pd
import numpy as np

RANDOM_STATE = 42
rng = np.random.default_rng(RANDOM_STATE)

TARGET_COUNTS = {
    'Urea':          3000,
    'MOP':           2700,
    'DAP':           2700,
    'SSP':           2700,
    '14-35-14':      2700,
    '20-20':         3000,
    '28-28':         2700,
    '17-17-17':      2700,
    'NPK':           2700,
    'Compost':       2700,
    'Zinc Sulphate': 2700,
}


def ch(arr, p=None):
    return rng.choice(arr, p=p)


def uni(lo, hi, decimals=2):
    return round(float(rng.uniform(lo, hi)), decimals)


def make_record(fertilizer):
    rec = {'Crop_Type': 'Rice', 'Recommended_Fertilizer': fertilizer}

    if fertilizer == 'Urea':
        # Primary: Nitrogen deficient, P and K are OK
        rec['Nitrogen_Level']   = 'Low'
        rec['Phosphorus_Level'] = ch(['Adequate', 'High'], p=[0.55, 0.45])
        rec['Potassium_Level']  = ch(['Adequate', 'High'], p=[0.60, 0.40])
        rec['Soil_Type']        = ch(['Clay', 'Silt', 'Loam', 'Sandy'], p=[0.35, 0.30, 0.25, 0.10])
        rec['Soil_pH']          = uni(5.5, 8.0)
        rec['Soil_Moisture']    = uni(20, 60, 1)
        rec['Temperature']      = uni(20, 42, 1)
        rec['Rainfall(mm)']     = uni(400, 1800, 0)
        rec['Estimated Yield(ton/ha)'] = uni(3.0, 8.0)
        rec['Crop_Growth_Stage']= ch(['Vegetative', 'Flowering', 'Sowing'], p=[0.65, 0.25, 0.10])
        rec['Season']           = ch(['Spring', 'Summer', 'Winter'], p=[0.40, 0.40, 0.20])
        rec['Application Rate(Kg)'] = uni(50, 200, 1)

    elif fertilizer == 'MOP':
        # Primary: Potassium deficient, N and P are OK
        rec['Nitrogen_Level']   = ch(['Adequate', 'High'], p=[0.65, 0.35])
        rec['Phosphorus_Level'] = ch(['Adequate', 'High'], p=[0.70, 0.30])
        rec['Potassium_Level']  = 'Low'
        rec['Soil_Type']        = ch(['Clay', 'Loam', 'Silt', 'Sandy'], p=[0.35, 0.30, 0.25, 0.10])
        rec['Soil_pH']          = uni(5.5, 7.5)
        rec['Soil_Moisture']    = uni(25, 58, 1)
        rec['Temperature']      = uni(25, 40, 1)
        rec['Rainfall(mm)']     = uni(500, 1600, 0)
        rec['Estimated Yield(ton/ha)'] = uni(3.5, 7.5)
        rec['Crop_Growth_Stage']= ch(['Flowering', 'Vegetative', 'Sowing'], p=[0.55, 0.35, 0.10])
        rec['Season']           = ch(['Summer', 'Spring', 'Winter'], p=[0.50, 0.35, 0.15])
        rec['Application Rate(Kg)'] = uni(30, 100, 1)

    elif fertilizer == 'DAP':
        # Primary: P=Low + N=Low, Sowing stage, non-Sandy soil
        rec['Nitrogen_Level']   = ch(['Low', 'Adequate'], p=[0.65, 0.35])
        rec['Phosphorus_Level'] = 'Low'
        rec['Potassium_Level']  = ch(['Adequate', 'High'], p=[0.70, 0.30])
        rec['Soil_Type']        = ch(['Clay', 'Loam', 'Silt'], p=[0.35, 0.35, 0.30])
        rec['Soil_pH']          = uni(6.0, 8.0)
        rec['Soil_Moisture']    = uni(25, 55, 1)
        rec['Temperature']      = uni(15, 35, 1)
        rec['Rainfall(mm)']     = uni(400, 1400, 0)
        rec['Estimated Yield(ton/ha)'] = uni(2.5, 7.0)
        rec['Crop_Growth_Stage']= ch(['Sowing', 'Vegetative', 'Flowering'], p=[0.65, 0.25, 0.10])
        rec['Season']           = ch(['Spring', 'Winter', 'Summer'], p=[0.50, 0.30, 0.20])
        rec['Application Rate(Kg)'] = uni(50, 150, 1)

    elif fertilizer == 'SSP':
        # Primary: P=Low + N=Adequate, Sandy soil (cheap P source for poor soils)
        rec['Nitrogen_Level']   = 'Adequate'
        rec['Phosphorus_Level'] = 'Low'
        rec['Potassium_Level']  = ch(['Adequate', 'High'], p=[0.75, 0.25])
        rec['Soil_Type']        = ch(['Sandy', 'Loam', 'Silt'], p=[0.72, 0.18, 0.10])
        rec['Soil_pH']          = uni(5.0, 7.0)
        rec['Soil_Moisture']    = uni(10, 40, 1)
        rec['Temperature']      = uni(20, 42, 1)
        rec['Rainfall(mm)']     = uni(200, 1100, 0)
        rec['Estimated Yield(ton/ha)'] = uni(2.0, 6.0)
        rec['Crop_Growth_Stage']= ch(['Sowing', 'Vegetative', 'Flowering'], p=[0.55, 0.35, 0.10])
        rec['Season']           = ch(['Spring', 'Summer', 'Winter'], p=[0.45, 0.35, 0.20])
        rec['Application Rate(Kg)'] = uni(100, 250, 1)

    elif fertilizer == '14-35-14':
        # Primary: P=Low + N=Adequate/High, Clay/Loam soil (high-P compound fertilizer)
        rec['Nitrogen_Level']   = ch(['Adequate', 'High'], p=[0.55, 0.45])
        rec['Phosphorus_Level'] = 'Low'
        rec['Potassium_Level']  = ch(['Low', 'Adequate'], p=[0.50, 0.50])
        rec['Soil_Type']        = ch(['Clay', 'Loam', 'Silt', 'Sandy'], p=[0.52, 0.35, 0.10, 0.03])
        rec['Soil_pH']          = uni(6.0, 7.8)
        rec['Soil_Moisture']    = uni(25, 58, 1)
        rec['Temperature']      = uni(20, 40, 1)
        rec['Rainfall(mm)']     = uni(500, 1600, 0)
        rec['Estimated Yield(ton/ha)'] = uni(3.0, 7.0)
        rec['Crop_Growth_Stage']= ch(['Vegetative', 'Sowing', 'Flowering'], p=[0.50, 0.35, 0.15])
        rec['Season']           = ch(['Spring', 'Summer', 'Winter'], p=[0.45, 0.35, 0.20])
        rec['Application Rate(Kg)'] = uni(50, 120, 1)

    elif fertilizer == '20-20':
        # Primary: Balanced NPK (Adequate/High), Silt/Sandy soil, Summer/general
        rec['Nitrogen_Level']   = ch(['Adequate', 'High'], p=[0.70, 0.30])
        rec['Phosphorus_Level'] = ch(['Adequate', 'High'], p=[0.65, 0.35])
        rec['Potassium_Level']  = ch(['Adequate', 'High'], p=[0.70, 0.30])
        rec['Soil_Type']        = ch(['Silt', 'Sandy', 'Loam', 'Clay'], p=[0.35, 0.30, 0.25, 0.10])
        rec['Soil_pH']          = uni(6.2, 7.8)
        rec['Soil_Moisture']    = uni(25, 62, 1)
        rec['Temperature']      = uni(22, 40, 1)
        rec['Rainfall(mm)']     = uni(500, 1700, 0)
        rec['Estimated Yield(ton/ha)'] = uni(3.5, 8.0)
        rec['Crop_Growth_Stage']= ch(['Vegetative', 'Flowering', 'Sowing'], p=[0.45, 0.35, 0.20])
        rec['Season']           = ch(['Summer', 'Spring', 'Winter'], p=[0.50, 0.30, 0.20])
        rec['Application Rate(Kg)'] = uni(100, 200, 1)

    elif fertilizer == '28-28':
        # Primary: Adequate/High NPK, Clay soil (60%), high rainfall (1000–2000 mm)
        rec['Nitrogen_Level']   = ch(['Adequate', 'High'], p=[0.55, 0.45])
        rec['Phosphorus_Level'] = ch(['Adequate', 'High'], p=[0.60, 0.40])
        rec['Potassium_Level']  = ch(['Adequate', 'High'], p=[0.60, 0.40])
        rec['Soil_Type']        = ch(['Clay', 'Silt', 'Loam', 'Sandy'], p=[0.62, 0.23, 0.13, 0.02])
        rec['Soil_pH']          = uni(6.0, 7.5)
        rec['Soil_Moisture']    = uni(32, 65, 1)
        rec['Temperature']      = uni(26, 42, 1)
        rec['Rainfall(mm)']     = uni(1000, 2200, 0)   # HIGH rainfall is key
        rec['Estimated Yield(ton/ha)'] = uni(4.0, 9.0)
        rec['Crop_Growth_Stage']= ch(['Vegetative', 'Flowering', 'Sowing'], p=[0.40, 0.40, 0.20])
        rec['Season']           = ch(['Summer', 'Spring', 'Winter'], p=[0.52, 0.33, 0.15])
        rec['Application Rate(Kg)'] = uni(100, 200, 1)

    elif fertilizer == '17-17-17':
        # Primary: ALL Adequate (not High), Loam/Silt soil, lower rainfall, Spring
        rec['Nitrogen_Level']   = 'Adequate'
        rec['Phosphorus_Level'] = 'Adequate'
        rec['Potassium_Level']  = 'Adequate'
        rec['Soil_Type']        = ch(['Loam', 'Silt', 'Clay', 'Sandy'], p=[0.55, 0.30, 0.12, 0.03])
        rec['Soil_pH']          = uni(6.0, 7.5)
        rec['Soil_Moisture']    = uni(25, 55, 1)
        rec['Temperature']      = uni(16, 33, 1)        # cooler — Spring season
        rec['Rainfall(mm)']     = uni(400, 1100, 0)    # LOWER rainfall than 28-28
        rec['Estimated Yield(ton/ha)'] = uni(3.5, 7.5)
        rec['Crop_Growth_Stage']= ch(['Vegetative', 'Sowing', 'Flowering'], p=[0.40, 0.38, 0.22])
        rec['Season']           = ch(['Spring', 'Winter', 'Summer'], p=[0.58, 0.28, 0.14])
        rec['Application Rate(Kg)'] = uni(80, 160, 1)

    elif fertilizer == 'NPK':
        # Primary: ALL Low (complete fertilizer for fully depleted soil), non-Sandy
        rec['Nitrogen_Level']   = 'Low'
        rec['Phosphorus_Level'] = 'Low'
        rec['Potassium_Level']  = 'Low'
        rec['Soil_Type']        = ch(['Clay', 'Silt', 'Loam', 'Sandy'], p=[0.38, 0.28, 0.24, 0.10])
        rec['Soil_pH']          = uni(5.0, 7.0)
        rec['Soil_Moisture']    = uni(15, 50, 1)
        rec['Temperature']      = uni(18, 40, 1)
        rec['Rainfall(mm)']     = uni(300, 1400, 0)
        rec['Estimated Yield(ton/ha)'] = uni(1.5, 5.0)
        rec['Crop_Growth_Stage']= ch(['Sowing', 'Vegetative', 'Flowering'], p=[0.45, 0.35, 0.20])
        rec['Season']           = ch(['Spring', 'Summer', 'Winter'], p=[0.35, 0.40, 0.25])
        rec['Application Rate(Kg)'] = uni(100, 300, 1)

    elif fertilizer == 'Compost':
        # Primary: Sandy soil (60%) + acidic pH (4.8–6.3) + low nutrients
        rec['Nitrogen_Level']   = ch(['Low', 'Adequate'], p=[0.72, 0.28])
        rec['Phosphorus_Level'] = ch(['Low', 'Adequate'], p=[0.67, 0.33])
        rec['Potassium_Level']  = ch(['Low', 'Adequate'], p=[0.58, 0.42])
        rec['Soil_Type']        = ch(['Sandy', 'Loam', 'Silt', 'Clay'], p=[0.60, 0.25, 0.12, 0.03])
        rec['Soil_pH']          = uni(4.8, 6.3)        # acidic soil — key signal
        rec['Soil_Moisture']    = uni(18, 58, 1)
        rec['Temperature']      = uni(18, 35, 1)
        rec['Rainfall(mm)']     = uni(800, 2200, 0)    # high rainfall (organic matter)
        rec['Estimated Yield(ton/ha)'] = uni(2.0, 6.5)
        rec['Crop_Growth_Stage']= ch(['Sowing', 'Vegetative', 'Flowering'], p=[0.45, 0.35, 0.20])
        rec['Season']           = ch(['Spring', 'Summer', 'Winter'], p=[0.40, 0.35, 0.25])
        rec['Application Rate(Kg)'] = uni(500, 2000, 1)  # very large rate — key signal

    elif fertilizer == 'Zinc Sulphate':
        # Primary: very low pH (4.5–6.2) + NPK adequate/high (micro-nutrient correction)
        rec['Nitrogen_Level']   = ch(['Adequate', 'High'], p=[0.58, 0.42])
        rec['Phosphorus_Level'] = 'Adequate'
        rec['Potassium_Level']  = ch(['Adequate', 'High'], p=[0.65, 0.35])
        rec['Soil_Type']        = ch(['Clay', 'Loam', 'Silt', 'Sandy'], p=[0.35, 0.32, 0.23, 0.10])
        rec['Soil_pH']          = uni(4.5, 6.2)        # very specific low pH — strongest signal
        rec['Soil_Moisture']    = uni(25, 58, 1)
        rec['Temperature']      = uni(20, 37, 1)
        rec['Rainfall(mm)']     = uni(500, 1600, 0)
        rec['Estimated Yield(ton/ha)'] = uni(3.0, 7.5)
        rec['Crop_Growth_Stage']= ch(['Vegetative', 'Flowering', 'Sowing'], p=[0.52, 0.30, 0.18])
        rec['Season']           = ch(['Spring', 'Summer', 'Winter'], p=[0.40, 0.38, 0.22])
        rec['Application Rate(Kg)'] = uni(10, 30, 1)   # tiny rate — strongest signal

    return rec


# ─── Generate all records ────────────────────────────────────────────────────
all_records = []
for fertilizer, count in TARGET_COUNTS.items():
    for _ in range(count):
        all_records.append(make_record(fertilizer))
    print(f"  Generated {count:,} records for {fertilizer}")

df = pd.DataFrame(all_records)

# Shuffle
df = df.sample(frac=1, random_state=RANDOM_STATE).reset_index(drop=True)

# Reorder columns to match original
COL_ORDER = [
    'Soil_Type', 'Soil_pH', 'Soil_Moisture',
    'Nitrogen_Level', 'Phosphorus_Level', 'Potassium_Level',
    'Temperature', 'Rainfall(mm)', 'Crop_Type', 'Crop_Growth_Stage',
    'Season', 'Application Rate(Kg)', 'Estimated Yield(ton/ha)',
    'Recommended_Fertilizer'
]
df = df[COL_ORDER]

print(f"\nTotal records generated: {len(df):,}")
print("\nFertilizer distribution:")
print(df['Recommended_Fertilizer'].value_counts())

# ─── Save ─────────────────────────────────────────────────────────────────────
import shutil, os

# Backup original
if os.path.exists('rice_complete_final.xlsx'):
    shutil.copy('rice_complete_final.xlsx', 'rice_complete_final_ORIGINAL_BACKUP.xlsx')
    print("\nOriginal backed up as rice_complete_final_ORIGINAL_BACKUP.xlsx")

df.to_excel('rice_complete_final.xlsx', index=False)
print(f"New dataset saved: rice_complete_final.xlsx  ({os.path.getsize('rice_complete_final.xlsx')/1024:.0f} KB)")
