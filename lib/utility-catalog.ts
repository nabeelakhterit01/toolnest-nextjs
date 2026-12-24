import {workflowDefinitions} from './workflow-tools';
import {practicalDefinitions} from './practical-tools';
import {extendedDefinitions} from './extended-tools';
import {specializedDefinitions} from './specialized-tools';
export type UtilityField={label:string;value:string;type:string;options?:string[]};
export type UtilityDefinition={slug:string;name:string;description:string;category:string;fields:UtilityField[];kind?:string};
export const utilityDefinitions:UtilityDefinition[]=[
  {
    "category": "Converter",
    "slug": "length-converter",
    "name": "Length Converter",
    "description": "Convert length values between commonly used units.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "m",
        "type": "select",
        "options": [
          "m",
          "cm",
          "mm",
          "km",
          "in",
          "ft",
          "yd",
          "mi"
        ]
      },
      {
        "label": "To unit",
        "value": "cm",
        "type": "select",
        "options": [
          "m",
          "cm",
          "mm",
          "km",
          "in",
          "ft",
          "yd",
          "mi"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "weight-converter",
    "name": "Weight Converter",
    "description": "Convert weight values between commonly used units.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "kg",
        "type": "select",
        "options": [
          "kg",
          "g",
          "mg",
          "lb",
          "oz",
          "tonne"
        ]
      },
      {
        "label": "To unit",
        "value": "g",
        "type": "select",
        "options": [
          "kg",
          "g",
          "mg",
          "lb",
          "oz",
          "tonne"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "area-converter",
    "name": "Area Converter",
    "description": "Convert area values between commonly used units.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "m²",
        "type": "select",
        "options": [
          "m²",
          "cm²",
          "km²",
          "ft²",
          "acre",
          "hectare"
        ]
      },
      {
        "label": "To unit",
        "value": "cm²",
        "type": "select",
        "options": [
          "m²",
          "cm²",
          "km²",
          "ft²",
          "acre",
          "hectare"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "volume-converter",
    "name": "Volume Converter",
    "description": "Convert volume values between commonly used units.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "L",
        "type": "select",
        "options": [
          "L",
          "mL",
          "US gal",
          "US cup",
          "US fl oz",
          "m³"
        ]
      },
      {
        "label": "To unit",
        "value": "mL",
        "type": "select",
        "options": [
          "L",
          "mL",
          "US gal",
          "US cup",
          "US fl oz",
          "m³"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "time-converter",
    "name": "Time Converter",
    "description": "Convert time values between commonly used units.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "s",
        "type": "select",
        "options": [
          "s",
          "ms",
          "min",
          "h",
          "day",
          "week"
        ]
      },
      {
        "label": "To unit",
        "value": "ms",
        "type": "select",
        "options": [
          "s",
          "ms",
          "min",
          "h",
          "day",
          "week"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "speed-converter",
    "name": "Speed Converter",
    "description": "Convert speed values between commonly used units.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "km/h",
        "type": "select",
        "options": [
          "m/s",
          "km/h",
          "mph",
          "knot"
        ]
      },
      {
        "label": "To unit",
        "value": "m/s",
        "type": "select",
        "options": [
          "m/s",
          "km/h",
          "mph",
          "knot"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "data-storage-converter",
    "name": "Data Storage Converter",
    "description": "Convert data storage values between commonly used units.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "MB",
        "type": "select",
        "options": [
          "B",
          "KB",
          "MB",
          "GB",
          "TB",
          "PB",
          "KiB",
          "MiB",
          "GiB"
        ]
      },
      {
        "label": "To unit",
        "value": "B",
        "type": "select",
        "options": [
          "B",
          "KB",
          "MB",
          "GB",
          "TB",
          "PB",
          "KiB",
          "MiB",
          "GiB"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "energy-converter",
    "name": "Energy Converter",
    "description": "Convert energy values between commonly used units.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "J",
        "type": "select",
        "options": [
          "J",
          "kJ",
          "cal",
          "kcal",
          "Wh",
          "kWh"
        ]
      },
      {
        "label": "To unit",
        "value": "kJ",
        "type": "select",
        "options": [
          "J",
          "kJ",
          "cal",
          "kcal",
          "Wh",
          "kWh"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "pressure-converter",
    "name": "Pressure Converter",
    "description": "Convert pressure values between commonly used units.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "Pa",
        "type": "select",
        "options": [
          "Pa",
          "kPa",
          "bar",
          "psi",
          "atm"
        ]
      },
      {
        "label": "To unit",
        "value": "kPa",
        "type": "select",
        "options": [
          "Pa",
          "kPa",
          "bar",
          "psi",
          "atm"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "power-converter",
    "name": "Power Converter",
    "description": "Convert power values between commonly used units.",
    "fields": [
      {
        "label": "Value",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From unit",
        "value": "W",
        "type": "select",
        "options": [
          "W",
          "kW",
          "MW",
          "hp (mechanical)"
        ]
      },
      {
        "label": "To unit",
        "value": "kW",
        "type": "select",
        "options": [
          "W",
          "kW",
          "MW",
          "hp (mechanical)"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "temperature-converter",
    "name": "Temperature Converter",
    "description": "Convert Celsius, Fahrenheit and Kelvin.",
    "fields": [
      {
        "label": "Temperature",
        "value": "20",
        "type": "number"
      },
      {
        "label": "From",
        "value": "C",
        "type": "select",
        "options": [
          "C",
          "F",
          "K"
        ]
      },
      {
        "label": "To",
        "value": "F",
        "type": "select",
        "options": [
          "C",
          "F",
          "K"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "fuel-converter",
    "name": "Fuel Economy Converter",
    "description": "Convert fuel economy between US MPG, UK MPG, km/L and L/100 km.",
    "fields": [
      {
        "label": "Fuel economy",
        "value": "30",
        "type": "number"
      },
      {
        "label": "From",
        "value": "US MPG",
        "type": "select",
        "options": [
          "US MPG",
          "UK MPG",
          "km/L",
          "L/100 km"
        ]
      },
      {
        "label": "To",
        "value": "L/100 km",
        "type": "select",
        "options": [
          "US MPG",
          "UK MPG",
          "km/L",
          "L/100 km"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "currency-converter",
    "name": "Currency Converter",
    "description": "Convert amounts using an exchange rate you provide; no live rates.",
    "fields": [
      {
        "label": "Amount",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Target currency per source currency",
        "value": "1",
        "type": "number"
      },
      {
        "label": "Target currency code",
        "value": "USD",
        "type": "text"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "loan-emi-calculator",
    "name": "Loan EMI Calculator",
    "description": "Estimate monthly fixed-rate loan repayments and total interest.",
    "fields": [
      {
        "label": "Principal",
        "value": "10000",
        "type": "number"
      },
      {
        "label": "Annual interest (%)",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Term (months)",
        "value": "36",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "simple-interest-calculator",
    "name": "Simple Interest Calculator",
    "description": "Calculate interest and total amount without compounding.",
    "fields": [
      {
        "label": "Principal",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Annual rate (%)",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Years",
        "value": "3",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "compound-interest-calculator",
    "name": "Compound Interest Calculator",
    "description": "Estimate growth from periodic interest compounding.",
    "fields": [
      {
        "label": "Principal",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Annual rate (%)",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Years",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Compounds per year",
        "value": "12",
        "type": "select",
        "options": [
          "1",
          "2",
          "4",
          "12",
          "365"
        ]
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "gst-calculator",
    "name": "GST Calculator",
    "description": "Add tax to a net price or extract it from a tax-inclusive price.",
    "fields": [
      {
        "label": "Amount",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Tax rate (%)",
        "value": "18",
        "type": "number"
      },
      {
        "label": "Amount is",
        "value": "Before tax",
        "type": "select",
        "options": [
          "Before tax",
          "Tax inclusive"
        ]
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "bmi-calculator",
    "name": "BMI Calculator",
    "description": "Compute adult body mass index from height and weight; not a diagnosis.",
    "fields": [
      {
        "label": "Weight (kg)",
        "value": "70",
        "type": "number"
      },
      {
        "label": "Height (cm)",
        "value": "175",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "scientific-calculator",
    "name": "Scientific Calculator",
    "description": "Evaluate selected scientific functions without executing code.",
    "fields": [
      {
        "label": "Operation",
        "value": "sin",
        "type": "select",
        "options": [
          "sin",
          "cos",
          "tan",
          "sqrt",
          "ln",
          "log10",
          "exp",
          "power",
          "abs"
        ]
      },
      {
        "label": "Value (angles in radians)",
        "value": "1",
        "type": "number"
      },
      {
        "label": "Exponent (power only)",
        "value": "2",
        "type": "number"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "find-replace",
    "name": "Find and Replace",
    "description": "Replace literal text or regular expression matches in your writing.",
    "fields": [
      {
        "label": "Text",
        "value": "",
        "type": "textarea"
      },
      {
        "label": "Find",
        "value": "",
        "type": "text"
      },
      {
        "label": "Replace with",
        "value": "",
        "type": "text"
      },
      {
        "label": "Mode",
        "value": "Literal",
        "type": "select",
        "options": [
          "Literal",
          "Regex (case-sensitive)",
          "Regex (ignore case)"
        ]
      }
    ]
  },
  {
    "category": "Text",
    "slug": "text-cleaner",
    "name": "Text Cleaner",
    "description": "Normalize whitespace and remove invisible control characters.",
    "fields": [
      {
        "label": "Text",
        "value": "",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "text-compare",
    "name": "Text Compare",
    "description": "Compare two text blocks line by line and report changed lines.",
    "fields": [
      {
        "label": "Original",
        "value": "",
        "type": "textarea"
      },
      {
        "label": "Revised",
        "value": "",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "lorem-ipsum-generator",
    "name": "Lorem Ipsum Generator",
    "description": "Create standard placeholder paragraphs for layout testing.",
    "fields": [
      {
        "label": "Paragraphs",
        "value": "3",
        "type": "number"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "random-text-generator",
    "name": "Random Text Generator",
    "description": "Sample random words from a list you supply.",
    "fields": [
      {
        "label": "Word list",
        "value": "river mountain cloud garden forest sunrise ocean sky",
        "type": "textarea"
      },
      {
        "label": "Number of words",
        "value": "20",
        "type": "number"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "keyword-extractor",
    "name": "Keyword Extractor",
    "description": "List frequently repeated words after excluding common English stop words.",
    "fields": [
      {
        "label": "Text",
        "value": "",
        "type": "textarea"
      },
      {
        "label": "Maximum results",
        "value": "20",
        "type": "number"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "json-validator",
    "name": "JSON Validator",
    "description": "Validate JSON syntax and show parsing errors.",
    "fields": [
      {
        "label": "JSON",
        "value": "{\"example\":true}",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "html-to-text",
    "name": "HTML to Text",
    "description": "Extract plain text from an HTML fragment without displaying HTML.",
    "fields": [
      {
        "label": "HTML",
        "value": "<p>Hello <strong>world</strong>.</p>",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "xml-validator",
    "name": "XML Validator",
    "description": "Check XML document syntax using your browser's XML parser.",
    "fields": [
      {
        "label": "XML",
        "value": "<root><item>Value</item></root>",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "jwt-decoder",
    "name": "JWT Decoder",
    "description": "Inspect a JWT header and payload without verifying its signature.",
    "fields": [
      {
        "label": "JWT",
        "value": "",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "base32-encoder",
    "name": "Base32 Encoder",
    "description": "Encode UTF-8 text in RFC 4648 Base32.",
    "fields": [
      {
        "label": "Text",
        "value": "Hello",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "base32-decoder",
    "name": "Base32 Decoder",
    "description": "Decode RFC 4648 Base32 text into UTF-8.",
    "fields": [
      {
        "label": "Base32",
        "value": "JBSWY3DP",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "timestamp-converter",
    "name": "Timestamp Converter",
    "description": "Convert Unix seconds or milliseconds to UTC and local time.",
    "fields": [
      {
        "label": "Timestamp",
        "value": "1700000000",
        "type": "number"
      },
      {
        "label": "Unit",
        "value": "Seconds",
        "type": "select",
        "options": [
          "Seconds",
          "Milliseconds"
        ]
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "unix-time-converter",
    "name": "Unix Time Converter",
    "description": "Convert an ISO date/time with timezone to Unix timestamp.",
    "fields": [
      {
        "label": "ISO date/time",
        "value": "2025-01-01T00:00:00Z",
        "type": "text"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "uuid-bulk-generator",
    "name": "UUID Bulk Generator",
    "description": "Generate multiple random UUID v4 identifiers.",
    "fields": [
      {
        "label": "Count",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "csv-to-json",
    "name": "CSV to JSON",
    "description": "Parse comma-separated rows with a header into JSON objects.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,city\\nAli,Karachi\\nSara,Lahore",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "json-to-csv",
    "name": "JSON to CSV",
    "description": "Convert a JSON array of flat records into escaped CSV.",
    "fields": [
      {
        "label": "JSON",
        "value": "[{\"name\":\"Ali\",\"city\":\"Karachi\"}]",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Security",
    "slug": "hash-compare",
    "name": "Hash Compare",
    "description": "Compare two hexadecimal digest strings for equality.",
    "fields": [
      {
        "label": "First digest",
        "value": "",
        "type": "text"
      },
      {
        "label": "Second digest",
        "value": "",
        "type": "text"
      }
    ]
  },
  {
    "category": "Security",
    "slug": "sha1-hash-generator",
    "name": "SHA-1 Hash Generator",
    "description": "Generate SHA-1 digests for legacy checksum compatibility, not password storage.",
    "fields": [
      {
        "label": "Text",
        "value": "hello",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Security",
    "slug": "random-pin-generator",
    "name": "Random PIN Generator",
    "description": "Generate random numeric PINs with browser cryptography.",
    "fields": [
      {
        "label": "Digits",
        "value": "6",
        "type": "number"
      }
    ]
  },
  {
    "category": "Security",
    "slug": "username-generator",
    "name": "Username Generator",
    "description": "Create random usernames using a chosen prefix and random digits.",
    "fields": [
      {
        "label": "Prefix",
        "value": "creator",
        "type": "text"
      },
      {
        "label": "Count",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "canonical-url-generator",
    "name": "Canonical URL Generator",
    "description": "Create a canonical link tag from an absolute page URL.",
    "fields": [
      {
        "label": "Canonical URL",
        "value": "https://example.com/page",
        "type": "text"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "meta-robots-generator",
    "name": "Meta Robots Generator",
    "description": "Build a robots meta tag using index and follow preferences.",
    "fields": [
      {
        "label": "Indexing",
        "value": "index",
        "type": "select",
        "options": [
          "index",
          "noindex"
        ]
      },
      {
        "label": "Links",
        "value": "follow",
        "type": "select",
        "options": [
          "follow",
          "nofollow"
        ]
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "meta-tag-generator",
    "name": "Meta Tag Generator",
    "description": "Create HTML title and description tags for a page.",
    "fields": [
      {
        "label": "Page title",
        "value": "Example page",
        "type": "text"
      },
      {
        "label": "Meta description",
        "value": "A concise page summary.",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "open-graph-generator",
    "name": "Open Graph Generator",
    "description": "Build Open Graph title, description, URL and image meta tags.",
    "fields": [
      {
        "label": "Title",
        "value": "",
        "type": "text"
      },
      {
        "label": "Description",
        "value": "",
        "type": "textarea"
      },
      {
        "label": "Page URL",
        "value": "https://example.com/",
        "type": "text"
      },
      {
        "label": "Image URL",
        "value": "https://example.com/cover.png",
        "type": "text"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "twitter-card-generator",
    "name": "Twitter Card Generator",
    "description": "Build social sharing card tags with title, description and image.",
    "fields": [
      {
        "label": "Title",
        "value": "",
        "type": "text"
      },
      {
        "label": "Description",
        "value": "",
        "type": "textarea"
      },
      {
        "label": "Image URL",
        "value": "https://example.com/cover.png",
        "type": "text"
      },
      {
        "label": "Card type",
        "value": "summary_large_image",
        "type": "select",
        "options": [
          "summary",
          "summary_large_image"
        ]
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "hreflang-generator",
    "name": "Hreflang Generator",
    "description": "Generate alternate language tags from language-code and URL pairs.",
    "fields": [
      {
        "label": "One language code and URL per line",
        "value": "en https://example.com/en/\\nfr https://example.com/fr/\\nx-default https://example.com/",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "robots-txt-generator",
    "name": "Robots.txt Generator",
    "description": "Build basic robots.txt instructions with optional sitemap URL.",
    "fields": [
      {
        "label": "User-agent",
        "value": "*",
        "type": "text"
      },
      {
        "label": "Disallow paths (one per line)",
        "value": "/admin/",
        "type": "textarea"
      },
      {
        "label": "Allow paths (optional)",
        "value": "/",
        "type": "textarea"
      },
      {
        "label": "Sitemap URL",
        "value": "https://example.com/sitemap.xml",
        "type": "text"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "sitemap-generator",
    "name": "XML Sitemap Generator",
    "description": "Generate a sitemap XML document from absolute page URLs.",
    "fields": [
      {
        "label": "One absolute URL per line",
        "value": "https://example.com/\\nhttps://example.com/about",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "keyword-density-checker",
    "name": "Keyword Density Checker",
    "description": "Count exact whole-word occurrences of a keyword or phrase.",
    "fields": [
      {
        "label": "Content",
        "value": "",
        "type": "textarea"
      },
      {
        "label": "Keyword or phrase",
        "value": "",
        "type": "text"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "article-schema-generator",
    "name": "Article Schema Generator",
    "description": "Construct Article JSON-LD from verified article information.",
    "fields": [
      {
        "label": "Headline",
        "value": "",
        "type": "text"
      },
      {
        "label": "Author name",
        "value": "",
        "type": "text"
      },
      {
        "label": "Article URL",
        "value": "https://example.com/article",
        "type": "text"
      },
      {
        "label": "Publication date (YYYY-MM-DD)",
        "value": "2026-01-01",
        "type": "text"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "breadcrumb-schema-generator",
    "name": "Breadcrumb Schema Generator",
    "description": "Build BreadcrumbList JSON-LD from visible navigation links.",
    "fields": [
      {
        "label": "One label | URL per line",
        "value": "Home | https://example.com/\\nTools | https://example.com/tools",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "faq-schema-generator",
    "name": "FAQ Schema Generator",
    "description": "Create FAQPage JSON-LD from questions and answers already visible on a page.",
    "fields": [
      {
        "label": "One question | answer per line",
        "value": "What does this tool do? | It creates a draft schema.",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "website-schema-generator",
    "name": "Website Schema Generator",
    "description": "Create WebSite JSON-LD with site name and homepage URL.",
    "fields": [
      {
        "label": "Website name",
        "value": "Example",
        "type": "text"
      },
      {
        "label": "Homepage",
        "value": "https://example.com/",
        "type": "text"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "product-schema-generator",
    "name": "Product Schema Generator",
    "description": "Draft Product JSON-LD with a real price, currency and URL.",
    "fields": [
      {
        "label": "Product name",
        "value": "",
        "type": "text"
      },
      {
        "label": "Price",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Currency code",
        "value": "USD",
        "type": "text"
      },
      {
        "label": "Product URL",
        "value": "https://example.com/product",
        "type": "text"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "schema-markup-generator",
    "name": "Schema Markup Generator",
    "description": "Wrap a JSON object in schema.org JSON-LD with a selected type.",
    "fields": [
      {
        "label": "Type",
        "value": "Organization",
        "type": "select",
        "options": [
          "Organization",
          "Person",
          "WebPage",
          "SoftwareApplication",
          "LocalBusiness",
          "Event"
        ]
      },
      {
        "label": "Properties as JSON",
        "value": "{\"name\":\"Example\"}",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "serp-pixel-checker",
    "name": "SERP Pixel Checker",
    "description": "Estimate text pixel width in a reference font; actual search snippets vary.",
    "fields": [
      {
        "label": "Title or description",
        "value": "Free online tools for everyday work",
        "type": "text"
      },
      {
        "label": "Font size in px",
        "value": "20",
        "type": "number"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "border-radius-generator",
    "name": "Border Radius Generator",
    "description": "Create CSS border-radius values for four corners.",
    "fields": [
      {
        "label": "Top left (px)",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Top right (px)",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Bottom right (px)",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Bottom left (px)",
        "value": "12",
        "type": "number"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "css-shadow-generator",
    "name": "CSS Shadow Generator",
    "description": "Build CSS box-shadow declarations with offset, blur, spread and color.",
    "fields": [
      {
        "label": "Horizontal offset",
        "value": "0",
        "type": "number"
      },
      {
        "label": "Vertical offset",
        "value": "8",
        "type": "number"
      },
      {
        "label": "Blur",
        "value": "24",
        "type": "number"
      },
      {
        "label": "Spread",
        "value": "0",
        "type": "number"
      },
      {
        "label": "Color hex",
        "value": "#000000",
        "type": "text"
      },
      {
        "label": "Opacity (0–100)",
        "value": "15",
        "type": "number"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "css-gradient-generator",
    "name": "CSS Gradient Generator",
    "description": "Generate a two-color CSS linear gradient.",
    "fields": [
      {
        "label": "First color",
        "value": "#5c60ef",
        "type": "text"
      },
      {
        "label": "Second color",
        "value": "#9a68e7",
        "type": "text"
      },
      {
        "label": "Angle (degrees)",
        "value": "120",
        "type": "number"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "css-button-generator",
    "name": "CSS Button Generator",
    "description": "Generate CSS styling for a button from colors, spacing and corner radius.",
    "fields": [
      {
        "label": "Background",
        "value": "#5c60ef",
        "type": "text"
      },
      {
        "label": "Text color",
        "value": "#ffffff",
        "type": "text"
      },
      {
        "label": "Horizontal padding (px)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Vertical padding (px)",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Radius (px)",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "glassmorphism-generator",
    "name": "Glassmorphism Generator",
    "description": "Create frosted-glass CSS using transparent background and backdrop blur.",
    "fields": [
      {
        "label": "Base color",
        "value": "#ffffff",
        "type": "text"
      },
      {
        "label": "Opacity (%)",
        "value": "30",
        "type": "number"
      },
      {
        "label": "Blur (px)",
        "value": "16",
        "type": "number"
      },
      {
        "label": "Radius (px)",
        "value": "16",
        "type": "number"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "color-palette-generator",
    "name": "Color Palette Generator",
    "description": "Create light and dark variations around a base hexadecimal color.",
    "fields": [
      {
        "label": "Base hex",
        "value": "#5c60ef",
        "type": "text"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "color-converter",
    "name": "Color Converter",
    "description": "Convert a six-digit HEX color to RGB, HSL and CMYK.",
    "fields": [
      {
        "label": "HEX color",
        "value": "#5c60ef",
        "type": "text"
      }
    ]
  },
  {
    "category": "Web",
    "slug": "browser-information",
    "name": "Browser Information",
    "description": "View reported browser language, timezone, screen size and user-agent.",
    "fields": []
  },
  {
    "category": "Web",
    "slug": "website-manifest-generator",
    "name": "Website Manifest Generator",
    "description": "Create a basic web app manifest JSON with name, start URL and theme colors.",
    "fields": [
      {
        "label": "Name",
        "value": "My website",
        "type": "text"
      },
      {
        "label": "Short name",
        "value": "My site",
        "type": "text"
      },
      {
        "label": "Start URL",
        "value": "/",
        "type": "text"
      },
      {
        "label": "Theme color",
        "value": "#5c60ef",
        "type": "text"
      },
      {
        "label": "Background color",
        "value": "#ffffff",
        "type": "text"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "business-day-calculator",
    "name": "Business Day Calculator",
    "description": "Count Monday–Friday dates inclusively, excluding supplied holidays.",
    "fields": [
      {
        "label": "Start date",
        "value": "2026-01-01",
        "type": "date"
      },
      {
        "label": "End date",
        "value": "2026-01-31",
        "type": "date"
      },
      {
        "label": "Holiday dates (optional, one YYYY-MM-DD per line)",
        "value": "",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "timezone-converter",
    "name": "Timezone Converter",
    "description": "Convert an ISO timestamp to a selected IANA timezone.",
    "fields": [
      {
        "label": "ISO date/time",
        "value": "2026-01-01T12:00:00Z",
        "type": "text"
      },
      {
        "label": "IANA timezone",
        "value": "Asia/Karachi",
        "type": "text"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "search-snippet-preview",
    "name": "Search Snippet Preview",
    "description": "Draft a text preview of a search title, page URL and description; actual snippets may differ.",
    "fields": [
      {
        "label": "Title",
        "value": "Free tools for everyday work",
        "type": "text"
      },
      {
        "label": "URL",
        "value": "https://example.com/tools",
        "type": "text"
      },
      {
        "label": "Description",
        "value": "Browse practical browser-based utilities.",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "SEO",
    "slug": "open-graph-preview",
    "name": "Open Graph Preview",
    "description": "Preview social link card text from supplied title, description and URL.",
    "fields": [
      {
        "label": "Page title",
        "value": "Example",
        "type": "text"
      },
      {
        "label": "Description",
        "value": "A useful website.",
        "type": "textarea"
      },
      {
        "label": "URL",
        "value": "https://example.com/",
        "type": "text"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "neumorphism-generator",
    "name": "Neumorphism Generator",
    "description": "Produce soft raised-surface CSS with paired light and dark shadows.",
    "fields": [
      {
        "label": "Background hex",
        "value": "#e0e0e0",
        "type": "text"
      },
      {
        "label": "Distance (px)",
        "value": "8",
        "type": "number"
      },
      {
        "label": "Blur (px)",
        "value": "16",
        "type": "number"
      },
      {
        "label": "Radius (px)",
        "value": "20",
        "type": "number"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "regex-tester",
    "name": "Regex Tester",
    "description": "Find regular expression matches and their positions in sample text.",
    "fields": [
      {
        "label": "Pattern",
        "value": "\\\\bword\\\\b",
        "type": "text"
      },
      {
        "label": "Flags",
        "value": "gi",
        "type": "text"
      },
      {
        "label": "Sample text",
        "value": "A word appears twice: word.",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "xml-formatter",
    "name": "XML Formatter",
    "description": "Indent XML elements where doing so will not modify existing text content.",
    "fields": [
      {
        "label": "XML",
        "value": "<root><item>Value</item><item>Another</item></root>",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "html-formatter",
    "name": "HTML Formatter",
    "description": "Parse HTML and format element-only sections; text-containing elements remain intact.",
    "fields": [
      {
        "label": "HTML",
        "value": "<main><section><h1>Hello</h1></section></main>",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Security",
    "slug": "password-strength-checker",
    "name": "Password Strength Checker",
    "description": "Review password length, repetition and character variety locally; not a crack-time guarantee.",
    "fields": [
      {
        "label": "Password",
        "value": "",
        "type": "password"
      }
    ]
  },
  {
    "category": "Office",
    "slug": "csv-merge",
    "name": "CSV Merge",
    "description": "Combine two CSV tables with identical headers.",
    "fields": [
      {
        "label": "First CSV",
        "value": "name,city\\nAli,Karachi",
        "type": "textarea"
      },
      {
        "label": "Second CSV",
        "value": "name,city\\nSara,Lahore",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Office",
    "slug": "csv-split",
    "name": "CSV Split",
    "description": "Extract a selected range of CSV data rows with the header included.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,city\\nAli,Karachi\\nSara,Lahore",
        "type": "textarea"
      },
      {
        "label": "First data row",
        "value": "1",
        "type": "number"
      },
      {
        "label": "Last data row",
        "value": "1",
        "type": "number"
      }
    ]
  },
  {
    "category": "Office",
    "slug": "csv-viewer",
    "name": "CSV Viewer",
    "description": "Inspect CSV rows as labeled records with header and column count.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,city\\nAli,Karachi\\nSara,Lahore",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Web",
    "slug": "user-agent-parser",
    "name": "User Agent Parser",
    "description": "Inspect common browser and operating system clues from a user-agent string.",
    "fields": [
      {
        "label": "User-agent string",
        "value": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "age-timeline",
    "name": "Age Timeline",
    "description": "Calculate elapsed weeks and days since a birth date and a selected reference date.",
    "fields": [
      {
        "label": "Birth date",
        "value": "2000-01-01",
        "type": "date"
      },
      {
        "label": "Reference date",
        "value": "2026-12-24",
        "type": "date"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "meeting-planner",
    "name": "Meeting Planner",
    "description": "Compare an ISO meeting timestamp across several IANA time zones.",
    "fields": [
      {
        "label": "ISO date/time",
        "value": "2026-12-24T15:00:00Z",
        "type": "text"
      },
      {
        "label": "Time zones (one per line)",
        "value": "Asia/Karachi\\nEurope/London\\nAmerica/New_York\\nAustralia/Sydney",
        "type": "textarea"
      }
    ]
  }
];
utilityDefinitions.push(...[
  {
    "category": "Construction",
    "slug": "concrete-calculator",
    "name": "Concrete Volume Calculator",
    "description": "Estimate cubic metres of concrete for a rectangular slab, including a waste allowance.",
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
        "label": "Depth (cm)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Extra allowance (%)",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Construction",
    "slug": "brick-calculator",
    "name": "Brick Quantity Calculator",
    "description": "Estimate brick count using wall area, brick face dimensions and mortar joint width.",
    "fields": [
      {
        "label": "Net wall area (m²)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Brick length (cm)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Brick height (cm)",
        "value": "6",
        "type": "number"
      },
      {
        "label": "Joint thickness (cm)",
        "value": "1",
        "type": "number"
      },
      {
        "label": "Waste (%)",
        "value": "5",
        "type": "number"
      }
    ]
  },
  {
    "category": "Construction",
    "slug": "paint-calculator",
    "name": "Paint Coverage Calculator",
    "description": "Estimate paint litres from net surface area, number of coats, coverage and extra allowance.",
    "fields": [
      {
        "label": "Net surface area (m²)",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Coats",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Coverage (m² per litre)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Allowance (%)",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Construction",
    "slug": "tile-calculator",
    "name": "Tile Quantity Calculator",
    "description": "Estimate tile quantity from surface area, tile dimensions and cutting allowance.",
    "fields": [
      {
        "label": "Area (m²)",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Tile length (cm)",
        "value": "60",
        "type": "number"
      },
      {
        "label": "Tile width (cm)",
        "value": "60",
        "type": "number"
      },
      {
        "label": "Waste (%)",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Construction",
    "slug": "steel-weight-calculator",
    "name": "Steel Round Bar Weight Calculator",
    "description": "Estimate the mass of solid round steel bars from diameter, length and count using 7850 kg/m³ density.",
    "fields": [
      {
        "label": "Diameter (mm)",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Length per bar (m)",
        "value": "6",
        "type": "number"
      },
      {
        "label": "Bar count",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Construction",
    "slug": "flooring-calculator",
    "name": "Flooring Box Calculator",
    "description": "Calculate how many flooring packages to buy using room area, pack coverage and waste percentage.",
    "fields": [
      {
        "label": "Area (m²)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Pack coverage (m²)",
        "value": "2.2",
        "type": "number"
      },
      {
        "label": "Waste (%)",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Construction",
    "slug": "sand-volume-calculator",
    "name": "Sand Volume Calculator",
    "description": "Estimate loose sand volume and mass using dimensions and a bulk density you supply.",
    "fields": [
      {
        "label": "Length (m)",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Width (m)",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Depth (cm)",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Bulk density (kg/m³)",
        "value": "1600",
        "type": "number"
      }
    ]
  },
  {
    "category": "Construction",
    "slug": "construction-cost-calculator",
    "name": "Construction Cost Estimator",
    "description": "Estimate a project budget from floor area, cost per square metre and contingency.",
    "fields": [
      {
        "label": "Floor area (m²)",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Cost per m² (your currency)",
        "value": "500",
        "type": "number"
      },
      {
        "label": "Contingency (%)",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Construction",
    "slug": "wallpaper-calculator",
    "name": "Wallpaper Roll Calculator",
    "description": "Estimate wallpaper roll count from wall width, height, roll size and pattern repeat.",
    "fields": [
      {
        "label": "Total wall width (m)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Wall height (m)",
        "value": "2.5",
        "type": "number"
      },
      {
        "label": "Roll width (m)",
        "value": "0.53",
        "type": "number"
      },
      {
        "label": "Roll length (m)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Pattern repeat (m; 0 for none)",
        "value": "0",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "seller-profit-calculator",
    "name": "Seller Profit Calculator",
    "description": "Calculate net profit per order after product, shipping, variable fees and other expenses.",
    "fields": [
      {
        "label": "Sale price",
        "value": "50",
        "type": "number"
      },
      {
        "label": "Product cost",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Shipping cost",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Fee (%)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Other cost",
        "value": "2",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "selling-price-calculator",
    "name": "Target Margin Selling Price Calculator",
    "description": "Calculate the sale price required to reach a specified margin after percentage selling fees.",
    "fields": [
      {
        "label": "Total fixed cost per sale",
        "value": "30",
        "type": "number"
      },
      {
        "label": "Fee (% of sale price)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Target margin (%)",
        "value": "20",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "break-even-calculator",
    "name": "Break-Even Units Calculator",
    "description": "Calculate how many units must be sold to cover fixed costs at a given contribution per unit.",
    "fields": [
      {
        "label": "Fixed costs",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Sale price per unit",
        "value": "25",
        "type": "number"
      },
      {
        "label": "Variable cost per unit",
        "value": "15",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "roas-calculator",
    "name": "ROAS Calculator",
    "description": "Calculate return on ad spend as a ratio and percentage using ad-attributed revenue.",
    "fields": [
      {
        "label": "Revenue from ads",
        "value": "500",
        "type": "number"
      },
      {
        "label": "Ad spend",
        "value": "100",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "shipping-dimensional-weight-calculator",
    "name": "Dimensional Shipping Weight Calculator",
    "description": "Compare actual parcel weight with dimensional weight using a carrier divisor you enter.",
    "fields": [
      {
        "label": "Length (cm)",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Width (cm)",
        "value": "30",
        "type": "number"
      },
      {
        "label": "Height (cm)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Actual weight (kg)",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Divisor (cm³/kg)",
        "value": "5000",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "product-markup-calculator",
    "name": "Product Markup Calculator",
    "description": "Calculate selling price and gross margin from cost and a chosen markup percentage.",
    "fields": [
      {
        "label": "Unit cost",
        "value": "40",
        "type": "number"
      },
      {
        "label": "Markup (%)",
        "value": "25",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "conversion-rate-calculator",
    "name": "Store Conversion Rate Calculator",
    "description": "Find the percentage of visits that converted into orders or another defined event.",
    "fields": [
      {
        "label": "Visits",
        "value": "1200",
        "type": "number"
      },
      {
        "label": "Conversions",
        "value": "36",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "customer-acquisition-cost-calculator",
    "name": "Customer Acquisition Cost Calculator",
    "description": "Calculate average marketing and sales spend per newly acquired customer.",
    "fields": [
      {
        "label": "Total acquisition spend",
        "value": "1200",
        "type": "number"
      },
      {
        "label": "New customers",
        "value": "40",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "weighted-grade-calculator",
    "name": "Weighted Grade Calculator",
    "description": "Calculate a weighted academic grade from assessment marks and relative weights.",
    "fields": [
      {
        "label": "Scores and weights (one pair per line)",
        "value": "80,40\n90,60",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "gpa-calculator",
    "name": "Credit Weighted GPA Calculator",
    "description": "Calculate GPA from numeric grade points and course credits, using the scale you enter.",
    "fields": [
      {
        "label": "Grade points, credits (one course per line)",
        "value": "4,3\n3,3\n3.5,2",
        "type": "textarea"
      },
      {
        "label": "Maximum grade point",
        "value": "4",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "median-calculator",
    "name": "Median Calculator",
    "description": "Find the middle value of a sorted numeric dataset, averaging the middle pair for even counts.",
    "fields": [
      {
        "label": "Numbers",
        "value": "2, 8, 3, 5",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "standard-deviation-calculator",
    "name": "Standard Deviation Calculator",
    "description": "Calculate population or sample standard deviation from a list of numbers.",
    "fields": [
      {
        "label": "Numbers",
        "value": "2,4,4,4,5,5,7,9",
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
    ]
  },
  {
    "category": "Education",
    "slug": "fraction-simplifier",
    "name": "Fraction Simplifier",
    "description": "Reduce an integer fraction to lowest terms and normalize its denominator sign.",
    "fields": [
      {
        "label": "Numerator",
        "value": "18",
        "type": "number"
      },
      {
        "label": "Denominator",
        "value": "24",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "gcd-lcm-calculator",
    "name": "GCD and LCM Calculator",
    "description": "Find the greatest common divisor and least common multiple of two positive integers.",
    "fields": [
      {
        "label": "First integer",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Second integer",
        "value": "18",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "quadratic-equation-solver",
    "name": "Quadratic Equation Solver",
    "description": "Solve ax² + bx + c = 0 and show real or complex roots.",
    "fields": [
      {
        "label": "a",
        "value": "1",
        "type": "number"
      },
      {
        "label": "b",
        "value": "-5",
        "type": "number"
      },
      {
        "label": "c",
        "value": "6",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "pythagorean-calculator",
    "name": "Right Triangle Hypotenuse Calculator",
    "description": "Calculate the hypotenuse of a right triangle from its two perpendicular sides.",
    "fields": [
      {
        "label": "Leg A",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Leg B",
        "value": "4",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "percentage-change-calculator",
    "name": "Percentage Change Calculator",
    "description": "Calculate percent increase or decrease from an original value to a new value.",
    "fields": [
      {
        "label": "Original value",
        "value": "80",
        "type": "number"
      },
      {
        "label": "New value",
        "value": "100",
        "type": "number"
      }
    ]
  },
  {
    "category": "Network",
    "slug": "ipv4-validator",
    "name": "IPv4 Address Validator",
    "description": "Check whether an IPv4 address uses four valid decimal octets.",
    "fields": [
      {
        "label": "IPv4 address",
        "value": "192.168.1.10",
        "type": "text"
      }
    ]
  },
  {
    "category": "Network",
    "slug": "ipv4-subnet-calculator",
    "name": "IPv4 Subnet Calculator",
    "description": "Calculate a network address, subnet mask, broadcast address and address count from IPv4 CIDR.",
    "fields": [
      {
        "label": "IPv4 CIDR",
        "value": "192.168.1.35/24",
        "type": "text"
      }
    ]
  },
  {
    "category": "Network",
    "slug": "download-time-calculator",
    "name": "Download Time Calculator",
    "description": "Estimate transfer time from file size in MB and connection speed in Mbps.",
    "fields": [
      {
        "label": "File size (decimal MB)",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Connection speed (Mbps)",
        "value": "100",
        "type": "number"
      }
    ]
  },
  {
    "category": "Network",
    "slug": "bandwidth-calculator",
    "name": "Required Bandwidth Calculator",
    "description": "Calculate ideal transfer bandwidth in Mbps for a file size and target transfer duration.",
    "fields": [
      {
        "label": "File size (decimal MB)",
        "value": "500",
        "type": "number"
      },
      {
        "label": "Time (seconds)",
        "value": "60",
        "type": "number"
      }
    ]
  },
  {
    "category": "Network",
    "slug": "url-parser",
    "name": "URL Parser",
    "description": "Break an absolute HTTP or HTTPS URL into its origin, path, query parameters and fragment.",
    "fields": [
      {
        "label": "URL",
        "value": "https://example.com/products?sort=price#top",
        "type": "text"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "color-contrast-checker",
    "name": "WCAG Color Contrast Checker",
    "description": "Calculate WCAG contrast ratio for two opaque six-digit HEX colors and check common AA/AAA text thresholds.",
    "fields": [
      {
        "label": "Foreground",
        "value": "#222222",
        "type": "text"
      },
      {
        "label": "Background",
        "value": "#ffffff",
        "type": "text"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "aspect-ratio-calculator",
    "name": "Aspect Ratio Calculator",
    "description": "Simplify image or video dimensions and calculate proportional height for a new width.",
    "fields": [
      {
        "label": "Original width (px)",
        "value": "1920",
        "type": "number"
      },
      {
        "label": "Original height (px)",
        "value": "1080",
        "type": "number"
      },
      {
        "label": "New width (px)",
        "value": "1280",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "unit-price-calculator",
    "name": "Unit Price Calculator",
    "description": "Compare the cost per single unit for two package options.",
    "fields": [
      {
        "label": "Package A price",
        "value": "6",
        "type": "number"
      },
      {
        "label": "Package A quantity",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Package B price",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Package B quantity",
        "value": "24",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "average-speed-calculator",
    "name": "Average Speed Calculator",
    "description": "Calculate average travel speed in kilometres per hour and metres per second.",
    "fields": [
      {
        "label": "Distance (km)",
        "value": "150",
        "type": "number"
      },
      {
        "label": "Elapsed time (hours)",
        "value": "2.5",
        "type": "number"
      }
    ]
  },
  {
    "category": "Social",
    "slug": "whatsapp-link-generator",
    "name": "WhatsApp Click to Chat Link Generator",
    "description": "Create a WhatsApp click-to-chat URL with an international phone number and optional prefilled message.",
    "fields": [
      {
        "label": "International phone number (digits)",
        "value": "923001234567",
        "type": "text"
      },
      {
        "label": "Message",
        "value": "Hello, I have a question.",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Social",
    "slug": "hashtag-formatter",
    "name": "Hashtag Formatter",
    "description": "Turn a list of phrases into deduplicated hashtags and count the final tags.",
    "fields": [
      {
        "label": "Phrases, one per line",
        "value": "web design\nSEO tips\nweb design",
        "type": "textarea"
      }
    ]
  }
]);
utilityDefinitions.push(...[
  {
    "category": "Text",
    "slug": "word-frequency-counter",
    "name": "Word Frequency Counter",
    "description": "Count occurrences of each word in a text passage, including common words.",
    "fields": [
      {
        "label": "Text",
        "value": "Red blue red green blue red",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "reading-time-calculator",
    "name": "Reading Time Calculator",
    "description": "Estimate silent reading time from word count and a custom reading speed.",
    "fields": [
      {
        "label": "Text",
        "value": "A short example has five words.",
        "type": "textarea"
      },
      {
        "label": "Words per minute",
        "value": "200",
        "type": "number"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "speaking-time-calculator",
    "name": "Speaking Time Calculator",
    "description": "Estimate a script's spoken duration using a chosen words-per-minute pace.",
    "fields": [
      {
        "label": "Script",
        "value": "Welcome to the show and thank you for joining us.",
        "type": "textarea"
      },
      {
        "label": "Words per minute",
        "value": "120",
        "type": "number"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "line-number-generator",
    "name": "Add Line Numbers to Text",
    "description": "Prefix every input line with a sequential number starting at a chosen value.",
    "fields": [
      {
        "label": "Text",
        "value": "First\nSecond\nThird",
        "type": "textarea"
      },
      {
        "label": "Starting number",
        "value": "1",
        "type": "number"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "remove-blank-lines",
    "name": "Remove Blank Lines",
    "description": "Delete empty or whitespace-only lines while preserving other line content.",
    "fields": [
      {
        "label": "Text",
        "value": "first\n\n  \nsecond",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "shuffle-lines",
    "name": "Shuffle Text Lines",
    "description": "Randomize the order of lines using browser cryptographic randomness.",
    "fields": [
      {
        "label": "Text",
        "value": "apple\nbanana\ncherry",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "extract-email-addresses",
    "name": "Email Address Extractor",
    "description": "Extract distinct common email address patterns from pasted text.",
    "fields": [
      {
        "label": "Text",
        "value": "Contact hello@example.com or team@example.org",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "extract-urls",
    "name": "URL Extractor",
    "description": "Find distinct HTTP and HTTPS URLs in plain text without visiting them.",
    "fields": [
      {
        "label": "Text",
        "value": "See https://example.com and https://example.org/page",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "text-prefix-suffix",
    "name": "Add Prefix and Suffix to Lines",
    "description": "Attach a custom prefix and suffix to every input line.",
    "fields": [
      {
        "label": "Text",
        "value": "apple\npear",
        "type": "textarea"
      },
      {
        "label": "Prefix",
        "value": "- ",
        "type": "text"
      },
      {
        "label": "Suffix",
        "value": "!",
        "type": "text"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "text-truncator",
    "name": "Text Truncator",
    "description": "Shorten text to a maximum number of Unicode code points, with an optional ellipsis.",
    "fields": [
      {
        "label": "Text",
        "value": "Hello world",
        "type": "textarea"
      },
      {
        "label": "Maximum characters",
        "value": "8",
        "type": "number"
      },
      {
        "label": "Add ellipsis",
        "value": "Yes",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "text-to-hex",
    "name": "Text to Hex Converter",
    "description": "Encode text as hexadecimal UTF-8 bytes.",
    "fields": [
      {
        "label": "Text",
        "value": "Hello",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "hex-to-text",
    "name": "Hex to Text Converter",
    "description": "Decode pairs of hexadecimal bytes as UTF-8 text.",
    "fields": [
      {
        "label": "Hex bytes",
        "value": "48656c6c6f",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "number-base-converter",
    "name": "Number Base Converter",
    "description": "Convert signed whole numbers between bases 2 through 36 without losing large-integer precision.",
    "fields": [
      {
        "label": "Number",
        "value": "FF",
        "type": "text"
      },
      {
        "label": "From base",
        "value": "16",
        "type": "number"
      },
      {
        "label": "To base",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "unicode-codepoint-converter",
    "name": "Unicode Code Point Inspector",
    "description": "List Unicode code point values for characters in a text string.",
    "fields": [
      {
        "label": "Text",
        "value": "A😀",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "json-string-escape",
    "name": "JSON String Escape",
    "description": "Encode text into a valid quoted JSON string literal.",
    "fields": [
      {
        "label": "Text",
        "value": "Line 1\nLine 2",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "json-string-unescape",
    "name": "JSON String Unescape",
    "description": "Decode a quoted JSON string literal back into its original text.",
    "fields": [
      {
        "label": "JSON string",
        "value": "\"Line 1\\nLine 2\"",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "json-key-extractor",
    "name": "JSON Key Path Extractor",
    "description": "List paths to fields and array values in a JSON document.",
    "fields": [
      {
        "label": "JSON",
        "value": "{\"user\":{\"name\":\"Ali\"},\"tags\":[\"a\",\"b\"]}",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "json-array-sorter",
    "name": "JSON Array Sorter",
    "description": "Sort a JSON array of numbers or an array of strings.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[8,2,10,1]",
        "type": "textarea"
      },
      {
        "label": "Direction",
        "value": "Ascending",
        "type": "select",
        "options": [
          "Ascending",
          "Descending"
        ]
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "url-query-builder",
    "name": "URL Query Builder",
    "description": "Append or replace query parameters in an HTTP or HTTPS URL using key=value lines.",
    "fields": [
      {
        "label": "Base URL",
        "value": "https://example.com/search",
        "type": "text"
      },
      {
        "label": "Parameters",
        "value": "q=free tools\npage=2",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "base64url-encoder",
    "name": "Base64URL Encoder",
    "description": "Encode UTF-8 text into the URL-safe Base64 alphabet without padding.",
    "fields": [
      {
        "label": "Text",
        "value": "hello?",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "base64url-decoder",
    "name": "Base64URL Decoder",
    "description": "Decode URL-safe Base64 text as UTF-8 characters.",
    "fields": [
      {
        "label": "Base64URL",
        "value": "aGVsbG8_",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Security",
    "slug": "sha512-hash-generator",
    "name": "SHA-512 Hash Generator",
    "description": "Generate a SHA-512 hexadecimal digest of UTF-8 text locally.",
    "fields": [
      {
        "label": "Text",
        "value": "abc",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Security",
    "slug": "sha384-hash-generator",
    "name": "SHA-384 Hash Generator",
    "description": "Generate a SHA-384 digest from UTF-8 text for checksum comparisons.",
    "fields": [
      {
        "label": "Text",
        "value": "abc",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Security",
    "slug": "secure-token-generator",
    "name": "Secure Random Token Generator",
    "description": "Generate random hexadecimal tokens from cryptographically secure browser bytes.",
    "fields": [
      {
        "label": "Random bytes",
        "value": "32",
        "type": "number"
      },
      {
        "label": "Number of tokens",
        "value": "2",
        "type": "number"
      }
    ]
  },
  {
    "category": "Security",
    "slug": "hmac-sha256-generator",
    "name": "HMAC-SHA256 Generator",
    "description": "Compute a keyed HMAC-SHA256 digest for a message using Web Crypto.",
    "fields": [
      {
        "label": "Message",
        "value": "The quick brown fox jumps over the lazy dog",
        "type": "textarea"
      },
      {
        "label": "Secret key (test value)",
        "value": "key",
        "type": "password"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "date-difference-calculator",
    "name": "Date Difference Calculator",
    "description": "Count calendar days and full weeks between two dates using UTC dates.",
    "fields": [
      {
        "label": "Start date",
        "value": "2026-01-01",
        "type": "date"
      },
      {
        "label": "End date",
        "value": "2026-01-31",
        "type": "date"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "add-days-to-date",
    "name": "Add or Subtract Days from Date",
    "description": "Find the calendar date a specified number of days before or after a starting date.",
    "fields": [
      {
        "label": "Starting date",
        "value": "2026-12-24",
        "type": "date"
      },
      {
        "label": "Days to add (negative to subtract)",
        "value": "7",
        "type": "number"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "day-of-week-calculator",
    "name": "Day of Week Calculator",
    "description": "Find the weekday corresponding to a Gregorian calendar date.",
    "fields": [
      {
        "label": "Date",
        "value": "2026-12-24",
        "type": "date"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "week-number-calculator",
    "name": "ISO Week Number Calculator",
    "description": "Find the ISO 8601 week number and week-year for a date.",
    "fields": [
      {
        "label": "Date",
        "value": "2027-01-01",
        "type": "date"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "time-duration-calculator",
    "name": "Time Duration Calculator",
    "description": "Calculate elapsed minutes and hours between two clock times, crossing midnight if necessary.",
    "fields": [
      {
        "label": "Start time",
        "value": "22:30",
        "type": "time"
      },
      {
        "label": "End time",
        "value": "01:15",
        "type": "time"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "work-hours-calculator",
    "name": "Work Hours Calculator",
    "description": "Calculate net working hours after a break and estimate pay at a supplied hourly rate.",
    "fields": [
      {
        "label": "Start time",
        "value": "09:00",
        "type": "time"
      },
      {
        "label": "End time",
        "value": "17:30",
        "type": "time"
      },
      {
        "label": "Break minutes",
        "value": "30",
        "type": "number"
      },
      {
        "label": "Hourly rate",
        "value": "20",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "mode-calculator",
    "name": "Mode Calculator",
    "description": "Find all most frequently occurring numeric values in a dataset.",
    "fields": [
      {
        "label": "Numbers",
        "value": "1,2,2,3,3,4",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "range-calculator",
    "name": "Data Range Calculator",
    "description": "Calculate minimum, maximum and range from a numeric dataset.",
    "fields": [
      {
        "label": "Numbers",
        "value": "5,2,8,12",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "factorial-calculator",
    "name": "Factorial Calculator",
    "description": "Find the exact factorial of an integer from zero through 1000.",
    "fields": [
      {
        "label": "Nonnegative integer",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "prime-number-checker",
    "name": "Prime Number Checker",
    "description": "Determine whether a whole number up to one trillion is prime.",
    "fields": [
      {
        "label": "Integer",
        "value": "97",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "permutation-combination-calculator",
    "name": "Permutation and Combination Calculator",
    "description": "Calculate exact nPr and nCr counts for selections without replacement.",
    "fields": [
      {
        "label": "Total items n",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Chosen items r",
        "value": "3",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "circle-calculator",
    "name": "Circle Calculator",
    "description": "Calculate circle area, circumference and diameter from a radius.",
    "fields": [
      {
        "label": "Radius",
        "value": "5",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "triangle-area-calculator",
    "name": "Triangle Area Calculator",
    "description": "Calculate triangle area using perpendicular height and base length.",
    "fields": [
      {
        "label": "Base",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Perpendicular height",
        "value": "6",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "sphere-volume-calculator",
    "name": "Sphere Volume Calculator",
    "description": "Compute sphere volume and surface area from its radius.",
    "fields": [
      {
        "label": "Radius",
        "value": "3",
        "type": "number"
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "angle-converter",
    "name": "Angle Converter",
    "description": "Convert angles between degrees, radians and turns.",
    "fields": [
      {
        "label": "Angle",
        "value": "180",
        "type": "number"
      },
      {
        "label": "From",
        "value": "Degrees",
        "type": "select",
        "options": [
          "Degrees",
          "Radians",
          "Turns"
        ]
      },
      {
        "label": "To",
        "value": "Radians",
        "type": "select",
        "options": [
          "Degrees",
          "Radians",
          "Turns"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "frequency-converter",
    "name": "Frequency Converter",
    "description": "Convert frequency values between Hz, kHz, MHz and GHz.",
    "fields": [
      {
        "label": "Frequency",
        "value": "2400",
        "type": "number"
      },
      {
        "label": "From",
        "value": "MHz",
        "type": "select",
        "options": [
          "Hz",
          "kHz",
          "MHz",
          "GHz"
        ]
      },
      {
        "label": "To",
        "value": "GHz",
        "type": "select",
        "options": [
          "Hz",
          "kHz",
          "MHz",
          "GHz"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "force-converter",
    "name": "Force Converter",
    "description": "Convert force between newtons, kilonewtons and pound-force.",
    "fields": [
      {
        "label": "Force",
        "value": "1",
        "type": "number"
      },
      {
        "label": "From",
        "value": "kN",
        "type": "select",
        "options": [
          "N",
          "kN",
          "lbf"
        ]
      },
      {
        "label": "To",
        "value": "N",
        "type": "select",
        "options": [
          "N",
          "kN",
          "lbf"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "torque-converter",
    "name": "Torque Converter",
    "description": "Convert torque between newton metres, pound-feet and pound-inches.",
    "fields": [
      {
        "label": "Torque",
        "value": "12",
        "type": "number"
      },
      {
        "label": "From",
        "value": "lbf·in",
        "type": "select",
        "options": [
          "N·m",
          "lbf·ft",
          "lbf·in"
        ]
      },
      {
        "label": "To",
        "value": "lbf·ft",
        "type": "select",
        "options": [
          "N·m",
          "lbf·ft",
          "lbf·in"
        ]
      }
    ]
  },
  {
    "category": "Converter",
    "slug": "data-rate-converter",
    "name": "Data Rate Converter",
    "description": "Convert decimal data rates between bits and bytes per second.",
    "fields": [
      {
        "label": "Data rate",
        "value": "100",
        "type": "number"
      },
      {
        "label": "From",
        "value": "Mbps",
        "type": "select",
        "options": [
          "bps",
          "kbps",
          "Mbps",
          "Gbps",
          "B/s",
          "kB/s",
          "MB/s",
          "GB/s"
        ]
      },
      {
        "label": "To",
        "value": "MB/s",
        "type": "select",
        "options": [
          "bps",
          "kbps",
          "Mbps",
          "Gbps",
          "B/s",
          "kB/s",
          "MB/s",
          "GB/s"
        ]
      }
    ]
  },
  {
    "category": "Design",
    "slug": "px-rem-converter",
    "name": "Pixel to REM Converter",
    "description": "Convert CSS pixel values to rem using a custom root font size, or convert rem back to pixels.",
    "fields": [
      {
        "label": "Value",
        "value": "24",
        "type": "number"
      },
      {
        "label": "Root font size (px)",
        "value": "16",
        "type": "number"
      },
      {
        "label": "Conversion",
        "value": "px to rem",
        "type": "select",
        "options": [
          "px to rem",
          "rem to px"
        ]
      }
    ]
  },
  {
    "category": "Design",
    "slug": "css-clamp-generator",
    "name": "CSS Fluid Clamp Generator",
    "description": "Generate a CSS clamp expression for a size that scales between two viewport widths.",
    "fields": [
      {
        "label": "Minimum size (px)",
        "value": "16",
        "type": "number"
      },
      {
        "label": "Maximum size (px)",
        "value": "32",
        "type": "number"
      },
      {
        "label": "Minimum viewport (px)",
        "value": "320",
        "type": "number"
      },
      {
        "label": "Maximum viewport (px)",
        "value": "1280",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "cost-per-click-calculator",
    "name": "Cost per Click Calculator",
    "description": "Calculate average advertising spend per click.",
    "fields": [
      {
        "label": "Ad spend",
        "value": "150",
        "type": "number"
      },
      {
        "label": "Clicks",
        "value": "300",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "cpm-calculator",
    "name": "CPM Calculator",
    "description": "Calculate advertising cost per thousand impressions from spend and impression count.",
    "fields": [
      {
        "label": "Ad spend",
        "value": "75",
        "type": "number"
      },
      {
        "label": "Impressions",
        "value": "30000",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "ctr-calculator",
    "name": "Click Through Rate Calculator",
    "description": "Calculate click-through rate from impressions and clicks.",
    "fields": [
      {
        "label": "Impressions",
        "value": "10000",
        "type": "number"
      },
      {
        "label": "Clicks",
        "value": "250",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "cost-savings-calculator",
    "name": "Cost Savings Calculator",
    "description": "Calculate amount saved and percentage savings when replacing an old cost with a lower cost.",
    "fields": [
      {
        "label": "Original cost",
        "value": "240",
        "type": "number"
      },
      {
        "label": "New cost",
        "value": "180",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "price-percentage-increase-calculator",
    "name": "Price After Percentage Increase",
    "description": "Calculate the new price and amount added after a percentage increase.",
    "fields": [
      {
        "label": "Original price",
        "value": "80",
        "type": "number"
      },
      {
        "label": "Increase (%)",
        "value": "25",
        "type": "number"
      }
    ]
  }
]);
utilityDefinitions.push(...[
  {
    "category": "Ecommerce",
    "slug": "average-order-value-calculator",
    "name": "Average Order Value Calculator",
    "description": "Calculate average revenue per order for a reporting period.",
    "fields": [
      {
        "label": "Total revenue",
        "value": "2400",
        "type": "number"
      },
      {
        "label": "Orders",
        "value": "80",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "return-rate-calculator",
    "name": "Order Return Rate Calculator",
    "description": "Calculate the percentage of fulfilled orders returned during a defined cohort.",
    "fields": [
      {
        "label": "Fulfilled orders",
        "value": "500",
        "type": "number"
      },
      {
        "label": "Returned orders",
        "value": "25",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "inventory-turnover-calculator",
    "name": "Inventory Turnover Calculator",
    "description": "Estimate inventory turnover using cost of goods sold and average inventory value.",
    "fields": [
      {
        "label": "Cost of goods sold",
        "value": "60000",
        "type": "number"
      },
      {
        "label": "Opening inventory",
        "value": "10000",
        "type": "number"
      },
      {
        "label": "Closing inventory",
        "value": "14000",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "gross-profit-calculator",
    "name": "Gross Profit and Margin Calculator",
    "description": "Calculate gross profit, gross margin and cost ratio using net sales and cost of goods sold.",
    "fields": [
      {
        "label": "Net sales",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Cost of goods sold",
        "value": "650",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "reorder-point-calculator",
    "name": "Inventory Reorder Point Calculator",
    "description": "Calculate a simple reorder threshold from daily demand, lead time and safety stock.",
    "fields": [
      {
        "label": "Average daily units sold",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Lead time (days)",
        "value": "7",
        "type": "number"
      },
      {
        "label": "Safety stock (units)",
        "value": "20",
        "type": "number"
      }
    ]
  },
  {
    "category": "Ecommerce",
    "slug": "marketplace-fee-calculator",
    "name": "Marketplace Fee Calculator",
    "description": "Estimate total seller fees with a custom percentage, fixed charge and payment fee.",
    "fields": [
      {
        "label": "Sale amount",
        "value": "100",
        "type": "number"
      },
      {
        "label": "Marketplace fee (%)",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Payment fee (%)",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Fixed charge",
        "value": "0.3",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "ratio-calculator",
    "name": "Ratio Simplifier",
    "description": "Reduce two positive whole numbers to their simplest ratio.",
    "fields": [
      {
        "label": "First quantity",
        "value": "24",
        "type": "number"
      },
      {
        "label": "Second quantity",
        "value": "36",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "percent-of-number-calculator",
    "name": "Percent of a Number Calculator",
    "description": "Find a specified percentage of a number.",
    "fields": [
      {
        "label": "Percentage",
        "value": "15",
        "type": "number"
      },
      {
        "label": "Number",
        "value": "200",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "reverse-percentage-calculator",
    "name": "Reverse Percentage Calculator",
    "description": "Recover an original positive value from its adjusted value after a percentage increase or decrease.",
    "fields": [
      {
        "label": "Final value",
        "value": "80",
        "type": "number"
      },
      {
        "label": "Change (%)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Direction",
        "value": "Decrease",
        "type": "select",
        "options": [
          "Decrease",
          "Increase"
        ]
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "fuel-trip-cost-calculator",
    "name": "Fuel Trip Cost Calculator",
    "description": "Estimate fuel consumption and trip cost using distance, vehicle consumption and fuel price.",
    "fields": [
      {
        "label": "Trip distance (km)",
        "value": "250",
        "type": "number"
      },
      {
        "label": "Fuel consumption (L/100 km)",
        "value": "8",
        "type": "number"
      },
      {
        "label": "Fuel price per litre",
        "value": "1.5",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "electricity-cost-calculator",
    "name": "Electricity Usage Cost Calculator",
    "description": "Estimate appliance energy use and cost from wattage, daily hours, days and tariff.",
    "fields": [
      {
        "label": "Power (W)",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Hours per day",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Days",
        "value": "30",
        "type": "number"
      },
      {
        "label": "Price per kWh",
        "value": "0.25",
        "type": "number"
      }
    ]
  },
  {
    "category": "Calculator",
    "slug": "cost-per-hour-calculator",
    "name": "Cost Per Hour Calculator",
    "description": "Allocate a total recurring cost across a supplied number of hours.",
    "fields": [
      {
        "label": "Total cost",
        "value": "120",
        "type": "number"
      },
      {
        "label": "Number of hours",
        "value": "8",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "cylinder-calculator",
    "name": "Cylinder Volume and Surface Area Calculator",
    "description": "Calculate the volume and total surface area of a closed right circular cylinder.",
    "fields": [
      {
        "label": "Radius",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Height",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "rectangle-calculator",
    "name": "Rectangle Area and Perimeter Calculator",
    "description": "Calculate rectangle area, perimeter and diagonal from length and width.",
    "fields": [
      {
        "label": "Length",
        "value": "8",
        "type": "number"
      },
      {
        "label": "Width",
        "value": "6",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "fraction-operations-calculator",
    "name": "Fraction Operations Calculator",
    "description": "Add, subtract, multiply or divide two fractions and reduce the result.",
    "fields": [
      {
        "label": "First numerator",
        "value": "1",
        "type": "number"
      },
      {
        "label": "First denominator",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Operation",
        "value": "Add",
        "type": "select",
        "options": [
          "Add",
          "Subtract",
          "Multiply",
          "Divide"
        ]
      },
      {
        "label": "Second numerator",
        "value": "1",
        "type": "number"
      },
      {
        "label": "Second denominator",
        "value": "6",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "decimal-to-fraction-calculator",
    "name": "Decimal to Fraction Calculator",
    "description": "Convert a finite decimal with up to nine fractional digits to a reduced fraction.",
    "fields": [
      {
        "label": "Decimal",
        "value": "0.375",
        "type": "text"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "linear-equation-solver",
    "name": "Linear Equation Solver",
    "description": "Solve a single equation of the form ax + b = c.",
    "fields": [
      {
        "label": "Coefficient a",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Constant b",
        "value": "4",
        "type": "number"
      },
      {
        "label": "Right-hand c",
        "value": "19",
        "type": "number"
      }
    ]
  },
  {
    "category": "Education",
    "slug": "simple-probability-calculator",
    "name": "Simple Probability Calculator",
    "description": "Calculate the probability of an event from equally likely favorable outcomes and total outcomes.",
    "fields": [
      {
        "label": "Favorable outcomes",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Total outcomes",
        "value": "6",
        "type": "number"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "http-status-code-lookup",
    "name": "HTTP Status Code Lookup",
    "description": "Look up common HTTP response status meanings from a built-in reference.",
    "fields": [
      {
        "label": "Status code",
        "value": "404",
        "type": "number"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "html-link-generator",
    "name": "HTML Link Generator",
    "description": "Generate a safe HTML anchor snippet from an absolute HTTP URL and link text.",
    "fields": [
      {
        "label": "Destination",
        "value": "https://example.com",
        "type": "text"
      },
      {
        "label": "Link text",
        "value": "Example",
        "type": "text"
      },
      {
        "label": "Open in new tab",
        "value": "No",
        "type": "select",
        "options": [
          "Yes",
          "No"
        ]
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "html-image-tag-generator",
    "name": "HTML Image Tag Generator",
    "description": "Generate an HTML image tag from a source URL, alternative text and optional dimensions.",
    "fields": [
      {
        "label": "Image URL",
        "value": "https://example.com/photo.png",
        "type": "text"
      },
      {
        "label": "Alternative text",
        "value": "A mountain at sunset",
        "type": "text"
      },
      {
        "label": "Width (0 omit)",
        "value": "640",
        "type": "number"
      },
      {
        "label": "Height (0 omit)",
        "value": "480",
        "type": "number"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "json-object-merger",
    "name": "JSON Object Merger",
    "description": "Shallow-merge two JSON objects with later keys replacing earlier keys.",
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
    ]
  },
  {
    "category": "Developer",
    "slug": "json-array-deduplicator",
    "name": "JSON Array Deduplicator",
    "description": "Remove repeated JSON primitive values while preserving order.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[1,2,1,\"a\",\"a\",null]",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "json-type-inspector",
    "name": "JSON Type Inspector",
    "description": "Show the top-level type and length or key count of parsed JSON.",
    "fields": [
      {
        "label": "JSON",
        "value": "{\"name\":\"Ali\",\"active\":true}",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Developer",
    "slug": "percent-encode-path-segments",
    "name": "URL Path Segment Encoder",
    "description": "Encode each slash-separated URL path segment without encoding the path separators.",
    "fields": [
      {
        "label": "Path",
        "value": "/my folder/file name.pdf",
        "type": "text"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "line-length-checker",
    "name": "Line Length Checker",
    "description": "Identify text lines that exceed a specified Unicode code point limit.",
    "fields": [
      {
        "label": "Text",
        "value": "short\nlonger line\nok",
        "type": "textarea"
      },
      {
        "label": "Maximum length",
        "value": "5",
        "type": "number"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "sentence-counter",
    "name": "Sentence Counter",
    "description": "Estimate sentence count from punctuation in a text passage.",
    "fields": [
      {
        "label": "Text",
        "value": "Hello. How are you? Fine!",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "paragraph-counter",
    "name": "Paragraph Counter",
    "description": "Count nonempty paragraphs separated by blank lines.",
    "fields": [
      {
        "label": "Text",
        "value": "First paragraph.\n\nSecond paragraph.",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "word-wrap-text",
    "name": "Word Wrap Text",
    "description": "Wrap plain text at a maximum line width without breaking ordinary words.",
    "fields": [
      {
        "label": "Text",
        "value": "one two three four five",
        "type": "textarea"
      },
      {
        "label": "Maximum width",
        "value": "10",
        "type": "number"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "unique-word-counter",
    "name": "Unique Word Counter",
    "description": "Count total and distinct case-insensitive words in text.",
    "fields": [
      {
        "label": "Text",
        "value": "red blue red green",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "camel-case-converter",
    "name": "Camel Case Converter",
    "description": "Convert space-separated or punctuated text into lower camelCase.",
    "fields": [
      {
        "label": "Text",
        "value": "hello world example",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "snake-case-converter",
    "name": "Snake Case Converter",
    "description": "Convert separated words into lowercase snake_case.",
    "fields": [
      {
        "label": "Text",
        "value": "Hello world example",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Text",
    "slug": "kebab-case-converter",
    "name": "Kebab Case Converter",
    "description": "Convert Unicode words into lowercase hyphen-separated kebab-case.",
    "fields": [
      {
        "label": "Text",
        "value": "Hello World Example",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "hex-color-inverter",
    "name": "HEX Color Inverter",
    "description": "Invert the RGB channels of a six-digit HEX color.",
    "fields": [
      {
        "label": "HEX color",
        "value": "#123456",
        "type": "text"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "color-blend-calculator",
    "name": "HEX Color Blend Calculator",
    "description": "Interpolate between two HEX colors by a chosen percentage in RGB space.",
    "fields": [
      {
        "label": "First color",
        "value": "#000000",
        "type": "text"
      },
      {
        "label": "Second color",
        "value": "#ffffff",
        "type": "text"
      },
      {
        "label": "Second color share (%)",
        "value": "50",
        "type": "number"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "css-flexbox-generator",
    "name": "CSS Flexbox Generator",
    "description": "Build a flex container declaration with alignment, direction, wrap and gap settings.",
    "fields": [
      {
        "label": "Direction",
        "value": "row",
        "type": "select",
        "options": [
          "row",
          "row-reverse",
          "column",
          "column-reverse"
        ]
      },
      {
        "label": "Justify content",
        "value": "center",
        "type": "select",
        "options": [
          "start",
          "end",
          "center",
          "space-between",
          "space-around",
          "space-evenly"
        ]
      },
      {
        "label": "Align items",
        "value": "center",
        "type": "select",
        "options": [
          "start",
          "end",
          "center",
          "stretch",
          "baseline"
        ]
      },
      {
        "label": "Wrap",
        "value": "wrap",
        "type": "select",
        "options": [
          "wrap",
          "nowrap",
          "wrap-reverse"
        ]
      },
      {
        "label": "Gap (px)",
        "value": "12",
        "type": "number"
      }
    ]
  },
  {
    "category": "Design",
    "slug": "css-grid-generator",
    "name": "CSS Grid Columns Generator",
    "description": "Generate an equal-width CSS grid with a chosen column count and gap.",
    "fields": [
      {
        "label": "Columns",
        "value": "3",
        "type": "number"
      },
      {
        "label": "Gap (px)",
        "value": "16",
        "type": "number"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "hours-minutes-calculator",
    "name": "Hours and Minutes Calculator",
    "description": "Add a list of durations written as hours:minutes, allowing hours over 24.",
    "fields": [
      {
        "label": "Durations, one per line",
        "value": "1:30\n2:45\n0:15",
        "type": "textarea"
      }
    ]
  },
  {
    "category": "Productivity",
    "slug": "seconds-to-clock-format",
    "name": "Seconds to HH MM SS Converter",
    "description": "Convert a nonnegative number of whole seconds to hours, minutes and seconds.",
    "fields": [
      {
        "label": "Seconds",
        "value": "3661",
        "type": "number"
      }
    ]
  }
]);
export const imageDefinitions:UtilityDefinition[]=[
  {
    "slug": "image-blur",
    "name": "Image Blur",
    "description": "Apply blur to an uploaded image.",
    "fields": [
      {
        "label": "Blur radius (px)",
        "value": "4",
        "type": "number"
      }
    ],
    "kind": "blur",
    "category": "Image"
  },
  {
    "slug": "image-border-creator",
    "name": "Image Border Creator",
    "description": "Add a solid colored border around an image.",
    "fields": [
      {
        "label": "Border (px)",
        "value": "12",
        "type": "number"
      },
      {
        "label": "Border color",
        "value": "#ffffff",
        "type": "text"
      }
    ],
    "kind": "border",
    "category": "Image"
  },
  {
    "slug": "image-brightness-adjuster",
    "name": "Image Brightness Adjuster",
    "description": "Adjust image brightness and export a new PNG.",
    "fields": [
      {
        "label": "Brightness (%)",
        "value": "120",
        "type": "number"
      }
    ],
    "kind": "brightness",
    "category": "Image"
  },
  {
    "slug": "image-contrast-adjuster",
    "name": "Image Contrast Adjuster",
    "description": "Increase or reduce image contrast.",
    "fields": [
      {
        "label": "Contrast (%)",
        "value": "125",
        "type": "number"
      }
    ],
    "kind": "contrast",
    "category": "Image"
  },
  {
    "slug": "image-grayscale",
    "name": "Image Grayscale",
    "description": "Convert an image to grayscale.",
    "fields": [],
    "kind": "grayscale",
    "category": "Image"
  },
  {
    "slug": "image-sepia-filter",
    "name": "Image Sepia Filter",
    "description": "Apply a sepia color effect to an image.",
    "fields": [
      {
        "label": "Sepia (%)",
        "value": "100",
        "type": "number"
      }
    ],
    "kind": "sepia",
    "category": "Image"
  },
  {
    "slug": "image-flipper",
    "name": "Image Flipper",
    "description": "Mirror an image horizontally or vertically.",
    "fields": [
      {
        "label": "Direction",
        "value": "Horizontal",
        "type": "select",
        "options": [
          "Horizontal",
          "Vertical"
        ]
      }
    ],
    "kind": "flip",
    "category": "Image"
  },
  {
    "slug": "image-cropper",
    "name": "Image Cropper",
    "description": "Crop an image to specified rectangle coordinates.",
    "fields": [
      {
        "label": "Left (px)",
        "value": "0",
        "type": "number"
      },
      {
        "label": "Top (px)",
        "value": "0",
        "type": "number"
      },
      {
        "label": "Width (px)",
        "value": "300",
        "type": "number"
      },
      {
        "label": "Height (px)",
        "value": "300",
        "type": "number"
      }
    ],
    "kind": "crop",
    "category": "Image"
  },
  {
    "slug": "image-rounded-corners",
    "name": "Image Rounded Corners",
    "description": "Round image corners and preserve transparent PNG areas.",
    "fields": [
      {
        "label": "Radius (px)",
        "value": "24",
        "type": "number"
      }
    ],
    "kind": "round",
    "category": "Image"
  },
  {
    "slug": "image-watermark",
    "name": "Image Watermark",
    "description": "Place a text watermark near the bottom right of an image.",
    "fields": [
      {
        "label": "Watermark text",
        "value": "ToolNest",
        "type": "text"
      },
      {
        "label": "Text size (px)",
        "value": "28",
        "type": "number"
      },
      {
        "label": "Opacity (%)",
        "value": "70",
        "type": "number"
      }
    ],
    "kind": "watermark",
    "category": "Image"
  },
  {
    "slug": "image-metadata-remover",
    "name": "Image Metadata Remover",
    "description": "Re-encode image pixels as PNG without original EXIF metadata.",
    "fields": [],
    "kind": "strip",
    "category": "Image"
  },
  {
    "slug": "image-sharpen",
    "name": "Image Sharpen",
    "description": "Apply a sharpening convolution to image pixels.",
    "fields": [
      {
        "label": "Strength",
        "value": "1",
        "type": "number"
      }
    ],
    "kind": "sharpen",
    "category": "Image"
  },
  {
    "slug": "image-color-picker",
    "name": "Image Color Picker",
    "description": "Read the exact RGBA color at specified image pixel coordinates.",
    "fields": [
      {
        "label": "X pixel",
        "value": "0",
        "type": "number"
      },
      {
        "label": "Y pixel",
        "value": "0",
        "type": "number"
      }
    ],
    "kind": "picker",
    "category": "Image"
  }
];
imageDefinitions.push(...[
  {
    "category": "Image",
    "slug": "image-invert",
    "name": "Invert Image Colors",
    "description": "Invert image RGB channels while keeping alpha transparency.",
    "fields": [
      {
        "label": "Invert amount (%)",
        "value": "100",
        "type": "number"
      }
    ],
    "kind": "invert"
  },
  {
    "category": "Image",
    "slug": "image-saturation",
    "name": "Image Saturation Adjuster",
    "description": "Adjust color saturation of an image and export a PNG.",
    "fields": [
      {
        "label": "Saturation (%)",
        "value": "150",
        "type": "number"
      }
    ],
    "kind": "saturation"
  },
  {
    "category": "Image",
    "slug": "image-hue-rotate",
    "name": "Image Hue Rotator",
    "description": "Rotate image hues by an angle using a canvas color filter.",
    "fields": [
      {
        "label": "Hue rotation (degrees)",
        "value": "90",
        "type": "number"
      }
    ],
    "kind": "hue"
  },
  {
    "category": "Image",
    "slug": "image-opacity",
    "name": "Image Opacity Adjuster",
    "description": "Apply an opacity percentage to image pixels and export transparent PNG.",
    "fields": [
      {
        "label": "Opacity (%)",
        "value": "50",
        "type": "number"
      }
    ],
    "kind": "opacity"
  },
  {
    "category": "Image",
    "slug": "image-pixelate",
    "name": "Image Pixelation Tool",
    "description": "Downsample and upscale an image without smoothing to create a blocky effect.",
    "fields": [
      {
        "label": "Block size (px)",
        "value": "12",
        "type": "number"
      }
    ],
    "kind": "pixelate"
  },
  {
    "category": "Image",
    "slug": "image-background-color",
    "name": "Image Background Color Tool",
    "description": "Place an uploaded image on a solid background color, flattening transparency.",
    "fields": [
      {
        "label": "Background color",
        "value": "#ffffff",
        "type": "text"
      }
    ],
    "kind": "background"
  },
  {
    "category": "Image",
    "slug": "image-threshold",
    "name": "Black and White Threshold Tool",
    "description": "Convert RGB pixels to black or white using a selected luminance threshold.",
    "fields": [
      {
        "label": "Threshold (0–255)",
        "value": "128",
        "type": "number"
      }
    ],
    "kind": "threshold"
  },
  {
    "category": "Image",
    "slug": "image-posterize",
    "name": "Image Posterize Tool",
    "description": "Reduce the number of tonal levels in each RGB channel.",
    "fields": [
      {
        "label": "Levels per channel",
        "value": "4",
        "type": "number"
      }
    ],
    "kind": "posterize"
  },
  {
    "category": "Image",
    "slug": "image-dimensions-checker",
    "name": "Image Dimensions Checker",
    "description": "Read decoded pixel dimensions, aspect ratio and original file size.",
    "fields": [],
    "kind": "dimensions"
  },
  {
    "category": "Image",
    "slug": "image-square-padding",
    "name": "Square Image Padding Tool",
    "description": "Center an image on a square canvas without cropping it.",
    "fields": [
      {
        "label": "Padding color",
        "value": "#ffffff",
        "type": "text"
      }
    ],
    "kind": "square"
  }
]);
utilityDefinitions.push(...specializedDefinitions,...extendedDefinitions,...practicalDefinitions,...workflowDefinitions);
export const newUtilityTools=[...utilityDefinitions,...imageDefinitions].map(({slug,name,description,category})=>({slug,name,description,category,icon:'tool'}));
