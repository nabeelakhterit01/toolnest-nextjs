import {runExtended} from './extended-tools';
import type {UtilityDefinition} from './utility-catalog';
export type SpecializedDefinition=UtilityDefinition&{example:string;limitations:string};
export const specializedDefinitions:SpecializedDefinition[]=[
  {
    "slug": "acceleration-converter",
    "name": "Acceleration Converter",
    "category": "Converter",
    "description": "Convert acceleration between m/s², cm/s², km/h/s, ft/s².",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "m/s²",
        "type": "select",
        "options": [
          "m/s²",
          "cm/s²",
          "km/h/s",
          "ft/s²"
        ]
      },
      {
        "label": "To unit",
        "value": "cm/s²",
        "type": "select",
        "options": [
          "m/s²",
          "cm/s²",
          "km/h/s",
          "ft/s²"
        ]
      }
    ],
    "example": "1 m/s² equals approximately 100 cm/s².",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "density-converter",
    "name": "Density Converter",
    "category": "Converter",
    "description": "Convert density between kg/m³, g/cm³, g/mL, g/L, kg/L.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "g/cm³",
        "type": "select",
        "options": [
          "kg/m³",
          "g/cm³",
          "g/mL",
          "g/L",
          "kg/L"
        ]
      },
      {
        "label": "To unit",
        "value": "kg/m³",
        "type": "select",
        "options": [
          "kg/m³",
          "g/cm³",
          "g/mL",
          "g/L",
          "kg/L"
        ]
      }
    ],
    "example": "1 g/cm³ equals approximately 1000 kg/m³.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "volumetric-flow-converter",
    "name": "Volumetric Flow Rate Converter",
    "category": "Converter",
    "description": "Convert volumetric flow rate between m³/s, m³/h, L/s, L/min, mL/min, US gal/min.",
    "fields": [
      {
        "label": "Value",
        "value": "60",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "L/min",
        "type": "select",
        "options": [
          "m³/s",
          "m³/h",
          "L/s",
          "L/min",
          "mL/min",
          "US gal/min"
        ]
      },
      {
        "label": "To unit",
        "value": "L/s",
        "type": "select",
        "options": [
          "m³/s",
          "m³/h",
          "L/s",
          "L/min",
          "mL/min",
          "US gal/min"
        ]
      }
    ],
    "example": "60 L/min equals approximately 1 L/s.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "mass-flow-converter",
    "name": "Mass Flow Rate Converter",
    "category": "Converter",
    "description": "Convert mass flow rate between kg/s, kg/min, kg/h, g/s, g/min, lb/h.",
    "fields": [
      {
        "label": "Value",
        "value": "60",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "kg/min",
        "type": "select",
        "options": [
          "kg/s",
          "kg/min",
          "kg/h",
          "g/s",
          "g/min",
          "lb/h"
        ]
      },
      {
        "label": "To unit",
        "value": "kg/s",
        "type": "select",
        "options": [
          "kg/s",
          "kg/min",
          "kg/h",
          "g/s",
          "g/min",
          "lb/h"
        ]
      }
    ],
    "example": "60 kg/min equals approximately 1 kg/s.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "angular-speed-converter",
    "name": "Angular Speed Converter",
    "category": "Converter",
    "description": "Convert angular speed between rad/s, rad/min, rpm, deg/s, rev/s.",
    "fields": [
      {
        "label": "Value",
        "value": "60",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "rpm",
        "type": "select",
        "options": [
          "rad/s",
          "rad/min",
          "rpm",
          "deg/s",
          "rev/s"
        ]
      },
      {
        "label": "To unit",
        "value": "rad/s",
        "type": "select",
        "options": [
          "rad/s",
          "rad/min",
          "rpm",
          "deg/s",
          "rev/s"
        ]
      }
    ],
    "example": "60 rpm equals approximately 6.28318530718 rad/s.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "dynamic-viscosity-converter",
    "name": "Dynamic Viscosity Converter",
    "category": "Converter",
    "description": "Convert dynamic viscosity between Pa·s, mPa·s, cP, P.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "Pa·s",
        "type": "select",
        "options": [
          "Pa·s",
          "mPa·s",
          "cP",
          "P"
        ]
      },
      {
        "label": "To unit",
        "value": "cP",
        "type": "select",
        "options": [
          "Pa·s",
          "mPa·s",
          "cP",
          "P"
        ]
      }
    ],
    "example": "1 Pa·s equals approximately 1000 cP.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "kinematic-viscosity-converter",
    "name": "Kinematic Viscosity Converter",
    "category": "Converter",
    "description": "Convert kinematic viscosity between m²/s, cm²/s, mm²/s, St, cSt.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "St",
        "type": "select",
        "options": [
          "m²/s",
          "cm²/s",
          "mm²/s",
          "St",
          "cSt"
        ]
      },
      {
        "label": "To unit",
        "value": "cSt",
        "type": "select",
        "options": [
          "m²/s",
          "cm²/s",
          "mm²/s",
          "St",
          "cSt"
        ]
      }
    ],
    "example": "1 St equals approximately 100 cSt.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "electric-current-converter",
    "name": "Electric Current Converter",
    "category": "Converter",
    "description": "Convert electric current between A, mA, µA, kA.",
    "fields": [
      {
        "label": "Value",
        "value": "2",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "A",
        "type": "select",
        "options": [
          "A",
          "mA",
          "µA",
          "kA"
        ]
      },
      {
        "label": "To unit",
        "value": "mA",
        "type": "select",
        "options": [
          "A",
          "mA",
          "µA",
          "kA"
        ]
      }
    ],
    "example": "2 A equals approximately 2000 mA.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "electric-charge-converter",
    "name": "Electric Charge Converter",
    "category": "Converter",
    "description": "Convert electric charge between C, mC, µC, Ah, mAh.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "Ah",
        "type": "select",
        "options": [
          "C",
          "mC",
          "µC",
          "Ah",
          "mAh"
        ]
      },
      {
        "label": "To unit",
        "value": "C",
        "type": "select",
        "options": [
          "C",
          "mC",
          "µC",
          "Ah",
          "mAh"
        ]
      }
    ],
    "example": "1 Ah equals approximately 3600 C.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "voltage-converter",
    "name": "Voltage Converter",
    "category": "Converter",
    "description": "Convert voltage between V, mV, µV, kV.",
    "fields": [
      {
        "label": "Value",
        "value": "5",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "V",
        "type": "select",
        "options": [
          "V",
          "mV",
          "µV",
          "kV"
        ]
      },
      {
        "label": "To unit",
        "value": "mV",
        "type": "select",
        "options": [
          "V",
          "mV",
          "µV",
          "kV"
        ]
      }
    ],
    "example": "5 V equals approximately 5000 mV.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "electrical-resistance-converter",
    "name": "Electrical Resistance Converter",
    "category": "Converter",
    "description": "Convert electrical resistance between Ω, mΩ, kΩ, MΩ.",
    "fields": [
      {
        "label": "Value",
        "value": "4.7",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "kΩ",
        "type": "select",
        "options": [
          "Ω",
          "mΩ",
          "kΩ",
          "MΩ"
        ]
      },
      {
        "label": "To unit",
        "value": "Ω",
        "type": "select",
        "options": [
          "Ω",
          "mΩ",
          "kΩ",
          "MΩ"
        ]
      }
    ],
    "example": "4.7 kΩ equals approximately 4700 Ω.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "conductance-converter",
    "name": "Electrical Conductance Converter",
    "category": "Converter",
    "description": "Convert electrical conductance between S, mS, µS, nS.",
    "fields": [
      {
        "label": "Value",
        "value": "2",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "mS",
        "type": "select",
        "options": [
          "S",
          "mS",
          "µS",
          "nS"
        ]
      },
      {
        "label": "To unit",
        "value": "µS",
        "type": "select",
        "options": [
          "S",
          "mS",
          "µS",
          "nS"
        ]
      }
    ],
    "example": "2 mS equals approximately 2000 µS.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "capacitance-converter",
    "name": "Capacitance Converter",
    "category": "Converter",
    "description": "Convert capacitance between F, mF, µF, nF, pF.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "µF",
        "type": "select",
        "options": [
          "F",
          "mF",
          "µF",
          "nF",
          "pF"
        ]
      },
      {
        "label": "To unit",
        "value": "nF",
        "type": "select",
        "options": [
          "F",
          "mF",
          "µF",
          "nF",
          "pF"
        ]
      }
    ],
    "example": "1 µF equals approximately 1000 nF.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "inductance-converter",
    "name": "Inductance Converter",
    "category": "Converter",
    "description": "Convert inductance between H, mH, µH, nH.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "mH",
        "type": "select",
        "options": [
          "H",
          "mH",
          "µH",
          "nH"
        ]
      },
      {
        "label": "To unit",
        "value": "µH",
        "type": "select",
        "options": [
          "H",
          "mH",
          "µH",
          "nH"
        ]
      }
    ],
    "example": "1 mH equals approximately 1000 µH.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "magnetic-flux-converter",
    "name": "Magnetic Flux Converter",
    "category": "Converter",
    "description": "Convert magnetic flux between Wb, mWb, µWb, Mx.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "Wb",
        "type": "select",
        "options": [
          "Wb",
          "mWb",
          "µWb",
          "Mx"
        ]
      },
      {
        "label": "To unit",
        "value": "mWb",
        "type": "select",
        "options": [
          "Wb",
          "mWb",
          "µWb",
          "Mx"
        ]
      }
    ],
    "example": "1 Wb equals approximately 1000 mWb.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "magnetic-flux-density-converter",
    "name": "Magnetic Flux Density Converter",
    "category": "Converter",
    "description": "Convert magnetic flux density between T, mT, µT, G.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "T",
        "type": "select",
        "options": [
          "T",
          "mT",
          "µT",
          "G"
        ]
      },
      {
        "label": "To unit",
        "value": "G",
        "type": "select",
        "options": [
          "T",
          "mT",
          "µT",
          "G"
        ]
      }
    ],
    "example": "1 T equals approximately 10000 G.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "illuminance-converter",
    "name": "Illuminance Converter",
    "category": "Converter",
    "description": "Convert illuminance between lx, klx, foot-candle.",
    "fields": [
      {
        "label": "Value",
        "value": "1.5",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "klx",
        "type": "select",
        "options": [
          "lx",
          "klx",
          "foot-candle"
        ]
      },
      {
        "label": "To unit",
        "value": "lx",
        "type": "select",
        "options": [
          "lx",
          "klx",
          "foot-candle"
        ]
      }
    ],
    "example": "1.5 klx equals approximately 1500 lx.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "thermal-conductivity-converter",
    "name": "Thermal Conductivity Converter",
    "category": "Converter",
    "description": "Convert thermal conductivity between W/(m·K), mW/(m·K), W/(cm·K).",
    "fields": [
      {
        "label": "Value",
        "value": "0.5",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "W/(m·K)",
        "type": "select",
        "options": [
          "W/(m·K)",
          "mW/(m·K)",
          "W/(cm·K)"
        ]
      },
      {
        "label": "To unit",
        "value": "mW/(m·K)",
        "type": "select",
        "options": [
          "W/(m·K)",
          "mW/(m·K)",
          "W/(cm·K)"
        ]
      }
    ],
    "example": "0.5 W/(m·K) equals approximately 500 mW/(m·K).",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "specific-heat-converter",
    "name": "Specific Heat Capacity Converter",
    "category": "Converter",
    "description": "Convert specific heat capacity between J/(kg·K), kJ/(kg·K), J/(g·K).",
    "fields": [
      {
        "label": "Value",
        "value": "4.18",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "kJ/(kg·K)",
        "type": "select",
        "options": [
          "J/(kg·K)",
          "kJ/(kg·K)",
          "J/(g·K)"
        ]
      },
      {
        "label": "To unit",
        "value": "J/(kg·K)",
        "type": "select",
        "options": [
          "J/(kg·K)",
          "kJ/(kg·K)",
          "J/(g·K)"
        ]
      }
    ],
    "example": "4.18 kJ/(kg·K) equals approximately 4180 J/(kg·K).",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "heat-flux-converter",
    "name": "Heat Flux Converter",
    "category": "Converter",
    "description": "Convert heat flux between W/m², kW/m², W/cm², W/mm².",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "W/cm²",
        "type": "select",
        "options": [
          "W/m²",
          "kW/m²",
          "W/cm²",
          "W/mm²"
        ]
      },
      {
        "label": "To unit",
        "value": "W/m²",
        "type": "select",
        "options": [
          "W/m²",
          "kW/m²",
          "W/cm²",
          "W/mm²"
        ]
      }
    ],
    "example": "1 W/cm² equals approximately 10000 W/m².",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "surface-tension-converter",
    "name": "Surface Tension Converter",
    "category": "Converter",
    "description": "Convert surface tension between N/m, mN/m, dyn/cm.",
    "fields": [
      {
        "label": "Value",
        "value": "0.072",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "N/m",
        "type": "select",
        "options": [
          "N/m",
          "mN/m",
          "dyn/cm"
        ]
      },
      {
        "label": "To unit",
        "value": "mN/m",
        "type": "select",
        "options": [
          "N/m",
          "mN/m",
          "dyn/cm"
        ]
      }
    ],
    "example": "0.072 N/m equals approximately 72 mN/m.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "amount-of-substance-converter",
    "name": "Amount of Substance Converter",
    "category": "Converter",
    "description": "Convert amount of substance between mol, mmol, µmol, kmol.",
    "fields": [
      {
        "label": "Value",
        "value": "2",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "mol",
        "type": "select",
        "options": [
          "mol",
          "mmol",
          "µmol",
          "kmol"
        ]
      },
      {
        "label": "To unit",
        "value": "mmol",
        "type": "select",
        "options": [
          "mol",
          "mmol",
          "µmol",
          "kmol"
        ]
      }
    ],
    "example": "2 mol equals approximately 2000 mmol.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "molar-concentration-converter",
    "name": "Molar Concentration Converter",
    "category": "Converter",
    "description": "Convert molar concentration between mol/L, mmol/L, µmol/L, mol/m³.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "mol/L",
        "type": "select",
        "options": [
          "mol/L",
          "mmol/L",
          "µmol/L",
          "mol/m³"
        ]
      },
      {
        "label": "To unit",
        "value": "mol/m³",
        "type": "select",
        "options": [
          "mol/L",
          "mmol/L",
          "µmol/L",
          "mol/m³"
        ]
      }
    ],
    "example": "1 mol/L equals approximately 1000 mol/m³.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "mass-concentration-converter",
    "name": "Mass Concentration Converter",
    "category": "Converter",
    "description": "Convert mass concentration between g/L, mg/L, µg/L, kg/m³, g/mL.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "g/L",
        "type": "select",
        "options": [
          "g/L",
          "mg/L",
          "µg/L",
          "kg/m³",
          "g/mL"
        ]
      },
      {
        "label": "To unit",
        "value": "mg/L",
        "type": "select",
        "options": [
          "g/L",
          "mg/L",
          "µg/L",
          "kg/m³",
          "g/mL"
        ]
      }
    ],
    "example": "1 g/L equals approximately 1000 mg/L.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "linear-density-converter",
    "name": "Linear Mass Density Converter",
    "category": "Converter",
    "description": "Convert linear mass density between kg/m, g/m, g/km, tex, dtex, denier.",
    "fields": [
      {
        "label": "Value",
        "value": "20",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "tex",
        "type": "select",
        "options": [
          "kg/m",
          "g/m",
          "g/km",
          "tex",
          "dtex",
          "denier"
        ]
      },
      {
        "label": "To unit",
        "value": "g/km",
        "type": "select",
        "options": [
          "kg/m",
          "g/m",
          "g/km",
          "tex",
          "dtex",
          "denier"
        ]
      }
    ],
    "example": "20 tex equals approximately 20 g/km.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "areal-density-converter",
    "name": "Areal Mass Density Converter",
    "category": "Converter",
    "description": "Convert areal mass density between kg/m², g/m², mg/cm².",
    "fields": [
      {
        "label": "Value",
        "value": "200",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "g/m²",
        "type": "select",
        "options": [
          "kg/m²",
          "g/m²",
          "mg/cm²"
        ]
      },
      {
        "label": "To unit",
        "value": "kg/m²",
        "type": "select",
        "options": [
          "kg/m²",
          "g/m²",
          "mg/cm²"
        ]
      }
    ],
    "example": "200 g/m² equals approximately 0.2 kg/m².",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "specific-energy-converter",
    "name": "Specific Energy Converter",
    "category": "Converter",
    "description": "Convert specific energy between J/kg, kJ/kg, MJ/kg, Wh/kg, kWh/kg.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "Wh/kg",
        "type": "select",
        "options": [
          "J/kg",
          "kJ/kg",
          "MJ/kg",
          "Wh/kg",
          "kWh/kg"
        ]
      },
      {
        "label": "To unit",
        "value": "J/kg",
        "type": "select",
        "options": [
          "J/kg",
          "kJ/kg",
          "MJ/kg",
          "Wh/kg",
          "kWh/kg"
        ]
      }
    ],
    "example": "1 Wh/kg equals approximately 3600 J/kg.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "specific-volume-converter",
    "name": "Specific Volume Converter",
    "category": "Converter",
    "description": "Convert specific volume between m³/kg, L/kg, cm³/g, mL/g.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "L/kg",
        "type": "select",
        "options": [
          "m³/kg",
          "L/kg",
          "cm³/g",
          "mL/g"
        ]
      },
      {
        "label": "To unit",
        "value": "m³/kg",
        "type": "select",
        "options": [
          "m³/kg",
          "L/kg",
          "cm³/g",
          "mL/g"
        ]
      }
    ],
    "example": "1 L/kg equals approximately 0.001 m³/kg.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "wavenumber-converter",
    "name": "Wavenumber Converter",
    "category": "Converter",
    "description": "Convert wavenumber between m⁻¹, cm⁻¹, mm⁻¹, µm⁻¹.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "cm⁻¹",
        "type": "select",
        "options": [
          "m⁻¹",
          "cm⁻¹",
          "mm⁻¹",
          "µm⁻¹"
        ]
      },
      {
        "label": "To unit",
        "value": "m⁻¹",
        "type": "select",
        "options": [
          "m⁻¹",
          "cm⁻¹",
          "mm⁻¹",
          "µm⁻¹"
        ]
      }
    ],
    "example": "1 cm⁻¹ equals approximately 100 m⁻¹.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "parts-per-million-converter",
    "name": "Fraction and PPM Converter",
    "category": "Converter",
    "description": "Convert fraction and ppm between fraction, %, ppm, ppb.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "%",
        "type": "select",
        "options": [
          "fraction",
          "%",
          "ppm",
          "ppb"
        ]
      },
      {
        "label": "To unit",
        "value": "ppm",
        "type": "select",
        "options": [
          "fraction",
          "%",
          "ppm",
          "ppb"
        ]
      }
    ],
    "example": "1 % equals approximately 10000 ppm.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "temperature-difference-converter",
    "name": "Temperature Difference Converter",
    "category": "Converter",
    "description": "Convert temperature difference between K difference, °C difference, °F difference.",
    "fields": [
      {
        "label": "Value",
        "value": "18",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "°F difference",
        "type": "select",
        "options": [
          "K difference",
          "°C difference",
          "°F difference"
        ]
      },
      {
        "label": "To unit",
        "value": "°C difference",
        "type": "select",
        "options": [
          "K difference",
          "°C difference",
          "°F difference"
        ]
      }
    ],
    "example": "18 °F difference equals approximately 10 °C difference.",
    "limitations": "Converts intervals only, not absolute temperatures; no offset is applied."
  },
  {
    "slug": "thermal-resistance-converter",
    "name": "Thermal Resistance Converter",
    "category": "Converter",
    "description": "Convert thermal resistance between K/W, K/kW, mK/W, °C/W.",
    "fields": [
      {
        "label": "Value",
        "value": "2",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "K/W",
        "type": "select",
        "options": [
          "K/W",
          "K/kW",
          "mK/W",
          "°C/W"
        ]
      },
      {
        "label": "To unit",
        "value": "K/kW",
        "type": "select",
        "options": [
          "K/W",
          "K/kW",
          "mK/W",
          "°C/W"
        ]
      }
    ],
    "example": "2 K/W equals approximately 2000 K/kW.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "moment-of-inertia-converter",
    "name": "Mass Moment of Inertia Converter",
    "category": "Converter",
    "description": "Convert mass moment of inertia between kg·m², kg·cm², g·cm², kg·mm².",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "kg·m²",
        "type": "select",
        "options": [
          "kg·m²",
          "kg·cm²",
          "g·cm²",
          "kg·mm²"
        ]
      },
      {
        "label": "To unit",
        "value": "kg·cm²",
        "type": "select",
        "options": [
          "kg·m²",
          "kg·cm²",
          "g·cm²",
          "kg·mm²"
        ]
      }
    ],
    "example": "1 kg·m² equals approximately 10000 kg·cm².",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "second-moment-of-area-converter",
    "name": "Second Moment of Area Converter",
    "category": "Converter",
    "description": "Convert second moment of area between m⁴, cm⁴, mm⁴, in⁴.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "cm⁴",
        "type": "select",
        "options": [
          "m⁴",
          "cm⁴",
          "mm⁴",
          "in⁴"
        ]
      },
      {
        "label": "To unit",
        "value": "mm⁴",
        "type": "select",
        "options": [
          "m⁴",
          "cm⁴",
          "mm⁴",
          "in⁴"
        ]
      }
    ],
    "example": "1 cm⁴ equals approximately 10000 mm⁴.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "electric-field-converter",
    "name": "Electric Field Strength Converter",
    "category": "Converter",
    "description": "Convert electric field strength between V/m, kV/m, V/cm, V/mm.",
    "fields": [
      {
        "label": "Value",
        "value": "2",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "V/cm",
        "type": "select",
        "options": [
          "V/m",
          "kV/m",
          "V/cm",
          "V/mm"
        ]
      },
      {
        "label": "To unit",
        "value": "V/m",
        "type": "select",
        "options": [
          "V/m",
          "kV/m",
          "V/cm",
          "V/mm"
        ]
      }
    ],
    "example": "2 V/cm equals approximately 200 V/m.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "resistivity-converter",
    "name": "Electrical Resistivity Converter",
    "category": "Converter",
    "description": "Convert electrical resistivity between Ω·m, Ω·cm, mΩ·m, µΩ·m.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "Ω·cm",
        "type": "select",
        "options": [
          "Ω·m",
          "Ω·cm",
          "mΩ·m",
          "µΩ·m"
        ]
      },
      {
        "label": "To unit",
        "value": "Ω·m",
        "type": "select",
        "options": [
          "Ω·m",
          "Ω·cm",
          "mΩ·m",
          "µΩ·m"
        ]
      }
    ],
    "example": "1 Ω·cm equals approximately 0.01 Ω·m.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "luminous-flux-converter",
    "name": "Luminous Flux Converter",
    "category": "Converter",
    "description": "Convert luminous flux between lm, klm, mlm.",
    "fields": [
      {
        "label": "Value",
        "value": "1.2",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "klm",
        "type": "select",
        "options": [
          "lm",
          "klm",
          "mlm"
        ]
      },
      {
        "label": "To unit",
        "value": "lm",
        "type": "select",
        "options": [
          "lm",
          "klm",
          "mlm"
        ]
      }
    ],
    "example": "1.2 klm equals approximately 1200 lm.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "luminous-intensity-converter",
    "name": "Luminous Intensity Converter",
    "category": "Converter",
    "description": "Convert luminous intensity between cd, mcd, kcd.",
    "fields": [
      {
        "label": "Value",
        "value": "2",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "cd",
        "type": "select",
        "options": [
          "cd",
          "mcd",
          "kcd"
        ]
      },
      {
        "label": "To unit",
        "value": "mcd",
        "type": "select",
        "options": [
          "cd",
          "mcd",
          "kcd"
        ]
      }
    ],
    "example": "2 cd equals approximately 2000 mcd.",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "luminance-converter",
    "name": "Luminance Converter",
    "category": "Converter",
    "description": "Convert luminance between cd/m², kcd/m², cd/cm².",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "cd/cm²",
        "type": "select",
        "options": [
          "cd/m²",
          "kcd/m²",
          "cd/cm²"
        ]
      },
      {
        "label": "To unit",
        "value": "cd/m²",
        "type": "select",
        "options": [
          "cd/m²",
          "kcd/m²",
          "cd/cm²"
        ]
      }
    ],
    "example": "1 cd/cm² equals approximately 10000 cd/m².",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "surface-charge-density-converter",
    "name": "Surface Charge Density Converter",
    "category": "Converter",
    "description": "Convert surface charge density between C/m², mC/m², µC/m², C/cm².",
    "fields": [
      {
        "label": "Value",
        "value": "2",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "mC/m²",
        "type": "select",
        "options": [
          "C/m²",
          "mC/m²",
          "µC/m²",
          "C/cm²"
        ]
      },
      {
        "label": "To unit",
        "value": "µC/m²",
        "type": "select",
        "options": [
          "C/m²",
          "mC/m²",
          "µC/m²",
          "C/cm²"
        ]
      }
    ],
    "example": "2 mC/m² equals approximately 2000 µC/m².",
    "limitations": "Choose units for the same physical quantity. Results use numerical conversion factors and are rounded for display; verify units before relying on output."
  },
  {
    "slug": "trapezoid-area-calculator",
    "name": "Trapezoid Area Calculator",
    "category": "Education",
    "description": "Calculate area from two parallel sides and perpendicular height.",
    "fields": [
      {
        "label": "Parallel side A",
        "value": "8",
        "type": "number"
      },
      {
        "label": "Parallel side B",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Height",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "Sides 8 and 12 with height 5 give area 50.",
    "limitations": "Requires parallel bases and perpendicular height."
  },
  {
    "slug": "parallelogram-area-calculator",
    "name": "Parallelogram Area Calculator",
    "category": "Education",
    "description": "Find parallelogram area from base and perpendicular height.",
    "fields": [
      {
        "label": "Base",
        "value": "9",
        "type": "number"
      },
      {
        "label": "Height",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "Base 9 and height 4 give area 36.",
    "limitations": "Height is perpendicular, not slanted side length."
  },
  {
    "slug": "rhombus-area-calculator",
    "name": "Rhombus Area Calculator",
    "category": "Education",
    "description": "Calculate rhombus area from its two diagonals.",
    "fields": [
      {
        "label": "Diagonal one",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Diagonal two",
        "value": "8",
        "type": "number"
      }
    ],
    "example": "Diagonals 10 and 8 give area 40.",
    "limitations": "Assumes a rhombus with perpendicular diagonals."
  },
  {
    "slug": "ellipse-area-calculator",
    "name": "Ellipse Area Calculator",
    "category": "Education",
    "description": "Calculate area using two ellipse semi-axis lengths.",
    "fields": [
      {
        "label": "Semi-major axis",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Semi-minor axis",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "Semi-axes 5 and 3 give about 47.12 square units.",
    "limitations": "Enter radii, not full axis lengths."
  },
  {
    "slug": "annulus-area-calculator",
    "name": "Annulus Area Calculator",
    "category": "Education",
    "description": "Calculate the area between two concentric circles.",
    "fields": [
      {
        "label": "Outer radius",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Inner radius",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "Radii 5 and 3 give an area about 50.27.",
    "limitations": "Assumes concentric circles."
  },
  {
    "slug": "circle-sector-calculator",
    "name": "Circular Sector Calculator",
    "category": "Education",
    "description": "Find the area and arc length of a sector using radius and angle.",
    "fields": [
      {
        "label": "Radius",
        "value": "6",
        "type": "number"
      },
      {
        "label": "Angle (degrees)",
        "value": "90",
        "type": "number"
      }
    ],
    "example": "A 90° sector is a quarter of the circle.",
    "limitations": "Uses degrees and consistent length units."
  },
  {
    "slug": "cube-calculator",
    "name": "Cube Volume and Surface Area Calculator",
    "category": "Education",
    "description": "Calculate volume, surface area and space diagonal of a cube.",
    "fields": [
      {
        "label": "Side length",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "A cube of side 4 has volume 64 and surface area 96.",
    "limitations": "Assumes equal sides."
  },
  {
    "slug": "rectangular-prism-calculator",
    "name": "Rectangular Prism Calculator",
    "category": "Education",
    "description": "Calculate cuboid volume, total surface area and space diagonal.",
    "fields": [
      {
        "label": "Length",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Width",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Height",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "4×3×2 gives volume 24.",
    "limitations": "Assumes a rectangular solid."
  },
  {
    "slug": "cone-volume-calculator",
    "name": "Cone Volume and Surface Area Calculator",
    "category": "Education",
    "description": "Compute volume and total surface area of a right circular cone.",
    "fields": [
      {
        "label": "Radius",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Vertical height",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "Radius 3 and height 4 give slant length 5.",
    "limitations": "Includes the circular base."
  },
  {
    "slug": "pyramid-volume-calculator",
    "name": "Pyramid Volume Calculator",
    "category": "Education",
    "description": "Calculate pyramid volume from base area and perpendicular height.",
    "fields": [
      {
        "label": "Base area",
        "value": "30",
        "type": "number"
      },
      {
        "label": "Height",
        "value": "6",
        "type": "number"
      }
    ],
    "example": "Base area 30 and height 6 gives 60.",
    "limitations": "Height is measured perpendicular to the base."
  },
  {
    "slug": "regular-polygon-calculator",
    "name": "Regular Polygon Area Calculator",
    "category": "Education",
    "description": "Calculate perimeter, apothem and area from side count and equal side length.",
    "fields": [
      {
        "label": "Number of sides",
        "value": "6",
        "type": "number"
      },
      {
        "label": "Side length",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "A regular hexagon of side 4 has perimeter 24.",
    "limitations": "All sides and interior angles must be equal."
  },
  {
    "slug": "heron-triangle-calculator",
    "name": "Triangle Area from Three Sides",
    "category": "Education",
    "description": "Calculate area using Heron's formula without a perpendicular height.",
    "fields": [
      {
        "label": "Side A",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Side B",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Side C",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "3, 4, 5 give area 6.",
    "limitations": "Very nearly degenerate triangles can introduce floating-point error."
  },
  {
    "slug": "distance-between-points-calculator",
    "name": "Distance Between Two Points Calculator",
    "category": "Education",
    "description": "Find Euclidean distance between two Cartesian coordinate points.",
    "fields": [
      {
        "label": "x₁",
        "value": "1",
        "type": "number"
      },
      {
        "label": "y₁",
        "value": "2",
        "type": "number"
      },
      {
        "label": "x₂",
        "value": "4",
        "type": "number"
      },
      {
        "label": "y₂",
        "value": "6",
        "type": "number"
      }
    ],
    "example": "Points (1,2) and (4,6) are five units apart.",
    "limitations": "For flat Cartesian coordinates, not geographic distance."
  },
  {
    "slug": "midpoint-calculator",
    "name": "Midpoint Calculator",
    "category": "Education",
    "description": "Find the midpoint between two Cartesian coordinate pairs.",
    "fields": [
      {
        "label": "x₁",
        "value": "2",
        "type": "number"
      },
      {
        "label": "y₁",
        "value": "4",
        "type": "number"
      },
      {
        "label": "x₂",
        "value": "8",
        "type": "number"
      },
      {
        "label": "y₂",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "Midpoint of (2,4) and (8,10) is (5,7).",
    "limitations": "Assumes 2D Cartesian coordinates."
  },
  {
    "slug": "slope-calculator",
    "name": "Line Slope Calculator",
    "category": "Education",
    "description": "Calculate rise, run and slope between two Cartesian coordinates.",
    "fields": [
      {
        "label": "x₁",
        "value": "1",
        "type": "number"
      },
      {
        "label": "y₁",
        "value": "3",
        "type": "number"
      },
      {
        "label": "x₂",
        "value": "5",
        "type": "number"
      },
      {
        "label": "y₂",
        "value": "11",
        "type": "number"
      }
    ],
    "example": "Rise 8 and run 4 give slope 2.",
    "limitations": "Vertical lines have undefined slopes."
  },
  {
    "slug": "percentile-calculator",
    "name": "Percentile Calculator",
    "category": "Education",
    "description": "Compute an interpolated percentile from a numeric list using the inclusive linear method.",
    "fields": [
      {
        "label": "Numbers",
        "value": "10,20,30,40",
        "type": "textarea"
      },
      {
        "label": "Percentile (0–100)",
        "value": "25",
        "type": "number"
      }
    ],
    "example": "The 25th percentile of 10,20,30,40 is 17.5.",
    "limitations": "Other statistical software may use a different quantile convention."
  },
  {
    "slug": "z-score-calculator",
    "name": "Z Score Calculator",
    "category": "Education",
    "description": "Calculate a standardized value from observation, mean and positive standard deviation.",
    "fields": [
      {
        "label": "Observation",
        "value": "85",
        "type": "number"
      },
      {
        "label": "Mean",
        "value": "70",
        "type": "number"
      },
      {
        "label": "Standard deviation",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "85 with mean 70 and SD 10 gives z=1.5.",
    "limitations": "Does not assume or establish normality."
  },
  {
    "slug": "variance-calculator",
    "name": "Variance Calculator",
    "category": "Education",
    "description": "Calculate population or sample variance from numeric observations.",
    "fields": [
      {
        "label": "Numbers",
        "value": "2,4,6",
        "type": "textarea"
      },
      {
        "label": "Mode",
        "value": "Population",
        "type": "select",
        "options": [
          "Population",
          "Sample"
        ]
      }
    ],
    "example": "Population variance of 2,4,6 is 8/3.",
    "limitations": "Choose sample or population mode based on your dataset."
  },
  {
    "slug": "weighted-average-calculator",
    "name": "Weighted Average Calculator",
    "category": "Education",
    "description": "Calculate weighted mean of values with nonnegative relative weights.",
    "fields": [
      {
        "label": "Value,weight per line",
        "value": "10,2\n20,3",
        "type": "textarea"
      }
    ],
    "example": "10 weighted 2 and 20 weighted 3 give 16.",
    "limitations": "Weights are normalized by their total."
  },
  {
    "slug": "harmonic-mean-calculator",
    "name": "Harmonic Mean Calculator",
    "category": "Education",
    "description": "Calculate harmonic mean for positive numerical values.",
    "fields": [
      {
        "label": "Positive numbers",
        "value": "2,6",
        "type": "textarea"
      }
    ],
    "example": "Harmonic mean of 2 and 6 equals 3.",
    "limitations": "Suitable for some rate averages when their numerators are equal."
  },
  {
    "slug": "geometric-mean-calculator",
    "name": "Geometric Mean Calculator",
    "category": "Education",
    "description": "Calculate geometric mean of positive values using logarithms.",
    "fields": [
      {
        "label": "Positive numbers",
        "value": "4,16",
        "type": "textarea"
      }
    ],
    "example": "Geometric mean of 4 and 16 equals 8.",
    "limitations": "Positive values only."
  },
  {
    "slug": "correlation-coefficient-calculator",
    "name": "Pearson Correlation Calculator",
    "category": "Education",
    "description": "Compute Pearson's correlation coefficient from paired observations.",
    "fields": [
      {
        "label": "x,y pairs",
        "value": "1,2\n2,4\n3,6",
        "type": "textarea"
      }
    ],
    "example": "Pairs (1,2),(2,4),(3,6) have correlation 1.",
    "limitations": "Correlation does not imply causation."
  },
  {
    "slug": "linear-regression-calculator",
    "name": "Linear Regression Calculator",
    "category": "Education",
    "description": "Fit a least-squares line y = mx + b to paired observations.",
    "fields": [
      {
        "label": "x,y pairs",
        "value": "1,3\n2,5\n3,7",
        "type": "textarea"
      }
    ],
    "example": "The points (1,3),(2,5),(3,7) give slope 2 and intercept 1.",
    "limitations": "Linear fit only, not a guarantee of predictive performance."
  },
  {
    "slug": "arithmetic-sequence-calculator",
    "name": "Arithmetic Sequence Calculator",
    "category": "Education",
    "description": "Compute the nth term and partial sum of an arithmetic progression.",
    "fields": [
      {
        "label": "First term",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Common difference",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Number of terms",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "3,5,7,9,11 sums to 35.",
    "limitations": "Uses finite arithmetic progressions."
  },
  {
    "slug": "geometric-sequence-calculator",
    "name": "Geometric Sequence Calculator",
    "category": "Education",
    "description": "Compute the nth term and finite sum of a geometric progression.",
    "fields": [
      {
        "label": "First term",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Common ratio",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Number of terms",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "2,6,18,54 sums to 80.",
    "limitations": "Large ratios or term counts can exceed numeric range."
  },
  {
    "slug": "fibonacci-number-calculator",
    "name": "Fibonacci Number Calculator",
    "category": "Education",
    "description": "Calculate exact Fibonacci number at an index with F(0)=0 and F(1)=1.",
    "fields": [
      {
        "label": "Index",
        "value": "20",
        "type": "number"
      }
    ],
    "example": "F(20)=6765.",
    "limitations": "Index capped at 10,000 to limit very large output."
  },
  {
    "slug": "coefficient-of-variation-calculator",
    "name": "Coefficient of Variation Calculator",
    "category": "Education",
    "description": "Calculate population standard deviation relative to a positive mean.",
    "fields": [
      {
        "label": "Numbers",
        "value": "10,20,30",
        "type": "textarea"
      }
    ],
    "example": "10,20,30 has population CV about 40.82%.",
    "limitations": "CV is most meaningful for ratio-scale measurements with positive mean."
  },
  {
    "slug": "contribution-margin-calculator",
    "name": "Contribution Margin Calculator",
    "category": "Ecommerce",
    "description": "Calculate per-unit contribution and contribution margin from sale price and variable cost.",
    "fields": [
      {
        "label": "Sale price",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Variable cost",
        "value": "60",
        "type": "number"
      }
    ],
    "example": "100 sale minus 60 variable cost yields 40.",
    "limitations": "Fixed costs and tax are excluded."
  },
  {
    "slug": "cost-per-acquisition-calculator",
    "name": "Cost per Acquisition Calculator",
    "category": "Ecommerce",
    "description": "Calculate average advertising spend for each recorded conversion.",
    "fields": [
      {
        "label": "Campaign spend",
        "value": "300",
        "type": "number"
      },
      {
        "label": "Conversions",
        "value": "20",
        "type": "number"
      }
    ],
    "example": "300 spent for 20 conversions equals 15.",
    "limitations": "A conversion is the action defined in the campaign; it may not be a new customer."
  },
  {
    "slug": "revenue-growth-calculator",
    "name": "Revenue Growth Calculator",
    "category": "Ecommerce",
    "description": "Compare revenue across two reporting periods and calculate absolute and percentage growth.",
    "fields": [
      {
        "label": "Earlier revenue",
        "value": "10000",
        "type": "number"
      },
      {
        "label": "Later revenue",
        "value": "12500",
        "type": "number"
      }
    ],
    "example": "Revenue from 10000 to 12500 rises 25%.",
    "limitations": "Compare equivalent reporting periods."
  },
  {
    "slug": "cart-abandonment-rate-calculator",
    "name": "Cart Abandonment Rate Calculator",
    "category": "Ecommerce",
    "description": "Calculate share of initiated shopping carts that did not become completed purchases.",
    "fields": [
      {
        "label": "Initiated carts",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Completed purchases",
        "value": "35",
        "type": "number"
      }
    ],
    "example": "35 purchases from 100 carts means 65% abandonment.",
    "limitations": "Use consistent cart cohorts and tracking definitions."
  },
  {
    "slug": "refund-amount-calculator",
    "name": "Partial Refund Calculator",
    "category": "Ecommerce",
    "description": "Estimate a partial refund from order subtotal and a selected percentage.",
    "fields": [
      {
        "label": "Refundable subtotal",
        "value": "80",
        "type": "number"
      },
      {
        "label": "Refund percentage",
        "value": "25",
        "type": "number"
      }
    ],
    "example": "A 25% refund of 80 gives 20.",
    "limitations": "Taxes, shipping and fees depend on applicable policies."
  },
  {
    "slug": "wholesale-retail-price-calculator",
    "name": "Wholesale and Retail Price Calculator",
    "category": "Ecommerce",
    "description": "Estimate wholesale price and retail price from cost and two sequential markup rates.",
    "fields": [
      {
        "label": "Unit cost",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Wholesale markup (%)",
        "value": "50",
        "type": "number"
      },
      {
        "label": "Retail markup (%)",
        "value": "100",
        "type": "number"
      }
    ],
    "example": "Cost 20, wholesale markup 50%, retail markup 100% gives 30 and 60.",
    "limitations": "Markup differs from margin; excludes taxes and fees."
  },
  {
    "slug": "stock-cover-calculator",
    "name": "Inventory Days of Cover Calculator",
    "category": "Ecommerce",
    "description": "Estimate how many days current stock lasts at an average daily demand.",
    "fields": [
      {
        "label": "Units in stock",
        "value": "450",
        "type": "number"
      },
      {
        "label": "Average units sold per day",
        "value": "30",
        "type": "number"
      }
    ],
    "example": "450 units at 30 per day gives 15 days.",
    "limitations": "Demand and replenishment may change."
  },
  {
    "slug": "sell-through-rate-calculator",
    "name": "Sell Through Rate Calculator",
    "category": "Ecommerce",
    "description": "Calculate units sold as a percentage of stock available during a period.",
    "fields": [
      {
        "label": "Units available",
        "value": "240",
        "type": "number"
      },
      {
        "label": "Units sold",
        "value": "180",
        "type": "number"
      }
    ],
    "example": "180 sold out of 240 available is 75%.",
    "limitations": "Use available inventory over the same period, including receipts as appropriate."
  },
  {
    "slug": "ad-budget-calculator",
    "name": "Ad Budget Scenario Calculator",
    "category": "Ecommerce",
    "description": "Estimate click volume from a budget and assumed cost per click.",
    "fields": [
      {
        "label": "Advertising budget",
        "value": "500",
        "type": "number"
      },
      {
        "label": "Assumed cost per click",
        "value": "1.25",
        "type": "number"
      }
    ],
    "example": "500 at a fixed 1.25 CPC implies 400 clicks.",
    "limitations": "Planning scenario only; actual auction costs vary."
  },
  {
    "slug": "email-open-rate-calculator",
    "name": "Email Open Rate Calculator",
    "category": "Ecommerce",
    "description": "Calculate unique open rate from delivered email count and measured unique opens.",
    "fields": [
      {
        "label": "Delivered emails",
        "value": "2000",
        "type": "number"
      },
      {
        "label": "Unique opens",
        "value": "400",
        "type": "number"
      }
    ],
    "example": "400 unique opens from 2,000 deliveries gives 20%.",
    "limitations": "Privacy protections and image loading may distort open counts."
  },
  {
    "slug": "email-click-rate-calculator",
    "name": "Email Click Rate Calculator",
    "category": "Ecommerce",
    "description": "Calculate unique click rate from delivered emails and measured unique clickers.",
    "fields": [
      {
        "label": "Delivered emails",
        "value": "2000",
        "type": "number"
      },
      {
        "label": "Unique clickers",
        "value": "60",
        "type": "number"
      }
    ],
    "example": "60 unique clickers out of 2000 deliveries gives 3%.",
    "limitations": "Bot clicks and attribution may affect measured counts."
  },
  {
    "slug": "customer-retention-rate-calculator",
    "name": "Customer Retention Rate Calculator",
    "category": "Ecommerce",
    "description": "Calculate retention from starting customers, ending customers and newly acquired customers.",
    "fields": [
      {
        "label": "Customers at start",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Customers at end",
        "value": "115",
        "type": "number"
      },
      {
        "label": "New customers",
        "value": "25",
        "type": "number"
      }
    ],
    "example": "100 at start, 115 at end with 25 new yields 90% retention.",
    "limitations": "Assumes ending customers minus new represents retained original customers."
  },
  {
    "slug": "customer-churn-rate-calculator",
    "name": "Customer Churn Rate Calculator",
    "category": "Ecommerce",
    "description": "Calculate customer loss percentage over a defined starting cohort.",
    "fields": [
      {
        "label": "Customers at start",
        "value": "200",
        "type": "number"
      },
      {
        "label": "Customers lost",
        "value": "14",
        "type": "number"
      }
    ],
    "example": "14 losses among 200 starting customers equals 7%.",
    "limitations": "Does not measure revenue churn or account reactivations."
  },
  {
    "slug": "hourly-to-annual-pay-calculator",
    "name": "Hourly to Annual Pay Calculator",
    "category": "Calculator",
    "description": "Estimate gross annual pay using hourly rate, hours per week and paid weeks.",
    "fields": [
      {
        "label": "Hourly rate",
        "value": "25",
        "type": "number"
      },
      {
        "label": "Hours per week",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Paid weeks",
        "value": "52",
        "type": "number"
      }
    ],
    "example": "25 per hour for 40 hours and 52 weeks yields 52000.",
    "limitations": "Excludes deductions, overtime and unpaid leave unless reflected in inputs."
  },
  {
    "slug": "annual-to-hourly-pay-calculator",
    "name": "Annual to Hourly Pay Calculator",
    "category": "Calculator",
    "description": "Estimate equivalent gross hourly rate from annual pay and working schedule.",
    "fields": [
      {
        "label": "Annual pay",
        "value": "52000",
        "type": "number"
      },
      {
        "label": "Hours per week",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Paid weeks",
        "value": "52",
        "type": "number"
      }
    ],
    "example": "52000 annually over 2080 hours equals 25 per hour.",
    "limitations": "Excludes benefits and deductions."
  },
  {
    "slug": "bill-split-calculator",
    "name": "Equal Bill Split Calculator",
    "category": "Calculator",
    "description": "Split a total bill evenly between a specified number of people.",
    "fields": [
      {
        "label": "Total bill",
        "value": "90",
        "type": "number"
      },
      {
        "label": "People",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "90 split by four gives 22.50.",
    "limitations": "Rounding can require a small adjustment to the final payment."
  },
  {
    "slug": "bulk-discount-comparison",
    "name": "Bulk Discount Comparison Calculator",
    "category": "Calculator",
    "description": "Compare total amounts for two quantity-and-price offers after their discounts.",
    "fields": [
      {
        "label": "Option A unit price",
        "value": "8",
        "type": "number"
      },
      {
        "label": "Option A quantity",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Option A discount (%)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Option B unit price",
        "value": "7",
        "type": "number"
      },
      {
        "label": "Option B quantity",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Option B discount (%)",
        "value": "0",
        "type": "number"
      }
    ],
    "example": "Ten items at 8 less 10% cost 72, versus 70 for ten at 7.",
    "limitations": "Compare unit costs if quantities differ; exclusions may apply."
  },
  {
    "slug": "water-tank-volume-calculator",
    "name": "Rectangular Water Tank Volume Calculator",
    "category": "Calculator",
    "description": "Estimate tank capacity from internal rectangular dimensions and fill height.",
    "fields": [
      {
        "label": "Inside length (m)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Inside width (m)",
        "value": "1.5",
        "type": "number"
      },
      {
        "label": "Water depth (m)",
        "value": "1",
        "type": "number"
      }
    ],
    "example": "2×1.5×1 m holds 3,000 litres.",
    "limitations": "Use internal dimensions; tank structure and safety are not assessed."
  },
  {
    "slug": "gravel-volume-calculator",
    "name": "Gravel Volume and Mass Calculator",
    "category": "Construction",
    "description": "Estimate gravel volume and mass for a rectangular area with supplied bulk density.",
    "fields": [
      {
        "label": "Area (m²)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Depth (cm)",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Bulk density (kg/m³)",
        "value": "1500",
        "type": "number"
      },
      {
        "label": "Allowance (%)",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "20 m² at 5 cm with 10% extra gives 1.1 m³.",
    "limitations": "Bulk density and compaction vary; confirm material specification."
  },
  {
    "slug": "fence-post-calculator",
    "name": "Fence Post Quantity Calculator",
    "category": "Construction",
    "description": "Estimate posts for a straight fence run given maximum spacing, counting both ends.",
    "fields": [
      {
        "label": "Fence run length (m)",
        "value": "30",
        "type": "number"
      },
      {
        "label": "Maximum spacing (m)",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "30 m with at most 3 m between posts requires 11 posts.",
    "limitations": "Single straight run; corners, gates and structural design are excluded."
  },
  {
    "slug": "deck-board-calculator",
    "name": "Deck Board Quantity Calculator",
    "category": "Construction",
    "description": "Estimate straight decking boards by coverage width and deck width with gap.",
    "fields": [
      {
        "label": "Deck width (m)",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Board width (mm)",
        "value": "140",
        "type": "number"
      },
      {
        "label": "Gap (mm)",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "A four metre width with 140 mm boards and 5 mm gap needs 28 rows.",
    "limitations": "Assumes single-length boards spanning deck length; verify cuts and installation needs."
  },
  {
    "slug": "mulch-calculator",
    "name": "Garden Mulch Volume Calculator",
    "category": "Construction",
    "description": "Estimate mulch litres from bed area and target layer depth.",
    "fields": [
      {
        "label": "Bed area (m²)",
        "value": "15",
        "type": "number"
      },
      {
        "label": "Mulch depth (cm)",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "15 square metres at 5 cm depth needs 750 litres.",
    "limitations": "Settling, bed shape and coverage vary."
  },
  {
    "slug": "topsoil-calculator",
    "name": "Topsoil Volume Calculator",
    "category": "Construction",
    "description": "Estimate soil volume from coverage area, depth and extra allowance.",
    "fields": [
      {
        "label": "Area (m²)",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Depth (cm)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Allowance (%)",
        "value": "15",
        "type": "number"
      }
    ],
    "example": "40 m² at 10 cm plus 15% gives 4.6 m³.",
    "limitations": "Does not account for compaction or uneven terrain unless included in allowance."
  },
  {
    "slug": "room-volume-calculator",
    "name": "Room Volume Calculator",
    "category": "Construction",
    "description": "Calculate internal volume for a rectangular room using dimensions.",
    "fields": [
      {
        "label": "Length (m)",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Width (m)",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Height (m)",
        "value": "2.5",
        "type": "number"
      }
    ],
    "example": "A 5×4×2.5 m room has volume 50 m³.",
    "limitations": "Irregular shapes need to be separated into portions."
  },
  {
    "slug": "baseboard-length-calculator",
    "name": "Baseboard Length Calculator",
    "category": "Construction",
    "description": "Estimate skirting board length from room perimeter, door openings and cutting allowance.",
    "fields": [
      {
        "label": "Room length (m)",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Room width (m)",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Total doorway width (m)",
        "value": "1",
        "type": "number"
      },
      {
        "label": "Allowance (%)",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "A 5×4 room less a 1 m doorway plus 10% requires 18.7 m.",
    "limitations": "Assumes a rectangular room and ignores obstacles."
  },
  {
    "slug": "roof-pitch-angle-calculator",
    "name": "Roof Pitch Angle Converter",
    "category": "Construction",
    "description": "Convert roof rise per horizontal run to a slope angle and percentage.",
    "fields": [
      {
        "label": "Rise",
        "value": "6",
        "type": "number"
      },
      {
        "label": "Run",
        "value": "12",
        "type": "number"
      }
    ],
    "example": "A 6:12 pitch is about 26.565° and 50%.",
    "limitations": "Geometric conversion only, not a structural design tool."
  },
  {
    "slug": "date-day-of-year-calculator",
    "name": "Day of Year Calculator",
    "category": "Productivity",
    "description": "Calculate ordinal day number and remaining days in a Gregorian year.",
    "fields": [
      {
        "label": "Date",
        "value": "2024-12-31",
        "type": "date"
      }
    ],
    "example": "December 31 in leap year 2024 is day 366.",
    "limitations": "Uses UTC calendar arithmetic."
  },
  {
    "slug": "leap-year-checker",
    "name": "Leap Year Checker",
    "category": "Productivity",
    "description": "Check the Gregorian leap year rule and report days in the given year.",
    "fields": [
      {
        "label": "Year",
        "value": "2024",
        "type": "number"
      }
    ],
    "example": "2024 is leap; 1900 is not.",
    "limitations": "Applies Gregorian calendar rules."
  },
  {
    "slug": "hours-decimal-converter",
    "name": "Hours and Decimal Time Converter",
    "category": "Productivity",
    "description": "Convert hours and minutes to decimal hours for timesheet calculations.",
    "fields": [
      {
        "label": "Hours",
        "value": "7",
        "type": "number"
      },
      {
        "label": "Minutes",
        "value": "30",
        "type": "number"
      }
    ],
    "example": "7 hours 30 minutes equals 7.5 hours.",
    "limitations": "Enter whole minutes; hours can be any nonnegative value."
  },
  {
    "slug": "decimal-hours-to-hours-minutes",
    "name": "Decimal Hours to Hours and Minutes",
    "category": "Productivity",
    "description": "Convert decimal hours to rounded hours and minutes.",
    "fields": [
      {
        "label": "Decimal hours",
        "value": "7.75",
        "type": "number"
      }
    ],
    "example": "7.75 hours equals 7 hours 45 minutes.",
    "limitations": "Rounds to the nearest minute."
  },
  {
    "slug": "meeting-cost-calculator",
    "name": "Meeting Cost Calculator",
    "category": "Productivity",
    "description": "Estimate gross time cost of a meeting using attendee count, duration and average hourly rate.",
    "fields": [
      {
        "label": "Attendees",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Duration (minutes)",
        "value": "45",
        "type": "number"
      },
      {
        "label": "Average hourly rate",
        "value": "40",
        "type": "number"
      }
    ],
    "example": "Five people for 45 minutes at 40/hour costs 150.",
    "limitations": "Excludes overhead and differing individual rates."
  },
  {
    "slug": "ipv4-to-integer",
    "name": "IPv4 to Integer Converter",
    "category": "Network",
    "description": "Convert a dotted decimal IPv4 address to an unsigned 32-bit integer.",
    "fields": [
      {
        "label": "IPv4 address",
        "value": "192.168.1.1",
        "type": "text"
      }
    ],
    "example": "192.168.1.1 equals 3232235777.",
    "limitations": "Syntax conversion only; does not check reachability."
  },
  {
    "slug": "integer-to-ipv4",
    "name": "Integer to IPv4 Converter",
    "category": "Network",
    "description": "Convert an unsigned 32-bit integer to dotted decimal IPv4 notation.",
    "fields": [
      {
        "label": "Integer",
        "value": "3232235777",
        "type": "number"
      }
    ],
    "example": "3232235777 becomes 192.168.1.1.",
    "limitations": "For IPv4 only, not IPv6."
  },
  {
    "slug": "cidr-prefix-to-mask",
    "name": "CIDR Prefix to Subnet Mask Converter",
    "category": "Network",
    "description": "Convert an IPv4 CIDR prefix length to its dotted decimal mask.",
    "fields": [
      {
        "label": "Prefix length",
        "value": "24",
        "type": "number"
      }
    ],
    "example": "/24 becomes 255.255.255.0.",
    "limitations": "Does not allocate networks or modify any device settings."
  },
  {
    "slug": "subnet-mask-to-cidr",
    "name": "Subnet Mask to CIDR Converter",
    "category": "Network",
    "description": "Validate a contiguous IPv4 subnet mask and report its prefix length.",
    "fields": [
      {
        "label": "Subnet mask",
        "value": "255.255.255.0",
        "type": "text"
      }
    ],
    "example": "255.255.255.0 becomes /24.",
    "limitations": "Non-contiguous masks are rejected."
  },
  {
    "slug": "ipv4-range-checker",
    "name": "IPv4 Range Membership Checker",
    "category": "Network",
    "description": "Check whether a supplied IPv4 address is inside a given CIDR range.",
    "fields": [
      {
        "label": "IPv4 address",
        "value": "192.168.1.45",
        "type": "text"
      },
      {
        "label": "CIDR range",
        "value": "192.168.1.0/24",
        "type": "text"
      }
    ],
    "example": "192.168.1.45 belongs to 192.168.1.0/24.",
    "limitations": "It checks numerical membership only."
  },
  {
    "slug": "network-transfer-size-calculator",
    "name": "Network Transfer Size Calculator",
    "category": "Network",
    "description": "Estimate transferable data size from connection rate and duration.",
    "fields": [
      {
        "label": "Connection speed (Mbps)",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Duration (seconds)",
        "value": "60",
        "type": "number"
      }
    ],
    "example": "100 Mbps for 60 seconds transfers 750 MB ideally.",
    "limitations": "Decimal megabytes; real throughput depends on overhead and congestion."
  },
  {
    "slug": "image-megapixel-calculator",
    "name": "Image Megapixel Calculator",
    "category": "Design",
    "description": "Calculate image pixel count and decimal megapixels from width and height.",
    "fields": [
      {
        "label": "Width (px)",
        "value": "3840",
        "type": "number"
      },
      {
        "label": "Height (px)",
        "value": "2160",
        "type": "number"
      }
    ],
    "example": "3840×2160 has 8.2944 megapixels.",
    "limitations": "Pixel count does not establish file size or image quality."
  },
  {
    "slug": "print-size-calculator",
    "name": "Image Print Size Calculator",
    "category": "Design",
    "description": "Calculate physical print dimensions from pixel dimensions and chosen PPI.",
    "fields": [
      {
        "label": "Image width (px)",
        "value": "3000",
        "type": "number"
      },
      {
        "label": "Image height (px)",
        "value": "2400",
        "type": "number"
      },
      {
        "label": "Pixels per inch",
        "value": "300",
        "type": "number"
      }
    ],
    "example": "3000×2400 at 300 PPI prints at 10×8 inches.",
    "limitations": "Print quality depends on source detail and printer settings."
  },
  {
    "slug": "screen-ppi-calculator",
    "name": "Screen PPI Calculator",
    "category": "Design",
    "description": "Estimate screen pixel density from pixel resolution and diagonal size.",
    "fields": [
      {
        "label": "Horizontal pixels",
        "value": "1920",
        "type": "number"
      },
      {
        "label": "Vertical pixels",
        "value": "1080",
        "type": "number"
      },
      {
        "label": "Diagonal (inches)",
        "value": "24",
        "type": "number"
      }
    ],
    "example": "1920×1080 on a 24-inch display is roughly 91.8 PPI.",
    "limitations": "Uses physical diagonal and assumes square pixels."
  },
  {
    "slug": "uncompressed-image-size-calculator",
    "name": "Uncompressed Image Size Calculator",
    "category": "Design",
    "description": "Estimate raw pixel data size using image dimensions and bits per pixel.",
    "fields": [
      {
        "label": "Width",
        "value": "1920",
        "type": "number"
      },
      {
        "label": "Height",
        "value": "1080",
        "type": "number"
      },
      {
        "label": "Bits per pixel",
        "value": "24",
        "type": "number"
      }
    ],
    "example": "1920×1080 at 24 bits/pixel uses 6,220,800 raw bytes.",
    "limitations": "No header, padding, metadata or compression is included."
  },
  {
    "slug": "hex-byte-counter",
    "name": "Hex Byte Counter",
    "category": "Developer",
    "description": "Count bytes encoded in a hexadecimal string.",
    "fields": [
      {
        "label": "Hex string",
        "value": "DE AD BE EF",
        "type": "textarea"
      }
    ],
    "example": "DE AD BE EF contains four bytes.",
    "limitations": "Whitespace between pairs is ignored."
  },
  {
    "slug": "utf8-byte-counter",
    "name": "UTF-8 Byte Counter",
    "category": "Developer",
    "description": "Count UTF-8 encoded bytes and Unicode code points in text.",
    "fields": [
      {
        "label": "Text",
        "value": "café 😀",
        "type": "textarea"
      }
    ],
    "example": "café and an emoji occupy more bytes than code points.",
    "limitations": "Code points are not always user-perceived characters."
  },
  {
    "slug": "json-array-length",
    "name": "JSON Array Length Checker",
    "category": "Developer",
    "description": "Count top-level entries in a valid JSON array.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[1,{\"a\":2},null]",
        "type": "textarea"
      }
    ],
    "example": "[1,{\"a\":2},null] contains three top-level entries.",
    "limitations": "Nested arrays are counted as single top-level entries."
  },
  {
    "slug": "json-array-chunker",
    "name": "JSON Array Chunker",
    "category": "Developer",
    "description": "Split a JSON array into smaller arrays of a chosen size.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[1,2,3,4,5]",
        "type": "textarea"
      },
      {
        "label": "Chunk size",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "An array of five items chunked by two gives [[1,2],[3,4],[5]].",
    "limitations": "Does not flatten nested entries."
  },
  {
    "slug": "json-object-key-sorter",
    "name": "JSON Object Key Sorter",
    "category": "Developer",
    "description": "Sort top-level JSON object keys alphabetically without modifying nested values.",
    "fields": [
      {
        "label": "JSON object",
        "value": "{\"z\":1,\"a\":2}",
        "type": "textarea"
      }
    ],
    "example": "The a key moves before z.",
    "limitations": "Integer-like keys follow JavaScript object enumeration rules."
  },
  {
    "slug": "text-line-interleaver",
    "name": "Text Line Interleaver",
    "category": "Text",
    "description": "Alternate lines from two text lists, keeping extra lines at the end.",
    "fields": [
      {
        "label": "List A",
        "value": "a\nb\nc",
        "type": "textarea"
      },
      {
        "label": "List B",
        "value": "1\n2",
        "type": "textarea"
      }
    ],
    "example": "a,b,c and 1,2 yield a,1,b,2,c.",
    "limitations": "Blank lines are preserved."
  },
  {
    "slug": "text-line-intersection",
    "name": "Common Lines Between Lists",
    "category": "Text",
    "description": "Find distinct lines that occur exactly in both text lists.",
    "fields": [
      {
        "label": "List A",
        "value": "apple\npear\norange",
        "type": "textarea"
      },
      {
        "label": "List B",
        "value": "pear\norange\nbanana",
        "type": "textarea"
      }
    ],
    "example": "Pear and orange appear in both lists.",
    "limitations": "Exact case-sensitive line matching."
  },
  {
    "slug": "text-line-difference",
    "name": "Remove Lines from Another List",
    "category": "Text",
    "description": "Remove lines from the first text list if they also appear in the second list.",
    "fields": [
      {
        "label": "Original list",
        "value": "apple\npear\norange",
        "type": "textarea"
      },
      {
        "label": "Remove list",
        "value": "pear\nbanana",
        "type": "textarea"
      }
    ],
    "example": "Removing pear leaves apple and orange.",
    "limitations": "Exact case-sensitive matching; order and duplicates of remaining lines are preserved."
  },
  {
    "slug": "join-lines-tool",
    "name": "Join Text Lines with Delimiter",
    "category": "Text",
    "description": "Join lines into a single string using a custom delimiter.",
    "fields": [
      {
        "label": "Lines",
        "value": "red\ngreen\nblue",
        "type": "textarea"
      },
      {
        "label": "Delimiter",
        "value": ", ",
        "type": "text"
      }
    ],
    "example": "Joining colors by comma-space produces red, green, blue.",
    "limitations": "Blank lines become empty entries."
  },
  {
    "slug": "split-text-delimiter",
    "name": "Split Text by Delimiter",
    "category": "Text",
    "description": "Split pasted text at a literal delimiter and return one entry per line.",
    "fields": [
      {
        "label": "Text",
        "value": "red,green,blue",
        "type": "textarea"
      },
      {
        "label": "Delimiter",
        "value": ",",
        "type": "text"
      }
    ],
    "example": "A comma-separated list becomes individual lines.",
    "limitations": "Literal matching; not a CSV parser."
  },
  {
    "slug": "extract-numbers-from-text",
    "name": "Number Extractor from Text",
    "category": "Text",
    "description": "Extract signed integers and decimal patterns from plain text.",
    "fields": [
      {
        "label": "Text",
        "value": "Values: -4, 2.5 and 100",
        "type": "textarea"
      }
    ],
    "example": "The sample extracts -4, 2.5 and 100.",
    "limitations": "Heuristic decimal pattern; does not interpret thousands separators or scientific notation."
  },
  {
    "slug": "text-uppercase-ratio",
    "name": "Uppercase Letter Ratio Checker",
    "category": "Text",
    "description": "Calculate the proportion of cased letters written in uppercase.",
    "fields": [
      {
        "label": "Text",
        "value": "Hello WORLD",
        "type": "textarea"
      }
    ],
    "example": "Hello WORLD has six uppercase letters among ten cased letters.",
    "limitations": "Uncased scripts, numbers and punctuation are excluded."
  }
];

const num=(s:string)=>{if(!s.trim()||!Number.isFinite(Number(s)))throw Error('Enter a valid finite number.');return Number(s)};
const pos=(s:string)=>{const n=num(s);if(n<=0)throw Error('Use a positive number.');return n};
const nonneg=(s:string)=>{const n=num(s);if(n<0)throw Error('Use a nonnegative number.');return n};
const int=(s:string,min:number,max:number)=>{const n=num(s);if(!Number.isInteger(n)||n<min||n>max)throw Error('Enter a whole number from '+min+' to '+max+'.');return n};
const fmt=(n:number)=>{if(!Number.isFinite(n))throw Error('Result is not finite.');return Number(n.toPrecision(12)).toString()};
const money=(n:number)=>{if(!Number.isFinite(n))throw Error('Result is not finite.');return n.toFixed(2)};
const nums=(s:string)=>{const a=s.trim().split(/[\s,]+/).filter(Boolean).map(num);if(!a.length||a.length>10000)throw Error('Enter 1–10,000 numbers.');return a};
const pairs=(s:string)=>{const a=s.split(/\r?\n/).filter(l=>l.trim()).map(l=>l.split(',').map(num));if(!a.length||a.length>10000||a.some(x=>x.length!==2))throw Error('Enter 1–10,000 comma-separated pairs, one pair per line.');return a};
const date=(s:string)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error('Use a date in YYYY-MM-DD format.');const d=new Date(s+'T00:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==s)throw Error('Invalid date.');return d.getTime()};
const ip=(s:string)=>{const a=s.trim().split('.');if(a.length!==4||a.some(x=>! /^(0|[1-9]\d{0,2})$/.test(x)||Number(x)>255))throw Error('Invalid IPv4 address.');return a.reduce((n,x)=>n*256+Number(x),0)};

const unitFactors:Record<string,Record<string,number>>={
  "acceleration-converter": {
    "m/s²": 1,
    "cm/s²": 0.01,
    "km/h/s": 0.2777777777777778,
    "ft/s²": 0.3048
  },
  "density-converter": {
    "kg/m³": 1,
    "g/cm³": 1000,
    "g/mL": 1000,
    "g/L": 1,
    "kg/L": 1000
  },
  "volumetric-flow-converter": {
    "m³/s": 1,
    "m³/h": 0.0002777777777777778,
    "L/s": 0.001,
    "L/min": 0.000016666666666666667,
    "mL/min": 1.6666666666666667e-8,
    "US gal/min": 0.0000630901964
  },
  "mass-flow-converter": {
    "kg/s": 1,
    "kg/min": 0.016666666666666666,
    "kg/h": 0.0002777777777777778,
    "g/s": 0.001,
    "g/min": 0.000016666666666666667,
    "lb/h": 0.00012599788055555556
  },
  "angular-speed-converter": {
    "rad/s": 1,
    "rad/min": 0.016666666666666666,
    "rpm": 0.10471975511965977,
    "deg/s": 0.017453292519943295,
    "rev/s": 6.283185307179586
  },
  "dynamic-viscosity-converter": {
    "Pa·s": 1,
    "mPa·s": 0.001,
    "cP": 0.001,
    "P": 0.1
  },
  "kinematic-viscosity-converter": {
    "m²/s": 1,
    "cm²/s": 0.0001,
    "mm²/s": 0.000001,
    "St": 0.0001,
    "cSt": 0.000001
  },
  "electric-current-converter": {
    "A": 1,
    "mA": 0.001,
    "µA": 0.000001,
    "kA": 1000
  },
  "electric-charge-converter": {
    "C": 1,
    "mC": 0.001,
    "µC": 0.000001,
    "Ah": 3600,
    "mAh": 3.6
  },
  "voltage-converter": {
    "V": 1,
    "mV": 0.001,
    "µV": 0.000001,
    "kV": 1000
  },
  "electrical-resistance-converter": {
    "Ω": 1,
    "mΩ": 0.001,
    "kΩ": 1000,
    "MΩ": 1000000
  },
  "conductance-converter": {
    "S": 1,
    "mS": 0.001,
    "µS": 0.000001,
    "nS": 1e-9
  },
  "capacitance-converter": {
    "F": 1,
    "mF": 0.001,
    "µF": 0.000001,
    "nF": 1e-9,
    "pF": 1e-12
  },
  "inductance-converter": {
    "H": 1,
    "mH": 0.001,
    "µH": 0.000001,
    "nH": 1e-9
  },
  "magnetic-flux-converter": {
    "Wb": 1,
    "mWb": 0.001,
    "µWb": 0.000001,
    "Mx": 1e-8
  },
  "magnetic-flux-density-converter": {
    "T": 1,
    "mT": 0.001,
    "µT": 0.000001,
    "G": 0.0001
  },
  "illuminance-converter": {
    "lx": 1,
    "klx": 1000,
    "foot-candle": 10.763910416709722
  },
  "thermal-conductivity-converter": {
    "W/(m·K)": 1,
    "mW/(m·K)": 0.001,
    "W/(cm·K)": 100
  },
  "specific-heat-converter": {
    "J/(kg·K)": 1,
    "kJ/(kg·K)": 1000,
    "J/(g·K)": 1000
  },
  "heat-flux-converter": {
    "W/m²": 1,
    "kW/m²": 1000,
    "W/cm²": 10000,
    "W/mm²": 1000000
  },
  "surface-tension-converter": {
    "N/m": 1,
    "mN/m": 0.001,
    "dyn/cm": 0.001
  },
  "amount-of-substance-converter": {
    "mol": 1,
    "mmol": 0.001,
    "µmol": 0.000001,
    "kmol": 1000
  },
  "molar-concentration-converter": {
    "mol/L": 1,
    "mmol/L": 0.001,
    "µmol/L": 0.000001,
    "mol/m³": 0.001
  },
  "mass-concentration-converter": {
    "g/L": 1,
    "mg/L": 0.001,
    "µg/L": 0.000001,
    "kg/m³": 1,
    "g/mL": 1000
  },
  "linear-density-converter": {
    "kg/m": 1,
    "g/m": 0.001,
    "g/km": 0.000001,
    "tex": 0.000001,
    "dtex": 1e-7,
    "denier": 1.1111111111111111e-7
  },
  "areal-density-converter": {
    "kg/m²": 1,
    "g/m²": 0.001,
    "mg/cm²": 0.01
  },
  "specific-energy-converter": {
    "J/kg": 1,
    "kJ/kg": 1000,
    "MJ/kg": 1000000,
    "Wh/kg": 3600,
    "kWh/kg": 3600000
  },
  "specific-volume-converter": {
    "m³/kg": 1,
    "L/kg": 0.001,
    "cm³/g": 0.001,
    "mL/g": 0.001
  },
  "wavenumber-converter": {
    "m⁻¹": 1,
    "cm⁻¹": 100,
    "mm⁻¹": 1000,
    "µm⁻¹": 1000000
  },
  "parts-per-million-converter": {
    "fraction": 1,
    "%": 0.01,
    "ppm": 0.000001,
    "ppb": 1e-9
  },
  "temperature-difference-converter": {
    "K difference": 1,
    "°C difference": 1,
    "°F difference": 0.5555555555555556
  },
  "thermal-resistance-converter": {
    "K/W": 1,
    "K/kW": 0.001,
    "mK/W": 0.001,
    "°C/W": 1
  },
  "moment-of-inertia-converter": {
    "kg·m²": 1,
    "kg·cm²": 0.0001,
    "g·cm²": 1e-7,
    "kg·mm²": 0.000001
  },
  "second-moment-of-area-converter": {
    "m⁴": 1,
    "cm⁴": 1e-8,
    "mm⁴": 1e-12,
    "in⁴": 4.162314255999999e-7
  },
  "electric-field-converter": {
    "V/m": 1,
    "kV/m": 1000,
    "V/cm": 100,
    "V/mm": 1000
  },
  "resistivity-converter": {
    "Ω·m": 1,
    "Ω·cm": 0.01,
    "mΩ·m": 0.001,
    "µΩ·m": 0.000001
  },
  "luminous-flux-converter": {
    "lm": 1,
    "klm": 1000,
    "mlm": 0.001
  },
  "luminous-intensity-converter": {
    "cd": 1,
    "mcd": 0.001,
    "kcd": 1000
  },
  "luminance-converter": {
    "cd/m²": 1,
    "kcd/m²": 1000,
    "cd/cm²": 10000
  },
  "surface-charge-density-converter": {
    "C/m²": 1,
    "mC/m²": 0.001,
    "µC/m²": 0.000001,
    "C/cm²": 10000
  }
};
export function runSpecialized(slug:string,v:string[]):string{const factors=unitFactors[slug];if(factors){const a=factors[v[1]],b=factors[v[2]];if(!a||!b)throw Error('Choose compatible units.');return fmt(num(v[0])*a/b)+' '+v[2]};switch(slug){
case "trapezoid-area-calculator":{return fmt((pos(v[0])+pos(v[1]))*pos(v[2])/2)+' square units';}
case "parallelogram-area-calculator":{return fmt(pos(v[0])*pos(v[1]))+' square units';}
case "rhombus-area-calculator":{return fmt(pos(v[0])*pos(v[1])/2)+' square units';}
case "ellipse-area-calculator":{return fmt(Math.PI*pos(v[0])*pos(v[1]))+' square units';}
case "annulus-area-calculator":{const a=pos(v[0]),b=nonneg(v[1]);if(b>=a)throw Error('Inner radius must be smaller.');return fmt(Math.PI*(a*a-b*b))+' square units';}
case "circle-sector-calculator":{const r=pos(v[0]),a=num(v[1]);if(a<0||a>360)throw Error('Angle must be 0–360 degrees.');return 'Area: '+fmt(Math.PI*r*r*a/360)+'\nArc length: '+fmt(2*Math.PI*r*a/360);}
case "cube-calculator":{const a=pos(v[0]);return 'Volume: '+fmt(a**3)+'\nSurface area: '+fmt(6*a*a)+'\nDiagonal: '+fmt(Math.sqrt(3)*a);}
case "rectangular-prism-calculator":{const a=pos(v[0]),b=pos(v[1]),c=pos(v[2]);return 'Volume: '+fmt(a*b*c)+'\nSurface area: '+fmt(2*(a*b+b*c+a*c))+'\nDiagonal: '+fmt(Math.hypot(a,b,c));}
case "cone-volume-calculator":{const r=pos(v[0]),h=pos(v[1]),s=Math.hypot(r,h);return 'Volume: '+fmt(Math.PI*r*r*h/3)+'\nTotal surface area: '+fmt(Math.PI*r*(r+s));}
case "pyramid-volume-calculator":{return fmt(pos(v[0])*pos(v[1])/3)+' cubic units';}
case "regular-polygon-calculator":{const n=int(v[0],3,10000),s=pos(v[1]),a=s/(2*Math.tan(Math.PI/n));return 'Perimeter: '+fmt(n*s)+'\nApothem: '+fmt(a)+'\nArea: '+fmt(n*s*a/2);}
case "heron-triangle-calculator":{const a=pos(v[0]),b=pos(v[1]),c=pos(v[2]);if(a+b<=c||a+c<=b||b+c<=a)throw Error('Sides do not form a nondegenerate triangle.');const s=(a+b+c)/2;return fmt(Math.sqrt(s*(s-a)*(s-b)*(s-c)))+' square units';}
case "distance-between-points-calculator":{return fmt(Math.hypot(num(v[2])-num(v[0]),num(v[3])-num(v[1])));}
case "midpoint-calculator":{return '('+fmt(num(v[0])/2+num(v[2])/2)+', '+fmt(num(v[1])/2+num(v[3])/2)+')';}
case "slope-calculator":{const dx=num(v[2])-num(v[0]),dy=num(v[3])-num(v[1]);return 'Rise: '+fmt(dy)+'\nRun: '+fmt(dx)+'\nSlope: '+(dx?fmt(dy/dx):dy?'Undefined (vertical)':'Undefined (same point)');}
case "percentile-calculator":{const a=nums(v[0]).sort((x,y)=>x-y),p=num(v[1]);if(p<0||p>100)throw Error('Percentile must be 0–100.');const k=(a.length-1)*p/100,i=Math.floor(k);return fmt(a[i]+(a[Math.min(i+1,a.length-1)]-a[i])*(k-i));}
case "z-score-calculator":{return fmt((num(v[0])-num(v[1]))/pos(v[2]));}
case "variance-calculator":{const a=nums(v[0]),m=a.reduce((s,x)=>s+x,0)/a.length,k=a.length-(v[1]==='Sample'?1:0);if(k<1)throw Error('Sample needs at least two observations.');return fmt(a.reduce((s,x)=>s+(x-m)**2,0)/k);}
case "weighted-average-calculator":{const a=pairs(v[0]);if(a.some(x=>x[1]<0))throw Error('Weights cannot be negative.');const w=a.reduce((s,x)=>s+x[1],0);if(!w)throw Error('Weights must sum to more than zero.');return fmt(a.reduce((s,x)=>s+x[0]*x[1],0)/w);}
case "harmonic-mean-calculator":{const a=nums(v[0]);if(a.some(x=>x<=0))throw Error('All values must be positive.');return fmt(a.length/a.reduce((s,x)=>s+1/x,0));}
case "geometric-mean-calculator":{const a=nums(v[0]);if(a.some(x=>x<=0))throw Error('All values must be positive.');return fmt(Math.exp(a.reduce((s,x)=>s+Math.log(x),0)/a.length));}
case "correlation-coefficient-calculator":{const a=pairs(v[0]);if(a.length<2)throw Error('At least two pairs required.');const mx=a.reduce((s,r)=>s+r[0],0)/a.length,my=a.reduce((s,r)=>s+r[1],0)/a.length;let xy=0,xx=0,yy=0;for(const [x,y] of a){xy+=(x-mx)*(y-my);xx+=(x-mx)**2;yy+=(y-my)**2}if(xx===0||yy===0)throw Error('Both series need variation.');return fmt(Math.max(-1,Math.min(1,xy/Math.sqrt(xx*yy))));}
case "linear-regression-calculator":{const a=pairs(v[0]);if(a.length<2)throw Error('At least two pairs required.');const mx=a.reduce((s,r)=>s+r[0],0)/a.length,my=a.reduce((s,r)=>s+r[1],0)/a.length;const xx=a.reduce((s,r)=>s+(r[0]-mx)**2,0);if(!xx)throw Error('x values need variation.');const m=a.reduce((s,r)=>s+(r[0]-mx)*(r[1]-my),0)/xx;return 'Slope: '+fmt(m)+'\nIntercept: '+fmt(my-m*mx);}
case "arithmetic-sequence-calculator":{const a=num(v[0]),d=num(v[1]),n=int(v[2],1,1e9),last=a+(n-1)*d;return 'Nth term: '+fmt(last)+'\nSum: '+fmt(n*(a+last)/2);}
case "geometric-sequence-calculator":{const a=num(v[0]),r=num(v[1]),n=int(v[2],1,100000);return 'Nth term: '+fmt(a*r**(n-1))+'\nSum: '+fmt(r===1?a*n:a*(1-r**n)/(1-r));}
case "fibonacci-number-calculator":{const n=int(v[0],0,10000);let a=BigInt(0),b=BigInt(1);for(let i=0;i<n;i++){const t=a+b;a=b;b=t}return a.toString();}
case "coefficient-of-variation-calculator":{const a=nums(v[0]),m=a.reduce((s,x)=>s+x,0)/a.length;if(m<=0)throw Error('Mean must be positive.');return fmt(Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/a.length)/m*100)+'%';}
case "contribution-margin-calculator":{const a=pos(v[0]),b=nonneg(v[1]);return 'Contribution: '+money(a-b)+'\nMargin: '+fmt((a-b)/a*100)+'%';}
case "cost-per-acquisition-calculator":{return money(nonneg(v[0])/int(v[1],1,1e12))+' per conversion';}
case "revenue-growth-calculator":{const a=pos(v[0]),b=nonneg(v[1]);return 'Change: '+money(b-a)+'\nGrowth: '+fmt((b-a)/a*100)+'%';}
case "cart-abandonment-rate-calculator":{const a=int(v[0],1,1e12),b=int(v[1],0,a);return fmt((a-b)/a*100)+'%';}
case "refund-amount-calculator":{const a=nonneg(v[0]),b=num(v[1]);if(b<0||b>100)throw Error('Refund rate must be 0–100%.');return 'Refund: '+money(a*b/100)+'\nRetained subtotal: '+money(a*(1-b/100));}
case "wholesale-retail-price-calculator":{const w=nonneg(v[0])*(1+nonneg(v[1])/100),r=w*(1+nonneg(v[2])/100);return 'Wholesale: '+money(w)+'\nRetail: '+money(r);}
case "stock-cover-calculator":{return fmt(nonneg(v[0])/pos(v[1]))+' days';}
case "sell-through-rate-calculator":{const a=int(v[0],1,1e12),b=int(v[1],0,a);return fmt(b/a*100)+'%';}
case "ad-budget-calculator":{return fmt(nonneg(v[0])/pos(v[1]))+' estimated clicks';}
case "email-open-rate-calculator":{const a=int(v[0],1,1e12),b=int(v[1],0,a);return fmt(b/a*100)+'%';}
case "email-click-rate-calculator":{const a=int(v[0],1,1e12),b=int(v[1],0,a);return fmt(b/a*100)+'%';}
case "customer-retention-rate-calculator":{const a=int(v[0],1,1e12),b=int(v[1],0,1e12),c=int(v[2],0,b),r=b-c;if(r>a)throw Error('Retained count exceeds starting customers; check inputs.');return fmt(r/a*100)+'%';}
case "customer-churn-rate-calculator":{const a=int(v[0],1,1e12),b=int(v[1],0,a);return fmt(b/a*100)+'%';}
case "hourly-to-annual-pay-calculator":{return money(nonneg(v[0])*nonneg(v[1])*nonneg(v[2]));}
case "annual-to-hourly-pay-calculator":{return money(nonneg(v[0])/(pos(v[1])*pos(v[2])));}
case "bill-split-calculator":{return money(nonneg(v[0])/int(v[1],1,1e6))+' per person';}
case "bulk-discount-comparison":{const p=(x:string)=>{const a=num(x);if(a<0||a>100)throw Error('Discounts must be 0–100%.');return 1-a/100};const a=nonneg(v[0])*pos(v[1])*p(v[2]),b=nonneg(v[3])*pos(v[4])*p(v[5]);return 'A total: '+money(a)+'\nB total: '+money(b)+'\nA unit cost: '+money(a/pos(v[1]))+'\nB unit cost: '+money(b/pos(v[4]));}
case "water-tank-volume-calculator":{const x=pos(v[0])*pos(v[1])*nonneg(v[2]);return fmt(x)+' m³\n'+fmt(x*1000)+' L';}
case "gravel-volume-calculator":{const x=pos(v[0])*pos(v[1])/100*(1+nonneg(v[3])/100);return fmt(x)+' m³\n'+fmt(x*pos(v[2]))+' kg';}
case "fence-post-calculator":{return (Math.ceil(pos(v[0])/pos(v[1]))+1)+' posts';}
case "deck-board-calculator":{const w=pos(v[0])*1000,b=pos(v[1]),g=nonneg(v[2]);return Math.max(1,Math.ceil((w+g)/(b+g)))+' boards across width';}
case "mulch-calculator":{return fmt(pos(v[0])*pos(v[1])*10)+' L';}
case "topsoil-calculator":{return fmt(pos(v[0])*pos(v[1])/100*(1+nonneg(v[2])/100))+' m³';}
case "room-volume-calculator":{return fmt(pos(v[0])*pos(v[1])*pos(v[2]))+' m³';}
case "baseboard-length-calculator":{const p=2*(pos(v[0])+pos(v[1]))-nonneg(v[2]);if(p<0)throw Error('Openings exceed perimeter.');return fmt(p*(1+nonneg(v[3])/100))+' m';}
case "roof-pitch-angle-calculator":{const r=nonneg(v[0])/pos(v[1]);return 'Angle: '+fmt(Math.atan(r)*180/Math.PI)+'°\nSlope: '+fmt(r*100)+'%';}
case "date-day-of-year-calculator":{const d=new Date(date(v[0])),y=d.getUTCFullYear(),s=new Date(d.getTime());s.setUTCMonth(0,1);const next=new Date(s.getTime());next.setUTCFullYear(y+1);return 'Day of year: '+((d.getTime()-s.getTime())/86400000+1)+'\nDays remaining: '+((next.getTime()-d.getTime())/86400000-1);}
case "leap-year-checker":{const y=int(v[0],1,9999),leap=y%4===0&&(y%100!==0||y%400===0);return leap?'Leap year (366 days)':'Common year (365 days)';}
case "hours-decimal-converter":{return fmt(nonneg(v[0])+int(v[1],0,59)/60)+' hours';}
case "decimal-hours-to-hours-minutes":{const m=Math.round(nonneg(v[0])*60);if(!Number.isSafeInteger(m))throw Error('Duration too large.');return Math.floor(m/60)+' hours '+m%60+' minutes';}
case "meeting-cost-calculator":{return money(int(v[0],1,1e6)*nonneg(v[1])/60*nonneg(v[2]));}
case "ipv4-to-integer":{return String(ip(v[0]));}
case "integer-to-ipv4":{const a=int(v[0],0,4294967295);return [24,16,8,0].map(n=>Math.floor(a/2**n)%256).join('.');}
case "cidr-prefix-to-mask":{const a=4294967296-2**(32-int(v[0],0,32));return [24,16,8,0].map(n=>Math.floor(a/2**n)%256).join('.');}
case "subnet-mask-to-cidr":{const b=ip(v[0]).toString(2).padStart(32,'0');if(!/^1*0*$/.test(b))throw Error('Mask bits must be contiguous.');return '/'+b.replace(/0/g,'').length;}
case "ipv4-range-checker":{const a=ip(v[0]),s=v[1].trim().split('/');if(s.length!==2||!/^\d{1,2}$/.test(s[1]))throw Error('Enter IPv4/prefix.');const b=ip(s[0]),size=2**(32-int(s[1],0,32));return Math.floor(a/size)===Math.floor(b/size)?'Inside the CIDR range':'Outside the CIDR range';}
case "network-transfer-size-calculator":{return fmt(nonneg(v[0])*nonneg(v[1])/8)+' MB (ideal)';}
case "image-megapixel-calculator":{const n=int(v[0],1,1000000)*int(v[1],1,1000000);return 'Pixels: '+n+'\nMegapixels: '+fmt(n/1e6);}
case "print-size-calculator":{const p=pos(v[2]),w=pos(v[0])/p,h=pos(v[1])/p;return fmt(w)+' × '+fmt(h)+' inches\n'+fmt(w*2.54)+' × '+fmt(h*2.54)+' cm';}
case "screen-ppi-calculator":{return fmt(Math.hypot(pos(v[0]),pos(v[1]))/pos(v[2]))+' PPI';}
case "uncompressed-image-size-calculator":{const b=int(v[0],1,1000000)*int(v[1],1,1000000)*int(v[2],1,128)/8;return fmt(b)+' bytes\n'+fmt(b/1048576)+' MiB';}
case "hex-byte-counter":{const x=v[0].replace(/\s/g,'');if(!/^[\da-f]*$/i.test(x)||x.length%2)throw Error('Use complete hex byte pairs.');return x.length/2+' bytes';}
case "utf8-byte-counter":{return 'UTF-8 bytes: '+new TextEncoder().encode(v[0]).length+'\nCode points: '+[...v[0]].length;}
case "json-array-length":{const a=JSON.parse(v[0]);if(!Array.isArray(a))throw Error('Input must be a JSON array.');return a.length+' entries';}
case "json-array-chunker":{const a=JSON.parse(v[0]),n=int(v[1],1,10000);if(!Array.isArray(a)||a.length>10000)throw Error('Use an array of up to 10,000 items.');const out=[];for(let i=0;i<a.length;i+=n)out.push(a.slice(i,i+n));return JSON.stringify(out);}
case "json-object-key-sorter":{const a=JSON.parse(v[0]);if(!a||Array.isArray(a)||typeof a!=='object')throw Error('Enter a JSON object.');return JSON.stringify(Object.fromEntries(Object.entries(a).sort(([x],[y])=>x<y?-1:x>y?1:0)),null,2);}
case "text-line-interleaver":{const a=v[0].split(/\r?\n/),b=v[1].split(/\r?\n/),out=[];for(let i=0;i<Math.max(a.length,b.length);i++){if(i<a.length)out.push(a[i]);if(i<b.length)out.push(b[i])}return out.join('\n');}
case "text-line-intersection":{const b=new Set(v[1].split(/\r?\n/));return [...new Set(v[0].split(/\r?\n/))].filter(x=>b.has(x)).join('\n');}
case "text-line-difference":{const b=new Set(v[1].split(/\r?\n/));return v[0].split(/\r?\n/).filter(x=>!b.has(x)).join('\n');}
case "join-lines-tool":{const a=v[0].split(/\r?\n/);if(a.length*v[1].length+v[0].length>500000)throw Error('Result too large.');return a.join(v[1]);}
case "split-text-delimiter":{if(!v[1])throw Error('Provide a delimiter.');return v[0].split(v[1]).join('\n');}
case "extract-numbers-from-text":{return (v[0].match(/[+-]?(?:\d+(?:\.\d+)?|\.\d+)/g)||[]).join('\n')||'No numeric patterns found.';}
case "text-uppercase-ratio":{const a=[...v[0]].filter(c=>c.toLowerCase()!==c.toUpperCase()),b=a.filter(c=>c===c.toUpperCase());return 'Uppercase letters: '+b.length+'\nCased letters: '+a.length+'\nRatio: '+(a.length?fmt(b.length/a.length*100)+'%':'N/A');}
case "text-line-frequency-table":{const c=new Map<string,number>();for(const l of v[0].split(/\r?\n/))c.set(l,(c.get(l)||0)+1);return JSON.stringify([...c].map(([line,count])=>({line,count})),null,2);}
case "text-lines-starting-with":{if(!v[1])throw Error('Enter a prefix.');return v[0].split(/\r?\n/).filter(x=>x.startsWith(v[1])).join('\n');}
case "text-lines-ending-with":{if(!v[1])throw Error('Enter a suffix.');return v[0].split(/\r?\n/).filter(x=>x.endsWith(v[1])).join('\n');}
case "text-remove-lines-containing":{if(!v[1])throw Error('Enter a phrase.');return v[0].split(/\r?\n/).filter(x=>!x.includes(v[1])).join('\n');}
case "text-line-length-histogram":{const m=new Map<number,number>();for(const l of v[0].split(/\r?\n/)){const k=[...l].length;m.set(k,(m.get(k)||0)+1)}return [...m].sort((a,b)=>a[0]-b[0]).map(([l,c])=>l+': '+c).join('\n');}
case "text-count-literal-substring":{if(!v[1])throw Error('Enter a phrase.');let count=0,at=0;while((at=v[0].indexOf(v[1],at))!==-1){count++;at+=v[1].length}return String(count);}
case "text-replace-literal-substring":{if(!v[1])throw Error('Enter text to find.');const p=v[0].split(v[1]);if(p.reduce((s,x)=>s+x.length,0)+(p.length-1)*v[2].length>500000)throw Error('Output too large.');return p.join(v[2]);}
case "text-swap-adjacent-lines":{const a=v[0].split(/\r?\n/);for(let i=0;i+1<a.length;i+=2)[a[i],a[i+1]]=[a[i+1],a[i]];return a.join('\n');}
case "text-deduplicate-keep-last":{const a=v[0].split(/\r?\n/),s=new Set<string>(),out:string[]=[];for(let i=a.length-1;i>=0;i--)if(!s.has(a[i])){s.add(a[i]);out.push(a[i])}return out.reverse().join('\n');}
case "text-pad-lines-to-width":{const a=v[0].split(/\r?\n/),w=int(v[1],0,1000);if(a.length*w+v[0].length>500000)throw Error('Output too large.');return a.map(x=>x+' '.repeat(Math.max(0,w-[...x].length))).join('\n');}
case "json-array-property-average":{const a=JSON.parse(v[0]);if(!Array.isArray(a)||!a.length||a.some(x=>!x||typeof x!=='object'||Array.isArray(x)||!Object.prototype.hasOwnProperty.call(x,v[1])||typeof x[v[1]]!=='number'||!Number.isFinite(x[v[1]])))throw Error('Each item must have a finite numeric property.');return fmt(a.reduce((s,x)=>s+x[v[1]],0)/a.length);}
case "json-array-property-min-max":{const a=JSON.parse(v[0]);if(!Array.isArray(a)||!a.length||a.some(x=>!x||typeof x!=='object'||Array.isArray(x)||!Object.prototype.hasOwnProperty.call(x,v[1])||typeof x[v[1]]!=='number'||!Number.isFinite(x[v[1]])))throw Error('Each item must have a finite numeric property.');let lo=Infinity,hi=-Infinity;for(const x of a){lo=Math.min(lo,x[v[1]]);hi=Math.max(hi,x[v[1]])}return 'Minimum: '+fmt(lo)+'\nMaximum: '+fmt(hi);}
case "json-array-missing-property-count":{const a=JSON.parse(v[0]);if(!Array.isArray(a)||a.some(x=>!x||typeof x!=='object'||Array.isArray(x)))throw Error('Enter an array of objects.');return String(a.filter(x=>!Object.prototype.hasOwnProperty.call(x,v[1])).length);}
case "json-array-unique-property-values":{const a=JSON.parse(v[0]);if(!Array.isArray(a)||a.some(x=>!x||typeof x!=='object'||Array.isArray(x)||!Object.prototype.hasOwnProperty.call(x,v[1])||(x[v[1]]!==null&&typeof x[v[1]]==='object')))throw Error('Use records with primitive property values.');return JSON.stringify([...new Set(a.map(x=>x[v[1]]))],null,2);}
case "json-array-type-frequency":{const a=JSON.parse(v[0]);if(!Array.isArray(a))throw Error('Enter a JSON array.');const c:Record<string,number>={};for(const x of a){const k=x===null?'null':Array.isArray(x)?'array':typeof x;c[k]=(c[k]||0)+1}return JSON.stringify(c,null,2);}
case "json-object-key-difference":{const a=JSON.parse(v[0]),b=JSON.parse(v[1]);if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)||Array.isArray(b))throw Error('Enter two JSON objects.');return JSON.stringify({onlyFirst:Object.keys(a).filter(k=>!Object.prototype.hasOwnProperty.call(b,k)),onlySecond:Object.keys(b).filter(k=>!Object.prototype.hasOwnProperty.call(a,k)),shared:Object.keys(a).filter(k=>Object.prototype.hasOwnProperty.call(b,k))},null,2);}
case "json-pointer-token-encoder":{return v[0].replace(/~/g,'~0').replace(/\//g,'~1');}
case "json-pointer-token-decoder":{if(/~(?:[^01]|$)/.test(v[0]))throw Error('Invalid JSON Pointer escape.');return v[0].replace(/~1/g,'/').replace(/~0/g,'~');}
case "url-remove-tracking-parameters":{const u=new URL(v[0]);if(!['http:','https:'].includes(u.protocol))throw Error('Enter an HTTP(S) URL.');const k:string[]=[];u.searchParams.forEach((_,key)=>k.push(key));for(const x of k)if(/^utm_/i.test(x)||/^(gclid|fbclid|msclkid|dclid|ttclid|gbraid|wbraid)$/i.test(x))u.searchParams.delete(x);return u.href;}
case "url-same-origin-checker":{const a=new URL(v[0]),b=new URL(v[1]);if(!['http:','https:'].includes(a.protocol)||!['http:','https:'].includes(b.protocol))throw Error('Enter two HTTP(S) URLs.');return (a.origin===b.origin?'Same origin':'Different origins')+'\n'+a.origin+'\n'+b.origin;}
case "url-relative-path-resolver":{const b=new URL(v[0]),u=new URL(v[1],b);if(!['http:','https:'].includes(b.protocol)||!['http:','https:'].includes(u.protocol))throw Error('Use HTTP(S) URLs.');return u.href;}
case "url-query-parameter-frequency":{const u=new URL(v[0]);if(!['http:','https:'].includes(u.protocol))throw Error('Use an HTTP(S) URL.');const c=new Map<string,number>();u.searchParams.forEach((_,k)=>c.set(k,(c.get(k)||0)+1));return JSON.stringify([...c].map(([parameter,count])=>({parameter,count})),null,2);}
case "bulk-purchase-shipping-savings-calculator":{const q=int(v[0],1,100000000),a=q*nonneg(v[1])+nonneg(v[2]),b=q*nonneg(v[3])+nonneg(v[4]);return 'Regular total: '+money(a)+'\nBulk total: '+money(b)+'\nSavings: '+money(a-b)+'\nSavings rate: '+(a?fmt((a-b)/a*100)+'%':'N/A');}
case "shipping-discount-break-even-quantity":{const a=nonneg(v[0]),b=nonneg(v[1]),extra=nonneg(v[3])-nonneg(v[2]);if(a<=b)throw Error('Bulk unit price must be lower.');return 'Minimum quantity: '+fmt(Math.max(1,Math.ceil(extra/(a-b)-1e-10)))+' units';}
case "free-shipping-threshold-gap":{const g=Math.max(0,nonneg(v[1])-nonneg(v[0]));return g?'Amount remaining: '+money(g):'Threshold reached';}
case "capped-coupon-discount-calculator":{const a=nonneg(v[0]),p=nonneg(v[1]);if(p>100)throw Error('Percent must be 0–100.');const d=Math.min(a*p/100,nonneg(v[2]));return 'Discount: '+money(d)+'\nFinal subtotal: '+money(a-d);}
case "inventory-shrinkage-rate-calculator":{const a=int(v[0],1,100000000),b=int(v[1],0,100000000);return 'Unit discrepancy: '+fmt(a-b)+'\nShrinkage rate: '+fmt((a-b)/a*100)+'%';}
case "email-unsubscribe-rate-calculator":{const a=int(v[0],1,1000000000),b=int(v[1],0,a);return fmt(b/a*100)+'%';}
case "email-delivery-rate-calculator":{const a=int(v[0],1,1000000000),b=int(v[1],0,a);return fmt(b/a*100)+'%';}
case "daily-ad-budget-pacing-calculator":{const a=nonneg(v[0]),b=nonneg(v[1]),d=int(v[2],1,3660);return 'Remaining budget: '+money(a-b)+'\nDaily remaining budget: '+money(Math.max(0,a-b)/d);}
case "discounted-product-margin-calculator":{const a=nonneg(v[0]),c=nonneg(v[1]),p=nonneg(v[2]);if(p>100)throw Error('Percent must be 0–100.');const b=a*(1-p/100);return 'Selling price: '+money(b)+'\nGross profit: '+money(b-c)+'\nGross margin: '+(b?fmt((b-c)/b*100)+'%':'N/A');}
case "css-aspect-ratio-declaration-generator":{const a=int(v[0],1,1000000),b=int(v[1],1,1000000);let x=a,y=b;while(y){const z=x%y;x=y;y=z}return 'aspect-ratio: '+a/x+' / '+b/x+';';}
case "css-letter-spacing-em-converter":{return 'letter-spacing: '+fmt(num(v[0])/pos(v[1]))+'em;';}
case "css-line-height-unitless-calculator":{return 'line-height: '+fmt(pos(v[1])/pos(v[0]))+';';}
case "css-fluid-grid-minimum-width-calculator":{const w=pos(v[0]),c=int(v[1],1,1000),g=nonneg(v[2]),x=(w-(c-1)*g)/c;if(x<=0)throw Error('Gaps exceed available width.');return fmt(x)+' px per column';}
case "meta-tags-analyzer":{const tags=tnTags(v[0]);const titles=tnBlocks(v[0],'title');const desc=tags.filter(t=>t.tag==='meta'&&t.attrs.name?.toLowerCase()==='description').map(t=>t.attrs.content??'');const robots=tags.filter(t=>t.tag==='meta'&&['robots','googlebot','bingbot'].includes(t.attrs.name?.toLowerCase())).map(t=>t.attrs.name+': '+(t.attrs.content??''));const canonical=tags.filter(t=>t.tag==='link'&&tnRel(t.attrs.rel,'canonical')).map(t=>t.attrs.href??'');return ([['Title',titles],['Description',desc],['Canonical',canonical],['Robots',robots]] as [string,string[]][]).map(([k,vals])=>k+' ('+vals.length+'): '+(vals.length?vals.join(' | '):'Not found')).join('\n');}
case "open-graph-tags-checker":{const tags=tnTags(v[0]).filter(t=>t.tag==='meta');return ['og:title','og:type','og:url','og:image','og:description','og:site_name','og:locale'].map(k=>{const m=tags.filter(t=>(t.attrs.property??t.attrs.name)?.toLowerCase()===k);return k+': '+(m.length?m.map(t=>t.attrs.content||'(empty)').join(' | '):'Not found')+(m.length>1?' [multiple]':'')}).join('\n');}
case "twitter-card-tags-checker":{const tags=tnTags(v[0]).filter(t=>t.tag==='meta');return ['twitter:card','twitter:title','twitter:description','twitter:image','twitter:site','twitter:creator','twitter:image:alt'].map(k=>{const matches=tags.filter(t=>(t.attrs.name??t.attrs.property)?.toLowerCase()===k);return k+': '+(matches.length?matches.map(t=>t.attrs.content||'(empty)').join(' | '):'Not found')}).join('\n');}
case "html-heading-hierarchy-checker":{const h=Array.from(tnClean(v[0]).matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1\s*>/gi),m=>({level:Number(m[1]),label:tnPlain(m[2])}));if(!h.length)return 'No closed headings found.';return 'H1 count: '+h.filter(x=>x.level===1).length+'\n'+h.map((x,i)=>'H'+x.level+' '+x.label+(i>0&&x.level>h[i-1].level+1?' [review skipped level]':'')+(!x.label?' [empty]':'')).join('\n');}
case "image-alt-text-audit":{const imgs=tnTags(v[0]).filter(t=>t.tag==='img');const missing=imgs.filter(t=>!('alt' in t.attrs));const empty=imgs.filter(t=>'alt' in t.attrs&&!t.attrs.alt.trim());return 'Images: '+imgs.length+'\nMissing alt: '+missing.length+'\nEmpty alt (review purpose): '+empty.length+'\nNonempty alt: '+(imgs.length-missing.length-empty.length)+'\n'+imgs.map(t=>(t.attrs.src??'(no src)')+' — '+(!('alt' in t.attrs)?'MISSING':t.attrs.alt.trim()||'EMPTY')).join('\n');}
case "html-link-rel-audit":{const base=new URL(v[1]);if(!/^https?:$/.test(base.protocol))throw Error('Enter an HTTP(S) page URL.');const links=tnTags(v[0]).filter(t=>t.tag==='a'&&t.attrs.href!==undefined);let internal=0,external=0,other=0;const rows=links.map(t=>{let type='Other';try{const u=new URL(t.attrs.href,base);if(/^https?:$/.test(u.protocol))type=u.origin===base.origin?'Internal':'External'}catch{}if(type==='Internal')internal++;else if(type==='External')external++;else other++;return type+' | '+t.attrs.href+' | rel: '+(t.attrs.rel||'(none)')});return 'Internal: '+internal+'\nExternal: '+external+'\nOther: '+other+'\n'+rows.join('\n');}
case "html-anchor-text-extractor":{const matches=Array.from(tnClean(v[0]).matchAll(/<a\b((?:"[^"]*"|'[^']*'|[^'"<>])*)>([\s\S]*?)<\/a\s*>/gi));return matches.length?matches.map(m=>{const attrs=tnAttrs(m[1]);const label=tnPlain(m[2])||tnTags(m[2]).filter(t=>t.tag==='img').map(t=>t.attrs.alt||'').filter(Boolean).join(' ');return (attrs.href??'(no href)')+' | '+(label||'(no text found)')}).join('\n'):'No closed anchor elements found.';}
case "hreflang-tags-audit":{const rows=tnTags(v[0]).filter(t=>t.tag==='link'&&tnRel(t.attrs.rel,'alternate')&&'hreflang'in t.attrs);const seen=new Set<string>();return rows.length?rows.map(t=>{const lang=t.attrs.hreflang.toLowerCase().trim(),href=t.attrs.href??'',flags:string[]=[];if(!lang)flags.push('empty code');if(seen.has(lang))flags.push('duplicate code');seen.add(lang);try{if(!/^https?:$/.test(new URL(href).protocol))flags.push('non-HTTP URL')}catch{flags.push('missing or non-absolute URL')}return lang+' | '+href+(flags.length?' | '+flags.join(', '):'')}).join('\n'):'No hreflang links found.';}
case "json-ld-source-extractor":{const matches=Array.from(v[0].matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)).filter(m=>tnAttrs(m[1]).type?.toLowerCase().trim()==='application/ld+json');return matches.length?matches.map((m,i)=>{try{const obj=JSON.parse(m[2]);return 'Block '+(i+1)+': valid JSON\n'+JSON.stringify(obj,null,2)}catch{return 'Block '+(i+1)+': invalid JSON'}}).join('\n\n'):'No JSON-LD blocks found.';}
case "keyword-list-text-coverage":{const words=tnWords(v[0]),keys=tnLines(v[1]);if(!keys.length)throw Error('Enter at least one keyword.');return keys.map(k=>{const kw=tnWords(k);let c=0;if(kw.length)for(let i=0;i<=words.length-kw.length;i++)if(kw.every((w,j)=>words[i+j]===w))c++;return k+' | '+c+' | '+(c?'Present':'Missing')}).join('\n');}
case "keyword-phrase-frequency":{const words=tnWords(v[0]),n=Number(v[1]),limit=Number(v[2]);if(![2,3,4].includes(n)||!Number.isInteger(limit)||limit<1||limit>100)throw Error('Choose phrase length 2–4 and results 1–100.');const counts=new Map<string,number>();for(let i=0;i<=words.length-n;i++){const k=words.slice(i,i+n).join(' ');counts.set(k,(counts.get(k)??0)+1)}return [...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,limit).map(([k,c])=>k+' | '+c).join('\n')||'Not enough words.';}
case "long-tail-keyword-idea-builder":{const seed=v[0].trim(),ctx=v[1].trim();if(!seed)throw Error('Enter a seed topic.');const suffix=ctx?' for '+ctx:'';return ['how to use '+seed+suffix,'best way to use '+seed+suffix,'free '+seed+suffix,'online '+seed+' without signup'+suffix,seed+' step by step'+suffix,seed+' troubleshooting'+suffix,seed+' alternatives'+suffix,'what to check before using '+seed+suffix].join('\n');}
case "keyword-list-overlap-checker":{const norm=(s:string)=>s.toLowerCase().replace(/\s+/g,' ').trim();const A=new Set(tnLines(v[0]).map(norm)),B=new Set(tnLines(v[1]).map(norm));const both=[...A].filter(x=>B.has(x));return 'Shared: '+both.length+'\n'+both.join('\n')+'\n\nOnly A:\n'+[...A].filter(x=>!B.has(x)).join('\n')+'\n\nOnly B:\n'+[...B].filter(x=>!A.has(x)).join('\n');}
case "search-intent-keyword-sorter":{return tnLines(v[0]).map(k=>{const s=k.toLowerCase();const type=/\b(buy|price|pricing|coupon|order|subscribe|download)\b/.test(s)?'Transactional cue':/\b(best|vs|versus|review|alternatives?|compare)\b/.test(s)?'Comparison cue':/^(how|what|why|when|where|can|does|is)\b/.test(s)||/\b(tutorial|guide|meaning)\b/.test(s)?'Informational cue':'Ambiguous — review SERP';return k+' | '+type}).join('\n');}
case "text-phrase-similarity-checker":{const pairs=(s:string)=>{const w=tnWords(s);return new Set(w.slice(1).map((x,i)=>w[i]+' '+x))};const A=pairs(v[0]),B=pairs(v[1]);if(!A.size||!B.size)throw Error('Each passage needs at least two words.');const shared=[...A].filter(p=>B.has(p));const union=new Set([...A,...B]);return 'Bigram similarity: '+(100*shared.length/union.size).toFixed(2)+'%\nShared pairs: '+shared.length+' / '+union.size+'\n'+shared.slice(0,100).join('\n');}
case "english-readability-estimator":{const words=tnWords(v[0]);if(!words.length)throw Error('Enter English prose.');const sentences=Math.max(1,v[0].split(/[.!?]+/).filter(s=>tnWords(s).length).length);const syllables=words.reduce((sum,w)=>{let t=w.replace(/[^a-z]/g,'');if(t.length<=3)return sum+1;t=t.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/,'').replace(/^y/,'');return sum+Math.max(1,(t.match(/[aeiouy]+/g)||[]).length)},0);const score=206.835-1.015*words.length/sentences-84.6*syllables/words.length;return 'Flesch reading ease estimate: '+score.toFixed(1)+'\nWords: '+words.length+'\nSentences: '+sentences+'\nEstimated syllables: '+syllables;}
case "gsc-period-performance-comparison":{const x=v.map(Number);if(v.some(s=>!s.trim())||x.some(n=>!Number.isFinite(n)||n<0)||x[0]>x[1]||x[3]>x[4]||!x[1]||!x[4]||x[2]<1||x[5]<1)throw Error('Enter valid counts, nonzero impressions and positions of at least 1.');const a=x[0]/x[1]*100,b=x[3]/x[4]*100;return 'Clicks change: '+(x[3]-x[0])+'\nImpressions change: '+(x[4]-x[1])+'\nPrevious CTR: '+a.toFixed(2)+'%\nCurrent CTR: '+b.toFixed(2)+'%\nCTR change: '+(b-a).toFixed(2)+' percentage points\nPosition improvement: '+(x[2]-x[5]).toFixed(2);}
case "sitemap-url-host-audit":{const origin=new URL(v[0]).origin;if(!/^https?:/.test(origin))throw Error('Enter an HTTP(S) origin.');const seen=new Set<string>();let dup=0,other=0,invalid=0;const rows=tnLines(v[1]).map(s=>{try{const u=new URL(s);if(!/^https?:$/.test(u.protocol))throw Error('protocol');const flags=[];if(seen.has(u.href)){dup++;flags.push('duplicate')}seen.add(u.href);if(u.origin!==origin){other++;flags.push('unexpected origin')}return s+(flags.length?' | '+flags.join(', '):' | OK')}catch{invalid++;return s+' | invalid'}});return 'Duplicates: '+dup+'\nUnexpected origin: '+other+'\nInvalid URLs: '+invalid+'\n'+rows.join('\n');}
case "keyword-page-overlap-audit":{const groups=new Map<string,Set<string>>();let bad=0;for(const line of tnLines(v[0])){const parts=line.split('\t');if(parts.length!==2||!parts[0].trim()||!parts[1].trim()){bad++;continue}const key=parts[0].trim().toLowerCase();const pages=groups.get(key)??new Set<string>();pages.add(parts[1].trim());groups.set(key,pages)}const hits=[...groups].filter(([,pages])=>pages.size>1);return 'Queries with multiple pages: '+hits.length+'\nSkipped rows: '+bad+'\n'+hits.map(([k,pages])=>k+' ('+pages.size+')\n'+[...pages].join('\n')).join('\n\n');}
case "redirect-chain-list-audit":{const map=new Map<string,string>();for(const line of tnLines(v[0])){const parts=line.split('\t').map(x=>x.trim());if(parts.length!==2||!parts[0]||!parts[1])throw Error('Use source TAB destination per row.');if(map.has(parts[0])&&map.get(parts[0])!==parts[1])throw Error('Conflicting destinations: '+parts[0]);map.set(parts[0],parts[1])}return [...map.keys()].map(start=>{const chain=[start];const seen=new Set(chain);let cur=start,loop=false;while(map.has(cur)){cur=map.get(cur)!;chain.push(cur);if(seen.has(cur)){loop=true;break}seen.add(cur);if(chain.length>1000)throw Error('Chain exceeds 1000 hops.')}return chain.join(' → ')+' | '+(loop?'LOOP':(chain.length-1)+' hops')}).join('\n');}
case "website-citation-formatter":{const [author,title,site,date,url,style]=v.map(s=>s.trim());if(!title||!site)throw Error('Enter title and website name.');const u=new URL(url);if(!/^https?:$/.test(u.protocol))throw Error('Use an HTTP(S) URL.');const iso=date.match(/^(\d{4})(?:-(\d{2})-(\d{2}))?$/);if(date&&!iso)throw Error('Enter YYYY or YYYY-MM-DD.');let long=date,short=date,apa=date;if(iso?.[2]){const dt=new Date(date+'T00:00:00Z');if(!Number.isFinite(dt.valueOf())||dt.toISOString().slice(0,10)!==date)throw Error('Invalid publication date.');long=dt.toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});apa=iso[1]+', '+dt.toLocaleDateString('en-US',{month:'long',day:'numeric',timeZone:'UTC'});short=dt.toLocaleDateString('en-GB',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'});}if(style==='APA')return (author?author+'. ':'')+(author?'('+(apa||'n.d.')+'). ':'')+title+'. '+(!author?'('+(apa||'n.d.')+'). ':'')+(site!==author?site+'. ':'')+u.href;if(style==='MLA')return (author?author+'. ':'')+'"'+title+'." '+site+', '+(short?short+', ':'')+u.href+'.';if(style==='Chicago')return (author?author+'. ':'')+(iso?.[1]??'n.d.')+'. "'+title+'." '+site+'. '+(long&&long!==iso?.[1]?long+'. ':'')+u.href+'.';throw Error('Choose a citation style.');}
case "extractive-text-summarizer":{const s=v[0];if(s.length>100000)throw Error('Limit input to 100,000 characters.');const n=Number(v[1]);if(!Number.isInteger(n)||n<1||n>20)throw Error('Choose 1–20 sentences.');const sentences=(s.match(/[^.!?]+(?:[.!?]+|$)/g)||[]).map(x=>x.trim()).filter(Boolean);if(!sentences.length)throw Error('Enter a passage.');const stop=new Set('a an the is are was were be been and or but to of in on for with at by from that this it as can will would should'.split(' '));const terms=(t:string)=>tnWords(t).filter(w=>!stop.has(w));const counts=new Map<string,number>();for(const word of terms(s))counts.set(word,(counts.get(word)??0)+1);const scored=sentences.map((sentence,i)=>{const w=terms(sentence);return {sentence,i,score:w.reduce((sum,x)=>sum+(counts.get(x)??0),0)/Math.sqrt(Math.max(1,w.length))}});return scored.sort((a,b)=>b.score-a.score||a.i-b.i).slice(0,n).sort((a,b)=>a.i-b.i).map(x=>x.sentence).join(' ');}
case "invisible-unicode-inspector":{const chars=[...v[0]];if(chars.length>100000)throw Error('Limit input to 100,000 code points.');const names:Record<number,string>={160:'NO-BREAK SPACE',173:'SOFT HYPHEN',1564:'ARABIC LETTER MARK',6158:'MONGOLIAN VOWEL SEPARATOR',8203:'ZERO WIDTH SPACE',8204:'ZERO WIDTH NON-JOINER',8205:'ZERO WIDTH JOINER',8206:'LEFT-TO-RIGHT MARK',8207:'RIGHT-TO-LEFT MARK',8234:'LEFT-TO-RIGHT EMBEDDING',8235:'RIGHT-TO-LEFT EMBEDDING',8236:'POP DIRECTIONAL FORMATTING',8237:'LEFT-TO-RIGHT OVERRIDE',8238:'RIGHT-TO-LEFT OVERRIDE',8239:'NARROW NO-BREAK SPACE',8288:'WORD JOINER',8294:'LEFT-TO-RIGHT ISOLATE',8295:'RIGHT-TO-LEFT ISOLATE',8296:'FIRST STRONG ISOLATE',8297:'POP DIRECTIONAL ISOLATE',65279:'ZERO WIDTH NO-BREAK SPACE / BOM'};const hits=chars.flatMap((c,i)=>{const code=c.codePointAt(0)!;return names[code]?[String(i+1)+' | U+'+code.toString(16).toUpperCase().padStart(4,'0')+' | '+names[code]]:[]});return 'Matching characters: '+hits.length+'\n'+hits.slice(0,2000).join('\n')+(hits.length>2000?'\nFirst 2,000 shown':'');}
case "small-unicode-text-generator":{const sup:Record<string,string>={a:'ᵃ',b:'ᵇ',c:'ᶜ',d:'ᵈ',e:'ᵉ',f:'ᶠ',g:'ᵍ',h:'ʰ',i:'ⁱ',j:'ʲ',k:'ᵏ',l:'ˡ',m:'ᵐ',n:'ⁿ',o:'ᵒ',p:'ᵖ',r:'ʳ',s:'ˢ',t:'ᵗ',u:'ᵘ',v:'ᵛ',w:'ʷ',x:'ˣ',y:'ʸ',z:'ᶻ'};const sub:Record<string,string>={a:'ₐ',e:'ₑ',h:'ₕ',i:'ᵢ',j:'ⱼ',k:'ₖ',l:'ₗ',m:'ₘ',n:'ₙ',o:'ₒ',p:'ₚ',r:'ᵣ',s:'ₛ',t:'ₜ',u:'ᵤ',v:'ᵥ',x:'ₓ'};const isSup=v[1]==='Superscript';const map=isSup?sup:sub;const digits=isSup?'⁰¹²³⁴⁵⁶⁷⁸⁹':'₀₁₂₃₄₅₆₇₈₉';return [...v[0]].map(c=>/^[0-9]$/.test(c)?digits[Number(c)]:map[c]??c).join('');}
case "sentence-length-review":{const cap=Number(v[1]);if(!Number.isInteger(cap)||cap<1||cap>500)throw Error('Choose a limit from 1 to 500 words.');if(v[0].length>100000)throw Error('Limit input to 100,000 characters.');const sentences=(v[0].match(/[^.!?]+(?:[.!?]+|$)/g)||[]).map(x=>x.trim()).filter(Boolean);const rows=sentences.map((s,i)=>({s,i,n:tnWords(s).length}));const long=rows.filter(r=>r.n>cap);return 'Sentences: '+rows.length+'\nAbove limit: '+long.length+'\n'+long.map(r=>String(r.i+1)+' | '+r.n+' words | '+r.s).join('\n');}
case "favicon-svg-code-generator":{const label=v[0].trim();if([...label].length<1||[...label].length>2)throw Error('Enter one or two characters.');const colors=v.slice(1,3);if(colors.some(c=>!/^#[0-9a-f]{6}$/i.test(c)))throw Error('Use six-digit HEX colors.');const radius=Number(v[3]);if(!Number.isFinite(radius)||radius<0||radius>32)throw Error('Radius must be 0–32.');const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n  <rect width="64" height="64" rx="'+radius+'" fill="'+colors[0]+'"/>\n  <text x="32" y="32" dominant-baseline="central" text-anchor="middle" font-family="sans-serif" font-weight="bold" font-size="'+([...label].length===1?36:26)+'" fill="'+colors[1]+'">'+esc(label)+'</text>\n</svg>';}
case "text-to-svg-card-generator":{const [heading,sub,bg,fg]=v;if(!heading.trim()||[...heading].length>35||[...sub].length>65)throw Error('Enter heading up to 35 and subtitle up to 65 characters.');if(!/^#[0-9a-f]{6}$/i.test(bg)||!/^#[0-9a-f]{6}$/i.test(fg))throw Error('Use six-digit HEX colors.');const esc=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">\n<rect width="1200" height="630" fill="'+bg+'"/>\n<g fill="'+fg+'" font-family="sans-serif" text-anchor="middle"><text x="600" y="280" font-size="60" font-weight="bold">'+esc(heading)+'</text><text x="600" y="360" font-size="28">'+esc(sub)+'</text></g>\n</svg>';}
default:return runExtended(slug,v)}}

// Additional original browser utilities with documented inputs and examples.
specializedDefinitions.push(...[
  {
    "slug": "text-line-frequency-table",
    "name": "Text Line Frequency Table",
    "category": "Text",
    "description": "Count occurrences of each exact line in a text list.",
    "fields": [
      {
        "label": "Text",
        "value": "red\nblue\nred",
        "type": "textarea"
      }
    ],
    "example": "red occurs twice and blue once.",
    "limitations": "Case and whitespace are significant; includes empty lines."
  },
  {
    "slug": "text-lines-starting-with",
    "name": "Find Lines Starting With Text",
    "category": "Text",
    "description": "Find text lines that start with a literal prefix.",
    "fields": [
      {
        "label": "Text",
        "value": "ID-12\nnote\nID-13",
        "type": "textarea"
      },
      {
        "label": "Prefix",
        "value": "ID-",
        "type": "text"
      }
    ],
    "example": "Find ID-12 and ID-13.",
    "limitations": "Case-sensitive; no regular expressions."
  },
  {
    "slug": "text-lines-ending-with",
    "name": "Find Lines Ending With Text",
    "category": "Text",
    "description": "Find text lines that end with a literal suffix.",
    "fields": [
      {
        "label": "Text",
        "value": "a.jpg\nb.pdf\nc.jpg",
        "type": "textarea"
      },
      {
        "label": "Suffix",
        "value": ".jpg",
        "type": "text"
      }
    ],
    "example": "Find a.jpg and c.jpg.",
    "limitations": "Case-sensitive; trailing spaces count."
  },
  {
    "slug": "text-remove-lines-containing",
    "name": "Remove Lines Containing Text",
    "category": "Text",
    "description": "Remove every line containing a specified literal phrase.",
    "fields": [
      {
        "label": "Text",
        "value": "keep\nTEST row\nkeep too",
        "type": "textarea"
      },
      {
        "label": "Phrase",
        "value": "TEST",
        "type": "text"
      }
    ],
    "example": "Remove the TEST row.",
    "limitations": "Case-sensitive; keep the source."
  },
  {
    "slug": "text-line-length-histogram",
    "name": "Line Length Histogram",
    "category": "Text",
    "description": "Count text lines grouped by Unicode code point length.",
    "fields": [
      {
        "label": "Text",
        "value": "abc\nxy\n123",
        "type": "textarea"
      }
    ],
    "example": "Length 3 occurs twice and length 2 once.",
    "limitations": "Counts code points, not grapheme clusters."
  },
  {
    "slug": "text-count-literal-substring",
    "name": "Literal Substring Counter",
    "category": "Text",
    "description": "Count nonoverlapping occurrences of a literal phrase in text.",
    "fields": [
      {
        "label": "Text",
        "value": "banana banana",
        "type": "textarea"
      },
      {
        "label": "Phrase",
        "value": "ana",
        "type": "text"
      }
    ],
    "example": "Find two occurrences.",
    "limitations": "Case-sensitive and nonoverlapping."
  },
  {
    "slug": "text-replace-literal-substring",
    "name": "Literal Text Replacement",
    "category": "Text",
    "description": "Replace all exact literal occurrences without a regular expression.",
    "fields": [
      {
        "label": "Text",
        "value": "a.b and a.b",
        "type": "textarea"
      },
      {
        "label": "Find",
        "value": "a.b",
        "type": "text"
      },
      {
        "label": "Replace with",
        "value": "x",
        "type": "text"
      }
    ],
    "example": "Replace both a.b occurrences with x.",
    "limitations": "Case-sensitive; capped output."
  },
  {
    "slug": "text-swap-adjacent-lines",
    "name": "Swap Adjacent Text Lines",
    "category": "Text",
    "description": "Swap each adjacent pair of text lines without modifying values.",
    "fields": [
      {
        "label": "Text",
        "value": "one\ntwo\nthree",
        "type": "textarea"
      }
    ],
    "example": "Return two, one, three.",
    "limitations": "Unpaired final line stays unchanged."
  },
  {
    "slug": "text-deduplicate-keep-last",
    "name": "Remove Duplicate Lines Keep Last",
    "category": "Text",
    "description": "Remove repeated text lines while retaining their last occurrences.",
    "fields": [
      {
        "label": "Text",
        "value": "A\nB\nA\nC",
        "type": "textarea"
      }
    ],
    "example": "Return B, A, C.",
    "limitations": "Case and whitespace are significant."
  },
  {
    "slug": "text-pad-lines-to-width",
    "name": "Pad Text Lines to Fixed Width",
    "category": "Text",
    "description": "Pad each short line to a selected character width using spaces.",
    "fields": [
      {
        "label": "Text",
        "value": "a\nabc",
        "type": "textarea"
      },
      {
        "label": "Width",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "Both lines reach four code points.",
    "limitations": "Does not truncate or measure display width."
  },
  {
    "slug": "json-array-property-average",
    "name": "JSON Array Property Average",
    "category": "Developer",
    "description": "Calculate the mean of a numeric property across JSON objects.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"score\":10},{\"score\":20}]",
        "type": "textarea"
      },
      {
        "label": "Property",
        "value": "score",
        "type": "text"
      }
    ],
    "example": "Average score equals 15.",
    "limitations": "Requires a finite numeric property in every object."
  },
  {
    "slug": "json-array-property-min-max",
    "name": "JSON Array Property Min and Max",
    "category": "Developer",
    "description": "Find minimum and maximum numeric values of a JSON array property.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"score\":3},{\"score\":8}]",
        "type": "textarea"
      },
      {
        "label": "Property",
        "value": "score",
        "type": "text"
      }
    ],
    "example": "Minimum 3, maximum 8.",
    "limitations": "Every record needs the numeric property."
  },
  {
    "slug": "json-array-missing-property-count",
    "name": "JSON Missing Property Counter",
    "category": "Developer",
    "description": "Count JSON array objects missing a specified own property.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"id\":1},{\"name\":\"A\"},{\"id\":null}]",
        "type": "textarea"
      },
      {
        "label": "Property",
        "value": "id",
        "type": "text"
      }
    ],
    "example": "One record lacks id; null is present.",
    "limitations": "Top-level object properties only."
  },
  {
    "slug": "json-array-unique-property-values",
    "name": "JSON Unique Property Values",
    "category": "Developer",
    "description": "List distinct primitive values of a selected JSON array property.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"city\":\"A\"},{\"city\":\"B\"},{\"city\":\"A\"}]",
        "type": "textarea"
      },
      {
        "label": "Property",
        "value": "city",
        "type": "text"
      }
    ],
    "example": "Return A and B in first-seen order.",
    "limitations": "Requires primitive or null property values."
  },
  {
    "slug": "json-array-type-frequency",
    "name": "JSON Array Type Frequency",
    "category": "Developer",
    "description": "Count top-level JSON array items by their data type.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[1,\"x\",null,[],{},true,2]",
        "type": "textarea"
      }
    ],
    "example": "Numbers occur twice.",
    "limitations": "Only top-level array items are counted."
  },
  {
    "slug": "json-object-key-difference",
    "name": "JSON Object Key Difference",
    "category": "Developer",
    "description": "Compare the top-level key sets of two JSON objects.",
    "fields": [
      {
        "label": "First object",
        "value": "{\"a\":1,\"b\":2}",
        "type": "textarea"
      },
      {
        "label": "Second object",
        "value": "{\"b\":3,\"c\":4}",
        "type": "textarea"
      }
    ],
    "example": "a is only first, c only second.",
    "limitations": "Compares keys, not values."
  },
  {
    "slug": "json-pointer-token-encoder",
    "name": "JSON Pointer Token Encoder",
    "category": "Developer",
    "description": "Encode a single JSON Pointer path token by escaping tilde and slash.",
    "fields": [
      {
        "label": "Property name",
        "value": "a/b~c",
        "type": "text"
      }
    ],
    "example": "a/b~c becomes a~1b~0c.",
    "limitations": "One token, not a complete path."
  },
  {
    "slug": "json-pointer-token-decoder",
    "name": "JSON Pointer Token Decoder",
    "category": "Developer",
    "description": "Decode escape sequences within one JSON Pointer token.",
    "fields": [
      {
        "label": "Encoded token",
        "value": "a~1b~0c",
        "type": "text"
      }
    ],
    "example": "a~1b~0c becomes a/b~c.",
    "limitations": "Rejects malformed tilde escapes."
  },
  {
    "slug": "url-remove-tracking-parameters",
    "name": "URL Tracking Parameter Remover",
    "category": "SEO",
    "description": "Remove common campaign and advertising tracking parameters from an HTTP URL.",
    "fields": [
      {
        "label": "URL",
        "value": "https://example.com/page?utm_source=test&id=7&gclid=abc",
        "type": "text"
      }
    ],
    "example": "Keep id=7.",
    "limitations": "Signed URLs may become invalid; only common tracking names are removed."
  },
  {
    "slug": "url-same-origin-checker",
    "name": "URL Same Origin Checker",
    "category": "Developer",
    "description": "Compare the scheme hostname and effective port of two web URLs.",
    "fields": [
      {
        "label": "First URL",
        "value": "https://example.com/a",
        "type": "text"
      },
      {
        "label": "Second URL",
        "value": "https://example.com:443/b",
        "type": "text"
      }
    ],
    "example": "These URLs have the same origin.",
    "limitations": "Does not establish trust or permission."
  },
  {
    "slug": "url-relative-path-resolver",
    "name": "Relative URL Resolver",
    "category": "Developer",
    "description": "Resolve a relative link against an absolute HTTP base URL.",
    "fields": [
      {
        "label": "Base URL",
        "value": "https://example.com/docs/start",
        "type": "text"
      },
      {
        "label": "Relative link",
        "value": "../about",
        "type": "text"
      }
    ],
    "example": "../about resolves to https://example.com/about.",
    "limitations": "Does not request or verify the resulting page."
  },
  {
    "slug": "url-query-parameter-frequency",
    "name": "URL Query Parameter Counter",
    "category": "Developer",
    "description": "Count occurrences of every query parameter name in a URL.",
    "fields": [
      {
        "label": "URL",
        "value": "https://example.com/?tag=a&tag=b&id=1",
        "type": "text"
      }
    ],
    "example": "tag appears twice.",
    "limitations": "Names are URL decoded and case-sensitive."
  },
  {
    "slug": "bulk-purchase-shipping-savings-calculator",
    "name": "Bulk Purchase Shipping Savings Calculator",
    "category": "Calculator",
    "description": "Calculate savings between two equal-quantity offers including delivery charges.",
    "fields": [
      {
        "label": "Quantity",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Regular unit price",
        "value": "4.8",
        "type": "number"
      },
      {
        "label": "Regular shipping",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Bulk unit price",
        "value": "4.2",
        "type": "number"
      },
      {
        "label": "Bulk shipping",
        "value": "65",
        "type": "number"
      }
    ],
    "example": "100 units cost 520 versus 485, saving 35.",
    "limitations": "Excludes tax, storage and other expenses."
  },
  {
    "slug": "shipping-discount-break-even-quantity",
    "name": "Shipping Discount Break-Even Quantity",
    "category": "Calculator",
    "description": "Calculate the minimum whole quantity needed to offset extra freight with lower unit prices.",
    "fields": [
      {
        "label": "Regular unit price",
        "value": "4.8",
        "type": "number"
      },
      {
        "label": "Bulk unit price",
        "value": "4.2",
        "type": "number"
      },
      {
        "label": "Regular shipping",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Bulk shipping",
        "value": "65",
        "type": "number"
      }
    ],
    "example": "0.60 unit discount offsets 25 at 42 units.",
    "limitations": "Fixed freight, discount on all units; does not enforce supplier minimums."
  },
  {
    "slug": "free-shipping-threshold-gap",
    "name": "Free Shipping Threshold Gap",
    "category": "Ecommerce",
    "description": "Calculate how much qualifying cart value remains to reach free shipping.",
    "fields": [
      {
        "label": "Qualifying subtotal",
        "value": "38",
        "type": "number"
      },
      {
        "label": "Threshold",
        "value": "50",
        "type": "number"
      }
    ],
    "example": "12 remains to reach 50.",
    "limitations": "Excludes nonqualifying items unless already adjusted."
  },
  {
    "slug": "capped-coupon-discount-calculator",
    "name": "Capped Coupon Discount Calculator",
    "category": "Calculator",
    "description": "Calculate a percentage coupon discount with a maximum saving.",
    "fields": [
      {
        "label": "Eligible subtotal",
        "value": "120",
        "type": "number"
      },
      {
        "label": "Discount percent",
        "value": "25",
        "type": "number"
      },
      {
        "label": "Maximum discount",
        "value": "20",
        "type": "number"
      }
    ],
    "example": "25% of 120 is 30, but cap limits savings to 20.",
    "limitations": "Use eligible subtotal only."
  },
  {
    "slug": "inventory-shrinkage-rate-calculator",
    "name": "Inventory Shrinkage Rate Calculator",
    "category": "Ecommerce",
    "description": "Calculate missing inventory units and shrinkage percentage against recorded stock.",
    "fields": [
      {
        "label": "Recorded units",
        "value": "200",
        "type": "number"
      },
      {
        "label": "Counted units",
        "value": "193",
        "type": "number"
      }
    ],
    "example": "Seven units missing, or 3.5%.",
    "limitations": "Use the same stock scope and cutoff."
  },
  {
    "slug": "email-unsubscribe-rate-calculator",
    "name": "Email Unsubscribe Rate Calculator",
    "category": "Ecommerce",
    "description": "Calculate unsubscribe rate from delivered messages and recorded unsubscribes.",
    "fields": [
      {
        "label": "Delivered emails",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Unsubscribes",
        "value": "7",
        "type": "number"
      }
    ],
    "example": "Seven from 1,000 is 0.7%.",
    "limitations": "Use the same campaign window."
  },
  {
    "slug": "email-delivery-rate-calculator",
    "name": "Email Delivery Rate Calculator",
    "category": "Ecommerce",
    "description": "Calculate delivery percentage from sent and delivered email counts.",
    "fields": [
      {
        "label": "Sent",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Delivered",
        "value": "970",
        "type": "number"
      }
    ],
    "example": "970 out of 1,000 is 97%.",
    "limitations": "Delivery is not guaranteed inbox placement."
  },
  {
    "slug": "daily-ad-budget-pacing-calculator",
    "name": "Daily Ad Budget Pacing Calculator",
    "category": "Ecommerce",
    "description": "Calculate average remaining daily advertising budget using spend and days left.",
    "fields": [
      {
        "label": "Total budget",
        "value": "600",
        "type": "number"
      },
      {
        "label": "Spend so far",
        "value": "240",
        "type": "number"
      },
      {
        "label": "Days remaining",
        "value": "12",
        "type": "number"
      }
    ],
    "example": "360 over 12 days equals 30 daily.",
    "limitations": "Does not change campaign settings or predict results."
  },
  {
    "slug": "discounted-product-margin-calculator",
    "name": "Discounted Product Margin Calculator",
    "category": "Ecommerce",
    "description": "Calculate gross profit and margin after applying a percentage price discount.",
    "fields": [
      {
        "label": "Original selling price",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Unit cost",
        "value": "60",
        "type": "number"
      },
      {
        "label": "Discount percent",
        "value": "20",
        "type": "number"
      }
    ],
    "example": "Price 80, profit 20, margin 25%.",
    "limitations": "Excludes tax, fees and overhead."
  },
  {
    "slug": "css-aspect-ratio-declaration-generator",
    "name": "CSS Aspect Ratio Declaration Generator",
    "category": "Design",
    "description": "Generate a reduced CSS aspect-ratio declaration from integer dimensions.",
    "fields": [
      {
        "label": "Width",
        "value": "1920",
        "type": "number"
      },
      {
        "label": "Height",
        "value": "1080",
        "type": "number"
      }
    ],
    "example": "1920 by 1080 becomes 16 / 9.",
    "limitations": "Does not resize a file."
  },
  {
    "slug": "css-letter-spacing-em-converter",
    "name": "CSS Letter Spacing PX to EM",
    "category": "Design",
    "description": "Convert pixel letter spacing to em relative to font size.",
    "fields": [
      {
        "label": "Letter spacing px",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Font size px",
        "value": "16",
        "type": "number"
      }
    ],
    "example": "2px at 16px equals 0.125em.",
    "limitations": "Uses provided computed font size."
  },
  {
    "slug": "css-line-height-unitless-calculator",
    "name": "CSS Unitless Line Height Calculator",
    "category": "Design",
    "description": "Calculate unitless CSS line-height from font size and line height pixels.",
    "fields": [
      {
        "label": "Font size px",
        "value": "16",
        "type": "number"
      },
      {
        "label": "Line height px",
        "value": "24",
        "type": "number"
      }
    ],
    "example": "24 / 16 equals 1.5.",
    "limitations": "Does not guarantee accessible layout."
  },
  {
    "slug": "css-fluid-grid-minimum-width-calculator",
    "name": "CSS Grid Equal Column Width Calculator",
    "category": "Design",
    "description": "Calculate equal column width from container width column count and gaps.",
    "fields": [
      {
        "label": "Container width px",
        "value": "1200",
        "type": "number"
      },
      {
        "label": "Columns",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Gap px",
        "value": "24",
        "type": "number"
      }
    ],
    "example": "Three equal columns with 24px gaps fit at 384px each.",
    "limitations": "Assumes content width excluding padding."
  }
]);


function tnClean(s:string){if(s.length>500000)throw Error('Limit input to 500,000 characters.');return s.replace(/<!--[\s\S]*?-->/g,'').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'');}
function tnDecode(s:string){return s.replace(/&(?:amp|quot|apos|lt|gt|nbsp|#\d+|#x[0-9a-f]+);/gi,m=>{const x=m.slice(1,-1).toLowerCase();const named:Record<string,string>={amp:'&',quot:'"',apos:"'",lt:'<',gt:'>',nbsp:' '};if(x in named)return named[x];const n=x.startsWith('#x')?parseInt(x.slice(2),16):Number(x.slice(1));return n>=0&&n<=0x10ffff&&!(n>=0xd800&&n<=0xdfff)?String.fromCodePoint(n):m;});}
function tnAttrs(s:string){const a:Record<string,string>=Object.create(null);for(const m of s.matchAll(/([^\s=\/<>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>\x60]+)))?/g)){const k=m[1].toLowerCase();if(!(k in a))a[k]=tnDecode(m[2]??m[3]??m[4]??'');}return a;}
function tnTags(s:string){return Array.from(tnClean(s).matchAll(/<([a-z][\w:-]*)\b((?:"[^"]*"|'[^']*'|[^'"<>])*)>/gi),m=>({tag:m[1].toLowerCase(),attrs:tnAttrs(m[2])}));}
function tnRel(s:string|undefined,r:string){return (s??'').toLowerCase().split(/\s+/).includes(r);}
function tnPlain(s:string){return tnDecode(s.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();}
function tnBlocks(s:string,tag:string){const re=new RegExp('<'+tag+'\\b[^>]*>([\\s\\S]*?)<\\/'+tag+'\\s*>','gi');return Array.from(tnClean(s).matchAll(re),m=>tnPlain(m[1]));}
function tnWords(s:string){if(s.length>200000)throw Error('Limit text to 200,000 characters.');return s.toLowerCase().match(/[\p{L}\p{N}]+/gu)??[];}
function tnLines(s:string){if(s.length>200000)throw Error('Limit text to 200,000 characters.');const rows=s.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);if(rows.length>2000)throw Error('Limit input to 2,000 rows.');return rows;}

specializedDefinitions.push(...[
  {
    "slug": "meta-tags-analyzer",
    "name": "Meta Tags Analyzer",
    "category": "SEO",
    "description": "Check title, description, canonical and robots tags in pasted HTML source.",
    "fields": [
      {
        "label": "HTML source",
        "value": "<html lang=\"en\"><head><title>Free PDF Tools</title><meta name=\"description\" content=\"Organize PDF pages online.\"><link rel=\"canonical\" href=\"https://example.com/pdf\"><meta name=\"robots\" content=\"index,follow\"></head><body><h1>PDF tools</h1><h2>Split PDF</h2><img src=\"cover.png\" alt=\"PDF document\"><img src=\"icon.png\" alt=\"\"><a href=\"/split\">Split PDF</a><a href=\"https://other.example/\" rel=\"nofollow\">Reference</a></body></html>",
        "type": "textarea"
      }
    ],
    "example": "A page with one title, description, canonical and robots tag reports all four values.",
    "limitations": "Analyzes pasted HTML source only; it does not fetch, render or crawl a website. Results are a starting point for manual review."
  },
  {
    "slug": "open-graph-tags-checker",
    "name": "Open Graph Tags Checker",
    "category": "SEO",
    "description": "Check Open Graph metadata in pasted HTML for social sharing previews.",
    "fields": [
      {
        "label": "HTML source",
        "value": "<meta property=\"og:title\" content=\"PDF tools\"><meta property=\"og:description\" content=\"Organize pages\"><meta property=\"og:url\" content=\"https://example.com/pdf\"><meta property=\"og:image\" content=\"https://example.com/cover.png\">",
        "type": "textarea"
      }
    ],
    "example": "Check whether og:title, og:type, og:url and og:image have values.",
    "limitations": "Analyzes pasted HTML source only; it does not fetch, render or crawl a website. Results are a starting point for manual review. Does not validate image responses or predict platform previews."
  },
  {
    "slug": "twitter-card-tags-checker",
    "name": "X Twitter Card Tags Checker",
    "category": "SEO",
    "description": "Inspect Twitter Card metadata in pasted HTML for missing values.",
    "fields": [
      {
        "label": "HTML source",
        "value": "<meta name=\"twitter:card\" content=\"summary_large_image\"><meta name=\"twitter:title\" content=\"PDF tools\">",
        "type": "textarea"
      }
    ],
    "example": "Find the card type and whether a title and image are supplied.",
    "limitations": "Analyzes pasted HTML source only; it does not fetch, render or crawl a website. Results are a starting point for manual review. Platforms may use Open Graph fallbacks."
  },
  {
    "slug": "html-heading-hierarchy-checker",
    "name": "HTML Heading Hierarchy Checker",
    "category": "SEO",
    "description": "Check H1 to H6 heading order and skipped levels in pasted HTML.",
    "fields": [
      {
        "label": "HTML source",
        "value": "<html lang=\"en\"><head><title>Free PDF Tools</title><meta name=\"description\" content=\"Organize PDF pages online.\"><link rel=\"canonical\" href=\"https://example.com/pdf\"><meta name=\"robots\" content=\"index,follow\"></head><body><h1>PDF tools</h1><h2>Split PDF</h2><img src=\"cover.png\" alt=\"PDF document\"><img src=\"icon.png\" alt=\"\"><a href=\"/split\">Split PDF</a><a href=\"https://other.example/\" rel=\"nofollow\">Reference</a></body></html>",
        "type": "textarea"
      }
    ],
    "example": "H1 followed by H3 is flagged as a possible skipped level.",
    "limitations": "Analyzes pasted HTML source only; it does not fetch, render or crawl a website. Results are a starting point for manual review. Multiple H1 headings are reported for review, not treated as a ranking penalty."
  },
  {
    "slug": "image-alt-text-audit",
    "name": "Image Alt Text Audit",
    "category": "SEO",
    "description": "Check missing and empty image alt attributes in pasted HTML.",
    "fields": [
      {
        "label": "HTML source",
        "value": "<html lang=\"en\"><head><title>Free PDF Tools</title><meta name=\"description\" content=\"Organize PDF pages online.\"><link rel=\"canonical\" href=\"https://example.com/pdf\"><meta name=\"robots\" content=\"index,follow\"></head><body><h1>PDF tools</h1><h2>Split PDF</h2><img src=\"cover.png\" alt=\"PDF document\"><img src=\"icon.png\" alt=\"\"><a href=\"/split\">Split PDF</a><a href=\"https://other.example/\" rel=\"nofollow\">Reference</a></body></html>",
        "type": "textarea"
      }
    ],
    "example": "Distinguish missing alt attributes from explicit empty alt text for decorative images.",
    "limitations": "Analyzes pasted HTML source only; it does not fetch, render or crawl a website. Results are a starting point for manual review. Cannot judge whether an alt description is meaningful or whether an image is decorative."
  },
  {
    "slug": "html-link-rel-audit",
    "name": "HTML Link Rel Audit",
    "category": "SEO",
    "description": "Check internal and external links with nofollow, sponsored and ugc attributes in HTML.",
    "fields": [
      {
        "label": "HTML source",
        "value": "<html lang=\"en\"><head><title>Free PDF Tools</title><meta name=\"description\" content=\"Organize PDF pages online.\"><link rel=\"canonical\" href=\"https://example.com/pdf\"><meta name=\"robots\" content=\"index,follow\"></head><body><h1>PDF tools</h1><h2>Split PDF</h2><img src=\"cover.png\" alt=\"PDF document\"><img src=\"icon.png\" alt=\"\"><a href=\"/split\">Split PDF</a><a href=\"https://other.example/\" rel=\"nofollow\">Reference</a></body></html>",
        "type": "textarea"
      },
      {
        "label": "Page URL",
        "value": "https://example.com/pdf",
        "type": "text"
      }
    ],
    "example": "A relative /split link is internal; a link to other.example is external.",
    "limitations": "Analyzes pasted HTML source only; it does not fetch, render or crawl a website. Results are a starting point for manual review. Classification uses exact origin and ignores non-HTTP links; it does not check destination availability."
  },
  {
    "slug": "html-anchor-text-extractor",
    "name": "HTML Anchor Text Extractor",
    "category": "SEO",
    "description": "Extract link destinations and visible anchor text from pasted HTML.",
    "fields": [
      {
        "label": "HTML source",
        "value": "<html lang=\"en\"><head><title>Free PDF Tools</title><meta name=\"description\" content=\"Organize PDF pages online.\"><link rel=\"canonical\" href=\"https://example.com/pdf\"><meta name=\"robots\" content=\"index,follow\"></head><body><h1>PDF tools</h1><h2>Split PDF</h2><img src=\"cover.png\" alt=\"PDF document\"><img src=\"icon.png\" alt=\"\"><a href=\"/split\">Split PDF</a><a href=\"https://other.example/\" rel=\"nofollow\">Reference</a></body></html>",
        "type": "textarea"
      }
    ],
    "example": "The link to /split has the anchor Split PDF.",
    "limitations": "Analyzes pasted HTML source only; it does not fetch, render or crawl a website. Results are a starting point for manual review. Image-only link alt text is reported where present; JavaScript-generated links are not included."
  },
  {
    "slug": "hreflang-tags-audit",
    "name": "Hreflang Tags Audit",
    "category": "SEO",
    "description": "Check duplicate language codes and missing hreflang URLs in pasted HTML.",
    "fields": [
      {
        "label": "HTML source",
        "value": "<link rel=\"alternate\" hreflang=\"en\" href=\"https://example.com/en\"><link rel=\"alternate\" hreflang=\"en\" href=\"https://example.com/english\"><link rel=\"alternate\" hreflang=\"fr\" href=\"/fr\">",
        "type": "textarea"
      }
    ],
    "example": "Two en declarations are flagged for review; relative alternate URLs are identified.",
    "limitations": "Analyzes pasted HTML source only; it does not fetch, render or crawl a website. Results are a starting point for manual review. Cannot confirm reciprocal links, indexability, or full language-region validity."
  },
  {
    "slug": "json-ld-source-extractor",
    "name": "JSON-LD Source Extractor",
    "category": "SEO",
    "description": "Extract and parse JSON-LD structured data scripts from pasted HTML.",
    "fields": [
      {
        "label": "HTML source",
        "value": "<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"WebSite\",\"name\":\"Example\"}</script>",
        "type": "textarea"
      }
    ],
    "example": "A valid WebSite JSON-LD block is formatted and its type reported.",
    "limitations": "Checks JSON syntax only, not Schema.org vocabulary, rich-result eligibility or live markup."
  },
  {
    "slug": "keyword-list-text-coverage",
    "name": "Keyword List Text Coverage",
    "category": "SEO",
    "description": "Check which exact keyword phrases appear in a draft article.",
    "fields": [
      {
        "label": "Article text",
        "value": "Free PDF tools help split PDF files. Split PDF files safely.",
        "type": "textarea"
      },
      {
        "label": "Keywords, one per line",
        "value": "split PDF files\nmerge PDF files\nfree PDF tools",
        "type": "textarea"
      }
    ],
    "example": "Two of three target phrases are present; merge PDF files is absent.",
    "limitations": "Case-insensitive whole-token phrase matching only; no semantic analysis or recommended keyword density."
  },
  {
    "slug": "keyword-phrase-frequency",
    "name": "Keyword Phrase Frequency Checker",
    "category": "SEO",
    "description": "Find frequent two-word and three-word phrases in a text draft.",
    "fields": [
      {
        "label": "Text",
        "value": "free PDF tools free PDF tools split PDF files",
        "type": "textarea"
      },
      {
        "label": "Phrase length",
        "value": "2",
        "type": "select",
        "options": [
          "2",
          "3",
          "4"
        ]
      },
      {
        "label": "Maximum results",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "The phrase free pdf appears twice in the example.",
    "limitations": "Counts overlapping exact word sequences, including common words; frequency is not search demand."
  },
  {
    "slug": "long-tail-keyword-idea-builder",
    "name": "Long-Tail Keyword Idea Builder",
    "category": "SEO",
    "description": "Generate task and question keyword ideas from a seed topic and optional audience.",
    "fields": [
      {
        "label": "Seed topic",
        "value": "PDF compressor",
        "type": "text"
      },
      {
        "label": "Audience or context",
        "value": "email attachments",
        "type": "text"
      }
    ],
    "example": "Generate ideas such as how to use PDF compressor for email attachments.",
    "limitations": "Template-based brainstorming only; not autocomplete, keyword volume, competition or ranking data."
  },
  {
    "slug": "keyword-list-overlap-checker",
    "name": "Keyword List Overlap Checker",
    "category": "SEO",
    "description": "Compare two keyword lists to find shared phrases and unique topic ideas.",
    "fields": [
      {
        "label": "List A",
        "value": "PDF tools\nsplit PDF\nmerge PDF",
        "type": "textarea"
      },
      {
        "label": "List B",
        "value": "split PDF\nPDF compressor",
        "type": "textarea"
      }
    ],
    "example": "Split PDF is shared; merge PDF occurs only in A.",
    "limitations": "Exact case-insensitive normalized phrase matching; not semantic clustering or proof of cannibalization."
  },
  {
    "slug": "search-intent-keyword-sorter",
    "name": "Search Intent Keyword Sorter",
    "category": "SEO",
    "description": "Sort keyword ideas by common informational, comparison and transaction intent cues.",
    "fields": [
      {
        "label": "Keywords, one per line",
        "value": "how to split PDF\nbest PDF compressor\nbuy PDF editor\nPDF tools",
        "type": "textarea"
      }
    ],
    "example": "How to split PDF is labeled informational; PDF tools is ambiguous.",
    "limitations": "Rule-based cue matching is a planning aid; actual search intent requires reviewing the search results."
  },
  {
    "slug": "text-phrase-similarity-checker",
    "name": "Text Phrase Similarity Checker",
    "category": "SEO",
    "description": "Compare two text passages using shared adjacent word pairs.",
    "fields": [
      {
        "label": "Text A",
        "value": "split PDF files safely",
        "type": "textarea"
      },
      {
        "label": "Text B",
        "value": "split PDF files quickly",
        "type": "textarea"
      }
    ],
    "example": "Two shared pairs out of four distinct pairs produce 50% similarity.",
    "limitations": "Jaccard similarity over distinct word bigrams, not a web plagiarism scan or evidence of copying."
  },
  {
    "slug": "english-readability-estimator",
    "name": "English Readability Estimator",
    "category": "SEO",
    "description": "Estimate English text readability from sentence, word and syllable counts.",
    "fields": [
      {
        "label": "English text",
        "value": "This is a short sentence. You can read it with ease.",
        "type": "textarea"
      }
    ],
    "example": "Short simple sentences generally produce a higher Flesch reading ease estimate.",
    "limitations": "Approximate English syllable heuristic and punctuation-based sentence counting; scores can exceed 0–100 and are not an SEO score."
  },
  {
    "slug": "gsc-period-performance-comparison",
    "name": "Search Console Period Comparison",
    "category": "SEO",
    "description": "Compare clicks, impressions, CTR and average position across two equal reporting periods.",
    "fields": [
      {
        "label": "Previous clicks",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Previous impressions",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Previous average position",
        "value": "35",
        "type": "number"
      },
      {
        "label": "Current clicks",
        "value": "15",
        "type": "number"
      },
      {
        "label": "Current impressions",
        "value": "1200",
        "type": "number"
      },
      {
        "label": "Current average position",
        "value": "30",
        "type": "number"
      }
    ],
    "example": "CTR rises from 1% to 1.25% and position improves by 5.",
    "limitations": "Uses manually entered metrics only; match date duration, property, search type and filters. Not connected to Search Console."
  },
  {
    "slug": "sitemap-url-host-audit",
    "name": "Sitemap URL Host Audit",
    "category": "SEO",
    "description": "Check duplicate URLs and unexpected hosts in a pasted sitemap URL list.",
    "fields": [
      {
        "label": "Expected origin",
        "value": "https://example.com",
        "type": "text"
      },
      {
        "label": "One URL per line",
        "value": "https://example.com/a\nhttps://example.com/a\nhttps://other.example/b",
        "type": "textarea"
      }
    ],
    "example": "One duplicate and one unexpected origin are flagged.",
    "limitations": "Checks pasted URL lists, not live sitemap XML, HTTP response codes, or Google index status."
  },
  {
    "slug": "keyword-page-overlap-audit",
    "name": "Keyword Page Overlap Audit",
    "category": "SEO",
    "description": "Find exact search queries associated with multiple pages in pasted Search Console data.",
    "fields": [
      {
        "label": "Query and URL separated by tab, one row per line",
        "value": "split PDF\thttps://example.com/split\nsplit PDF\thttps://example.com/blog/split\nmerge PDF\thttps://example.com/merge",
        "type": "textarea"
      }
    ],
    "example": "Split PDF is associated with two URLs and is surfaced for review.",
    "limitations": "Supply query-page rows from the same report; overlapping pages are not automatically cannibalization."
  },
  {
    "slug": "redirect-chain-list-audit",
    "name": "Redirect Chain List Audit",
    "category": "SEO",
    "description": "Detect chains and loops in a pasted list of redirect source and destination URLs.",
    "fields": [
      {
        "label": "Source and destination separated by tab",
        "value": "/old\t/new\n/new\t/final\n/a\t/b\n/b\t/a",
        "type": "textarea"
      }
    ],
    "example": "Old to new to final has two hops; a to b to a is a loop.",
    "limitations": "Exact URL string comparison only; does not fetch URLs, resolve relative paths, or check HTTP status codes."
  }
]);

specializedDefinitions.push(...[
  {
    "slug": "website-citation-formatter",
    "name": "Website Citation Formatter",
    "category": "Text",
    "description": "Format a website citation draft from author, title, publication date and URL.",
    "fields": [
      {
        "label": "Author or organization",
        "value": "Example Organization",
        "type": "text"
      },
      {
        "label": "Page title",
        "value": "Guide to PDF files",
        "type": "text"
      },
      {
        "label": "Website name",
        "value": "Example",
        "type": "text"
      },
      {
        "label": "Publication date (year or ISO date)",
        "value": "2026-01-15",
        "type": "text"
      },
      {
        "label": "URL",
        "value": "https://example.com/guide",
        "type": "text"
      },
      {
        "label": "Citation style",
        "value": "APA",
        "type": "select",
        "options": [
          "APA",
          "MLA",
          "Chicago"
        ]
      }
    ],
    "example": "Create a citation draft for a webpage in APA, MLA or Chicago author-date format.",
    "limitations": "Draft only: does not retrieve or verify bibliographic metadata. Formatting of italics, dates, names and special cases needs manual review against the selected style guide."
  },
  {
    "slug": "extractive-text-summarizer",
    "name": "Extractive Text Summarizer",
    "category": "Text",
    "description": "Summarize a passage by selecting representative original sentences based on word frequency.",
    "fields": [
      {
        "label": "Passage",
        "value": "PDF files are useful for documents. A PDF can contain multiple pages. Split a PDF when only selected pages are needed. Keep a backup of the document.",
        "type": "textarea"
      },
      {
        "label": "Number of sentences",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "Select two representative sentences from a four-sentence passage.",
    "limitations": "Heuristic extractive summary, not generative AI; may omit important context, and does not verify source claims."
  },
  {
    "slug": "invisible-unicode-inspector",
    "name": "Invisible Unicode Character Inspector",
    "category": "Text",
    "description": "Find zero-width characters, nonbreaking spaces and Unicode direction controls in copied text.",
    "fields": [
      {
        "label": "Text",
        "value": "A​B C",
        "type": "textarea"
      }
    ],
    "example": "The sample contains a zero-width space and a nonbreaking space.",
    "limitations": "Reports selected invisible and formatting characters by code-point position; some are valid in multilingual writing and should not be removed indiscriminately."
  },
  {
    "slug": "small-unicode-text-generator",
    "name": "Small Unicode Text Generator",
    "category": "Text",
    "description": "Convert supported letters and digits to Unicode superscript or subscript characters.",
    "fields": [
      {
        "label": "Text",
        "value": "abc123",
        "type": "textarea"
      },
      {
        "label": "Style",
        "value": "Superscript",
        "type": "select",
        "options": [
          "Superscript",
          "Subscript"
        ]
      }
    ],
    "example": "The number 123 becomes ¹²³ in superscript mode.",
    "limitations": "Unicode does not have superscript and subscript versions of every letter; unsupported characters remain unchanged. Assistive technology may pronounce them differently."
  },
  {
    "slug": "sentence-length-review",
    "name": "Sentence Length Review Tool",
    "category": "Text",
    "description": "Find sentences longer than a chosen word limit in a writing draft.",
    "fields": [
      {
        "label": "Text",
        "value": "This is short. This is a much longer sentence for reviewing the readability of an article.",
        "type": "textarea"
      },
      {
        "label": "Maximum words",
        "value": "8",
        "type": "number"
      }
    ],
    "example": "A sentence above eight words is listed for review.",
    "limitations": "Uses punctuation-based sentence boundaries, which may misread abbreviations or decimal numbers. Long sentences are not inherently wrong."
  },
  {
    "slug": "favicon-svg-code-generator",
    "name": "SVG Favicon Code Generator",
    "category": "Design",
    "description": "Generate an SVG favicon from a short label and background and foreground colors.",
    "fields": [
      {
        "label": "Label (1–2 characters)",
        "value": "TN",
        "type": "text"
      },
      {
        "label": "Background HEX",
        "value": "#5145CD",
        "type": "text"
      },
      {
        "label": "Text HEX",
        "value": "#FFFFFF",
        "type": "text"
      },
      {
        "label": "Corner radius",
        "value": "12",
        "type": "number"
      }
    ],
    "example": "Create a 64 by 64 SVG icon with TN on a purple background.",
    "limitations": "Produces SVG markup, not an ICO or PNG file; save as favicon.svg and check legibility at small sizes. Font glyphs can vary between systems."
  },
  {
    "slug": "text-to-svg-card-generator",
    "name": "Text to SVG Card Generator",
    "category": "Design",
    "description": "Create an editable SVG text card from a short heading, subtitle and colors.",
    "fields": [
      {
        "label": "Heading",
        "value": "ToolNest",
        "type": "text"
      },
      {
        "label": "Subtitle",
        "value": "Free online utilities",
        "type": "text"
      },
      {
        "label": "Background HEX",
        "value": "#172554",
        "type": "text"
      },
      {
        "label": "Text HEX",
        "value": "#FFFFFF",
        "type": "text"
      }
    ],
    "example": "Produce a 1200 by 630 SVG card with centered text.",
    "limitations": "Returns SVG source rather than a rendered PNG or JPG; short text recommended. Does not wrap long lines automatically."
  }
]);
