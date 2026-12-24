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
export const newUtilityTools=[...utilityDefinitions,...imageDefinitions].map(({slug,name,description,category})=>({slug,name,description,category,icon:'tool'}));
