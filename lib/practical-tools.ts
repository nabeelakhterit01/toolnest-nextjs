import {runWorkflow} from './workflow-tools';
import type {UtilityDefinition} from './utility-catalog';
export type PracticalDefinition=UtilityDefinition&{example:string;limitations:string};
export const practicalDefinitions:PracticalDefinition[]=[
  {
    "category": "Education",
    "slug": "interquartile-range-calculator",
    "name": "Interquartile Range Calculator",
    "description": "Calculate Q1, Q3 and IQR using an inclusive linear percentile method.",
    "fields": [
      {
        "label": "Numbers",
        "value": "1,2,3,4,5",
        "type": "textarea"
      }
    ],
    "example": "For 1–5, Q1=2, Q3=4, IQR=2.",
    "limitations": "Quartile conventions vary; uses inclusive linear interpolation."
  },
  {
    "category": "Education",
    "slug": "mean-absolute-deviation",
    "name": "Mean Absolute Deviation Calculator",
    "description": "Calculate mean absolute deviation around the arithmetic mean.",
    "fields": [
      {
        "label": "Numbers",
        "value": "2,4,6",
        "type": "textarea"
      }
    ],
    "example": "For 2,4,6 the average absolute deviation is 1.333…",
    "limitations": "Uses mean, not median, as center."
  },
  {
    "category": "Education",
    "slug": "root-mean-square-calculator",
    "name": "Root Mean Square Calculator",
    "description": "Calculate RMS magnitude from numeric observations.",
    "fields": [
      {
        "label": "Numbers",
        "value": "3,4",
        "type": "textarea"
      }
    ],
    "example": "RMS of 3 and 4 is about 3.5355.",
    "limitations": "Large inputs can exceed floating-point range."
  },
  {
    "category": "Education",
    "slug": "standard-error-calculator",
    "name": "Standard Error of Mean Calculator",
    "description": "Calculate standard error using sample standard deviation and sample count.",
    "fields": [
      {
        "label": "Sample standard deviation",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Sample size",
        "value": "36",
        "type": "number"
      }
    ],
    "example": "SD 12 for n=36 produces SE=2.",
    "limitations": "Assumes suitable independent sampling; this is not an uncertainty guarantee."
  },
  {
    "category": "Education",
    "slug": "binomial-probability-calculator",
    "name": "Binomial Probability Calculator",
    "description": "Calculate probability of exactly k successes in n independent trials.",
    "fields": [
      {
        "label": "Trials",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Successes",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Success probability (0–1)",
        "value": "0.5",
        "type": "number"
      }
    ],
    "example": "Exactly 3 heads in 10 fair flips has probability about 11.72%.",
    "limitations": "Independent trials with fixed probability; approximation can underflow at extremes."
  },
  {
    "category": "Education",
    "slug": "odds-to-probability-calculator",
    "name": "Odds to Probability Calculator",
    "description": "Convert odds in favor of an event into mathematical probability.",
    "fields": [
      {
        "label": "Favorable odds",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Unfavorable odds",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "Odds 3:2 correspond to 60%.",
    "limitations": "Educational probability only; does not predict actual outcomes."
  },
  {
    "category": "Education",
    "slug": "complement-probability-calculator",
    "name": "Complement Probability Calculator",
    "description": "Calculate the probability that an event does not occur from its probability.",
    "fields": [
      {
        "label": "Event probability (%)",
        "value": "35",
        "type": "number"
      }
    ],
    "example": "If an event has 35% probability, its complement is 65%.",
    "limitations": "Assumes the event and its complement exhaust all outcomes."
  },
  {
    "category": "Education",
    "slug": "independent-event-probability",
    "name": "Independent Event Joint Probability",
    "description": "Calculate the probability that two independent events both occur.",
    "fields": [
      {
        "label": "Event A probability (%)",
        "value": "50",
        "type": "number"
      },
      {
        "label": "Event B probability (%)",
        "value": "20",
        "type": "number"
      }
    ],
    "example": "Independent 50% and 20% events both occur with 10% probability.",
    "limitations": "Do not use this multiplication for dependent events."
  },
  {
    "category": "Education",
    "slug": "logarithm-base-calculator",
    "name": "Logarithm with Custom Base Calculator",
    "description": "Calculate logarithm of a positive value using a positive base other than one.",
    "fields": [
      {
        "label": "Value",
        "value": "81",
        "type": "number"
      },
      {
        "label": "Base",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "log base 3 of 81 equals 4.",
    "limitations": "Real logarithms only."
  },
  {
    "category": "Education",
    "slug": "nth-root-calculator",
    "name": "Nth Root Calculator",
    "description": "Evaluate the real nth root of a numeric value for positive integer n.",
    "fields": [
      {
        "label": "Value",
        "value": "-27",
        "type": "number"
      },
      {
        "label": "Root degree",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "Cube root of −27 is −3.",
    "limitations": "Displays real roots; not complex numbers."
  },
  {
    "category": "Education",
    "slug": "perfect-square-checker",
    "name": "Perfect Square Checker",
    "description": "Check whether a nonnegative safe integer is an exact square.",
    "fields": [
      {
        "label": "Integer",
        "value": "144",
        "type": "number"
      }
    ],
    "example": "144 equals 12².",
    "limitations": "Limited to safe JavaScript integers."
  },
  {
    "category": "Education",
    "slug": "prime-factorization-calculator",
    "name": "Prime Factorization Calculator",
    "description": "Factor a positive integer into prime factors with multiplicities.",
    "fields": [
      {
        "label": "Integer",
        "value": "360",
        "type": "number"
      }
    ],
    "example": "360 = 2^3 × 3^2 × 5.",
    "limitations": "Inputs are limited to 10^12."
  },
  {
    "category": "Education",
    "slug": "integer-divisors-calculator",
    "name": "Integer Divisors Calculator",
    "description": "List positive divisors of a supplied positive integer.",
    "fields": [
      {
        "label": "Integer",
        "value": "36",
        "type": "number"
      }
    ],
    "example": "36 has nine positive divisors.",
    "limitations": "Negative divisors are excluded."
  },
  {
    "category": "Education",
    "slug": "modulo-calculator",
    "name": "Integer Modulo Calculator",
    "description": "Find the nonnegative remainder of integer division with a positive modulus.",
    "fields": [
      {
        "label": "Integer",
        "value": "-7",
        "type": "number"
      },
      {
        "label": "Modulus",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "−7 modulo 5 equals 3.",
    "limitations": "Uses mathematically nonnegative remainder, unlike some language operators."
  },
  {
    "category": "Education",
    "slug": "fraction-to-decimal-calculator",
    "name": "Fraction to Decimal Calculator",
    "description": "Convert an integer fraction into a decimal approximation.",
    "fields": [
      {
        "label": "Numerator",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Denominator",
        "value": "8",
        "type": "number"
      }
    ],
    "example": "3/8 = 0.375.",
    "limitations": "Repeating decimals are rounded for display."
  },
  {
    "category": "Education",
    "slug": "scientific-notation-converter",
    "name": "Scientific Notation Converter",
    "description": "Convert a finite numeric value into normalized scientific notation.",
    "fields": [
      {
        "label": "Number",
        "value": "0.0000456",
        "type": "number"
      },
      {
        "label": "Significant digits",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "0.0000456 becomes 4.56e-5.",
    "limitations": "Rounds to chosen significant digits."
  },
  {
    "category": "Education",
    "slug": "significant-figures-rounder",
    "name": "Significant Figures Rounder",
    "description": "Round a number to a specified number of significant digits.",
    "fields": [
      {
        "label": "Number",
        "value": "123.456",
        "type": "number"
      },
      {
        "label": "Significant digits",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "123.456 to four significant figures is 123.5.",
    "limitations": "Floating-point rounding may affect exact midpoint cases."
  },
  {
    "category": "Education",
    "slug": "proportion-solver",
    "name": "Proportion Solver",
    "description": "Solve a/b = c/x for x using three given numbers.",
    "fields": [
      {
        "label": "a",
        "value": "3",
        "type": "number"
      },
      {
        "label": "b",
        "value": "5",
        "type": "number"
      },
      {
        "label": "c",
        "value": "12",
        "type": "number"
      }
    ],
    "example": "3/5 = 12/20.",
    "limitations": "Zeros are excluded to avoid undefined ratios."
  },
  {
    "category": "Education",
    "slug": "matrix-determinant-2x2",
    "name": "2×2 Matrix Determinant Calculator",
    "description": "Calculate determinant of a 2 by 2 matrix.",
    "fields": [
      {
        "label": "a",
        "value": "2",
        "type": "number"
      },
      {
        "label": "b",
        "value": "3",
        "type": "number"
      },
      {
        "label": "c",
        "value": "4",
        "type": "number"
      },
      {
        "label": "d",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "Matrix [[2,3],[4,5]] has determinant -2.",
    "limitations": "Uses floating-point arithmetic."
  },
  {
    "category": "Education",
    "slug": "matrix-inverse-2x2",
    "name": "2×2 Matrix Inverse Calculator",
    "description": "Compute the inverse of a nonsingular 2 by 2 matrix.",
    "fields": [
      {
        "label": "a",
        "value": "4",
        "type": "number"
      },
      {
        "label": "b",
        "value": "7",
        "type": "number"
      },
      {
        "label": "c",
        "value": "2",
        "type": "number"
      },
      {
        "label": "d",
        "value": "6",
        "type": "number"
      }
    ],
    "example": "Inverse of [[4,7],[2,6]] has first row 0.6, −0.7.",
    "limitations": "Near-singular matrices may be numerically unstable."
  },
  {
    "category": "Education",
    "slug": "dot-product-calculator",
    "name": "Vector Dot Product Calculator",
    "description": "Calculate the dot product of two numeric vectors of equal length.",
    "fields": [
      {
        "label": "Vector A",
        "value": "1,2,3",
        "type": "text"
      },
      {
        "label": "Vector B",
        "value": "4,5,6",
        "type": "text"
      }
    ],
    "example": "[1,2,3] dot [4,5,6] equals 32.",
    "limitations": "Uses ordinary Euclidean coordinates."
  },
  {
    "category": "Education",
    "slug": "cross-product-calculator",
    "name": "3D Vector Cross Product Calculator",
    "description": "Calculate the cross product of two three-dimensional vectors.",
    "fields": [
      {
        "label": "Vector A",
        "value": "1,0,0",
        "type": "text"
      },
      {
        "label": "Vector B",
        "value": "0,1,0",
        "type": "text"
      }
    ],
    "example": "Unit x crossed with unit y equals unit z.",
    "limitations": "Order matters; reversing vectors reverses sign."
  },
  {
    "category": "Education",
    "slug": "vector-magnitude-calculator",
    "name": "Vector Magnitude Calculator",
    "description": "Calculate Euclidean vector length from two or more coordinates.",
    "fields": [
      {
        "label": "Coordinates",
        "value": "3,4",
        "type": "text"
      }
    ],
    "example": "Vector (3,4) has magnitude five.",
    "limitations": "Uses Euclidean norm, not a geographic distance."
  },
  {
    "category": "Education",
    "slug": "linear-interpolation-calculator",
    "name": "Linear Interpolation Calculator",
    "description": "Estimate y at a target x using two known coordinate pairs.",
    "fields": [
      {
        "label": "x₁",
        "value": "0",
        "type": "number"
      },
      {
        "label": "y₁",
        "value": "10",
        "type": "number"
      },
      {
        "label": "x₂",
        "value": "10",
        "type": "number"
      },
      {
        "label": "y₂",
        "value": "30",
        "type": "number"
      },
      {
        "label": "Target x",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "Between (0,10) and (10,30), x=5 gives y=20.",
    "limitations": "Assumes a linear relationship between points."
  },
  {
    "category": "Education",
    "slug": "absolute-percent-error",
    "name": "Absolute Percent Error Calculator",
    "description": "Calculate absolute percent error against a nonzero reference value.",
    "fields": [
      {
        "label": "Measured value",
        "value": "98",
        "type": "number"
      },
      {
        "label": "Reference value",
        "value": "100",
        "type": "number"
      }
    ],
    "example": "Measured 98 versus reference 100 gives 2%.",
    "limitations": "Reference value must be nonzero."
  },
  {
    "category": "Construction",
    "slug": "paver-quantity-calculator",
    "name": "Paver Quantity Calculator",
    "description": "Estimate rectangular paver count from area, paver footprint, spacing and waste.",
    "fields": [
      {
        "label": "Area (m²)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Paver length (cm)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Paver width (cm)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Joint gap (cm)",
        "value": "0.5",
        "type": "number"
      },
      {
        "label": "Waste (%)",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "Use measured area and the effective paver footprint with joint spacing.",
    "limitations": "Layout and border cuts can increase requirement."
  },
  {
    "category": "Construction",
    "slug": "drywall-sheet-calculator",
    "name": "Drywall Sheet Calculator",
    "description": "Estimate number of drywall sheets from net wall area, sheet size and waste.",
    "fields": [
      {
        "label": "Net wall area (m²)",
        "value": "35",
        "type": "number"
      },
      {
        "label": "Sheet length (m)",
        "value": "2.4",
        "type": "number"
      },
      {
        "label": "Sheet width (m)",
        "value": "1.2",
        "type": "number"
      },
      {
        "label": "Waste (%)",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "35 m² with 10% waste and 2.88 m² sheets rounds to 14.",
    "limitations": "Sheet layout, openings and joints affect actual quantity."
  },
  {
    "category": "Construction",
    "slug": "deck-stain-calculator",
    "name": "Deck Stain Calculator",
    "description": "Estimate stain quantity for measured deck area, coats and manufacturer's coverage.",
    "fields": [
      {
        "label": "Deck area (m²)",
        "value": "30",
        "type": "number"
      },
      {
        "label": "Coats",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Coverage (m²/L per coat)",
        "value": "12",
        "type": "number"
      }
    ],
    "example": "30 m² twice at 12 m²/L needs five litres.",
    "limitations": "Use product-specific coverage; surface porosity changes actual coverage."
  },
  {
    "category": "Construction",
    "slug": "wall-insulation-rolls-calculator",
    "name": "Insulation Roll Coverage Calculator",
    "description": "Estimate packages from measured area, coverage per roll and extra allowance.",
    "fields": [
      {
        "label": "Net area (m²)",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Coverage per roll (m²)",
        "value": "6",
        "type": "number"
      },
      {
        "label": "Waste (%)",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "40 m² with 10% extra and 6 m² rolls requires eight rolls.",
    "limitations": "Coverage quantity only; thermal and fire performance are not evaluated."
  },
  {
    "category": "Construction",
    "slug": "rainwater-collection-volume",
    "name": "Rainwater Collection Estimate",
    "description": "Estimate harvested rain volume from rainfall depth, roof catchment and collection efficiency.",
    "fields": [
      {
        "label": "Rainfall (mm)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Catchment area (m²)",
        "value": "50",
        "type": "number"
      },
      {
        "label": "Collection efficiency (%)",
        "value": "80",
        "type": "number"
      }
    ],
    "example": "20 mm on 50 m² at 80% collection gives 800 L.",
    "limitations": "Actual collection depends on runoff, losses and system capacity; not drinking-water advice."
  },
  {
    "category": "Construction",
    "slug": "garden-bed-area",
    "name": "Garden Bed Area Calculator",
    "description": "Estimate an oval garden bed area from its full length and width.",
    "fields": [
      {
        "label": "Full length (m)",
        "value": "6",
        "type": "number"
      },
      {
        "label": "Full width (m)",
        "value": "4",
        "type": "number"
      }
    ],
    "example": "A 6 by 4 m ellipse covers about 18.85 m².",
    "limitations": "Assumes an elliptical bed."
  },
  {
    "category": "Construction",
    "slug": "garden-plant-spacing-calculator",
    "name": "Plant Spacing Grid Calculator",
    "description": "Estimate planting positions on a rectangular grid given row and plant spacing.",
    "fields": [
      {
        "label": "Bed length (m)",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Bed width (m)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Spacing along row (cm)",
        "value": "50",
        "type": "number"
      },
      {
        "label": "Spacing between rows (cm)",
        "value": "50",
        "type": "number"
      }
    ],
    "example": "5 by 2 m at 50 cm spacing gives 40 planting positions.",
    "limitations": "Simple full-spacing cells; crop requirements and edge margins can change layout."
  },
  {
    "category": "Productivity",
    "slug": "business-days-to-date-calculator",
    "name": "Add Business Days to Date",
    "description": "Advance a date by a number of Monday-to-Friday working days.",
    "fields": [
      {
        "label": "Start date",
        "value": "2026-12-24",
        "type": "date"
      },
      {
        "label": "Business days to add",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "Three weekdays after Thursday December 24 are Tuesday December 29.",
    "limitations": "Excludes weekends only; public holidays are not supplied."
  },
  {
    "category": "Productivity",
    "slug": "first-last-day-of-month",
    "name": "First and Last Day of Month",
    "description": "Find the first and last calendar date of a selected date's month.",
    "fields": [
      {
        "label": "Date",
        "value": "2026-12-24",
        "type": "date"
      }
    ],
    "example": "December 2026 spans December 1 through December 31.",
    "limitations": "Gregorian calendar dates."
  },
  {
    "category": "Productivity",
    "slug": "date-add-months-calculator",
    "name": "Add Months to Date",
    "description": "Move a date by whole calendar months, clamping the day to the destination month's last day.",
    "fields": [
      {
        "label": "Starting date",
        "value": "2024-01-31",
        "type": "date"
      },
      {
        "label": "Months to add",
        "value": "1",
        "type": "number"
      }
    ],
    "example": "January 31, 2024 plus one month becomes February 29.",
    "limitations": "Uses end-of-month clamping, not fixed day counts."
  },
  {
    "category": "Productivity",
    "slug": "weekly-schedule-hours",
    "name": "Weekly Schedule Hours Calculator",
    "description": "Sum daily hours recorded on seven lines and compare with a target.",
    "fields": [
      {
        "label": "Daily hours (one per line)",
        "value": "8\n8\n8\n8\n8\n0\n0",
        "type": "textarea"
      },
      {
        "label": "Weekly target",
        "value": "40",
        "type": "number"
      }
    ],
    "example": "Five eight-hour shifts total 40 hours.",
    "limitations": "No payroll or overtime rules are applied."
  },
  {
    "category": "Productivity",
    "slug": "time-interval-overlap-calculator",
    "name": "Time Interval Overlap Calculator",
    "description": "Calculate overlapping minutes between two same-day time intervals.",
    "fields": [
      {
        "label": "Interval A start",
        "value": "09:00",
        "type": "time"
      },
      {
        "label": "Interval A end",
        "value": "12:00",
        "type": "time"
      },
      {
        "label": "Interval B start",
        "value": "11:00",
        "type": "time"
      },
      {
        "label": "Interval B end",
        "value": "14:00",
        "type": "time"
      }
    ],
    "example": "09:00–12:00 overlaps 11:00–14:00 by 60 minutes.",
    "limitations": "Same-day intervals only, no time zone conversion."
  },
  {
    "category": "Calculator",
    "slug": "round-to-nearest-multiple",
    "name": "Round to Nearest Multiple Calculator",
    "description": "Round a value to a chosen positive numerical increment.",
    "fields": [
      {
        "label": "Number",
        "value": "47",
        "type": "number"
      },
      {
        "label": "Increment",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "47 rounds to 45 when increment is 5.",
    "limitations": "JavaScript midpoint rounding toward positive infinity is used."
  },
  {
    "category": "Calculator",
    "slug": "percentage-distribution-calculator",
    "name": "Percentage Distribution Calculator",
    "description": "Find the percent share of each value in a list of nonnegative values.",
    "fields": [
      {
        "label": "Values",
        "value": "10,20,30",
        "type": "textarea"
      }
    ],
    "example": "10, 20 and 30 make shares 16.67%, 33.33% and 50%.",
    "limitations": "Shares may not sum exactly to 100% after rounding."
  },
  {
    "category": "Calculator",
    "slug": "discount-stack-calculator",
    "name": "Sequential Discount Calculator",
    "description": "Calculate final price and effective discount from sequential percentage reductions.",
    "fields": [
      {
        "label": "Original price",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Discounts (%)",
        "value": "20,10",
        "type": "text"
      }
    ],
    "example": "20% followed by 10% gives effective discount 28%, not 30%.",
    "limitations": "Excludes taxes and fees."
  },
  {
    "category": "Calculator",
    "slug": "unit-cost-after-waste",
    "name": "Cost per Usable Unit Calculator",
    "description": "Estimate cost per usable unit after a specified loss share.",
    "fields": [
      {
        "label": "Batch cost",
        "value": "200",
        "type": "number"
      },
      {
        "label": "Purchased units",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Waste (%)",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "100 units with 10% waste gives 90 usable units.",
    "limitations": "Fractional unit estimates are possible; actual waste may differ."
  },
  {
    "category": "Calculator",
    "slug": "recipe-scaling-calculator",
    "name": "Recipe Ingredient Scaling Calculator",
    "description": "Scale an ingredient quantity from original servings to desired servings.",
    "fields": [
      {
        "label": "Original ingredient amount",
        "value": "200",
        "type": "number"
      },
      {
        "label": "Original servings",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Desired servings",
        "value": "6",
        "type": "number"
      }
    ],
    "example": "200 g for four servings becomes 300 g for six servings.",
    "limitations": "Some ingredients and cook times may not scale linearly."
  },
  {
    "category": "Calculator",
    "slug": "trip-fuel-consumption-percentage",
    "name": "Fuel Tank Percentage Calculator",
    "description": "Estimate percentage of tank capacity remaining from a measured fuel volume.",
    "fields": [
      {
        "label": "Tank capacity (L)",
        "value": "50",
        "type": "number"
      },
      {
        "label": "Remaining fuel (L)",
        "value": "20",
        "type": "number"
      }
    ],
    "example": "20 litres of a 50 litre tank is 40%.",
    "limitations": "Does not account for sensor accuracy or reserve behavior."
  },
  {
    "category": "Ecommerce",
    "slug": "average-revenue-per-customer",
    "name": "Average Revenue per Customer",
    "description": "Calculate average revenue per customer in a reporting period.",
    "fields": [
      {
        "label": "Revenue",
        "value": "5000",
        "type": "number"
      },
      {
        "label": "Customers",
        "value": "125",
        "type": "number"
      }
    ],
    "example": "5000 revenue from 125 customers means 40 per customer.",
    "limitations": "Use unique customers for the same time period."
  },
  {
    "category": "Ecommerce",
    "slug": "subscription-mrr-calculator",
    "name": "Subscription Monthly Recurring Revenue Calculator",
    "description": "Estimate recurring monthly revenue from subscribers and average monthly recurring price.",
    "fields": [
      {
        "label": "Active paying subscribers",
        "value": "150",
        "type": "number"
      },
      {
        "label": "Monthly recurring amount",
        "value": "20",
        "type": "number"
      }
    ],
    "example": "150 subscribers at 20 monthly gives MRR 3000.",
    "limitations": "Excludes one-time transactions, refunds and unrecognized revenue."
  },
  {
    "category": "Ecommerce",
    "slug": "monthly-to-annual-recurring-revenue",
    "name": "MRR to ARR Calculator",
    "description": "Annualize monthly recurring revenue with no growth assumption.",
    "fields": [
      {
        "label": "Monthly recurring revenue",
        "value": "3000",
        "type": "number"
      }
    ],
    "example": "3000 MRR annualizes to 36000 ARR.",
    "limitations": "Annualized run rate, not guaranteed future revenue."
  },
  {
    "category": "Ecommerce",
    "slug": "inventory-shrinkage-rate",
    "name": "Inventory Shrinkage Rate Calculator",
    "description": "Estimate inventory loss percentage from recorded and physical inventory counts.",
    "fields": [
      {
        "label": "Recorded inventory",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Physical inventory",
        "value": "970",
        "type": "number"
      }
    ],
    "example": "1000 recorded and 970 counted gives 3% shrinkage.",
    "limitations": "A negative result indicates a surplus against records."
  },
  {
    "category": "Ecommerce",
    "slug": "stockout-rate-calculator",
    "name": "Stockout Rate Calculator",
    "description": "Calculate percent of requested orders or items that could not be fulfilled due to unavailable stock.",
    "fields": [
      {
        "label": "Total requests",
        "value": "500",
        "type": "number"
      },
      {
        "label": "Stockout requests",
        "value": "25",
        "type": "number"
      }
    ],
    "example": "25 stockouts out of 500 requests gives 5%.",
    "limitations": "Use the same unit of analysis for both values."
  },
  {
    "category": "Ecommerce",
    "slug": "email-unsubscribe-rate",
    "name": "Email Unsubscribe Rate Calculator",
    "description": "Calculate unsubscribe percentage using delivered messages and unsubscribes.",
    "fields": [
      {
        "label": "Delivered emails",
        "value": "4000",
        "type": "number"
      },
      {
        "label": "Unsubscribes",
        "value": "20",
        "type": "number"
      }
    ],
    "example": "20 unsubscribes from 4000 deliveries equals 0.5%.",
    "limitations": "Use consistent reporting window and unique unsubscribe definition."
  },
  {
    "category": "Ecommerce",
    "slug": "average-ad-frequency",
    "name": "Average Ad Frequency Calculator",
    "description": "Calculate average advertising impressions per unique reached person.",
    "fields": [
      {
        "label": "Impressions",
        "value": "20000",
        "type": "number"
      },
      {
        "label": "Unique reach",
        "value": "5000",
        "type": "number"
      }
    ],
    "example": "20,000 impressions and 5,000 unique reach gives frequency 4.",
    "limitations": "This average does not show the distribution of exposures."
  },
  {
    "category": "Developer",
    "slug": "json-array-map-property",
    "name": "JSON Array Property Extractor",
    "description": "Extract a named own property from every object in a JSON array.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"name\":\"Ali\"},{\"name\":\"Sara\"}]",
        "type": "textarea"
      },
      {
        "label": "Property",
        "value": "name",
        "type": "text"
      }
    ],
    "example": "Extracting name produces two strings.",
    "limitations": "Top-level property only; missing values are rejected."
  },
  {
    "category": "Developer",
    "slug": "json-array-filter-property",
    "name": "JSON Array Property Filter",
    "description": "Filter JSON objects by exact primitive property equality.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"active\":true},{\"active\":false},{\"active\":true}]",
        "type": "textarea"
      },
      {
        "label": "Property",
        "value": "active",
        "type": "text"
      },
      {
        "label": "Matching JSON primitive",
        "value": "true",
        "type": "text"
      }
    ],
    "example": "Filtering active=true retains two records.",
    "limitations": "Case-sensitive exact equality; no nested query language."
  },
  {
    "category": "Developer",
    "slug": "json-object-to-key-value-lines",
    "name": "JSON Object to Key Value Lines",
    "description": "Convert top-level JSON object properties to key=value lines, serializing nested values as JSON.",
    "fields": [
      {
        "label": "JSON object",
        "value": "{\"a\":1,\"b\":\"hello\"}",
        "type": "textarea"
      }
    ],
    "example": "The object becomes one serialized key-value pair per line.",
    "limitations": "Quoted JSON keys are used to avoid ambiguous delimiters."
  },
  {
    "category": "Developer",
    "slug": "binary-bitwise-calculator",
    "name": "Binary Bitwise Calculator",
    "description": "Apply bitwise AND, OR or XOR to equally padded binary integer strings up to 4096 bits.",
    "fields": [
      {
        "label": "First binary",
        "value": "1010",
        "type": "text"
      },
      {
        "label": "Second binary",
        "value": "1100",
        "type": "text"
      },
      {
        "label": "Operation",
        "value": "AND",
        "type": "select",
        "options": [
          "AND",
          "OR",
          "XOR"
        ]
      }
    ],
    "example": "1010 AND 1100 gives 1000.",
    "limitations": "Unsigned binary integers; pads to the larger input length."
  },
  {
    "category": "Developer",
    "slug": "binary-hamming-distance",
    "name": "Binary Hamming Distance Calculator",
    "description": "Count differing bits between binary strings of equal length.",
    "fields": [
      {
        "label": "First bits",
        "value": "10101",
        "type": "text"
      },
      {
        "label": "Second bits",
        "value": "11100",
        "type": "text"
      }
    ],
    "example": "10101 vs 11100 differs at two positions.",
    "limitations": "Only equal-length binary strings are supported."
  },
  {
    "category": "Developer",
    "slug": "uuid-validator",
    "name": "UUID Syntax Validator",
    "description": "Check canonical UUID string shape and report version and variant bits.",
    "fields": [
      {
        "label": "UUID",
        "value": "123e4567-e89b-12d3-a456-426614174000",
        "type": "text"
      }
    ],
    "example": "The sample has version nibble 1 and RFC variant bits.",
    "limitations": "Shape alone does not establish uniqueness or validate generation semantics."
  },
  {
    "category": "Developer",
    "slug": "mac-address-validator",
    "name": "MAC Address Syntax Validator",
    "description": "Validate common colon or hyphen separated 48-bit MAC address syntax.",
    "fields": [
      {
        "label": "MAC address",
        "value": "00:1A:2B:3C:4D:5E",
        "type": "text"
      }
    ],
    "example": "The sample normalizes to upper case.",
    "limitations": "Syntax only; MAC addresses can be spoofed."
  },
  {
    "category": "Developer",
    "slug": "unix-permission-converter",
    "name": "Unix File Mode Notation Converter",
    "description": "Convert three octal Unix permission digits into symbolic rwx representation.",
    "fields": [
      {
        "label": "Mode",
        "value": "754",
        "type": "text"
      }
    ],
    "example": "754 corresponds to rwxr-xr--.",
    "limitations": "Basic read/write/execute bits only; does not modify file permissions."
  },
  {
    "category": "Developer",
    "slug": "binary-to-gray-code",
    "name": "Binary to Gray Code Converter",
    "description": "Convert a binary integer into reflected Gray code.",
    "fields": [
      {
        "label": "Binary",
        "value": "1011",
        "type": "text"
      }
    ],
    "example": "Binary 1011 becomes Gray code 1110.",
    "limitations": "Uses reflected binary Gray encoding."
  },
  {
    "category": "Developer",
    "slug": "gray-code-to-binary",
    "name": "Gray Code to Binary Converter",
    "description": "Convert reflected Gray code to binary integer digits.",
    "fields": [
      {
        "label": "Gray code",
        "value": "1110",
        "type": "text"
      }
    ],
    "example": "Gray 1110 decodes to binary 1011.",
    "limitations": "Only reflected binary Gray code is supported."
  },
  {
    "category": "Developer",
    "slug": "unicode-escape-generator",
    "name": "Unicode Escape Generator",
    "description": "Convert text to JavaScript-style UTF-16 Unicode escape sequences.",
    "fields": [
      {
        "label": "Text",
        "value": "A😀",
        "type": "textarea"
      }
    ],
    "example": "Emoji is represented using a surrogate pair.",
    "limitations": "Uses UTF-16 code units, not one escape per Unicode code point."
  },
  {
    "category": "Developer",
    "slug": "unicode-escape-decoder",
    "name": "Unicode Escape Decoder",
    "description": "Decode text consisting of JavaScript-style backslash-u hexadecimal escapes.",
    "fields": [
      {
        "label": "Escapes",
        "value": "\\u0041\\ud83d\\ude00",
        "type": "textarea"
      }
    ],
    "example": "A surrogate pair represents the emoji.",
    "limitations": "Malformed surrogate sequences may display as replacement glyphs."
  },
  {
    "category": "Text",
    "slug": "text-mask-middle",
    "name": "Mask Text Middle Characters",
    "description": "Mask middle characters of a string while retaining chosen counts at the beginning and end.",
    "fields": [
      {
        "label": "Text",
        "value": "example12345",
        "type": "textarea"
      },
      {
        "label": "Visible beginning",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Visible ending",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "Keep the first three and last two characters visible.",
    "limitations": "Not secure redaction of underlying data; use the generated masked text only."
  },
  {
    "category": "Text",
    "slug": "line-prefix-filter",
    "name": "Filter Lines by Prefix",
    "description": "Keep only lines starting with a supplied literal prefix.",
    "fields": [
      {
        "label": "Text",
        "value": "apple\nbanana\napricot",
        "type": "textarea"
      },
      {
        "label": "Prefix",
        "value": "ap",
        "type": "text"
      }
    ],
    "example": "Prefix ap matches apple and apricot.",
    "limitations": "Exact case-sensitive comparison."
  },
  {
    "category": "Text",
    "slug": "line-suffix-filter",
    "name": "Filter Lines by Suffix",
    "description": "Keep only lines ending with a supplied literal suffix.",
    "fields": [
      {
        "label": "Text",
        "value": "image.png\nphoto.jpg\nicon.png",
        "type": "textarea"
      },
      {
        "label": "Suffix",
        "value": ".png",
        "type": "text"
      }
    ],
    "example": "Suffix .png selects image.png and icon.png.",
    "limitations": "Exact case-sensitive matching."
  },
  {
    "category": "Text",
    "slug": "text-line-contains-filter",
    "name": "Filter Lines Containing Text",
    "description": "Keep lines that contain a supplied substring, optionally ignoring case.",
    "fields": [
      {
        "label": "Text",
        "value": "Red apple\nblue berry\nred pear",
        "type": "textarea"
      },
      {
        "label": "Search",
        "value": "red",
        "type": "text"
      },
      {
        "label": "Case sensitive",
        "value": "No",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      }
    ],
    "example": "Ignoring case finds both Red apple and red pear.",
    "limitations": "Literal substring matching, not regular expressions."
  },
  {
    "category": "Text",
    "slug": "text-remove-markdown-headings",
    "name": "Remove Markdown Heading Markers",
    "description": "Remove leading ATX Markdown heading markers while preserving heading text.",
    "fields": [
      {
        "label": "Markdown",
        "value": "# Title\n## Section\nPlain text",
        "type": "textarea"
      }
    ],
    "example": "# Title becomes Title.",
    "limitations": "Pattern-based transformation; not a full Markdown parser and may affect code blocks."
  },
  {
    "category": "Text",
    "slug": "markdown-heading-outline",
    "name": "Markdown Heading Outline Extractor",
    "description": "Extract ATX Markdown headings with their heading levels from text.",
    "fields": [
      {
        "label": "Markdown",
        "value": "# Main\ntext\n## Section\n### Topic",
        "type": "textarea"
      }
    ],
    "example": "Lists H1 Main, H2 Section and H3 Topic.",
    "limitations": "Does not parse fenced code or Setext headings."
  },
  {
    "category": "Text",
    "slug": "markdown-link-builder",
    "name": "Markdown Link Builder",
    "description": "Create a Markdown inline link from link text and an absolute URL.",
    "fields": [
      {
        "label": "Label",
        "value": "Example",
        "type": "text"
      },
      {
        "label": "URL",
        "value": "https://example.com",
        "type": "text"
      }
    ],
    "example": "The label Example links to the supplied URL.",
    "limitations": "Markdown renderer behavior varies; verify target URL."
  },
  {
    "category": "Office",
    "slug": "csv-select-rows-by-column",
    "name": "CSV Filter by Column Value",
    "description": "Filter CSV rows using exact string match in a selected header column.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,city\nAli,Karachi\nSara,Lahore",
        "type": "textarea"
      },
      {
        "label": "Header",
        "value": "city",
        "type": "text"
      },
      {
        "label": "Value",
        "value": "Karachi",
        "type": "text"
      }
    ],
    "example": "Filtering city=Karachi keeps Ali.",
    "limitations": "Case-sensitive exact matching; formula-like cells are escaped."
  },
  {
    "category": "Office",
    "slug": "csv-sort-by-column",
    "name": "CSV Sort by Column",
    "description": "Sort CSV data records by a chosen column as text or numeric values.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,score\nAli,8\nSara,12",
        "type": "textarea"
      },
      {
        "label": "Header",
        "value": "score",
        "type": "text"
      },
      {
        "label": "Mode",
        "value": "Numeric",
        "type": "select",
        "options": [
          "Numeric",
          "Text"
        ]
      },
      {
        "label": "Direction",
        "value": "Descending",
        "type": "select",
        "options": [
          "Ascending",
          "Descending"
        ]
      }
    ],
    "example": "Numeric descending score places Sara before Ali.",
    "limitations": "Numeric mode requires valid numbers; formula-like cells are escaped."
  },
  {
    "category": "Office",
    "slug": "csv-add-row-numbers",
    "name": "Add CSV Row Numbers",
    "description": "Insert a numeric row-number column before every CSV data record.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,city\nAli,Karachi\nSara,Lahore",
        "type": "textarea"
      },
      {
        "label": "Column name",
        "value": "row_number",
        "type": "text"
      }
    ],
    "example": "Data rows get numbers 1 and 2.",
    "limitations": "Formula-like cells are escaped for safer spreadsheet import."
  },
  {
    "category": "Design",
    "slug": "css-spacing-scale-generator",
    "name": "CSS Spacing Scale Generator",
    "description": "Generate CSS custom properties for a spacing scale using a base step and list of multipliers.",
    "fields": [
      {
        "label": "Base step (px)",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Multipliers",
        "value": "0,1,2,4,8",
        "type": "text"
      }
    ],
    "example": "A 4px base with scale 0,1,2,4,8 creates values 0,4,8,16,32px.",
    "limitations": "Review naming with existing project variables."
  },
  {
    "category": "Design",
    "slug": "css-z-index-scale",
    "name": "CSS Z-Index Scale Generator",
    "description": "Generate CSS custom properties for named z-index layers.",
    "fields": [
      {
        "label": "Layer names",
        "value": "base\nmenu\nmodal",
        "type": "textarea"
      },
      {
        "label": "Start index",
        "value": "0",
        "type": "number"
      },
      {
        "label": "Step",
        "value": "10",
        "type": "number"
      }
    ],
    "example": "base, menu, modal with step 10 produce 0,10,20.",
    "limitations": "Actual stacking depends on stacking contexts."
  },
  {
    "category": "Design",
    "slug": "css-transition-generator",
    "name": "CSS Transition Generator",
    "description": "Build a CSS transition declaration using a property, duration, timing and delay.",
    "fields": [
      {
        "label": "Property",
        "value": "opacity",
        "type": "text"
      },
      {
        "label": "Duration (seconds)",
        "value": "0.3",
        "type": "number"
      },
      {
        "label": "Timing",
        "value": "ease",
        "type": "select",
        "options": [
          "ease",
          "linear",
          "ease-in",
          "ease-out",
          "ease-in-out"
        ]
      },
      {
        "label": "Delay (seconds)",
        "value": "0",
        "type": "number"
      }
    ],
    "example": "Generate an opacity transition lasting 0.3 seconds.",
    "limitations": "Some CSS properties cannot be transitioned; respect reduced motion."
  },
  {
    "category": "Design",
    "slug": "css-text-shadow-generator",
    "name": "CSS Text Shadow Generator",
    "description": "Generate one CSS text-shadow layer from horizontal offset, vertical offset, blur and HEX color.",
    "fields": [
      {
        "label": "X offset (px)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Y offset (px)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Blur (px)",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Color",
        "value": "#333333",
        "type": "text"
      }
    ],
    "example": "2px 2px with 4px blur produces a simple dark shadow.",
    "limitations": "Test text legibility and contrast."
  },
  {
    "category": "Design",
    "slug": "css-object-fit-generator",
    "name": "CSS Object Fit Generator",
    "description": "Generate image sizing CSS with chosen object-fit, object-position and aspect ratio.",
    "fields": [
      {
        "label": "Fit",
        "value": "cover",
        "type": "select",
        "options": [
          "cover",
          "contain",
          "fill",
          "none",
          "scale-down"
        ]
      },
      {
        "label": "Horizontal position (%)",
        "value": "50",
        "type": "number"
      },
      {
        "label": "Vertical position (%)",
        "value": "50",
        "type": "number"
      },
      {
        "label": "Aspect width",
        "value": "16",
        "type": "number"
      },
      {
        "label": "Aspect height",
        "value": "9",
        "type": "number"
      }
    ],
    "example": "Cover 16:9 with centered position generates responsive image styling.",
    "limitations": "Cover can crop image content; check focal point."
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

function csvRows(source:string):string[][]{const text=source.replace(/^\uFEFF/,'');const out:string[][]=[];let row:string[]=[],cell='',quoted=false,closed=false;for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else{quoted=false;closed=true}}else cell+=c;continue}if(c===','){row.push(cell);cell='';closed=false;continue}if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);out.push(row);row=[];cell='';closed=false;continue}if(closed)throw Error('Unexpected content after quoted field.');if(c==='"'){if(cell)throw Error('Unexpected quote in CSV.');quoted=true}else cell+=c}if(quoted)throw Error('Unclosed quoted field.');if(row.length||cell||closed)out.push([...row,cell]);return out}
export function runPractical(slug:string,v:string[]):string{switch(slug){
case "interquartile-range-calculator":{const a=nums(v[0]).sort((x,y)=>x-y),q=(p:number)=>{const k=(a.length-1)*p,i=Math.floor(k);return a[i]+(a[Math.min(i+1,a.length-1)]-a[i])*(k-i)};return 'Q1: '+fmt(q(.25))+'\nQ3: '+fmt(q(.75))+'\nIQR: '+fmt(q(.75)-q(.25));}
case "mean-absolute-deviation":{const a=nums(v[0]),m=a.reduce((s,x)=>s+x,0)/a.length;return fmt(a.reduce((s,x)=>s+Math.abs(x-m),0)/a.length);}
case "root-mean-square-calculator":{const a=nums(v[0]);return fmt(Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length));}
case "standard-error-calculator":{return fmt(nonneg(v[0])/Math.sqrt(int(v[1],1,1e12)));}
case "binomial-probability-calculator":{const n=int(v[0],0,1000),k=int(v[1],0,n),p=num(v[2]);if(p<0||p>1)throw Error('Probability must be 0–1.');if(p===0||p===1)return (k===(p===0?0:n)?'100%':'0%');let l=0;for(let i=1;i<=k;i++)l+=Math.log(n-i+1)-Math.log(i);return fmt(Math.exp(l+k*Math.log(p)+(n-k)*Math.log1p(-p))*100)+'%';}
case "odds-to-probability-calculator":{const a=nonneg(v[0]),b=nonneg(v[1]);if(a+b===0)throw Error('Odds cannot both be zero.');return fmt(a/(a+b)*100)+'%';}
case "complement-probability-calculator":{const p=num(v[0]);if(p<0||p>100)throw Error('Probability must be 0–100%.');return fmt(100-p)+'%';}
case "independent-event-probability":{const a=num(v[0]),b=num(v[1]);if(a<0||a>100||b<0||b>100)throw Error('Use percentages 0–100.');return fmt(a*b/100)+'%';}
case "logarithm-base-calculator":{const a=pos(v[0]),b=pos(v[1]);if(b===1)throw Error('Base cannot be one.');return fmt(Math.log(a)/Math.log(b));}
case "nth-root-calculator":{const x=num(v[0]),n=int(v[1],1,10000);if(x<0&&n%2===0)throw Error('Even root of negative number is not real.');return fmt(Math.sign(x)*Math.abs(x)**(1/n));}
case "perfect-square-checker":{const n=int(v[0],0,Number.MAX_SAFE_INTEGER),k=Math.round(Math.sqrt(n));return k*k===n?'Perfect square: '+k+' × '+k:'Not a perfect square';}
case "prime-factorization-calculator":{let n=int(v[0],2,1e12);const a=[];for(let d=2;d*d<=n;d=d===2?3:d+2){let c=0;while(n%d===0){n/=d;c++}if(c)a.push(d+(c>1?'^'+c:''))}if(n>1)a.push(String(n));return a.join(' × ');}
case "integer-divisors-calculator":{const n=int(v[0],1,1e12),a=[];for(let d=1;d*d<=n;d++)if(n%d===0){a.push(d);if(d*d!==n)a.push(n/d)}a.sort((x,y)=>x-y);return a.join(', ')+'\nCount: '+a.length;}
case "modulo-calculator":{const a=int(v[0],-1e12,1e12),b=int(v[1],1,1e12);return String((a%b+b)%b);}
case "fraction-to-decimal-calculator":{const a=int(v[0],-1e12,1e12),b=int(v[1],-1e12,1e12);if(!b)throw Error('Denominator cannot be zero.');return fmt(a/b);}
case "scientific-notation-converter":{return num(v[0]).toExponential(int(v[1],1,15)-1);}
case "significant-figures-rounder":{return num(v[0]).toPrecision(int(v[1],1,15));}
case "proportion-solver":{const a=num(v[0]),b=num(v[1]),c=num(v[2]);if(a===0||b===0||c===0)throw Error('Use nonzero terms for a unique nonzero solution.');return fmt(b*c/a);}
case "matrix-determinant-2x2":{return fmt(num(v[0])*num(v[3])-num(v[1])*num(v[2]));}
case "matrix-inverse-2x2":{const a=num(v[0]),b=num(v[1]),c=num(v[2]),d=num(v[3]),k=a*d-b*c;if(!k)throw Error('Matrix is singular.');return '['+[fmt(d/k),fmt(-b/k)].join(', ')+']\n['+[fmt(-c/k),fmt(a/k)].join(', ')+']';}
case "dot-product-calculator":{const a=nums(v[0]),b=nums(v[1]);if(a.length!==b.length)throw Error('Vector lengths must match.');return fmt(a.reduce((s,x,i)=>s+x*b[i],0));}
case "cross-product-calculator":{const a=nums(v[0]),b=nums(v[1]);if(a.length!==3||b.length!==3)throw Error('Enter three coordinates per vector.');return '['+[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]].map(fmt).join(', ')+']';}
case "vector-magnitude-calculator":{const a=nums(v[0]);if(a.length<2)throw Error('Enter at least two coordinates.');return fmt(Math.hypot(...a));}
case "linear-interpolation-calculator":{const a=num(v[0]),b=num(v[1]),c=num(v[2]),d=num(v[3]),x=num(v[4]);if(a===c)throw Error('x coordinates must differ.');if(x<Math.min(a,c)||x>Math.max(a,c))throw Error('Target must lie between x values.');return fmt(b+(d-b)*(x-a)/(c-a));}
case "absolute-percent-error":{const a=num(v[0]),b=num(v[1]);if(!b)throw Error('Reference must be nonzero.');return fmt(Math.abs((a-b)/b)*100)+'%';}
case "paver-quantity-calculator":{const g=nonneg(v[3]);return Math.ceil(pos(v[0])*10000/((pos(v[1])+g)*(pos(v[2])+g))*(1+nonneg(v[4])/100))+' pavers';}
case "drywall-sheet-calculator":{return Math.ceil(pos(v[0])*(1+nonneg(v[3])/100)/(pos(v[1])*pos(v[2])))+' sheets';}
case "deck-stain-calculator":{return fmt(pos(v[0])*int(v[1],1,20)/pos(v[2]))+' L';}
case "wall-insulation-rolls-calculator":{return Math.ceil(pos(v[0])*(1+nonneg(v[2])/100)/pos(v[1]))+' rolls';}
case "rainwater-collection-volume":{const e=num(v[2]);if(e<0||e>100)throw Error('Efficiency must be 0–100%.');return fmt(nonneg(v[0])*nonneg(v[1])*e/100)+' L';}
case "garden-bed-area":{return fmt(Math.PI*pos(v[0])*pos(v[1])/4)+' m²';}
case "garden-plant-spacing-calculator":{const a=Math.floor(pos(v[0])*100/pos(v[2])),b=Math.floor(pos(v[1])*100/pos(v[3]));return 'Rows: '+b+'\nPlants per row: '+a+'\nEstimated plants: '+a*b;}
case "business-days-to-date-calculator":{const d=new Date(date(v[0])),n=int(v[1],0,10000);let i=0;while(i<n){d.setUTCDate(d.getUTCDate()+1);const x=d.getUTCDay();if(x!==0&&x!==6)i++}return d.toISOString().slice(0,10);}
case "first-last-day-of-month":{const d=new Date(date(v[0])),a=new Date(d.getTime()),b=new Date(d.getTime());a.setUTCDate(1);b.setUTCMonth(b.getUTCMonth()+1,0);return a.toISOString().slice(0,10)+' to '+b.toISOString().slice(0,10);}
case "date-add-months-calculator":{const d=new Date(date(v[0])),n=int(v[1],-12000,12000),day=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+n);const end=new Date(d.getTime());end.setUTCMonth(end.getUTCMonth()+1,0);d.setUTCDate(Math.min(day,end.getUTCDate()));return d.toISOString().split('T')[0];}
case "weekly-schedule-hours":{const a=lines(v[0]).map(nonneg);if(a.length!==7||a.some(x=>x>24))throw Error('Enter seven day values from 0 to 24.');const s=a.reduce((n,x)=>n+x,0);return 'Total: '+fmt(s)+' hours\nDifference from target: '+fmt(s-nonneg(v[1]))+' hours';}
case "time-interval-overlap-calculator":{const a=clock(v[0]),b=clock(v[1]),c=clock(v[2]),d=clock(v[3]);if(b<a||d<c)throw Error('Intervals must be on the same day in start/end order.');return Math.max(0,Math.min(b,d)-Math.max(a,c))+' minutes';}
case "round-to-nearest-multiple":{const a=pos(v[1]);return fmt(Math.round(num(v[0])/a)*a);}
case "percentage-distribution-calculator":{const a=nums(v[0]);if(a.some(x=>x<0))throw Error('Values cannot be negative.');const n=a.reduce((s,x)=>s+x,0);if(!n)throw Error('Total must be positive.');return a.map((x,i)=>'Item '+(i+1)+': '+fmt(x/n*100)+'%').join('\n');}
case "discount-stack-calculator":{const a=nonneg(v[0]),d=nums(v[1]);if(d.some(x=>x<0||x>100))throw Error('Discounts must be 0–100%.');const f=d.reduce((s,x)=>s*(1-x/100),1);return 'Final price: '+money(a*f)+'\nEffective discount: '+fmt((1-f)*100)+'%';}
case "unit-cost-after-waste":{const p=num(v[2]);if(p<0||p>=100)throw Error('Waste must be at least zero and below 100%.');const n=pos(v[1])*(1-p/100);return 'Estimated usable units: '+fmt(n)+'\nCost per usable unit: '+money(nonneg(v[0])/n);}
case "recipe-scaling-calculator":{return fmt(nonneg(v[0])*pos(v[2])/pos(v[1]))+' in original units';}
case "trip-fuel-consumption-percentage":{const a=pos(v[0]),b=nonneg(v[1]);if(b>a)throw Error('Fuel exceeds capacity.');return fmt(b/a*100)+'%';}
case "average-revenue-per-customer":{return money(nonneg(v[0])/int(v[1],1,1e12))+' per customer';}
case "subscription-mrr-calculator":{return money(int(v[0],0,1e12)*nonneg(v[1]));}
case "monthly-to-annual-recurring-revenue":{return money(nonneg(v[0])*12);}
case "inventory-shrinkage-rate":{const a=pos(v[0]),b=nonneg(v[1]);return 'Difference: '+fmt(a-b)+'\nShrinkage: '+fmt((a-b)/a*100)+'%';}
case "stockout-rate-calculator":{const a=int(v[0],1,1e12);return fmt(int(v[1],0,a)/a*100)+'%';}
case "email-unsubscribe-rate":{const a=int(v[0],1,1e12);return fmt(int(v[1],0,a)/a*100)+'%';}
case "average-ad-frequency":{const n=int(v[1],1,1e12),a=int(v[0],n,1e12);return fmt(a/n)+' impressions per person';}
case "json-array-map-property":{const a=JSON.parse(v[0]),k=v[1];if(!Array.isArray(a)||a.some(x=>!x||typeof x!=='object'||Array.isArray(x)||!Object.prototype.hasOwnProperty.call(x,k)))throw Error('Every item must be an object with the property.');return JSON.stringify(a.map(x=>x[k]),null,2);}
case "json-array-filter-property":{const a=JSON.parse(v[0]),x=JSON.parse(v[2]);if(!Array.isArray(a)||a.some(y=>!y||typeof y!=='object'||Array.isArray(y))||x!==null&&typeof x==='object')throw Error('Enter object array and primitive value.');return JSON.stringify(a.filter(y=>Object.prototype.hasOwnProperty.call(y,v[1])&&y[v[1]]===x),null,2);}
case "json-object-to-key-value-lines":{const a=JSON.parse(v[0]);if(!a||typeof a!=='object'||Array.isArray(a))throw Error('Enter an object.');return Object.entries(a).map(([k,x])=>JSON.stringify(k)+'='+JSON.stringify(x)).join('\n');}
case "binary-bitwise-calculator":{if(!/^[01]{1,4096}$/.test(v[0])||!/^[01]{1,4096}$/.test(v[1]))throw Error('Enter binary digits only.');const a=BigInt('0b'+v[0]),b=BigInt('0b'+v[1]),c=v[2]==='AND'?a&b:v[2]==='OR'?a|b:a^b;return c.toString(2).padStart(Math.max(v[0].length,v[1].length),'0');}
case "binary-hamming-distance":{if(!/^[01]+$/.test(v[0])||! /^[01]+$/.test(v[1])||v[0].length!==v[1].length)throw Error('Use equal-length binary strings.');let n=0;for(let i=0;i<v[0].length;i++)if(v[0][i]!==v[1][i])n++;return n+' differing bits';}
case "uuid-validator":{const a=v[0].trim();if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(a))return 'Invalid UUID syntax';const p=a.split('-');return 'Canonical UUID syntax\nVersion nibble: '+parseInt(p[2][0],16)+'\nRFC variant bits: '+(/[89ab]/i.test(p[3][0])?'Yes':'No');}
case "mac-address-validator":{const a=v[0].trim();if(!/^(?:[a-f\d]{2}:){5}[a-f\d]{2}$/i.test(a)&&! /^(?:[a-f\d]{2}-){5}[a-f\d]{2}$/i.test(a))return 'Invalid MAC syntax';return 'Valid 48-bit MAC syntax\nNormalized: '+a.replace(/-/g,':').toUpperCase();}
case "unix-permission-converter":{if(!/^[0-7]{3}$/.test(v[0]))throw Error('Enter three octal digits.');return [...v[0]].map(c=>[4,2,1].map((bit,i)=>Number(c)&bit?'rwx'[i]:'-').join('')).join('');}
case "binary-to-gray-code":{if(!/^[01]{1,4096}$/.test(v[0]))throw Error('Enter binary digits.');const n=BigInt('0b'+v[0]);return (n^(n>>BigInt(1))).toString(2).padStart(v[0].length,'0');}
case "gray-code-to-binary":{if(!/^[01]{1,4096}$/.test(v[0]))throw Error('Enter Gray code digits.');let bit=0;return [...v[0]].map(c=>{bit^=Number(c);return String(bit)}).join('');}
case "unicode-escape-generator":{let s='';for(let i=0;i<v[0].length;i++){s+='\\u'+v[0].charCodeAt(i).toString(16).padStart(4,'0')}return s;}
case "unicode-escape-decoder":{if(!/^(?:\\u[0-9a-fA-F]{4})*$/.test(v[0]))throw Error('Use only \\uXXXX escape groups.');return v[0].replace(/\\u([0-9a-fA-F]{4})/g,(_,x)=>String.fromCharCode(parseInt(x,16)));}
case "text-mask-middle":{const a=[...v[0]],b=int(v[1],0,a.length),c=int(v[2],0,a.length-b);return a.slice(0,b).join('')+'*'.repeat(a.length-b-c)+(c?a.slice(-c).join(''):'');}
case "line-prefix-filter":{return v[0].split(/\r?\n/).filter(x=>x.startsWith(v[1])).join('\n');}
case "line-suffix-filter":{return v[0].split(/\r?\n/).filter(x=>x.endsWith(v[1])).join('\n');}
case "text-line-contains-filter":{const x=v[2]==='Yes'?v[1]:v[1].toLowerCase();return v[0].split(/\r?\n/).filter(l=>(v[2]==='Yes'?l:l.toLowerCase()).includes(x)).join('\n');}
case "text-remove-markdown-headings":{return v[0].replace(/^ {0,3}#{1,6}[ \t]+/gm,'');}
case "markdown-heading-outline":{return [...v[0].matchAll(/^ {0,3}(#{1,6})[ \t]+(.+)$/gm)].map(m=>'H'+m[1].length+': '+m[2].trim()).join('\n')||'No ATX headings found.';}
case "markdown-link-builder":{const u=new URL(v[1]);if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw Error('Use HTTP or HTTPS.');return '['+v[0].replace(/[\\\[\]]/g,'\\$&').replace(/\r?\n/g,' ')+'](<'+u.href.replace(/[<>]/g,c=>encodeURIComponent(c))+'>)';}
case "csv-select-rows-by-column":{const a=csvRows(v[0]);if(!a.length)throw Error('No records.');const i=a[0].indexOf(v[1]);if(i<0||a.some(x=>x.length!==a[0].length))throw Error('Missing header or unequal row widths.');return [a[0],...a.slice(1).filter(x=>x[i]===v[2])].map(row=>row.map(csvCell).join(',')).join('\r\n');}
case "csv-sort-by-column":{const a=csvRows(v[0]);if(!a.length)throw Error('No records.');const i=a[0].indexOf(v[1]);if(i<0||a.some(x=>x.length!==a[0].length))throw Error('Missing header or unequal widths.');const b=a.slice(1);if(v[2]==='Numeric')b.forEach(x=>num(x[i]));b.sort((x,y)=>(v[2]==='Numeric'?num(x[i])-num(y[i]):x[i].localeCompare(y[i]))*(v[3]==='Descending'?-1:1));return [a[0],...b].map(row=>row.map(csvCell).join(',')).join('\r\n');}
case "csv-add-row-numbers":{const a=csvRows(v[0]);if(!a.length||!v[1].trim()||a[0].includes(v[1])||a.some(x=>x.length!==a[0].length))throw Error('Use rectangular CSV and a new header name.');return [[v[1],...a[0]],...a.slice(1).map((x,i)=>[String(i+1),...x])].map(row=>row.map(csvCell).join(',')).join('\r\n');}
case "css-spacing-scale-generator":{const a=pos(v[0]),b=nums(v[1]);if(b.some(x=>x<0||!Number.isInteger(x)))throw Error('Use nonnegative integer multipliers.');return ':root {\n'+[...new Set(b)].map(n=>'  --space-'+n+': '+fmt(a*n)+'px;').join('\n')+'\n}';}
case "css-z-index-scale":{const a=lines(v[0]),n=int(v[1],-100000,100000),s=int(v[2],1,100000);if(a.some(x=>! /^[a-z][a-z0-9-]*$/i.test(x))||new Set(a).size!==a.length||!a.length)throw Error('Use distinct CSS-safe names.');return ':root {\n'+a.map((x,i)=>'  --z-'+x+': '+(n+i*s)+';').join('\n')+'\n}';}
case "css-transition-generator":{if(!/^(?:--)?[a-z][a-z0-9-]*$/i.test(v[0])||!['ease','linear','ease-in','ease-out','ease-in-out'].includes(v[2]))throw Error('Invalid CSS option.');return 'transition: '+v[0]+' '+fmt(nonneg(v[1]))+'s '+v[2]+' '+fmt(nonneg(v[3]))+'s;';}
case "css-text-shadow-generator":{rgb(v[3]);return 'text-shadow: '+fmt(num(v[0]))+'px '+fmt(num(v[1]))+'px '+fmt(nonneg(v[2]))+'px '+v[3]+';';}
case "css-object-fit-generator":{if(!['cover','contain','fill','none','scale-down'].includes(v[0]))throw Error('Choose object fit.');const x=num(v[1]),y=num(v[2]);if(x<0||x>100||y<0||y>100)throw Error('Position must be 0–100%.');return 'width: 100%;\naspect-ratio: '+fmt(pos(v[3]))+' / '+fmt(pos(v[4]))+';\nobject-fit: '+v[0]+';\nobject-position: '+fmt(x)+'% '+fmt(y)+'%;';}
default:return runWorkflow(slug,v)}}
