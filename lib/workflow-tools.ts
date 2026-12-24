import type {UtilityDefinition} from './utility-catalog';
export type WorkflowDefinition=UtilityDefinition&{example:string;limitations:string};
export const workflowDefinitions:WorkflowDefinition[]=[
  {
    "category": "Education",
    "slug": "triangular-number-calculator",
    "name": "Triangular Number Calculator",
    "description": "Find the sum of the first n positive integers.",
    "fields": [
      {
        "label": "Number of terms",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "The first ten integers sum to 55.",
    "limitations": "Supports nonnegative integer counts up to 10 million."
  },
  {
    "category": "Education",
    "slug": "sum-of-squares-calculator",
    "name": "Sum of Squares Calculator",
    "description": "Compute the sum of squared integers from 1 to n.",
    "fields": [
      {
        "label": "Number of terms",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "1² + 2² + 3² + 4² + 5² = 55.",
    "limitations": "Uses the closed form for consecutive positive integers."
  },
  {
    "category": "Education",
    "slug": "sum-of-cubes-calculator",
    "name": "Sum of Cubes Calculator",
    "description": "Compute the sum of cubed integers from 1 to n.",
    "fields": [
      {
        "label": "Number of terms",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "1³ through 5³ sum to 225.",
    "limitations": "Uses exact integer arithmetic; n is limited to 100,000."
  },
  {
    "category": "Education",
    "slug": "digital-root-calculator",
    "name": "Digital Root Calculator",
    "description": "Reduce a nonnegative integer by repeatedly summing its digits.",
    "fields": [
      {
        "label": "Integer",
        "value": "9875",
        "type": "text"
      }
    ],
    "example": "9875 → 29 → 11 → 2.",
    "limitations": "Base-ten nonnegative integers only."
  },
  {
    "category": "Education",
    "slug": "number-parity-checker",
    "name": "Even or Odd Number Checker",
    "description": "Determine whether an integer is even or odd, including very large integers.",
    "fields": [
      {
        "label": "Integer",
        "value": "123456789123456789",
        "type": "text"
      }
    ],
    "example": "123456789123456789 is odd.",
    "limitations": "Does not accept decimals."
  },
  {
    "category": "Education",
    "slug": "perfect-cube-checker",
    "name": "Perfect Cube Checker",
    "description": "Test whether an integer is the exact cube of another integer.",
    "fields": [
      {
        "label": "Integer",
        "value": "-125",
        "type": "number"
      }
    ],
    "example": "−125 = (−5)³.",
    "limitations": "Supports integers with absolute value at most 10¹⁵."
  },
  {
    "category": "Education",
    "slug": "power-of-two-checker",
    "name": "Power of Two Checker",
    "description": "Check if a positive integer equals two raised to a whole-number power.",
    "fields": [
      {
        "label": "Integer",
        "value": "1024",
        "type": "text"
      }
    ],
    "example": "1024 = 2¹⁰.",
    "limitations": "Positive integer powers with nonnegative exponents only."
  },
  {
    "category": "Education",
    "slug": "manhattan-distance-calculator",
    "name": "Manhattan Distance Calculator",
    "description": "Sum absolute coordinate differences between vectors.",
    "fields": [
      {
        "label": "Vector A",
        "value": "1,2,3",
        "type": "textarea"
      },
      {
        "label": "Vector B",
        "value": "4,6,3",
        "type": "textarea"
      }
    ],
    "example": "Differences 3, 4, 0 sum to 7.",
    "limitations": "Uses the L1 metric, not straight-line distance."
  },
  {
    "category": "Education",
    "slug": "cosine-similarity-calculator",
    "name": "Cosine Similarity Calculator",
    "description": "Compare the directions of two nonzero numerical vectors.",
    "fields": [
      {
        "label": "Vector A",
        "value": "1,1,0",
        "type": "textarea"
      },
      {
        "label": "Vector B",
        "value": "1,0,1",
        "type": "textarea"
      }
    ],
    "example": "The example vectors have cosine similarity 0.5.",
    "limitations": "Does not infer semantic similarity from words."
  },
  {
    "category": "Education",
    "slug": "covariance-calculator",
    "name": "Covariance Calculator",
    "description": "Calculate sample or population covariance for paired numbers.",
    "fields": [
      {
        "label": "Series X",
        "value": "1,2,3",
        "type": "textarea"
      },
      {
        "label": "Series Y",
        "value": "2,4,6",
        "type": "textarea"
      },
      {
        "label": "Method",
        "value": "Sample",
        "type": "select",
        "options": [
          "Sample",
          "Population"
        ]
      }
    ],
    "example": "Sample covariance of 1,2,3 and 2,4,6 is 2.",
    "limitations": "Covariance depends on units; it is not bounded like correlation."
  },
  {
    "category": "Education",
    "slug": "mean-squared-error-calculator",
    "name": "Mean Squared Error Calculator",
    "description": "Calculate the average squared difference between actual and predicted values.",
    "fields": [
      {
        "label": "Actual",
        "value": "1,2,3",
        "type": "textarea"
      },
      {
        "label": "Predicted",
        "value": "2,2,4",
        "type": "textarea"
      }
    ],
    "example": "Squared errors 1,0,1 average to 2/3.",
    "limitations": "Both arrays must use comparable units."
  },
  {
    "category": "Education",
    "slug": "mean-absolute-error-calculator",
    "name": "Mean Absolute Error Calculator",
    "description": "Average absolute differences between observed and predicted values.",
    "fields": [
      {
        "label": "Actual",
        "value": "10,20,30",
        "type": "textarea"
      },
      {
        "label": "Predicted",
        "value": "8,22,27",
        "type": "textarea"
      }
    ],
    "example": "Absolute differences 2,2,3 average to 7/3.",
    "limitations": "Does not express error as a percentage."
  },
  {
    "category": "Education",
    "slug": "min-max-normalization-calculator",
    "name": "Min-Max Normalization Calculator",
    "description": "Scale a numeric list to the interval from zero to one.",
    "fields": [
      {
        "label": "Numbers",
        "value": "10,15,20",
        "type": "textarea"
      }
    ],
    "example": "10, 15, 20 become 0, 0.5, 1.",
    "limitations": "Outliers affect the scale; a constant series is undefined."
  },
  {
    "category": "Education",
    "slug": "moving-average-calculator",
    "name": "Simple Moving Average Calculator",
    "description": "Compute a rolling mean using complete fixed-size windows.",
    "fields": [
      {
        "label": "Series",
        "value": "1,2,3,4,5",
        "type": "textarea"
      },
      {
        "label": "Window length",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "A three-value rolling average of 1–5 is 2,3,4.",
    "limitations": "No padding or incomplete windows."
  },
  {
    "category": "Education",
    "slug": "cumulative-sum-calculator",
    "name": "Cumulative Sum Calculator",
    "description": "Show running totals for sequential numbers.",
    "fields": [
      {
        "label": "Numbers",
        "value": "5,-2,7",
        "type": "textarea"
      }
    ],
    "example": "5, −2, 7 produce 5, 3, 10.",
    "limitations": "Input order is preserved."
  },
  {
    "category": "Education",
    "slug": "triangle-angle-calculator",
    "name": "Triangle Third Angle Calculator",
    "description": "Find the missing interior angle of a Euclidean triangle.",
    "fields": [
      {
        "label": "Angle A (degrees)",
        "value": "50",
        "type": "number"
      },
      {
        "label": "Angle B (degrees)",
        "value": "60",
        "type": "number"
      }
    ],
    "example": "50° and 60° leave 70°.",
    "limitations": "Valid for planar Euclidean triangles."
  },
  {
    "category": "Education",
    "slug": "triangle-perimeter-calculator",
    "name": "Triangle Perimeter Calculator",
    "description": "Verify side lengths can form a triangle and calculate its perimeter.",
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
    "example": "A 3–4–5 triangle has perimeter 12.",
    "limitations": "Enter sides in the same length unit."
  },
  {
    "category": "Education",
    "slug": "arc-length-calculator",
    "name": "Circle Arc Length Calculator",
    "description": "Calculate circular arc length from radius and central angle in degrees.",
    "fields": [
      {
        "label": "Radius",
        "value": "6",
        "type": "number"
      },
      {
        "label": "Angle (degrees)",
        "value": "60",
        "type": "number"
      }
    ],
    "example": "Radius 6 at 60° gives an arc of 2π.",
    "limitations": "Circular arcs only; result uses radius units."
  },
  {
    "category": "Education",
    "slug": "circle-chord-length-calculator",
    "name": "Circle Chord Length Calculator",
    "description": "Calculate the straight chord between points separated by a central angle.",
    "fields": [
      {
        "label": "Radius",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Central angle (degrees)",
        "value": "180",
        "type": "number"
      }
    ],
    "example": "A 180° chord is a diameter of length 10.",
    "limitations": "Requires a circular geometry."
  },
  {
    "category": "Education",
    "slug": "circular-segment-area-calculator",
    "name": "Circular Segment Area Calculator",
    "description": "Find the area between a chord and its arc.",
    "fields": [
      {
        "label": "Radius",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Central angle (degrees)",
        "value": "180",
        "type": "number"
      }
    ],
    "example": "A semicircle of radius 10 has area 50π.",
    "limitations": "Uses radius units squared."
  },
  {
    "category": "Education",
    "slug": "cone-slant-height-calculator",
    "name": "Cone Slant Height Calculator",
    "description": "Calculate slant height of a right circular cone.",
    "fields": [
      {
        "label": "Base radius",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Vertical height",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "Radius 3 and height 4 give slant height 5.",
    "limitations": "Right circular cones only."
  },
  {
    "category": "Education",
    "slug": "cone-frustum-volume-calculator",
    "name": "Cone Frustum Volume Calculator",
    "description": "Compute the volume of a cone with its tip cut parallel to the base.",
    "fields": [
      {
        "label": "Bottom radius",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Top radius",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Height",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "Radii 4 and 2 with height 3 give 28π.",
    "limitations": "Use matching units and parallel circular ends."
  },
  {
    "category": "Education",
    "slug": "torus-volume-calculator",
    "name": "Torus Volume Calculator",
    "description": "Calculate the volume of a ring torus using its major and tube radii.",
    "fields": [
      {
        "label": "Major radius",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Tube radius",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "Major radius 5 and tube radius 2 produce 40π².",
    "limitations": "Ring torus with a circular cross-section only."
  },
  {
    "category": "Education",
    "slug": "ellipsoid-volume-calculator",
    "name": "Ellipsoid Volume Calculator",
    "description": "Compute volume from three semi-axis lengths.",
    "fields": [
      {
        "label": "Semi-axis A",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Semi-axis B",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Semi-axis C",
        "value": "1",
        "type": "number"
      }
    ],
    "example": "Semi-axes 3,2,1 produce 8π.",
    "limitations": "Enter semi-axes, not full diameters."
  },
  {
    "category": "Education",
    "slug": "right-triangle-trigonometry",
    "name": "Right Triangle Trigonometry Calculator",
    "description": "Find sine, cosine and tangent from acute angle in degrees.",
    "fields": [
      {
        "label": "Angle (degrees)",
        "value": "30",
        "type": "number"
      }
    ],
    "example": "At 30°, sine is 0.5.",
    "limitations": "Right-triangle acute angles only."
  },
  {
    "category": "Education",
    "slug": "degrees-minutes-seconds-converter",
    "name": "Degrees Minutes Seconds Converter",
    "description": "Convert a signed decimal angle to degrees, minutes and seconds.",
    "fields": [
      {
        "label": "Decimal degrees",
        "value": "-12.508333333333",
        "type": "number"
      }
    ],
    "example": "−12.508333° is about −12° 30′ 30″.",
    "limitations": "Rounds seconds to 0.001 seconds."
  },
  {
    "category": "Education",
    "slug": "kinetic-energy-calculator",
    "name": "Kinetic Energy Calculator",
    "description": "Calculate classical translational kinetic energy in joules.",
    "fields": [
      {
        "label": "Mass (kg)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Speed (m/s)",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "2 kg moving at 3 m/s has 9 J of kinetic energy.",
    "limitations": "Nonrelativistic translation only; no rotational energy."
  },
  {
    "category": "Education",
    "slug": "gravitational-potential-energy-calculator",
    "name": "Gravitational Potential Energy Calculator",
    "description": "Estimate potential energy change under constant gravitational acceleration.",
    "fields": [
      {
        "label": "Mass (kg)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Height change (m)",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Gravity (m/s²)",
        "value": "9.81",
        "type": "number"
      }
    ],
    "example": "Lifting 2 kg by 5 m at 9.81 m/s² adds 98.1 J.",
    "limitations": "Constant local gravity approximation."
  },
  {
    "category": "Education",
    "slug": "momentum-calculator",
    "name": "Linear Momentum Calculator",
    "description": "Compute one-dimensional momentum from mass and signed velocity.",
    "fields": [
      {
        "label": "Mass (kg)",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Velocity (m/s)",
        "value": "-3",
        "type": "number"
      }
    ],
    "example": "4 kg moving at −3 m/s has momentum −12 kg·m/s.",
    "limitations": "One dimension; classical speeds."
  },
  {
    "category": "Education",
    "slug": "ohms-law-voltage-calculator",
    "name": "Ohm's Law Calculator",
    "description": "Calculate voltage, current or resistance for an ideal resistive circuit.",
    "fields": [
      {
        "label": "Solve for",
        "value": "Voltage",
        "type": "select",
        "options": [
          "Voltage",
          "Current",
          "Resistance"
        ]
      },
      {
        "label": "First value (A for voltage; V otherwise)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Second value (Ω for voltage/current; A for resistance)",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "2 A × 5 Ω = 10 V; for current enter volts and ohms; for resistance enter volts and amps.",
    "limitations": "Educational ideal resistor calculation; not a wiring or safety assessment."
  },
  {
    "category": "Education",
    "slug": "resistors-in-series-calculator",
    "name": "Resistors in Series Calculator",
    "description": "Sum resistance values for resistors connected in series.",
    "fields": [
      {
        "label": "Resistances (ohms)",
        "value": "100,220,330",
        "type": "textarea"
      }
    ],
    "example": "100 Ω + 220 Ω + 330 Ω = 650 Ω.",
    "limitations": "Ideal passive resistors; no tolerance or temperature model."
  },
  {
    "category": "Education",
    "slug": "resistors-in-parallel-calculator",
    "name": "Resistors in Parallel Calculator",
    "description": "Calculate equivalent resistance for ideal resistors connected in parallel.",
    "fields": [
      {
        "label": "Resistances (ohms)",
        "value": "100,100",
        "type": "textarea"
      }
    ],
    "example": "Two 100 Ω resistors in parallel equal 50 Ω.",
    "limitations": "Ideal resistor model; not a circuit-safety assessment."
  },
  {
    "category": "Education",
    "slug": "wave-speed-calculator",
    "name": "Wave Speed Calculator",
    "description": "Calculate wave speed from frequency and wavelength.",
    "fields": [
      {
        "label": "Frequency (Hz)",
        "value": "50",
        "type": "number"
      },
      {
        "label": "Wavelength (m)",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "50 Hz × 2 m = 100 m/s.",
    "limitations": "Assumes the wavelength corresponds to the supplied frequency."
  },
  {
    "category": "Education",
    "slug": "frequency-period-calculator",
    "name": "Frequency to Period Calculator",
    "description": "Calculate oscillation period in seconds from frequency or vice versa.",
    "fields": [
      {
        "label": "Input quantity",
        "value": "Frequency (Hz)",
        "type": "select",
        "options": [
          "Frequency (Hz)",
          "Period (s)"
        ]
      },
      {
        "label": "Value",
        "value": "50",
        "type": "number"
      }
    ],
    "example": "50 Hz has a period of 0.02 seconds.",
    "limitations": "Uses positive, constant frequency."
  },
  {
    "category": "Education",
    "slug": "spring-force-calculator",
    "name": "Hooke's Law Spring Force Calculator",
    "description": "Find ideal spring restoring force from spring constant and displacement.",
    "fields": [
      {
        "label": "Spring constant (N/m)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Displacement (m)",
        "value": "0.1",
        "type": "number"
      }
    ],
    "example": "A 20 N/m spring displaced 0.1 m produces −2 N.",
    "limitations": "Only linear elastic behavior, not structural design."
  },
  {
    "category": "Education",
    "slug": "ideal-gas-volume-calculator",
    "name": "Ideal Gas Volume Calculator",
    "description": "Estimate volume in cubic metres using the ideal gas law.",
    "fields": [
      {
        "label": "Amount (mol)",
        "value": "1",
        "type": "number"
      },
      {
        "label": "Temperature (K)",
        "value": "300",
        "type": "number"
      },
      {
        "label": "Pressure (Pa)",
        "value": "100000",
        "type": "number"
      }
    ],
    "example": "One mole at 300 K and 100 kPa occupies about 0.02494 m³.",
    "limitations": "Ideal gas approximation; not suitable for real-gas safety or pressure-vessel calculations."
  },
  {
    "category": "Education",
    "slug": "solution-dilution-calculator",
    "name": "Solution Dilution Volume Calculator",
    "description": "Find stock volume using C1V1 = C2V2 for a simple mathematical dilution.",
    "fields": [
      {
        "label": "Stock concentration",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Target concentration",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Final volume (same unit)",
        "value": "100",
        "type": "number"
      }
    ],
    "example": "A concentration of 10 diluted to 2 in 100 volume units requires 20 stock units.",
    "limitations": "Educational ideal mixing calculation; not medical, chemical-handling or laboratory safety instructions."
  },
  {
    "category": "Developer",
    "slug": "json-array-pluck-nested-property",
    "name": "JSON Nested Property Extractor",
    "description": "Extract a nested property using a JSON Pointer for every object in an array.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"p\":{\"id\":1}},{\"p\":{\"id\":2}}]",
        "type": "textarea"
      },
      {
        "label": "Pointer",
        "value": "/p/id",
        "type": "text"
      }
    ],
    "example": "/p/id extracts nested IDs 1 and 2.",
    "limitations": "Missing paths produce an error rather than silently dropping records."
  },
  {
    "category": "Developer",
    "slug": "json-array-group-by-property",
    "name": "JSON Group By Property",
    "description": "Group objects in a JSON array by a selected scalar property.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"team\":\"A\",\"id\":1},{\"team\":\"B\",\"id\":2},{\"team\":\"A\",\"id\":3}]",
        "type": "textarea"
      },
      {
        "label": "Property",
        "value": "team",
        "type": "text"
      }
    ],
    "example": "Group records by team A or B and preserve their original objects.",
    "limitations": "Scalar keys only; preserves first-seen group order."
  },
  {
    "category": "Developer",
    "slug": "json-array-sum-property",
    "name": "JSON Array Property Sum",
    "description": "Sum a numeric property across objects in a JSON array.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"price\":10},{\"price\":15}]",
        "type": "textarea"
      },
      {
        "label": "Numeric property",
        "value": "price",
        "type": "text"
      }
    ],
    "example": "Prices 10 and 15 total 25.",
    "limitations": "Numeric strings are not coerced; ordinary double precision."
  },
  {
    "category": "Developer",
    "slug": "json-array-select-properties",
    "name": "JSON Select Object Properties",
    "description": "Keep only selected keys in each object of a JSON array.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"name\":\"Ali\",\"age\":32,\"city\":\"Karachi\"}]",
        "type": "textarea"
      },
      {
        "label": "Keys, one per line",
        "value": "name\ncity",
        "type": "textarea"
      }
    ],
    "example": "Keep name and city while removing age.",
    "limitations": "Only top-level keys; missing keys are omitted."
  },
  {
    "category": "Developer",
    "slug": "json-object-remove-property",
    "name": "JSON Remove Object Properties",
    "description": "Remove named top-level properties from one JSON object.",
    "fields": [
      {
        "label": "JSON object",
        "value": "{\"name\":\"Ali\",\"private\":true}",
        "type": "textarea"
      },
      {
        "label": "Keys to remove",
        "value": "private",
        "type": "textarea"
      }
    ],
    "example": "Remove a private field before sharing an example.",
    "limitations": "Only removes exact top-level keys; inspect nested data before sharing."
  },
  {
    "category": "Developer",
    "slug": "json-object-rename-key",
    "name": "JSON Rename Object Key",
    "description": "Rename a single top-level key without overwriting another key.",
    "fields": [
      {
        "label": "JSON object",
        "value": "{\"old\":1,\"count\":2}",
        "type": "textarea"
      },
      {
        "label": "Old key",
        "value": "old",
        "type": "text"
      },
      {
        "label": "New key",
        "value": "new",
        "type": "text"
      }
    ],
    "example": "Rename old to new while retaining the count.",
    "limitations": "Exact key names; top-level object only."
  },
  {
    "category": "Developer",
    "slug": "json-structural-comparison",
    "name": "JSON Structural Comparison",
    "description": "Compare parsed JSON values while ignoring object key order.",
    "fields": [
      {
        "label": "First JSON",
        "value": "{\"a\":1,\"b\":[2,3]}",
        "type": "textarea"
      },
      {
        "label": "Second JSON",
        "value": "{\"b\":[2,3],\"a\":1}",
        "type": "textarea"
      }
    ],
    "example": "Objects with differently ordered keys compare equal.",
    "limitations": "Array order matters; duplicate source keys are already resolved by JSON.parse."
  },
  {
    "category": "Developer",
    "slug": "json-pointer-path-generator",
    "name": "JSON Pointer Path Generator",
    "description": "List paths to leaf values in a parsed JSON document as RFC-style JSON Pointers.",
    "fields": [
      {
        "label": "JSON",
        "value": "{\"a/b\":[1,{\"~x\":true}]}",
        "type": "textarea"
      }
    ],
    "example": "Slash and tilde in keys are escaped in pointer paths.",
    "limitations": "Lists leaves including empty containers; 10,000 path limit."
  },
  {
    "category": "Developer",
    "slug": "csv-remove-columns",
    "name": "CSV Remove Columns",
    "description": "Delete selected columns by their exact header names.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,city,email\nAli,Karachi,a@example.com",
        "type": "textarea"
      },
      {
        "label": "Columns to delete",
        "value": "email",
        "type": "textarea"
      }
    ],
    "example": "Remove email while keeping name and city.",
    "limitations": "Exact headers; formula-like cells are escaped for spreadsheet safety."
  },
  {
    "category": "Developer",
    "slug": "csv-rename-column",
    "name": "CSV Rename Column",
    "description": "Rename a unique header in a CSV table while preserving data rows.",
    "fields": [
      {
        "label": "CSV",
        "value": "old,score\nAli,9",
        "type": "textarea"
      },
      {
        "label": "Old header",
        "value": "old",
        "type": "text"
      },
      {
        "label": "New header",
        "value": "name",
        "type": "text"
      }
    ],
    "example": "Rename old to name.",
    "limitations": "Requires unique headers and rectangular rows."
  },
  {
    "category": "Developer",
    "slug": "csv-reorder-columns",
    "name": "CSV Reorder Columns",
    "description": "Rearrange columns into a specified header order.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,score,city\nAli,9,Karachi",
        "type": "textarea"
      },
      {
        "label": "Headers in desired order",
        "value": "city\nname\nscore",
        "type": "textarea"
      }
    ],
    "example": "Move city before name and score.",
    "limitations": "Requires all columns in the new order."
  },
  {
    "category": "Developer",
    "slug": "csv-column-total",
    "name": "CSV Numeric Column Sum",
    "description": "Sum a selected CSV column after validating every data cell as numeric.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,amount\nA,10\nB,20.5",
        "type": "textarea"
      },
      {
        "label": "Column",
        "value": "amount",
        "type": "text"
      }
    ],
    "example": "10 and 20.5 sum to 30.5.",
    "limitations": "Empty or nonnumeric cells are rejected."
  },
  {
    "category": "Developer",
    "slug": "csv-column-unique-values",
    "name": "CSV Unique Column Values",
    "description": "List distinct cell values from a selected CSV column.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,city\nAli,Karachi\nSara,Lahore\nNina,Karachi",
        "type": "textarea"
      },
      {
        "label": "Column",
        "value": "city",
        "type": "text"
      }
    ],
    "example": "Karachi occurs twice but is listed once.",
    "limitations": "Case-sensitive exact matches; JSON output preserves embedded newlines."
  },
  {
    "category": "Developer",
    "slug": "csv-column-frequency-counter",
    "name": "CSV Column Frequency Counter",
    "description": "Count occurrences of each exact value in a selected column.",
    "fields": [
      {
        "label": "CSV",
        "value": "city\nKarachi\nLahore\nKarachi",
        "type": "textarea"
      },
      {
        "label": "Column",
        "value": "city",
        "type": "text"
      }
    ],
    "example": "Karachi appears twice, Lahore once.",
    "limitations": "Case-sensitive; blank values are included."
  },
  {
    "category": "Developer",
    "slug": "csv-append-constant-column",
    "name": "CSV Add Constant Column",
    "description": "Append a column populated with one supplied value for every data row.",
    "fields": [
      {
        "label": "CSV",
        "value": "name\nAli\nSara",
        "type": "textarea"
      },
      {
        "label": "New column",
        "value": "country",
        "type": "text"
      },
      {
        "label": "Value",
        "value": "Pakistan",
        "type": "text"
      }
    ],
    "example": "Append Pakistan to all sample rows.",
    "limitations": "Adds a constant, not a spreadsheet formula."
  },
  {
    "category": "Developer",
    "slug": "csv-header-validator",
    "name": "CSV Header and Row Validator",
    "description": "Check header names and row widths in a comma-separated table.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,name\nAli,9\nSara",
        "type": "textarea"
      }
    ],
    "example": "Detects a duplicate name header and a short third record.",
    "limitations": "Reports logical CSV records rather than physical line numbers."
  },
  {
    "category": "Developer",
    "slug": "csv-sample-records",
    "name": "CSV Record Sampler",
    "description": "Take the first or last N data records of a CSV while preserving its header.",
    "fields": [
      {
        "label": "CSV",
        "value": "id,name\n1,Ali\n2,Sara\n3,Uma",
        "type": "textarea"
      },
      {
        "label": "Record count",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Selection",
        "value": "Last",
        "type": "select",
        "options": [
          "First",
          "Last"
        ]
      }
    ],
    "example": "Take the final two records for inspection.",
    "limitations": "Does not randomize records."
  },
  {
    "category": "Developer",
    "slug": "sql-in-list-generator",
    "name": "SQL IN List Generator",
    "description": "Format one value per line as an escaped SQL string literal list.",
    "fields": [
      {
        "label": "Values",
        "value": "O'Brien\nLondon",
        "type": "textarea"
      }
    ],
    "example": "Quotes in O'Brien are doubled.",
    "limitations": "For manual inspection only; use parameterized queries for untrusted input. Dialect-dependent string escaping may differ."
  },
  {
    "category": "Developer",
    "slug": "sql-placeholder-list-generator",
    "name": "SQL Parameter Placeholder List",
    "description": "Generate numbered PostgreSQL or question-mark query placeholders.",
    "fields": [
      {
        "label": "Parameter count",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Style",
        "value": "PostgreSQL",
        "type": "select",
        "options": [
          "PostgreSQL",
          "Question marks"
        ]
      }
    ],
    "example": "Four PostgreSQL placeholders for a bound query.",
    "limitations": "Bind values separately through your database driver."
  },
  {
    "category": "Developer",
    "slug": "regex-literal-escape",
    "name": "Regex Literal Escape Tool",
    "description": "Escape JavaScript regular expression metacharacters in literal text.",
    "fields": [
      {
        "label": "Text",
        "value": "price (USD) + tax?",
        "type": "textarea"
      }
    ],
    "example": "Parentheses and plus signs are escaped so they match literally.",
    "limitations": "Produces a regex pattern string; string literal and character-class contexts need additional consideration."
  },
  {
    "category": "Developer",
    "slug": "javascript-string-literal-generator",
    "name": "JavaScript String Literal Generator",
    "description": "Produce a double-quoted string literal with JSON-compatible escaping.",
    "fields": [
      {
        "label": "Text",
        "value": "Line 1\nHe said \"Hi\".",
        "type": "textarea"
      }
    ],
    "example": "Newlines and quotes are escaped in the result.",
    "limitations": "Not intended for embedding directly into HTML script markup."
  },
  {
    "category": "Developer",
    "slug": "html-table-generator-from-csv",
    "name": "CSV to HTML Table Generator",
    "description": "Turn a CSV table into HTML with escaped cell contents and header markup.",
    "fields": [
      {
        "label": "CSV",
        "value": "Name,Score\nAli,9",
        "type": "textarea"
      }
    ],
    "example": "Generate accessible column headings and escaped sample cells.",
    "limitations": "Outputs markup only, not styling or interactive sorting."
  },
  {
    "category": "Developer",
    "slug": "html-unordered-list-generator",
    "name": "HTML List Generator",
    "description": "Convert lines of text to an escaped ordered or unordered HTML list.",
    "fields": [
      {
        "label": "Items",
        "value": "Apples\nPears",
        "type": "textarea"
      },
      {
        "label": "List style",
        "value": "Unordered",
        "type": "select",
        "options": [
          "Unordered",
          "Ordered"
        ]
      }
    ],
    "example": "Apples and Pears become two list items.",
    "limitations": "A flat list only; user-provided markup is escaped."
  },
  {
    "category": "Developer",
    "slug": "mime-type-by-extension",
    "name": "MIME Type by File Extension",
    "description": "Look up common file extensions in a built-in MIME type reference.",
    "fields": [
      {
        "label": "Filename or extension",
        "value": "report.pdf",
        "type": "text"
      }
    ],
    "example": "report.pdf maps to application/pdf.",
    "limitations": "Filename-based lookup, not file signature detection."
  },
  {
    "category": "Text",
    "slug": "text-remove-line-numbers",
    "name": "Remove Line Numbers",
    "description": "Remove leading line-number prefixes of the form 12. or 12: or 12).",
    "fields": [
      {
        "label": "Numbered text",
        "value": "1. Alpha\n2: Beta\n3) Gamma",
        "type": "textarea"
      }
    ],
    "example": "Strip common numbered prefixes while retaining content.",
    "limitations": "Only recognizes those explicit prefix formats."
  },
  {
    "category": "Text",
    "slug": "text-extract-between-delimiters",
    "name": "Extract Text Between Delimiters",
    "description": "Extract nonoverlapping text blocks between literal start and end markers.",
    "fields": [
      {
        "label": "Text",
        "value": "a[one]b[two]c",
        "type": "textarea"
      },
      {
        "label": "Start delimiter",
        "value": "[",
        "type": "text"
      },
      {
        "label": "End delimiter",
        "value": "]",
        "type": "text"
      }
    ],
    "example": "Extract one and two from bracketed text.",
    "limitations": "Not a nested delimiter parser; incomplete final blocks are ignored."
  },
  {
    "category": "Text",
    "slug": "text-line-slice",
    "name": "Text Line Range Extractor",
    "description": "Keep an inclusive one-based line range from pasted text.",
    "fields": [
      {
        "label": "Text",
        "value": "one\ntwo\nthree\nfour",
        "type": "textarea"
      },
      {
        "label": "Start line",
        "value": "2",
        "type": "number"
      },
      {
        "label": "End line",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "Lines two through three are retained.",
    "limitations": "Blank lines count as lines."
  },
  {
    "category": "Text",
    "slug": "text-line-number-selector",
    "name": "Select Specific Text Lines",
    "description": "Select arbitrary line numbers in the order entered, including repeats.",
    "fields": [
      {
        "label": "Text",
        "value": "one\ntwo\nthree",
        "type": "textarea"
      },
      {
        "label": "Line numbers",
        "value": "3,1,3",
        "type": "text"
      }
    ],
    "example": "Selecting 3,1,3 repeats the third line.",
    "limitations": "One-based line numbers; preserves the requested order."
  },
  {
    "category": "Text",
    "slug": "text-line-chunk-divider",
    "name": "Text Line Chunk Divider",
    "description": "Separate lines into groups of a specified number with a blank separator.",
    "fields": [
      {
        "label": "Text",
        "value": "a\nb\nc\nd\ne",
        "type": "textarea"
      },
      {
        "label": "Lines per group",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "Five lines split into groups of two, two, one.",
    "limitations": "Existing blank lines are counted."
  },
  {
    "category": "Text",
    "slug": "text-tab-to-spaces",
    "name": "Tabs to Spaces Converter",
    "description": "Expand tab characters to the next configured tab stop.",
    "fields": [
      {
        "label": "Text",
        "value": "a\tb\nabc\tx",
        "type": "textarea"
      },
      {
        "label": "Tab width",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "Tab width 4 puts b and x at the fifth column.",
    "limitations": "Counts code points, not visual width of wide or combining characters."
  },
  {
    "category": "Text",
    "slug": "text-leading-indent-remover",
    "name": "Remove Common Text Indentation",
    "description": "Remove the minimum common leading space indentation from nonblank lines.",
    "fields": [
      {
        "label": "Text",
        "value": "    alpha\n      beta\n    gamma",
        "type": "textarea"
      }
    ],
    "example": "Four common leading spaces are removed; extra indentation remains.",
    "limitations": "Spaces only; convert tabs first."
  },
  {
    "category": "Text",
    "slug": "text-indent-lines",
    "name": "Indent Text Lines",
    "description": "Add a specified number of spaces to the beginning of each line.",
    "fields": [
      {
        "label": "Text",
        "value": "alpha\nbeta",
        "type": "textarea"
      },
      {
        "label": "Spaces",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "Add two spaces to each nonempty line.",
    "limitations": "Empty lines remain empty."
  },
  {
    "category": "Text",
    "slug": "text-longest-shortest-line",
    "name": "Longest and Shortest Line Finder",
    "description": "Find first longest and shortest lines and their Unicode code-point counts.",
    "fields": [
      {
        "label": "Text",
        "value": "apple\nbanana\nfig",
        "type": "textarea"
      }
    ],
    "example": "banana is longest and fig shortest.",
    "limitations": "Blank lines count; ties select the first line."
  },
  {
    "category": "Text",
    "slug": "text-duplicate-word-finder",
    "name": "Duplicate Word Detector",
    "description": "List repeated tokens and their counts using Unicode letter and number matching.",
    "fields": [
      {
        "label": "Text",
        "value": "Apple pear apple fig pear pear",
        "type": "textarea"
      }
    ],
    "example": "Pear appears three times; apple twice.",
    "limitations": "Case-insensitive token matching; not linguistic stemming."
  },
  {
    "category": "Text",
    "slug": "text-acrostic-extractor",
    "name": "Acrostic Extractor",
    "description": "Read the first nonwhitespace character of each nonblank line.",
    "fields": [
      {
        "label": "Text",
        "value": "Sun rises\n  Sky bright\nMoon glows",
        "type": "textarea"
      }
    ],
    "example": "The first characters spell SSM.",
    "limitations": "Blank lines skipped; reads code points, not grapheme clusters."
  },
  {
    "category": "Text",
    "slug": "text-quote-each-line",
    "name": "Quote Each Text Line",
    "description": "Wrap each line in JSON-style double quotes with escaped content.",
    "fields": [
      {
        "label": "Text",
        "value": "Alice\nBob \"B\"",
        "type": "textarea"
      }
    ],
    "example": "Each line becomes an escaped quoted string.",
    "limitations": "Outputs one JSON string per line, not a JSON array."
  },
  {
    "category": "Text",
    "slug": "text-roman-numeral-converter",
    "name": "Roman Numeral Converter",
    "description": "Convert integers 1–3999 to canonical Roman numerals or parse canonical Roman numerals.",
    "fields": [
      {
        "label": "Direction",
        "value": "Number to Roman",
        "type": "select",
        "options": [
          "Number to Roman",
          "Roman to number"
        ]
      },
      {
        "label": "Value",
        "value": "1987",
        "type": "text"
      }
    ],
    "example": "1987 becomes MCMLXXXVII.",
    "limitations": "Supports standard modern notation, 1–3999."
  },
  {
    "category": "Ecommerce",
    "slug": "net-revenue-calculator",
    "name": "Net Revenue Calculator",
    "description": "Subtract returns, discounts and allowances from gross revenue.",
    "fields": [
      {
        "label": "Gross revenue",
        "value": "5000",
        "type": "number"
      },
      {
        "label": "Returns",
        "value": "200",
        "type": "number"
      },
      {
        "label": "Discounts",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Allowances",
        "value": "50",
        "type": "number"
      }
    ],
    "example": "5000 minus 350 in adjustments is 4650.",
    "limitations": "Not a profit calculation or formal accounting statement."
  },
  {
    "category": "Ecommerce",
    "slug": "operating-margin-calculator",
    "name": "Operating Margin Calculator",
    "description": "Express operating income as a percentage of revenue.",
    "fields": [
      {
        "label": "Operating income",
        "value": "250",
        "type": "number"
      },
      {
        "label": "Net revenue",
        "value": "1000",
        "type": "number"
      }
    ],
    "example": "250 operating income on 1000 revenue yields 25%.",
    "limitations": "Use consistent accounting periods and definitions."
  },
  {
    "category": "Ecommerce",
    "slug": "gross-pay-overtime-calculator",
    "name": "Gross Pay with Overtime Calculator",
    "description": "Estimate gross pay from regular hours, overtime hours and a multiplier.",
    "fields": [
      {
        "label": "Hourly rate",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Regular hours",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Overtime hours",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Overtime multiplier",
        "value": "1.5",
        "type": "number"
      }
    ],
    "example": "40 hours at 20 plus 5 hours at 1.5× totals 950.",
    "limitations": "User-supplied terms; excludes deductions, benefits and legal overtime eligibility."
  },
  {
    "category": "Ecommerce",
    "slug": "order-fulfillment-rate",
    "name": "Order Fulfillment Rate Calculator",
    "description": "Measure fulfilled orders as a percentage of orders received.",
    "fields": [
      {
        "label": "Orders received",
        "value": "500",
        "type": "number"
      },
      {
        "label": "Orders fulfilled",
        "value": "475",
        "type": "number"
      }
    ],
    "example": "475 out of 500 orders is 95%.",
    "limitations": "Use a comparable observation window; partial fulfillment depends on your definition."
  },
  {
    "category": "Ecommerce",
    "slug": "order-defect-rate-calculator",
    "name": "Order Defect Rate Calculator",
    "description": "Calculate the fraction of orders with at least one recorded defect.",
    "fields": [
      {
        "label": "Total orders",
        "value": "250",
        "type": "number"
      },
      {
        "label": "Orders with defects",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "Five defective orders out of 250 is 2%.",
    "limitations": "Count each affected order once."
  },
  {
    "category": "Ecommerce",
    "slug": "on-time-delivery-rate",
    "name": "On-Time Delivery Rate Calculator",
    "description": "Calculate on-time deliveries as a percentage of completed deliveries.",
    "fields": [
      {
        "label": "Delivered orders",
        "value": "200",
        "type": "number"
      },
      {
        "label": "On-time orders",
        "value": "184",
        "type": "number"
      }
    ],
    "example": "184 of 200 deliveries were on time.",
    "limitations": "Use a consistent promised-time definition."
  },
  {
    "category": "Ecommerce",
    "slug": "customer-lifetime-revenue-estimator",
    "name": "Customer Lifetime Revenue Estimator",
    "description": "Estimate gross revenue from average order value, order frequency and relationship length.",
    "fields": [
      {
        "label": "Average order value",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Orders per year",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Years",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "40 × 5 × 3 estimates 600 lifetime revenue.",
    "limitations": "Simple constant-rate estimate, not profit or predicted retention."
  },
  {
    "category": "Ecommerce",
    "slug": "safety-stock-days-calculator",
    "name": "Safety Stock from Buffer Days",
    "description": "Calculate an inventory buffer using expected daily demand and selected buffer days.",
    "fields": [
      {
        "label": "Expected units per day",
        "value": "30",
        "type": "number"
      },
      {
        "label": "Buffer days",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "30 units per day × 4 buffer days = 120.",
    "limitations": "Simple deterministic buffer only, not a statistical stockout guarantee."
  },
  {
    "category": "Ecommerce",
    "slug": "shipping-cost-per-item",
    "name": "Shipping Cost per Item Calculator",
    "description": "Allocate total shipping cost evenly across a number of items.",
    "fields": [
      {
        "label": "Total shipping cost",
        "value": "25",
        "type": "number"
      },
      {
        "label": "Items",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "25 shipping across 10 items = 2.50 per item.",
    "limitations": "Equal allocation; not weighted by size or value."
  },
  {
    "category": "Ecommerce",
    "slug": "coupon-redemption-rate",
    "name": "Coupon Redemption Rate Calculator",
    "description": "Calculate redeemed coupons as a percentage of issued coupons.",
    "fields": [
      {
        "label": "Issued coupons",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Redeemed coupons",
        "value": "80",
        "type": "number"
      }
    ],
    "example": "80 redemptions from 1000 issued coupons is 8%.",
    "limitations": "Assumes each issued coupon can be redeemed once."
  },
  {
    "category": "Ecommerce",
    "slug": "email-delivery-rate",
    "name": "Email Delivery Rate Calculator",
    "description": "Calculate the percentage of sent email reported as delivered.",
    "fields": [
      {
        "label": "Emails sent",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Emails delivered",
        "value": "970",
        "type": "number"
      }
    ],
    "example": "970 of 1000 sent emails were reported delivered.",
    "limitations": "Delivery does not prove inbox placement or engagement."
  },
  {
    "category": "Ecommerce",
    "slug": "click-to-open-rate",
    "name": "Email Click-to-Open Rate Calculator",
    "description": "Calculate unique clickers as a percentage of unique email openers.",
    "fields": [
      {
        "label": "Unique openers",
        "value": "200",
        "type": "number"
      },
      {
        "label": "Unique clickers",
        "value": "30",
        "type": "number"
      }
    ],
    "example": "30 clickers among 200 openers yields 15%.",
    "limitations": "Tracking privacy controls can make measured opens unreliable."
  },
  {
    "category": "Productivity",
    "slug": "calendar-weekday-occurrence",
    "name": "Weekday Occurrence Counter",
    "description": "Count how many times a chosen weekday occurs within an inclusive date range.",
    "fields": [
      {
        "label": "Start date",
        "value": "2026-12-01",
        "type": "date"
      },
      {
        "label": "End date",
        "value": "2026-12-31",
        "type": "date"
      },
      {
        "label": "Weekday",
        "value": "Friday",
        "type": "select",
        "options": [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ]
      }
    ],
    "example": "December 2026 has four Fridays.",
    "limitations": "Counts both endpoints; UTC date arithmetic."
  },
  {
    "category": "Productivity",
    "slug": "weekend-days-counter",
    "name": "Weekend Days Counter",
    "description": "Count Saturdays and Sundays in an inclusive date interval.",
    "fields": [
      {
        "label": "Start date",
        "value": "2026-12-24",
        "type": "date"
      },
      {
        "label": "End date",
        "value": "2026-12-27",
        "type": "date"
      }
    ],
    "example": "Thursday through Sunday includes two weekend days.",
    "limitations": "Saturday/Sunday weekends only."
  },
  {
    "category": "Productivity",
    "slug": "date-next-weekday",
    "name": "Next Weekday Date Calculator",
    "description": "Find the next occurrence of a weekday strictly after the starting date.",
    "fields": [
      {
        "label": "Starting date",
        "value": "2026-12-24",
        "type": "date"
      },
      {
        "label": "Weekday",
        "value": "Thursday",
        "type": "select",
        "options": [
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ]
      }
    ],
    "example": "The next Thursday after Dec 24 is Dec 31.",
    "limitations": "Never returns the starting date."
  },
  {
    "category": "Productivity",
    "slug": "days-remaining-in-year",
    "name": "Days Remaining in Year Calculator",
    "description": "Count calendar days after a selected date through December 31.",
    "fields": [
      {
        "label": "Date",
        "value": "2026-12-24",
        "type": "date"
      }
    ],
    "example": "Seven days remain after December 24.",
    "limitations": "Excludes the selected day."
  },
  {
    "category": "Productivity",
    "slug": "time-add-minutes-calculator",
    "name": "Add Minutes to Time Calculator",
    "description": "Add or subtract minutes from a 24-hour clock time with day-offset reporting.",
    "fields": [
      {
        "label": "Time",
        "value": "23:30",
        "type": "time"
      },
      {
        "label": "Minutes to add",
        "value": "90",
        "type": "number"
      }
    ],
    "example": "23:30 plus 90 minutes is 01:00 the next day.",
    "limitations": "Clock arithmetic only; ignores timezone and daylight saving."
  },
  {
    "category": "Productivity",
    "slug": "time-midpoint-calculator",
    "name": "Time Midpoint Calculator",
    "description": "Find the midpoint of two same-day clock times.",
    "fields": [
      {
        "label": "Start time",
        "value": "09:00",
        "type": "time"
      },
      {
        "label": "End time",
        "value": "11:30",
        "type": "time"
      }
    ],
    "example": "09:00 and 11:30 have a midpoint of 10:15.",
    "limitations": "Same day only; outputs seconds for half-minute midpoints."
  },
  {
    "category": "Productivity",
    "slug": "date-sequence-generator",
    "name": "Calendar Date Sequence Generator",
    "description": "Generate a sequence of ISO calendar dates with a fixed step in days.",
    "fields": [
      {
        "label": "Start date",
        "value": "2026-12-24",
        "type": "date"
      },
      {
        "label": "Number of dates",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Day step",
        "value": "7",
        "type": "number"
      }
    ],
    "example": "Generate four weekly dates across a year boundary.",
    "limitations": "Calendar dates only; 1,000 entries maximum."
  },
  {
    "category": "Design",
    "slug": "css-box-sizing-generator",
    "name": "CSS Box Sizing Generator",
    "description": "Generate width and padding styles with selectable border-box or content-box sizing.",
    "fields": [
      {
        "label": "Width (px)",
        "value": "300",
        "type": "number"
      },
      {
        "label": "Padding (px)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Border width (px)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Sizing mode",
        "value": "border-box",
        "type": "select",
        "options": [
          "border-box",
          "content-box"
        ]
      }
    ],
    "example": "Border-box keeps a 300px declared width including padding and borders.",
    "limitations": "Assumes no other layout constraints."
  },
  {
    "category": "Design",
    "slug": "css-scroll-snap-generator",
    "name": "CSS Scroll Snap Generator",
    "description": "Generate container and item styles for a scroll-snap layout.",
    "fields": [
      {
        "label": "Axis",
        "value": "x",
        "type": "select",
        "options": [
          "x",
          "y"
        ]
      },
      {
        "label": "Strictness",
        "value": "mandatory",
        "type": "select",
        "options": [
          "mandatory",
          "proximity"
        ]
      },
      {
        "label": "Alignment",
        "value": "start",
        "type": "select",
        "options": [
          "start",
          "center",
          "end"
        ]
      }
    ],
    "example": "Create horizontal mandatory snapping to each item's start.",
    "limitations": "Items must overflow the container; layout and sizing are separate."
  },
  {
    "category": "Design",
    "slug": "css-line-clamp-generator",
    "name": "CSS Multi-Line Clamp Generator",
    "description": "Generate CSS for truncating overflowing text after a specified number of lines.",
    "fields": [
      {
        "label": "Maximum lines",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "Clamp a card description to three lines.",
    "limitations": "Requires a suitable block layout; make full content available where necessary."
  },
  {
    "category": "Design",
    "slug": "css-list-marker-generator",
    "name": "CSS List Marker Generator",
    "description": "Generate list-style and indentation CSS for simple HTML lists.",
    "fields": [
      {
        "label": "Style",
        "value": "square",
        "type": "select",
        "options": [
          "disc",
          "circle",
          "square",
          "decimal",
          "lower-alpha",
          "upper-roman",
          "none"
        ]
      },
      {
        "label": "Marker position",
        "value": "outside",
        "type": "select",
        "options": [
          "outside",
          "inside"
        ]
      },
      {
        "label": "Inline start padding (rem)",
        "value": "1.5",
        "type": "number"
      }
    ],
    "example": "Square bullets outside a list with 1.5rem padding.",
    "limitations": "Use semantic HTML list elements."
  },
  {
    "category": "Design",
    "slug": "css-text-decoration-generator",
    "name": "CSS Text Decoration Generator",
    "description": "Build text-decoration declarations with line, style, thickness and color.",
    "fields": [
      {
        "label": "Decoration",
        "value": "underline",
        "type": "select",
        "options": [
          "underline",
          "overline",
          "line-through"
        ]
      },
      {
        "label": "Style",
        "value": "dotted",
        "type": "select",
        "options": [
          "solid",
          "double",
          "dotted",
          "dashed",
          "wavy"
        ]
      },
      {
        "label": "Thickness (px)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Color",
        "value": "#334455",
        "type": "color"
      }
    ],
    "example": "Generate a dotted two-pixel underline.",
    "limitations": "Visual styling only; keep links identifiable."
  },
  {
    "category": "Design",
    "slug": "css-column-layout-generator",
    "name": "CSS Multi-Column Layout Generator",
    "description": "Generate a multi-column text layout with column count and gap.",
    "fields": [
      {
        "label": "Column count",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Gap (px)",
        "value": "24",
        "type": "number"
      },
      {
        "label": "Rule width (px)",
        "value": "1",
        "type": "number"
      },
      {
        "label": "Rule color",
        "value": "#cccccc",
        "type": "color"
      }
    ],
    "example": "Create three balanced text columns.",
    "limitations": "Reading order flows through columns; add responsive rules as needed."
  },
  {
    "category": "Design",
    "slug": "css-logical-spacing-generator",
    "name": "CSS Logical Margin and Padding Generator",
    "description": "Create writing-mode-aware block and inline spacing declarations.",
    "fields": [
      {
        "label": "Block margin (px)",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Inline margin (px)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Block padding (px)",
        "value": "8",
        "type": "number"
      },
      {
        "label": "Inline padding (px)",
        "value": "16",
        "type": "number"
      }
    ],
    "example": "Use inline spacing that adapts to right-to-left layouts.",
    "limitations": "Does not override other specificity or box-sizing rules."
  },
  {
    "category": "Design",
    "slug": "css-filter-generator",
    "name": "CSS Image Filter Generator",
    "description": "Create a CSS filter chain using brightness, contrast, saturation and blur.",
    "fields": [
      {
        "label": "Brightness (%)",
        "value": "110",
        "type": "number"
      },
      {
        "label": "Contrast (%)",
        "value": "120",
        "type": "number"
      },
      {
        "label": "Saturation (%)",
        "value": "90",
        "type": "number"
      },
      {
        "label": "Blur (px)",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "Combine four visual filter operations.",
    "limitations": "CSS filter code only; filter order affects appearance."
  },
  {
    "category": "Design",
    "slug": "css-clip-path-polygon-generator",
    "name": "CSS Polygon Clip Path Generator",
    "description": "Convert percentage coordinate pairs into a CSS polygon clip-path.",
    "fields": [
      {
        "label": "Vertices, one x,y pair per line",
        "value": "50,0\n100,100\n0,100",
        "type": "textarea"
      }
    ],
    "example": "Three vertices create a triangular clipping region.",
    "limitations": "Clips rendering, not the underlying layout box."
  },
  {
    "category": "Design",
    "slug": "css-focus-ring-generator",
    "name": "CSS Focus Ring Generator",
    "description": "Build a visible keyboard-focus outline with offset.",
    "fields": [
      {
        "label": "Selector",
        "value": ".button",
        "type": "text"
      },
      {
        "label": "Outline width (px)",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Offset (px)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Color",
        "value": "#2255dd",
        "type": "color"
      }
    ],
    "example": "Add a visible three-pixel keyboard focus indicator.",
    "limitations": "Check actual contrast against the page background; simple selectors only."
  },
  {
    "category": "Design",
    "slug": "css-container-query-generator",
    "name": "CSS Container Query Generator",
    "description": "Create an inline-size container and a sample minimum-width query.",
    "fields": [
      {
        "label": "Container class",
        "value": "card-container",
        "type": "text"
      },
      {
        "label": "Child class",
        "value": "card",
        "type": "text"
      },
      {
        "label": "Minimum width (px)",
        "value": "480",
        "type": "number"
      },
      {
        "label": "Gap (px)",
        "value": "16",
        "type": "number"
      }
    ],
    "example": "Apply grid styles when the enclosing container reaches 480px.",
    "limitations": "The child must be inside a size-query container; uses modern CSS."
  },
  {
    "category": "Network",
    "slug": "ipv4-cidr-contains-address",
    "name": "IPv4 CIDR Membership Checker",
    "description": "Test whether an IPv4 address belongs to a specified CIDR block.",
    "fields": [
      {
        "label": "IPv4 address",
        "value": "192.168.1.42",
        "type": "text"
      },
      {
        "label": "CIDR block",
        "value": "192.168.1.0/24",
        "type": "text"
      }
    ],
    "example": "192.168.1.42 belongs to 192.168.1.0/24.",
    "limitations": "IPv4 only; host bits of the CIDR address are normalized."
  },
  {
    "category": "Network",
    "slug": "ipv4-cidr-overlap-checker",
    "name": "IPv4 CIDR Overlap Checker",
    "description": "Determine whether two IPv4 CIDR ranges have any addresses in common.",
    "fields": [
      {
        "label": "CIDR A",
        "value": "10.0.0.0/16",
        "type": "text"
      },
      {
        "label": "CIDR B",
        "value": "10.0.42.0/24",
        "type": "text"
      }
    ],
    "example": "10.0.42.0/24 is contained in 10.0.0.0/16.",
    "limitations": "IPv4 only; does not assess network routing or security."
  },
  {
    "category": "Network",
    "slug": "ipv4-wildcard-mask-converter",
    "name": "IPv4 Wildcard Mask Converter",
    "description": "Generate the bitwise inverse of an IPv4 netmask.",
    "fields": [
      {
        "label": "Subnet mask",
        "value": "255.255.255.0",
        "type": "text"
      }
    ],
    "example": "255.255.255.0 becomes 0.0.0.255.",
    "limitations": "Contiguous netmasks only."
  },
  {
    "category": "Network",
    "slug": "ipv4-private-address-classifier",
    "name": "IPv4 Private Address Classifier",
    "description": "Identify whether an IPv4 address belongs to one of the RFC 1918 private-use ranges.",
    "fields": [
      {
        "label": "IPv4 address",
        "value": "172.16.2.10",
        "type": "text"
      }
    ],
    "example": "172.16.2.10 is within 172.16.0.0/12.",
    "limitations": "Non-private does not imply publicly routable; other reserved ranges exist."
  },
  {
    "category": "Network",
    "slug": "mac-address-to-eui64",
    "name": "MAC to Modified EUI-64 Converter",
    "description": "Convert a 48-bit MAC address to a modified EUI-64 interface identifier.",
    "fields": [
      {
        "label": "MAC address",
        "value": "00:1A:2B:3C:4D:5E",
        "type": "text"
      }
    ],
    "example": "Insert FF:FE and flip the U/L bit.",
    "limitations": "Produces an identifier, not a complete IPv6 address. Avoid exposing stable hardware identifiers unnecessarily."
  },
  {
    "category": "Design",
    "slug": "hex-color-complement",
    "name": "Color Wheel Complement Calculator",
    "description": "Find the HSL opposite-hue color for a six-digit HEX color.",
    "fields": [
      {
        "label": "HEX color",
        "value": "#ff0000",
        "type": "color"
      }
    ],
    "example": "Red's opposite hue is cyan.",
    "limitations": "HSL hue rotation by 180°, preserving saturation and lightness; gray remains unchanged."
  },
  {
    "category": "Design",
    "slug": "hex-color-relative-luminance",
    "name": "Color Relative Luminance Calculator",
    "description": "Calculate sRGB relative luminance for a six-digit HEX color.",
    "fields": [
      {
        "label": "HEX color",
        "value": "#808080",
        "type": "color"
      }
    ],
    "example": "Mid-gray #808080 has relative luminance about 0.216.",
    "limitations": "sRGB colors only; contrast needs two colors."
  },
  {
    "category": "Design",
    "slug": "hex-color-shade-scale",
    "name": "HEX Color Shade Scale Generator",
    "description": "Create a numeric scale of RGB shades by blending a color toward black.",
    "fields": [
      {
        "label": "Base color",
        "value": "#6699cc",
        "type": "color"
      },
      {
        "label": "Number of shades",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "Five linear RGB shades from the base to black.",
    "limitations": "Not perceptually uniform; manually test contrast."
  },
  {
    "category": "Design",
    "slug": "hex-color-tint-scale",
    "name": "HEX Color Tint Scale Generator",
    "description": "Create a numeric scale of RGB tints by blending a color toward white.",
    "fields": [
      {
        "label": "Base color",
        "value": "#0000ff",
        "type": "color"
      },
      {
        "label": "Number of tints",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "Blend blue halfway to white for #8080ff.",
    "limitations": "Not perceptually uniform; manually test contrast."
  },
  {
    "category": "Design",
    "slug": "css-color-to-rgb-percentages",
    "name": "HEX to RGB Percentage Converter",
    "description": "Convert hexadecimal color channels to their equivalent CSS percentage values.",
    "fields": [
      {
        "label": "HEX color",
        "value": "#ff8000",
        "type": "color"
      }
    ],
    "example": "Orange #ff8000 has red 100%, green about 50.2% and blue 0%.",
    "limitations": "Six-digit sRGB HEX only."
  }
];
const num=(s:string)=>{if(!s.trim()||!Number.isFinite(Number(s)))throw Error('Enter a finite number.');return Number(s)};
const nonneg=(s:string)=>{const n=num(s);if(n<0)throw Error('Enter a nonnegative number.');return n};
const pos=(s:string)=>{const n=num(s);if(n<=0)throw Error('Enter a positive number.');return n};
const int=(s:string,min:number,max:number)=>{const n=num(s);if(!Number.isSafeInteger(n)||n<min||n>max)throw Error('Enter an integer in the supported range.');return n};
const fmt=(n:number)=>{if(!Number.isFinite(n))throw Error('Result outside supported range.');return String(Number(n.toPrecision(12)))};
const money=(n:number)=>{if(!Number.isFinite(n))throw Error('Result outside supported range.');return n.toFixed(2)};
const nums=(s:string)=>{const a=s.trim().split(/[\s,]+/);if(a.length>10000)throw Error('Maximum 10,000 values.');return a.map(num)};
const lines=(s:string)=>s.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
const date=(s:string)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error('Use YYYY-MM-DD.');const d=new Date(s+'T00:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==s)throw Error('Invalid date.');return d.getTime()};
const clock=(s:string)=>{if(!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s))throw Error('Use 24-hour HH:MM.');const [h,m]=s.split(':').map(Number);return h*60+m};
const csvCell=(s:string)=>'"'+(/^[=+\-@\t\r]/.test(s)?"'"+s:s).replace(/"/g,'""')+'"';
const rgb=(s:string)=>{if(!/^#[0-9a-f]{6}$/i.test(s))throw Error('Use a six-digit hex color.');return s};

function parseCsv(source:string):string[][]{const text=source.replace(/^\uFEFF/,'');const out:string[][]=[];let row:string[]=[],cell='',quoted=false,closed=false;for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else{quoted=false;closed=true}}else cell+=c;continue}if(c===','){row.push(cell);cell='';closed=false;continue}if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);out.push(row);row=[];cell='';closed=false;continue}if(closed)throw Error('Unexpected content after quoted field.');if(c==='"'){if(cell)throw Error('Unexpected quote in CSV.');quoted=true}else cell+=c}if(quoted)throw Error('Unclosed quoted field.');if(row.length||cell||closed)out.push([...row,cell]);return out}

const mean=(a:number[])=>a.reduce((s,x)=>s+x,0)/a.length;
const own=(a:object,k:string)=>Object.prototype.hasOwnProperty.call(a,k);
function pointer(a:unknown,p:string):unknown{if(!p)return a;if(!p.startsWith('/')||/~(?:[^01]|$)/.test(p))throw Error('Use a valid JSON Pointer.');let x:any=a;for(const token of p.slice(1).split('/')){const k=token.replace(/~1/g,'/').replace(/~0/g,'~');if(x===null||typeof x!=='object'||!own(x,k)||Array.isArray(x)&&! /^(0|[1-9]\d*)$/.test(k))throw Error('Path not found.');x=x[k]}return x}
function stable(a:any,d=0):string{if(d>100)throw Error('Nesting limit exceeded.');if(a===null||typeof a!=='object')return JSON.stringify(a);if(Array.isArray(a))return '['+a.map(x=>stable(x,d+1)).join(',')+']';return '{'+Object.keys(a).sort().map(k=>JSON.stringify(k)+':'+stable(a[k],d+1)).join(',')+'}'}
function table(s:string){const a=parseCsv(s);if(!a.length||a[0].some(x=>!x.trim())||new Set(a[0]).size!==a[0].length||a.some(x=>x.length!==a[0].length))throw Error('Enter a rectangular CSV with unique nonblank headers.');return a}
const exportCsv=(a:string[][])=>a.map(r=>r.map(csvCell).join(',')).join('\r\n');
const html=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
const hex=(s:string)=>{if(!/^#[0-9a-f]{6}$/i.test(s))throw Error('Use a six-digit HEX color.');return s.toLowerCase()};
const ident=(s:string)=>{if(!/^[a-zA-Z_][\w-]*$/.test(s))throw Error('Use a simple CSS class name without a dot.');return s};
const ip=(s:string)=>{const a=s.trim().split('.');if(a.length!==4||a.some(x=>! /^(?:0|[1-9]\d{0,2})$/.test(x)||Number(x)>255))throw Error('Enter valid IPv4 octets.');return a.reduce((n,x)=>n*256+Number(x),0)};

export function runWorkflow(slug:string,v:string[]):string{switch(slug){
case "triangular-number-calculator":{const n=int(v[0],0,10000000);return String(n*(n+1)/2);}
case "sum-of-squares-calculator":{const n=int(v[0],0,100000);return String(n*(n+1)*(2*n+1)/6);}
case "sum-of-cubes-calculator":{const n=int(v[0],0,100000);const k=BigInt(n)*(BigInt(n)+BigInt(1))/BigInt(2);return String(k*k);}
case "digital-root-calculator":{const s=v[0].trim();if(!/^\d{1,10000}$/.test(s))throw Error('Enter digits only.');let n=[...s].reduce((a,b)=>a+Number(b),0);while(n>9)n=[...String(n)].reduce((a,b)=>a+Number(b),0);return String(n);}
case "number-parity-checker":{const s=v[0].trim();if(!/^-?\d{1,10000}$/.test(s))throw Error('Enter an integer.');return BigInt(s)%BigInt(2)===BigInt(0)?'Even':'Odd';}
case "perfect-cube-checker":{const n=int(v[0],-1e15,1e15),r=Math.round(Math.cbrt(n));return r*r*r===n?'Perfect cube: '+r:'Not a perfect cube';}
case "power-of-two-checker":{const s=v[0].trim();if(!/^\d{1,1000}$/.test(s))throw Error('Enter positive integer digits.');const n=BigInt(s);return n>BigInt(0)&&(n&(n-BigInt(1)))===BigInt(0)?'Power of two: 2^'+(n.toString(2).length-1):'Not a power of two';}
case "manhattan-distance-calculator":{const a=nums(v[0]),b=nums(v[1]);if(a.length!==b.length)throw Error('Vectors must have equal lengths.');return fmt(a.reduce((s,x,i)=>s+Math.abs(x-b[i]),0));}
case "cosine-similarity-calculator":{const a=nums(v[0]),b=nums(v[1]);if(a.length!==b.length)throw Error('Vectors must have equal lengths.');const x=Math.hypot(...a),y=Math.hypot(...b);if(!x||!y)throw Error('Vectors must be nonzero.');return fmt(Math.max(-1,Math.min(1,a.reduce((s,n,i)=>s+n/x*(b[i]/y),0))));}
case "covariance-calculator":{const a=nums(v[0]),b=nums(v[1]),sample=v[2]==='Sample';if(a.length!==b.length||a.length<(sample?2:1))throw Error('Enter paired observations.');const x=mean(a),y=mean(b);return fmt(a.reduce((s,n,i)=>s+(n-x)*(b[i]-y),0)/(a.length-(sample?1:0)));}
case "mean-squared-error-calculator":{const a=nums(v[0]),b=nums(v[1]);if(a.length!==b.length)throw Error('Series lengths must match.');return fmt(mean(a.map((x,i)=>(x-b[i])**2)));}
case "mean-absolute-error-calculator":{const a=nums(v[0]),b=nums(v[1]);if(a.length!==b.length)throw Error('Series lengths must match.');return fmt(mean(a.map((x,i)=>Math.abs(x-b[i]))));}
case "min-max-normalization-calculator":{const a=nums(v[0]),lo=Math.min(...a),hi=Math.max(...a);if(lo===hi)throw Error('At least two distinct values required.');return a.map(x=>fmt((x-lo)/(hi-lo))).join(', ');}
case "moving-average-calculator":{const a=nums(v[0]),w=int(v[1],1,a.length),out=[];let s=0;for(let i=0;i<a.length;i++){s+=a[i];if(i>=w)s-=a[i-w];if(i>=w-1)out.push(fmt(s/w))}return out.join(', ');}
case "cumulative-sum-calculator":{let s=0;return nums(v[0]).map(n=>fmt(s+=n)).join(', ');}
case "triangle-angle-calculator":{const a=pos(v[0]),b=pos(v[1]);if(a+b>=180)throw Error('The sum must be less than 180°.');return fmt(180-a-b)+'°';}
case "triangle-perimeter-calculator":{const a=[pos(v[0]),pos(v[1]),pos(v[2])].sort((a,b)=>a-b);if(a[0]+a[1]<=a[2])throw Error('Triangle inequality not satisfied.');return fmt(a.reduce((s,n)=>s+n,0));}
case "arc-length-calculator":{const r=pos(v[0]),a=num(v[1]);if(a<0||a>360)throw Error('Angle must be 0–360°.');return fmt(r*a*Math.PI/180);}
case "circle-chord-length-calculator":{const r=pos(v[0]),a=num(v[1]);if(a<0||a>360)throw Error('Angle must be 0–360°.');return a===360?'0':fmt(2*r*Math.sin(a*Math.PI/360));}
case "circular-segment-area-calculator":{const r=pos(v[0]),a=num(v[1]);if(a<0||a>360)throw Error('Angle must be 0–360°.');const t=a*Math.PI/180;return fmt(r*r*(t-Math.sin(t))/2);}
case "cone-slant-height-calculator":{return fmt(Math.hypot(pos(v[0]),pos(v[1])));}
case "cone-frustum-volume-calculator":{const a=nonneg(v[0]),b=nonneg(v[1]),h=pos(v[2]);if(!a&&!b)throw Error('A radius must be positive.');return fmt(Math.PI*h*(a*a+a*b+b*b)/3);}
case "torus-volume-calculator":{const r=pos(v[0]),t=pos(v[1]);if(t>=r)throw Error('Tube radius must be smaller than major radius.');return fmt(2*Math.PI**2*r*t*t);}
case "ellipsoid-volume-calculator":{return fmt(4*Math.PI*pos(v[0])*pos(v[1])*pos(v[2])/3);}
case "right-triangle-trigonometry":{const a=num(v[0]);if(a<=0||a>=90)throw Error('Enter an acute angle.');const t=a*Math.PI/180;return 'Sin: '+fmt(Math.sin(t))+'\nCos: '+fmt(Math.cos(t))+'\nTan: '+fmt(Math.tan(t));}
case "degrees-minutes-seconds-converter":{const x=num(v[0]);if(Math.abs(x)>360)throw Error('Use −360 to 360 degrees.');let t=Math.round(Math.abs(x)*3600*1000)/1000;const d=Math.floor(t/3600);t-=d*3600;const m=Math.floor(t/60),s=t-m*60;return (x<0?'-':'')+d+'° '+m+'′ '+fmt(s)+'″';}
case "kinetic-energy-calculator":{return fmt(.5*nonneg(v[0])*nonneg(v[1])**2)+' J';}
case "gravitational-potential-energy-calculator":{return fmt(nonneg(v[0])*num(v[1])*pos(v[2]))+' J';}
case "momentum-calculator":{return fmt(nonneg(v[0])*num(v[1]))+' kg·m/s';}
case "ohms-law-voltage-calculator":{const a=nonneg(v[1]),b=nonneg(v[2]);if(v[0]==='Voltage')return fmt(a*b)+' V (first value A, second Ω)';if(!b)throw Error('Divisor must be positive.');return v[0]==='Current'?fmt(a/b)+' A (first value V, second Ω)':fmt(a/b)+' Ω (first value V, second A)';}
case "resistors-in-series-calculator":{const a=nums(v[0]);if(a.some(x=>x<0))throw Error('Resistance cannot be negative.');return fmt(a.reduce((s,x)=>s+x,0))+' Ω';}
case "resistors-in-parallel-calculator":{const a=nums(v[0]);if(a.some(x=>x<=0))throw Error('Use strictly positive resistances.');return fmt(1/a.reduce((s,x)=>s+1/x,0))+' Ω';}
case "wave-speed-calculator":{return fmt(pos(v[0])*pos(v[1]))+' m/s';}
case "frequency-period-calculator":{return fmt(1/pos(v[1]))+(v[0]==='Frequency (Hz)'?' s':' Hz');}
case "spring-force-calculator":{return fmt(-pos(v[0])*num(v[1]))+' N';}
case "ideal-gas-volume-calculator":{return fmt(nonneg(v[0])*8.314462618*pos(v[1])/pos(v[2]))+' m³';}
case "solution-dilution-calculator":{const c=pos(v[0]),t=nonneg(v[1]),f=pos(v[2]);if(t>c)throw Error('Target exceeds stock concentration.');return 'Stock volume: '+fmt(t*f/c)+'\nDiluent volume: '+fmt(f-t*f/c);}
case "json-array-pluck-nested-property":{const a=JSON.parse(v[0]);if(!Array.isArray(a))throw Error('Enter a JSON array.');return JSON.stringify(a.map(x=>pointer(x,v[1])),null,2);}
case "json-array-group-by-property":{const a=JSON.parse(v[0]);if(!Array.isArray(a))throw Error('Enter an array.');const m=new Map<string,unknown[]>();for(const x of a){if(!x||typeof x!=='object'||!own(x,v[1]))throw Error('Property required on every item.');const k=x[v[1]];if(k!==null&&typeof k==='object')throw Error('Group by scalar values only.');const id=JSON.stringify(k);if(!m.has(id))m.set(id,[]);m.get(id)!.push(x)}return JSON.stringify([...m].map(([k,items])=>({key:JSON.parse(k),items})),null,2);}
case "json-array-sum-property":{const a=JSON.parse(v[0]);if(!Array.isArray(a)||a.some(x=>!x||!own(x,v[1])||typeof x[v[1]]!=='number'||!Number.isFinite(x[v[1]])))throw Error('Every item must contain a finite number.');return fmt(a.reduce((s,x)=>s+x[v[1]],0));}
case "json-array-select-properties":{const a=JSON.parse(v[0]),keys=lines(v[1]);if(!Array.isArray(a)||!keys.length||a.some(x=>!x||typeof x!=='object'||Array.isArray(x)))throw Error('Enter an object array and key names.');return JSON.stringify(a.map(x=>Object.fromEntries(keys.filter(k=>own(x,k)).map(k=>[k,x[k]]))),null,2);}
case "json-object-remove-property":{const a=JSON.parse(v[0]),keys=new Set(lines(v[1]));if(!a||typeof a!=='object'||Array.isArray(a))throw Error('Enter an object.');return JSON.stringify(Object.fromEntries(Object.entries(a).filter(([k])=>!keys.has(k))),null,2);}
case "json-object-rename-key":{const a=JSON.parse(v[0]);if(!a||typeof a!=='object'||Array.isArray(a)||!own(a,v[1])||own(a,v[2])&&v[1]!==v[2])throw Error('Use an existing key and a unique target.');return JSON.stringify(Object.fromEntries(Object.entries(a).map(([k,x])=>[k===v[1]?v[2]:k,x])),null,2);}
case "json-structural-comparison":{return stable(JSON.parse(v[0]))===stable(JSON.parse(v[1]))?'Equivalent JSON values':'Different JSON values';}
case "json-pointer-path-generator":{const a=JSON.parse(v[0]),out:string[]=[];function walk(x:unknown,p:string,d:number){if(d>100||out.length>=10000)throw Error('Document nesting or path limit exceeded.');if(x!==null&&typeof x==='object'&&Object.keys(x).length)for(const [k,y] of Object.entries(x))walk(y,p+'/'+k.replace(/~/g,'~0').replace(/\//g,'~1'),d+1);else out.push(p||'(root)')}walk(a,'',0);return out.join('\n');}
case "csv-remove-columns":{const a=table(v[0]),keys=lines(v[1]);if(keys.some(k=>!a[0].includes(k)))throw Error('Header not found.');const ix=a[0].map((k,i)=>keys.includes(k)?-1:i).filter(i=>i>=0);if(!ix.length)throw Error('Keep at least one column.');return exportCsv(a.map(r=>ix.map(i=>r[i])));}
case "csv-rename-column":{const a=table(v[0]),i=a[0].indexOf(v[1]);if(i<0||!v[2].trim()||a[0].includes(v[2])&&v[1]!==v[2])throw Error('Choose an existing header and a unique target.');a[0][i]=v[2];return exportCsv(a);}
case "csv-reorder-columns":{const a=table(v[0]),k=lines(v[1]);if(k.length!==a[0].length||new Set(k).size!==k.length||k.some(x=>!a[0].includes(x)))throw Error('Specify each header once.');const ix=k.map(x=>a[0].indexOf(x));return exportCsv(a.map(r=>ix.map(i=>r[i])));}
case "csv-column-total":{const a=table(v[0]),i=a[0].indexOf(v[1]);if(i<0||a.length<2)throw Error('Select a header with data.');return fmt(a.slice(1).reduce((s,r)=>s+num(r[i]),0));}
case "csv-column-unique-values":{const a=table(v[0]),i=a[0].indexOf(v[1]);if(i<0)throw Error('Header not found.');return JSON.stringify([...new Set(a.slice(1).map(r=>r[i]))],null,2);}
case "csv-column-frequency-counter":{const a=table(v[0]),i=a[0].indexOf(v[1]);if(i<0)throw Error('Header not found.');const m=new Map<string,number>();for(const r of a.slice(1))m.set(r[i],(m.get(r[i])||0)+1);return JSON.stringify([...m].map(([value,count])=>({value,count})),null,2);}
case "csv-append-constant-column":{const a=table(v[0]);if(!v[1].trim()||a[0].includes(v[1]))throw Error('Enter a new header.');return exportCsv([[...a[0],v[1]],...a.slice(1).map(r=>[...r,v[2]])]);}
case "csv-header-validator":{const a=parseCsv(v[0]);if(!a.length)throw Error('CSV is empty.');const dup=[...new Set(a[0].filter((k,i)=>a[0].indexOf(k)!==i))],blank=a[0].filter(k=>!k.trim()).length,bad=a.slice(1).flatMap((r,i)=>r.length===a[0].length?[]:[i+2]);return 'Columns: '+a[0].length+'\nData rows: '+(a.length-1)+'\nDuplicate headers: '+(dup.join(', ')||'None')+'\nBlank headers: '+blank+'\nUnequal-width record numbers: '+(bad.join(', ')||'None');}
case "csv-sample-records":{const a=table(v[0]),n=int(v[1],1,100000),r=a.slice(1);return exportCsv([a[0],...(v[2]==='First'?r.slice(0,n):r.slice(-n))]);}
case "sql-in-list-generator":{const a=lines(v[0]);if(!a.length)throw Error('Enter values.');return '('+a.map(x=>"'"+x.replace(/'/g,"''")+"'").join(', ')+')';}
case "sql-placeholder-list-generator":{const n=int(v[0],1,1000);return '('+Array.from({length:n},(_,i)=>v[1]==='PostgreSQL'?'$'+(i+1):'?').join(', ')+')';}
case "regex-literal-escape":{return v[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
case "javascript-string-literal-generator":{return JSON.stringify(v[0]).replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');}
case "html-table-generator-from-csv":{const a=table(v[0]);return '<table>\n  <thead><tr>'+a[0].map(x=>'<th scope="col">'+html(x)+'</th>').join('')+'</tr></thead>\n  <tbody>\n'+a.slice(1).map(r=>'    <tr>'+r.map(x=>'<td>'+html(x)+'</td>').join('')+'</tr>').join('\n')+'\n  </tbody>\n</table>';}
case "html-unordered-list-generator":{const a=lines(v[0]),tag=v[1]==='Ordered'?'ol':'ul';if(!a.length)throw Error('Enter list items.');return '<'+tag+'>\n'+a.map(x=>'  <li>'+html(x)+'</li>').join('\n')+'\n</'+tag+'>';}
case "mime-type-by-extension":{const x=v[0].trim().toLowerCase().split('.').pop()||'',m:Record<string,string>={pdf:'application/pdf',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',svg:'image/svg+xml',gif:'image/gif',avif:'image/avif',ico:'image/x-icon',json:'application/json',xml:'application/xml',csv:'text/csv',txt:'text/plain',html:'text/html',htm:'text/html',css:'text/css',js:'text/javascript',mjs:'text/javascript',zip:'application/zip',gz:'application/gzip',mp3:'audio/mpeg',wav:'audio/wav',mp4:'video/mp4',webm:'video/webm',woff2:'font/woff2',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',xlsx:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'};return m[x]||'Unknown extension; inspect file content.';}
case "text-remove-line-numbers":{return v[0].replace(/^[ \t]*\d+[.):][ \t]+/gm,'');}
case "text-extract-between-delimiters":{const a=v[1],b=v[2],s=v[0],out=[];if(!a||!b)throw Error('Both markers are required.');let i=0;while(i<s.length){const x=s.indexOf(a,i);if(x<0)break;const y=s.indexOf(b,x+a.length);if(y<0)break;out.push(s.slice(x+a.length,y));i=y+b.length}return JSON.stringify(out,null,2);}
case "text-line-slice":{const a=v[0].split(/\r?\n/),s=int(v[1],1,a.length),e=int(v[2],s,a.length);return a.slice(s-1,e).join('\n');}
case "text-line-number-selector":{const a=v[0].split(/\r?\n/),ix=nums(v[1]);if(ix.some(n=>!Number.isInteger(n)||n<1||n>a.length))throw Error('Line numbers must exist.');return ix.map(n=>a[n-1]).join('\n');}
case "text-line-chunk-divider":{const a=v[0].split(/\r?\n/),n=int(v[1],1,100000),out=[];for(let i=0;i<a.length;i+=n)out.push(a.slice(i,i+n).join('\n'));return out.join('\n\n');}
case "text-tab-to-spaces":{const w=int(v[1],1,16);return v[0].split(/\r?\n/).map(l=>{let col=0,s='';for(const c of l){if(c==='\t'){const n=w-col%w;s+=' '.repeat(n);col+=n}else{s+=c;col++}}return s}).join('\n');}
case "text-leading-indent-remover":{const a=v[0].split(/\r?\n/),b=a.filter(x=>x.trim());if(!b.length)return v[0];const n=Math.min(...b.map(x=>x.match(/^ */)![0].length));return a.map(x=>x.trim()?x.slice(n):'').join('\n');}
case "text-indent-lines":{const n=int(v[1],0,100);return v[0].split(/\r?\n/).map(x=>x?' '.repeat(n)+x:x).join('\n');}
case "text-longest-shortest-line":{const a=v[0].split(/\r?\n/).map((s,i)=>({line:i+1,length:[...s].length,text:s}));let lo=a[0],hi=a[0];for(const x of a){if(x.length<lo.length)lo=x;if(x.length>hi.length)hi=x}return JSON.stringify({longest:hi,shortest:lo},null,2);}
case "text-duplicate-word-finder":{const m=new Map<string,number>();for(const x of v[0].toLowerCase().match(/[\p{L}\p{N}]+/gu)||[])m.set(x,(m.get(x)||0)+1);return [...m].filter(([,n])=>n>1).sort((a,b)=>b[1]-a[1]).map(([x,n])=>x+': '+n).join('\n')||'No repeated tokens.';}
case "text-acrostic-extractor":{return lines(v[0]).map(x=>[...x][0]).join('');}
case "text-quote-each-line":{return v[0].split(/\r?\n/).map(x=>JSON.stringify(x)).join('\n');}
case "text-roman-numeral-converter":{const pairs:[[number,string],...Array<[number,string]>]=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];const make=(n:number)=>{let s='';for(const [k,r] of pairs)while(n>=k){s+=r;n-=k}return s};if(v[0]==='Number to Roman')return make(int(v[1],1,3999));const s=v[1].trim().toUpperCase();let n=0,i=0;for(const [k,r] of pairs)while(s.startsWith(r,i)){i+=r.length;n+=k}if(n<1||n>3999||make(n)!==s)throw Error('Invalid canonical numeral.');return String(n);}
case "net-revenue-calculator":{return money(nonneg(v[0])-nonneg(v[1])-nonneg(v[2])-nonneg(v[3]));}
case "operating-margin-calculator":{return fmt(num(v[0])/pos(v[1])*100)+'%';}
case "gross-pay-overtime-calculator":{return money(nonneg(v[0])*(nonneg(v[1])+nonneg(v[2])*pos(v[3])));}
case "order-fulfillment-rate":{const a=int(v[0],1,1e12);return fmt(int(v[1],0,a)/a*100)+'%';}
case "order-defect-rate-calculator":{const a=int(v[0],1,1e12);return fmt(int(v[1],0,a)/a*100)+'%';}
case "on-time-delivery-rate":{const a=int(v[0],1,1e12);return fmt(int(v[1],0,a)/a*100)+'%';}
case "customer-lifetime-revenue-estimator":{return money(nonneg(v[0])*nonneg(v[1])*nonneg(v[2]));}
case "safety-stock-days-calculator":{return Math.ceil(nonneg(v[0])*nonneg(v[1]))+' units';}
case "shipping-cost-per-item":{return money(nonneg(v[0])/int(v[1],1,1e12));}
case "coupon-redemption-rate":{const a=int(v[0],1,1e12);return fmt(int(v[1],0,a)/a*100)+'%';}
case "email-delivery-rate":{const a=int(v[0],1,1e12);return fmt(int(v[1],0,a)/a*100)+'%';}
case "click-to-open-rate":{const a=int(v[0],1,1e12);return fmt(int(v[1],0,a)/a*100)+'%';}
case "calendar-weekday-occurrence":{const a=date(v[0]),b=date(v[1]);if(b<a)throw Error('End must be on or after start.');const days=(b-a)/86400000+1,target=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].indexOf(v[2]),offset=(target-new Date(a).getUTCDay()+7)%7;return String(Math.max(0,Math.floor((days-1-offset)/7)+1));}
case "weekend-days-counter":{const a=date(v[0]),b=date(v[1]);if(b<a)throw Error('End must be on or after start.');const n=(b-a)/86400000+1,day=new Date(a).getUTCDay();let x=Math.floor(n/7)*2;for(let i=0;i<n%7;i++)if([0,6].includes((day+i)%7))x++;return String(x);}
case "date-next-weekday":{const d=new Date(date(v[0])),k=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].indexOf(v[1]),n=(k-d.getUTCDay()+7)%7||7;d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
case "days-remaining-in-year":{const d=new Date(date(v[0])),e=new Date(d.getTime());e.setUTCMonth(11,31);return String((e.getTime()-d.getTime())/86400000);}
case "time-add-minutes-calculator":{const a=clock(v[0])+int(v[1],-100000000,100000000),d=Math.floor(a/1440),m=(a%1440+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')+'\nDay offset: '+d;}
case "time-midpoint-calculator":{const a=clock(v[0]),b=clock(v[1]);if(b<a)throw Error('End must be later on the same day.');const s=(a+b)*30;return [Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(x=>String(x).padStart(2,'0')).join(':');}
case "date-sequence-generator":{const d=new Date(date(v[0])),n=int(v[1],1,1000),s=int(v[2],-365,365);return Array.from({length:n},(_,i)=>{const x=new Date(d.getTime());x.setUTCDate(x.getUTCDate()+i*s);return x.toISOString().slice(0,10)}).join('\n');}
case "css-box-sizing-generator":{const w=pos(v[0]),p=nonneg(v[1]),b=nonneg(v[2]);if(v[3]==='border-box'&&w<2*(p+b))throw Error('Width too small for padding and borders.');return 'box-sizing: '+v[3]+';\nwidth: '+fmt(w)+'px;\npadding: '+fmt(p)+'px;\nborder: '+fmt(b)+'px solid currentColor;\n/* Outer width: '+fmt(v[3]==='border-box'?w:w+2*(p+b))+'px */';}
case "css-scroll-snap-generator":{const axis=v[0],p=axis==='x'?'overflow-x':'overflow-y';return '.container {\n  '+p+': auto;\n  scroll-snap-type: '+axis+' '+v[1]+';\n}\n.item {\n  scroll-snap-align: '+v[2]+';\n}';}
case "css-line-clamp-generator":{const n=int(v[0],1,100);return 'display: -webkit-box;\n-webkit-box-orient: vertical;\n-webkit-line-clamp: '+n+';\noverflow: hidden;';}
case "css-list-marker-generator":{return 'list-style-type: '+v[0]+';\nlist-style-position: '+v[1]+';\npadding-inline-start: '+fmt(nonneg(v[2]))+'rem;';}
case "css-text-decoration-generator":{return 'text-decoration-line: '+v[0]+';\ntext-decoration-style: '+v[1]+';\ntext-decoration-thickness: '+fmt(nonneg(v[2]))+'px;\ntext-decoration-color: '+hex(v[3])+';';}
case "css-column-layout-generator":{return 'column-count: '+int(v[0],1,12)+';\ncolumn-gap: '+fmt(nonneg(v[1]))+'px;\ncolumn-rule: '+fmt(nonneg(v[2]))+'px solid '+hex(v[3])+';';}
case "css-logical-spacing-generator":{return 'margin-block: '+fmt(num(v[0]))+'px;\nmargin-inline: '+fmt(num(v[1]))+'px;\npadding-block: '+fmt(nonneg(v[2]))+'px;\npadding-inline: '+fmt(nonneg(v[3]))+'px;';}
case "css-filter-generator":{return 'filter: brightness('+fmt(nonneg(v[0]))+'%) contrast('+fmt(nonneg(v[1]))+'%) saturate('+fmt(nonneg(v[2]))+'%) blur('+fmt(nonneg(v[3]))+'px);';}
case "css-clip-path-polygon-generator":{const a=lines(v[0]).map(x=>nums(x));if(a.length<3||a.length>100||a.some(x=>x.length!==2||x.some(n=>n<0||n>100)))throw Error('Enter 3–100 pairs within 0–100.');return 'clip-path: polygon('+a.map(x=>fmt(x[0])+'% '+fmt(x[1])+'%').join(', ')+');';}
case "css-focus-ring-generator":{if(!/^(?:[.#][a-zA-Z_][\w-]*|[a-zA-Z][\w-]*)$/.test(v[0]))throw Error('Use a simple class, ID or element selector.');return v[0]+':focus-visible {\n  outline: '+fmt(pos(v[1]))+'px solid '+hex(v[3])+';\n  outline-offset: '+fmt(num(v[2]))+'px;\n}';}
case "css-container-query-generator":{const a=ident(v[0]),b=ident(v[1]);return '.'+a+' {\n  container-type: inline-size;\n}\n@container (min-width: '+fmt(pos(v[2]))+'px) {\n  .'+b+' {\n    display: grid;\n    gap: '+fmt(nonneg(v[3]))+'px;\n  }\n}';}
case "ipv4-cidr-contains-address":{const a=ip(v[0]),[s,p]=v[1].split('/');if(!p||v[1].split('/').length!==2)throw Error('Use IPv4/prefix.');const n=int(p,0,32),b=ip(s),m=n===0?0:(0xffffffff<<(32-n))>>>0;return (a&m)===(b&m)?'Address is inside the CIDR block':'Address is outside the CIDR block';}
case "ipv4-cidr-overlap-checker":{const range=(s:string)=>{const [a,b]=s.split('/');if(!b||s.split('/').length!==2)throw Error('Use IPv4/prefix.');const p=int(b,0,32),n=ip(a),size=2**(32-p),lo=Math.floor(n/size)*size;return [lo,lo+size-1]};const a=range(v[0]),b=range(v[1]);return Math.max(a[0],b[0])<=Math.min(a[1],b[1])?'Ranges overlap':'Ranges do not overlap';}
case "ipv4-wildcard-mask-converter":{const n=ip(v[0]),inv=(~n)>>>0;if((inv&(inv+1))!==0)throw Error('Use a contiguous IPv4 mask.');return [24,16,8,0].map(s=>(inv>>>s)&255).join('.');}
case "ipv4-private-address-classifier":{const n=ip(v[0]),a=n>>>24,b=(n>>>16)&255;return a===10||a===172&&b>=16&&b<=31||a===192&&b===168?'RFC 1918 private-use address':'Not an RFC 1918 private-use address';}
case "mac-address-to-eui64":{if(!/^(?:[\da-fA-F]{2}:){5}[\da-fA-F]{2}$/.test(v[0]))throw Error('Enter six colon-separated hexadecimal octets.');const a=v[0].split(':').map(x=>parseInt(x,16));a[0]^=2;a.splice(3,0,255,254);return Array.from({length:4},(_,i)=>a.slice(i*2,i*2+2).map(n=>n.toString(16).padStart(2,'0')).join('')).join(':');}
case "hex-color-complement":{const c=hex(v[0]),a=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),lo=Math.min(...a),hi=Math.max(...a);return '#'+a.map(n=>(hi+lo-n).toString(16).padStart(2,'0')).join('');}
case "hex-color-relative-luminance":{const c=hex(v[0]),a=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return fmt(a[0]*.2126+a[1]*.7152+a[2]*.0722);}
case "hex-color-shade-scale":{const c=hex(v[0]),a=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),n=int(v[1],2,20);return Array.from({length:n},(_,i)=>'#'+a.map(x=>Math.round(x*(1-i/(n-1))).toString(16).padStart(2,'0')).join('')).join('\n');}
case "hex-color-tint-scale":{const c=hex(v[0]),a=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),n=int(v[1],2,20);return Array.from({length:n},(_,i)=>'#'+a.map(x=>Math.round(x+(255-x)*i/(n-1)).toString(16).padStart(2,'0')).join('')).join('\n');}
case "css-color-to-rgb-percentages":{const c=hex(v[0]);return 'rgb('+[1,3,5].map(i=>fmt(parseInt(c.slice(i,i+2),16)/255*100)+'%').join(' ')+')';}
default:throw Error('Unknown utility.')}}
