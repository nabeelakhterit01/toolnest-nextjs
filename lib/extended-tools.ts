import {runPractical} from './practical-tools';
import type {UtilityDefinition} from './utility-catalog';
export type ExtendedDefinition=UtilityDefinition&{example:string;limitations:string};
export const extendedDefinitions:ExtendedDefinition[]=[
  {
    "category": "SEO",
    "slug": "utm-campaign-builder",
    "name": "UTM Campaign URL Builder",
    "description": "Append campaign tracking parameters to an existing absolute URL.",
    "fields": [
      {
        "label": "Destination URL",
        "value": "https://example.com/page",
        "type": "text"
      },
      {
        "label": "Source",
        "value": "newsletter",
        "type": "text"
      },
      {
        "label": "Medium",
        "value": "email",
        "type": "text"
      },
      {
        "label": "Campaign",
        "value": "spring",
        "type": "text"
      },
      {
        "label": "Content (optional)",
        "value": "button",
        "type": "text"
      },
      {
        "label": "Term (optional)",
        "value": "",
        "type": "text"
      }
    ],
    "example": "A newsletter link can include UTM parameters without losing unrelated query parameters.",
    "limitations": "Tracking attribution depends on platform configuration; do not include private information."
  },
  {
    "category": "SEO",
    "slug": "tracking-parameter-remover",
    "name": "Tracking Parameter Remover",
    "description": "Remove known UTM and common advertising click identifiers from a URL.",
    "fields": [
      {
        "label": "URL",
        "value": "https://example.com/page?id=7&utm_source=email&gclid=test",
        "type": "text"
      }
    ],
    "example": "Removes utm_source and gclid while preserving id=7.",
    "limitations": "Unknown tracking parameters remain; removed parameters may change attribution."
  },
  {
    "category": "SEO",
    "slug": "url-list-domain-grouper",
    "name": "URL List Domain Grouper",
    "description": "Group a pasted list of absolute URLs by hostname and count each group.",
    "fields": [
      {
        "label": "URLs, one per line",
        "value": "https://example.com/a\nhttps://example.org/b\nhttps://example.com/c",
        "type": "textarea"
      }
    ],
    "example": "Two example.com URLs and one example.org URL are grouped separately.",
    "limitations": "No network requests; subdomains are counted separately."
  },
  {
    "category": "SEO",
    "slug": "internal-external-url-classifier",
    "name": "Internal and External Link Classifier",
    "description": "Classify pasted absolute URLs relative to a selected website hostname.",
    "fields": [
      {
        "label": "Website",
        "value": "https://example.com",
        "type": "text"
      },
      {
        "label": "Links",
        "value": "https://example.com/a\nhttps://other.example/b",
        "type": "textarea"
      }
    ],
    "example": "Links on example.com are internal; another hostname is external.",
    "limitations": "Subdomains are treated as external; links are not fetched."
  },
  {
    "category": "SEO",
    "slug": "url-list-compare",
    "name": "URL List Comparison Tool",
    "description": "Find exact normalized URLs present only in either list or both.",
    "fields": [
      {
        "label": "First list",
        "value": "https://example.com/a\nhttps://example.com/b",
        "type": "textarea"
      },
      {
        "label": "Second list",
        "value": "https://example.com/b\nhttps://example.com/c",
        "type": "textarea"
      }
    ],
    "example": "Compare an old URL export against a revised sitemap list.",
    "limitations": "Query order, trailing slash and fragment differences remain meaningful."
  },
  {
    "category": "SEO",
    "slug": "url-path-depth-checker",
    "name": "URL Path Depth Checker",
    "description": "Count nonempty path segments in each supplied absolute URL.",
    "fields": [
      {
        "label": "URLs",
        "value": "https://example.com/\nhttps://example.com/blog/post",
        "type": "textarea"
      }
    ],
    "example": "A homepage has depth 0 and /blog/post has depth 2.",
    "limitations": "Path depth is not crawl depth or ranking difficulty."
  },
  {
    "category": "SEO",
    "slug": "meta-description-length-checker",
    "name": "SEO Meta Description Length Checker",
    "description": "Count characters and bytes in pasted meta descriptions, with a user-defined length limit.",
    "fields": [
      {
        "label": "Descriptions, one per line",
        "value": "A concise description.\nAnother description.",
        "type": "textarea"
      },
      {
        "label": "Character limit",
        "value": "160",
        "type": "number"
      }
    ],
    "example": "Check multiple description drafts against your preferred character target.",
    "limitations": "Search display depends on width and query; no fixed character count guarantees snippet display."
  },
  {
    "category": "SEO",
    "slug": "title-duplicate-checker",
    "name": "Duplicate SEO Title Checker",
    "description": "Identify repeated page titles in a supplied list, ignoring case and surrounding whitespace.",
    "fields": [
      {
        "label": "Titles, one per line",
        "value": "Home | Example\nAbout | Example\nhome | example",
        "type": "textarea"
      }
    ],
    "example": "Home | Example appears twice in the sample.",
    "limitations": "Checks only supplied text, not live page tags."
  },
  {
    "category": "SEO",
    "slug": "redirect-map-generator",
    "name": "Redirect Mapping CSV Generator",
    "description": "Create a two-column CSV mapping from old URL to new URL pairs.",
    "fields": [
      {
        "label": "URL mappings, one pair per line separated by tab",
        "value": "https://example.com/old\thttps://example.com/new",
        "type": "textarea"
      }
    ],
    "example": "Map an old landing page to a new replacement URL.",
    "limitations": "Does not implement redirects; test destination relevance and loops."
  },
  {
    "category": "SEO",
    "slug": "sitemap-url-extractor",
    "name": "Sitemap URL Extractor",
    "description": "Extract location values from a pasted XML sitemap using XML-like loc tag patterns.",
    "fields": [
      {
        "label": "Sitemap XML",
        "value": "<urlset><url><loc>https://example.com/a</loc></url></urlset>",
        "type": "textarea"
      }
    ],
    "example": "Extracts the URL from a simple <loc> element.",
    "limitations": "Pattern-based extraction of standard unprefixed loc elements, not full XML validation."
  },
  {
    "category": "Web",
    "slug": "email-mailto-link-generator",
    "name": "Mailto Link Generator",
    "description": "Create a mailto link from an address, optional subject and message body.",
    "fields": [
      {
        "label": "Recipient email",
        "value": "hello@example.com",
        "type": "text"
      },
      {
        "label": "Subject",
        "value": "Question",
        "type": "text"
      },
      {
        "label": "Body",
        "value": "Hello there",
        "type": "textarea"
      }
    ],
    "example": "Creates a link that opens the default mail application with a subject.",
    "limitations": "Does not send a message or verify the address."
  },
  {
    "category": "Web",
    "slug": "telephone-link-generator",
    "name": "Telephone Link Generator",
    "description": "Create a tel: link from an international phone number.",
    "fields": [
      {
        "label": "Phone number",
        "value": "+1 202 555 0100",
        "type": "text"
      }
    ],
    "example": "An international number becomes a clickable telephone link.",
    "limitations": "Syntax only; does not place a call or verify ownership."
  },
  {
    "category": "Web",
    "slug": "url-fragment-remover",
    "name": "URL Fragment Remover",
    "description": "Remove the hash fragment from an absolute URL, preserving query parameters.",
    "fields": [
      {
        "label": "URL",
        "value": "https://example.com/page?id=1#section",
        "type": "text"
      }
    ],
    "example": "Removes #section while retaining ?id=1.",
    "limitations": "Does not change the server content or check the URL."
  },
  {
    "category": "Web",
    "slug": "query-string-to-json",
    "name": "Query String to JSON Converter",
    "description": "Convert URL query parameters into JSON, preserving repeated values as arrays.",
    "fields": [
      {
        "label": "Query string",
        "value": "tag=red&tag=blue&page=2",
        "type": "textarea"
      }
    ],
    "example": "Repeated tag parameters produce a two-value array.",
    "limitations": "All values remain strings; percent encoding is decoded."
  },
  {
    "category": "Web",
    "slug": "json-to-query-string",
    "name": "JSON to Query String Converter",
    "description": "Convert a JSON object with primitive values or primitive arrays into query parameters.",
    "fields": [
      {
        "label": "JSON",
        "value": "{\"tag\":[\"red\",\"blue\"],\"page\":2}",
        "type": "textarea"
      }
    ],
    "example": "An array of tags becomes repeated tag parameters.",
    "limitations": "Nested objects are not supported."
  },
  {
    "category": "Developer",
    "slug": "json-array-to-ndjson",
    "name": "JSON Array to NDJSON Converter",
    "description": "Convert a JSON array into newline-delimited JSON records.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[{\"id\":1},{\"id\":2}]",
        "type": "textarea"
      }
    ],
    "example": "Two objects become one compact JSON record per line.",
    "limitations": "Each source element is serialized as a single line."
  },
  {
    "category": "Developer",
    "slug": "ndjson-to-json-array",
    "name": "NDJSON to JSON Array Converter",
    "description": "Parse newline-delimited JSON records into one JSON array.",
    "fields": [
      {
        "label": "NDJSON",
        "value": "{\"id\":1}\n{\"id\":2}",
        "type": "textarea"
      }
    ],
    "example": "Two lines become a JSON array of two objects.",
    "limitations": "Blank lines are skipped; malformed records are rejected."
  },
  {
    "category": "Developer",
    "slug": "json-pointer-reader",
    "name": "JSON Pointer Reader",
    "description": "Read a value at an RFC 6901-style pointer from a JSON document.",
    "fields": [
      {
        "label": "JSON document",
        "value": "{\"a/b\":{\"items\":[4,5]}}",
        "type": "textarea"
      },
      {
        "label": "Pointer",
        "value": "/a~1b/items/1",
        "type": "text"
      }
    ],
    "example": "/a~1b/items/1 returns 5 from the sample.",
    "limitations": "Read-only pointer, not JSON Patch or JavaScript expressions."
  },
  {
    "category": "Developer",
    "slug": "json-object-values-extractor",
    "name": "JSON Object Values Extractor",
    "description": "Return the top-level values of a JSON object as a JSON array.",
    "fields": [
      {
        "label": "JSON object",
        "value": "{\"a\":1,\"b\":\"hello\"}",
        "type": "textarea"
      }
    ],
    "example": "Values include 1 and hello without their keys.",
    "limitations": "Only top-level values are returned."
  },
  {
    "category": "Developer",
    "slug": "json-depth-checker",
    "name": "JSON Nesting Depth Checker",
    "description": "Measure the maximum nesting depth of JSON arrays and objects.",
    "fields": [
      {
        "label": "JSON",
        "value": "{\"a\":[{\"b\":1}]}",
        "type": "textarea"
      }
    ],
    "example": "An object containing an array containing an object has depth 3.",
    "limitations": "Top-level primitive values have depth 0."
  },
  {
    "category": "Developer",
    "slug": "json-array-flattener",
    "name": "JSON Nested Array Flattener",
    "description": "Flatten nested JSON arrays by a chosen number of levels.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[1,[2,[3]],4]",
        "type": "textarea"
      },
      {
        "label": "Levels",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "Two levels flatten the sample into [1,2,3,4].",
    "limitations": "Object contents are not traversed."
  },
  {
    "category": "Developer",
    "slug": "json-array-concatenator",
    "name": "JSON Array Concatenator",
    "description": "Append all entries of one JSON array to another.",
    "fields": [
      {
        "label": "First array",
        "value": "[1,2]",
        "type": "textarea"
      },
      {
        "label": "Second array",
        "value": "[3,4]",
        "type": "textarea"
      }
    ],
    "example": "[1,2] and [3,4] become [1,2,3,4].",
    "limitations": "Duplicates and original order are preserved."
  },
  {
    "category": "Developer",
    "slug": "ascii-code-converter",
    "name": "ASCII Decimal Code Converter",
    "description": "Convert ASCII text to decimal character codes or decimal codes to text.",
    "fields": [
      {
        "label": "Mode",
        "value": "Text to codes",
        "type": "select",
        "options": [
          "Text to codes",
          "Codes to text"
        ]
      },
      {
        "label": "Input",
        "value": "ABC",
        "type": "textarea"
      }
    ],
    "example": "ABC maps to 65 66 67.",
    "limitations": "Non-ASCII Unicode characters are not supported."
  },
  {
    "category": "Developer",
    "slug": "hex-to-base64",
    "name": "Hex to Base64 Converter",
    "description": "Convert hexadecimal byte pairs into standard Base64.",
    "fields": [
      {
        "label": "Hexadecimal bytes",
        "value": "48656c6c6f",
        "type": "textarea"
      }
    ],
    "example": "48656c6c6f becomes SGVsbG8=.",
    "limitations": "Encoding only, not encryption."
  },
  {
    "category": "Developer",
    "slug": "base64-to-hex",
    "name": "Base64 to Hex Converter",
    "description": "Decode standard Base64 into hexadecimal byte pairs without assuming UTF-8 text.",
    "fields": [
      {
        "label": "Base64",
        "value": "SGVsbG8=",
        "type": "textarea"
      }
    ],
    "example": "SGVsbG8= becomes 48656c6c6f.",
    "limitations": "Requires padded standard Base64 syntax."
  },
  {
    "category": "Text",
    "slug": "text-rotation-tool",
    "name": "Rotate Text Characters",
    "description": "Rotate Unicode code points left or right by a supplied shift count.",
    "fields": [
      {
        "label": "Text",
        "value": "ABCDE",
        "type": "textarea"
      },
      {
        "label": "Shift to left",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "ABCDE rotated left by two becomes CDEAB.",
    "limitations": "Code point boundaries may split combined graphemes."
  },
  {
    "category": "Text",
    "slug": "text-remove-punctuation",
    "name": "Remove Punctuation from Text",
    "description": "Remove Unicode punctuation characters while retaining letters, digits and symbols.",
    "fields": [
      {
        "label": "Text",
        "value": "Hello, world! (2026)",
        "type": "textarea"
      }
    ],
    "example": "The comma, exclamation and parentheses are removed.",
    "limitations": "Some symbols are not Unicode punctuation and remain."
  },
  {
    "category": "Text",
    "slug": "remove-digits-from-text",
    "name": "Remove Digits from Text",
    "description": "Remove Unicode decimal digits while retaining other characters.",
    "fields": [
      {
        "label": "Text",
        "value": "Room 42, floor 3",
        "type": "textarea"
      }
    ],
    "example": "Room 42 becomes Room followed by its original space.",
    "limitations": "Other numeric symbols are not removed."
  },
  {
    "category": "Text",
    "slug": "text-normalize-unicode",
    "name": "Unicode Text Normalizer",
    "description": "Normalize text into NFC, NFD, NFKC or NFKD Unicode form.",
    "fields": [
      {
        "label": "Text",
        "value": "café",
        "type": "textarea"
      },
      {
        "label": "Form",
        "value": "NFC",
        "type": "select",
        "options": [
          "NFC",
          "NFD",
          "NFKC",
          "NFKD"
        ]
      }
    ],
    "example": "NFC combines decomposed e and acute accent where possible.",
    "limitations": "Compatibility forms may alter distinctions; keep the source."
  },
  {
    "category": "Text",
    "slug": "text-lines-to-json",
    "name": "Text Lines to JSON Array",
    "description": "Convert line-delimited text into a JSON string array.",
    "fields": [
      {
        "label": "Text",
        "value": "apple\nbanana\ncherry",
        "type": "textarea"
      }
    ],
    "example": "Three lines become three JSON strings.",
    "limitations": "Blank lines are retained as empty strings."
  },
  {
    "category": "Text",
    "slug": "json-string-array-to-lines",
    "name": "JSON String Array to Lines",
    "description": "Convert a JSON array of strings into plain newline-delimited text.",
    "fields": [
      {
        "label": "JSON array",
        "value": "[\"apple\",\"banana\"]",
        "type": "textarea"
      }
    ],
    "example": "Apple and banana become separate lines.",
    "limitations": "Embedded newlines inside entries are retained."
  },
  {
    "category": "Text",
    "slug": "sentence-case-converter",
    "name": "Sentence Case Converter",
    "description": "Lowercase text and capitalize the first cased character after sentence-ending punctuation.",
    "fields": [
      {
        "label": "Text",
        "value": "HELLO WORLD. HOW ARE YOU?",
        "type": "textarea"
      }
    ],
    "example": "HELLO WORLD. HOW ARE YOU? becomes Hello world. How are you?",
    "limitations": "Heuristic capitalization may affect names, acronyms and abbreviations."
  },
  {
    "category": "Text",
    "slug": "capitalize-first-letter-lines",
    "name": "Capitalize First Letter of Each Line",
    "description": "Capitalize the first letter of every nonempty line without lowercasing other characters.",
    "fields": [
      {
        "label": "Text",
        "value": "apple\n  banana\nCHERRY",
        "type": "textarea"
      }
    ],
    "example": "apple becomes Apple while CHERRY stays unchanged.",
    "limitations": "Lines beginning with other punctuation are unchanged."
  },
  {
    "category": "Text",
    "slug": "text-line-length-sorter",
    "name": "Sort Lines by Length",
    "description": "Sort lines by Unicode code point length, preserving original order for equal lengths.",
    "fields": [
      {
        "label": "Text",
        "value": "pear\nfig\nwatermelon",
        "type": "textarea"
      },
      {
        "label": "Order",
        "value": "Shortest first",
        "type": "select",
        "options": [
          "Shortest first",
          "Longest first"
        ]
      }
    ],
    "example": "Fig sorts before pear and watermelon.",
    "limitations": "Code points are not visual widths."
  },
  {
    "category": "Text",
    "slug": "text-shared-prefix",
    "name": "Shared Prefix Finder",
    "description": "Find the longest common case-sensitive prefix across a list of text lines.",
    "fields": [
      {
        "label": "Lines",
        "value": "flower\nflow\nflight",
        "type": "textarea"
      }
    ],
    "example": "flower, flow and flight share fl.",
    "limitations": "Whitespace is trimmed from each line; matching is case-sensitive."
  },
  {
    "category": "Text",
    "slug": "text-shared-suffix",
    "name": "Shared Suffix Finder",
    "description": "Find the longest common case-sensitive suffix across a list of text lines.",
    "fields": [
      {
        "label": "Lines",
        "value": "training\nrunning\nwalking",
        "type": "textarea"
      }
    ],
    "example": "training, running and walking share ing.",
    "limitations": "Whitespace is trimmed; matching is case-sensitive."
  },
  {
    "category": "Text",
    "slug": "text-histogram",
    "name": "Character Frequency Histogram",
    "description": "Count occurrences of each Unicode code point in text, including whitespace.",
    "fields": [
      {
        "label": "Text",
        "value": "aab c",
        "type": "textarea"
      }
    ],
    "example": "a appears twice; space, b and c each appear once.",
    "limitations": "Case-sensitive code point counting."
  },
  {
    "category": "Office",
    "slug": "csv-column-extractor",
    "name": "CSV Column Extractor",
    "description": "Extract a named column from comma-separated rows, preserving quoted fields.",
    "fields": [
      {
        "label": "CSV data",
        "value": "name,city\nAli,Karachi\nSara,Lahore",
        "type": "textarea"
      },
      {
        "label": "Column heading",
        "value": "city",
        "type": "text"
      }
    ],
    "example": "Select city to get Karachi and Lahore.",
    "limitations": "Single comma delimiter; exact case-sensitive header match."
  },
  {
    "category": "Office",
    "slug": "csv-column-counter",
    "name": "CSV Row and Column Checker",
    "description": "Count rows and columns and list rows with a different width from the header.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,city\nAli,Karachi\nSara",
        "type": "textarea"
      }
    ],
    "example": "The third record with only one field is detected.",
    "limitations": "Counts CSV records, not physical lines within quoted fields."
  },
  {
    "category": "Office",
    "slug": "csv-transpose",
    "name": "CSV Transpose Tool",
    "description": "Swap CSV rows and columns for rectangular tabular data.",
    "fields": [
      {
        "label": "CSV",
        "value": "a,b,c\n1,2,3",
        "type": "textarea"
      }
    ],
    "example": "Two rows with three columns become three rows with two columns.",
    "limitations": "Renders formula-like cells with an apostrophe for safer spreadsheet import."
  },
  {
    "category": "Office",
    "slug": "csv-row-deduplicator",
    "name": "CSV Duplicate Row Remover",
    "description": "Remove exact duplicate data records while retaining the first header and original order.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,city\nAli,Karachi\nAli,Karachi\nSara,Lahore",
        "type": "textarea"
      }
    ],
    "example": "The repeated Ali record appears only once.",
    "limitations": "Exact row matching; formula-like cells are prefixed with an apostrophe."
  },
  {
    "category": "Office",
    "slug": "tsv-to-csv",
    "name": "TSV to CSV Converter",
    "description": "Convert simple tab-separated rows into quoted comma-separated values.",
    "fields": [
      {
        "label": "TSV",
        "value": "name\tcity\nAli\tKarachi",
        "type": "textarea"
      }
    ],
    "example": "A tab-separated header becomes name,city CSV fields.",
    "limitations": "Simple TSV, not multiline quoted TSV; formula-like cells are escaped."
  },
  {
    "category": "Office",
    "slug": "csv-to-tsv",
    "name": "CSV to TSV Converter",
    "description": "Convert comma-separated records to a simple tab-separated format.",
    "fields": [
      {
        "label": "CSV",
        "value": "name,city\nAli,Karachi",
        "type": "textarea"
      }
    ],
    "example": "Name and city columns become tab-separated.",
    "limitations": "Embedded tabs or newlines are rejected; formula-like cells are escaped."
  },
  {
    "category": "Design",
    "slug": "css-hex-alpha-converter",
    "name": "HEX Alpha Color Converter",
    "description": "Add a two-digit alpha channel to a six-digit CSS HEX color from an opacity percentage.",
    "fields": [
      {
        "label": "HEX color",
        "value": "#336699",
        "type": "text"
      },
      {
        "label": "Opacity (%)",
        "value": "50",
        "type": "number"
      }
    ],
    "example": "#336699 at 50% opacity becomes #33669980.",
    "limitations": "Alpha is quantized to 256 discrete steps."
  },
  {
    "category": "Design",
    "slug": "css-rgba-to-hex",
    "name": "RGBA to HEX Alpha Converter",
    "description": "Convert numeric red, green, blue and opacity to eight-digit CSS HEX notation.",
    "fields": [
      {
        "label": "Red",
        "value": "51",
        "type": "number"
      },
      {
        "label": "Green",
        "value": "102",
        "type": "number"
      },
      {
        "label": "Blue",
        "value": "153",
        "type": "number"
      },
      {
        "label": "Opacity (0–1)",
        "value": "0.5",
        "type": "number"
      }
    ],
    "example": "51,102,153,0.5 maps to #33669980.",
    "limitations": "Alpha is rounded to the nearest byte."
  },
  {
    "category": "Design",
    "slug": "css-animation-keyframes-generator",
    "name": "CSS Fade Animation Generator",
    "description": "Generate CSS keyframes and animation declarations for a fade effect.",
    "fields": [
      {
        "label": "Duration (seconds)",
        "value": "0.6",
        "type": "number"
      },
      {
        "label": "Direction",
        "value": "Fade in",
        "type": "select",
        "options": [
          "Fade in",
          "Fade out"
        ]
      }
    ],
    "example": "A 0.6-second fade-in moves opacity from zero to one.",
    "limitations": "Test interactive visibility and reduced-motion behavior."
  },
  {
    "category": "Design",
    "slug": "css-transform-generator",
    "name": "CSS Transform Generator",
    "description": "Generate a CSS transform declaration for 2D translation, rotation and scale.",
    "fields": [
      {
        "label": "Translate X (px)",
        "value": "10",
        "type": "number"
      },
      {
        "label": "Translate Y (px)",
        "value": "20",
        "type": "number"
      },
      {
        "label": "Rotate (degrees)",
        "value": "15",
        "type": "number"
      },
      {
        "label": "Scale",
        "value": "1.2",
        "type": "number"
      }
    ],
    "example": "Translate by 10 and 20 pixels, rotate 15 degrees and scale 1.2.",
    "limitations": "CSS transform function order affects the resulting position."
  },
  {
    "category": "Design",
    "slug": "css-media-query-generator",
    "name": "CSS Media Query Generator",
    "description": "Generate a media query wrapper for minimum or maximum viewport width.",
    "fields": [
      {
        "label": "Breakpoint (px)",
        "value": "768",
        "type": "number"
      },
      {
        "label": "Condition",
        "value": "Minimum width",
        "type": "select",
        "options": [
          "Minimum width",
          "Maximum width"
        ]
      },
      {
        "label": "CSS rules",
        "value": ".grid { grid-template-columns: 1fr; }",
        "type": "textarea"
      }
    ],
    "example": "Wrap mobile layout rules in a width-specific media query.",
    "limitations": "Does not validate CSS; test viewport and zoom behavior."
  },
  {
    "category": "Design",
    "slug": "css-outline-generator",
    "name": "CSS Outline Generator",
    "description": "Generate an outline declaration with width, style, color and offset.",
    "fields": [
      {
        "label": "Width (px)",
        "value": "2",
        "type": "number"
      },
      {
        "label": "Style",
        "value": "solid",
        "type": "select",
        "options": [
          "solid",
          "dashed",
          "dotted",
          "double"
        ]
      },
      {
        "label": "Color",
        "value": "#336699",
        "type": "text"
      },
      {
        "label": "Offset (px)",
        "value": "3",
        "type": "number"
      }
    ],
    "example": "Generate a two-pixel focus outline with offset.",
    "limitations": "Do not remove visible keyboard focus; check actual contrast."
  },
  {
    "category": "Productivity",
    "slug": "quarter-of-year-calculator",
    "name": "Calendar Quarter Calculator",
    "description": "Find calendar quarter and corresponding date range from a selected date.",
    "fields": [
      {
        "label": "Date",
        "value": "2026-05-12",
        "type": "date"
      }
    ],
    "example": "May 12 belongs to Q2, April 1 through June 30.",
    "limitations": "Calendar quarters only, not custom fiscal calendars."
  },
  {
    "category": "Productivity",
    "slug": "month-days-calculator",
    "name": "Days in Month Calculator",
    "description": "Report the number of calendar days in a selected Gregorian month and year.",
    "fields": [
      {
        "label": "Year",
        "value": "2024",
        "type": "number"
      },
      {
        "label": "Month (1–12)",
        "value": "2",
        "type": "number"
      }
    ],
    "example": "February 2024 has 29 days.",
    "limitations": "Uses Gregorian leap-year rules."
  },
  {
    "category": "Productivity",
    "slug": "study-session-planner",
    "name": "Study Session Interval Planner",
    "description": "Calculate number of full study-and-break cycles and unused time in a study window.",
    "fields": [
      {
        "label": "Total available minutes",
        "value": "120",
        "type": "number"
      },
      {
        "label": "Study minutes",
        "value": "25",
        "type": "number"
      },
      {
        "label": "Break minutes",
        "value": "5",
        "type": "number"
      }
    ],
    "example": "120 minutes permits four 25+5 minute cycles.",
    "limitations": "Does not start a timer; plan additional breaks as needed."
  },
  {
    "category": "Ecommerce",
    "slug": "email-bounce-rate-calculator",
    "name": "Email Bounce Rate Calculator",
    "description": "Calculate bounce percentage from sent email count and bounces.",
    "fields": [
      {
        "label": "Emails sent",
        "value": "1000",
        "type": "number"
      },
      {
        "label": "Bounces",
        "value": "30",
        "type": "number"
      }
    ],
    "example": "30 bounces among 1000 sends yields 3%.",
    "limitations": "Use consistent definitions and reporting periods."
  },
  {
    "category": "Ecommerce",
    "slug": "lead-to-customer-rate",
    "name": "Lead to Customer Conversion Calculator",
    "description": "Calculate percentage of qualified leads that become customers.",
    "fields": [
      {
        "label": "Qualified leads",
        "value": "200",
        "type": "number"
      },
      {
        "label": "Customers",
        "value": "18",
        "type": "number"
      }
    ],
    "example": "18 customers among 200 qualified leads gives 9%.",
    "limitations": "Use matching cohort and attribution windows."
  },
  {
    "category": "Ecommerce",
    "slug": "revenue-per-visitor-calculator",
    "name": "Revenue per Visitor Calculator",
    "description": "Calculate average revenue attributed to each visitor.",
    "fields": [
      {
        "label": "Revenue",
        "value": "2500",
        "type": "number"
      },
      {
        "label": "Visitors",
        "value": "500",
        "type": "number"
      }
    ],
    "example": "2500 revenue from 500 visitors gives five per visitor.",
    "limitations": "Use revenue and visitor figures from the same period."
  },
  {
    "category": "Ecommerce",
    "slug": "average-items-per-order-calculator",
    "name": "Average Items per Order Calculator",
    "description": "Calculate average item quantity per order.",
    "fields": [
      {
        "label": "Items sold",
        "value": "240",
        "type": "number"
      },
      {
        "label": "Orders",
        "value": "100",
        "type": "number"
      }
    ],
    "example": "240 items across 100 orders equals 2.4 items per order.",
    "limitations": "Define how returns and bundles are counted."
  },
  {
    "category": "Ecommerce",
    "slug": "return-on-ad-cost-break-even",
    "name": "Break Even ROAS Calculator",
    "description": "Calculate revenue-to-ad-spend ratio required to cover advertising using a contribution margin before ads.",
    "fields": [
      {
        "label": "Contribution margin before ads (%)",
        "value": "40",
        "type": "number"
      }
    ],
    "example": "At 40% contribution margin, break-even ROAS is 2.5×.",
    "limitations": "Assumes all other variable costs are reflected in the supplied margin."
  },
  {
    "category": "Calculator",
    "slug": "percentage-point-change-calculator",
    "name": "Percentage Point Change Calculator",
    "description": "Find the absolute percentage-point change between two percentage values.",
    "fields": [
      {
        "label": "Initial percentage",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Final percentage",
        "value": "8",
        "type": "number"
      }
    ],
    "example": "A rate increasing from 5% to 8% rises three percentage points.",
    "limitations": "This is different from relative percentage growth."
  },
  {
    "category": "Calculator",
    "slug": "split-in-ratio-calculator",
    "name": "Split Amount by Ratio Calculator",
    "description": "Split a total amount into parts according to positive relative ratios.",
    "fields": [
      {
        "label": "Total amount",
        "value": "120",
        "type": "number"
      },
      {
        "label": "Ratios",
        "value": "1,2,3",
        "type": "text"
      }
    ],
    "example": "120 split in a 1:2:3 ratio gives 20, 40 and 60.",
    "limitations": "Display rounding may require adjustments for currency."
  },
  {
    "category": "Calculator",
    "slug": "pace-calculator",
    "name": "Distance Pace Calculator",
    "description": "Compute average minutes and seconds per kilometre from distance and elapsed time.",
    "fields": [
      {
        "label": "Distance (km)",
        "value": "5",
        "type": "number"
      },
      {
        "label": "Elapsed time (minutes)",
        "value": "25",
        "type": "number"
      }
    ],
    "example": "5 km in 25 minutes gives 5:00 per km.",
    "limitations": "Average pace only; not fitness or medical advice."
  },
  {
    "category": "Calculator",
    "slug": "travel-time-calculator",
    "name": "Travel Time Calculator",
    "description": "Estimate travel time from distance and assumed average speed.",
    "fields": [
      {
        "label": "Distance (km)",
        "value": "180",
        "type": "number"
      },
      {
        "label": "Average speed (km/h)",
        "value": "80",
        "type": "number"
      }
    ],
    "example": "180 km at 80 km/h takes around 2 hours 15 minutes.",
    "limitations": "Does not account for stops, traffic or route-specific conditions."
  },
  {
    "category": "Calculator",
    "slug": "fuel-cost-per-km",
    "name": "Fuel Cost per Kilometre Calculator",
    "description": "Calculate fuel cost per kilometre using fuel unit price and consumption.",
    "fields": [
      {
        "label": "Fuel price per litre",
        "value": "1.5",
        "type": "number"
      },
      {
        "label": "Consumption (litres per 100km)",
        "value": "8",
        "type": "number"
      }
    ],
    "example": "1.50 per litre at 8 L/100km costs 0.12 per km.",
    "limitations": "Fuel only; excludes vehicle ownership and maintenance costs."
  },
  {
    "category": "Calculator",
    "slug": "monthly-expense-total",
    "name": "Monthly Expense Total Calculator",
    "description": "Add monthly expense amounts and show remaining amount from supplied monthly income.",
    "fields": [
      {
        "label": "Income",
        "value": "3000",
        "type": "number"
      },
      {
        "label": "Expenses, one per line",
        "value": "1200\n500\n200",
        "type": "textarea"
      }
    ],
    "example": "Income 3000 minus expenses 1900 gives 1100.",
    "limitations": "Simple arithmetic; not personalized financial planning."
  },
  {
    "category": "SEO",
    "slug": "organization-schema-generator",
    "name": "Organization Schema Generator",
    "description": "Build a Organization JSON-LD draft from verified page details.",
    "fields": [
      {
        "label": "Organization name",
        "value": "Example Studio",
        "type": "text"
      },
      {
        "label": "Website URL",
        "value": "https://example.com",
        "type": "text"
      },
      {
        "label": "Logo URL (optional)",
        "value": "https://example.com/logo.png",
        "type": "text"
      },
      {
        "label": "Description",
        "value": "Design studio",
        "type": "text"
      }
    ],
    "example": "Describe a real organization with its verified site and logo.",
    "limitations": "Starter markup only. Use accurate information visible on the page, check Schema.org and applicable Google documentation, and validate before publishing. This does not guarantee rich results."
  },
  {
    "category": "SEO",
    "slug": "person-schema-generator",
    "name": "Person Schema Generator",
    "description": "Build a Person JSON-LD draft from verified page details.",
    "fields": [
      {
        "label": "Name",
        "value": "Example Author",
        "type": "text"
      },
      {
        "label": "Profile URL",
        "value": "https://example.com/about",
        "type": "text"
      },
      {
        "label": "Job title (optional)",
        "value": "Editor",
        "type": "text"
      }
    ],
    "example": "Provide an author's genuine public name and profile URL.",
    "limitations": "Starter markup only. Use accurate information visible on the page, check Schema.org and applicable Google documentation, and validate before publishing. This does not guarantee rich results."
  },
  {
    "category": "SEO",
    "slug": "local-business-schema-generator",
    "name": "Local Business Schema Generator",
    "description": "Build a LocalBusiness JSON-LD draft from verified page details.",
    "fields": [
      {
        "label": "Business name",
        "value": "Example Store",
        "type": "text"
      },
      {
        "label": "Website",
        "value": "https://example.com",
        "type": "text"
      },
      {
        "label": "Street address",
        "value": "100 Example Street",
        "type": "text"
      },
      {
        "label": "City",
        "value": "Example City",
        "type": "text"
      },
      {
        "label": "Region",
        "value": "Example Region",
        "type": "text"
      },
      {
        "label": "Postal code",
        "value": "12345",
        "type": "text"
      },
      {
        "label": "Country code",
        "value": "US",
        "type": "text"
      }
    ],
    "example": "Enter the real business name and address; the sample is fictional.",
    "limitations": "Starter markup only. Use accurate information visible on the page, check Schema.org and applicable Google documentation, and validate before publishing. This does not guarantee rich results."
  },
  {
    "category": "SEO",
    "slug": "service-schema-generator",
    "name": "Service Schema Generator",
    "description": "Build a Service JSON-LD draft from verified page details.",
    "fields": [
      {
        "label": "Service name",
        "value": "Example design service",
        "type": "text"
      },
      {
        "label": "Service description",
        "value": "Website design",
        "type": "text"
      },
      {
        "label": "Service URL",
        "value": "https://example.com/service",
        "type": "text"
      },
      {
        "label": "Provider name",
        "value": "Example Studio",
        "type": "text"
      }
    ],
    "example": "Describe a service actually offered on the page.",
    "limitations": "Starter markup only. Use accurate information visible on the page, check Schema.org and applicable Google documentation, and validate before publishing. This does not guarantee rich results."
  },
  {
    "category": "SEO",
    "slug": "software-application-schema-generator",
    "name": "Software Application Schema Generator",
    "description": "Build a SoftwareApplication JSON-LD draft from verified page details.",
    "fields": [
      {
        "label": "Application name",
        "value": "Example Utility",
        "type": "text"
      },
      {
        "label": "URL",
        "value": "https://example.com/tool",
        "type": "text"
      },
      {
        "label": "Operating system",
        "value": "Web browser",
        "type": "text"
      },
      {
        "label": "Application category",
        "value": "UtilitiesApplication",
        "type": "text"
      },
      {
        "label": "Price",
        "value": "0",
        "type": "number"
      },
      {
        "label": "Currency",
        "value": "USD",
        "type": "text"
      }
    ],
    "example": "A free browser utility may use a zero-price offer if accurate.",
    "limitations": "Starter markup only. Use accurate information visible on the page, check Schema.org and applicable Google documentation, and validate before publishing. This does not guarantee rich results."
  },
  {
    "category": "SEO",
    "slug": "video-object-schema-generator",
    "name": "Video Object Schema Generator",
    "description": "Build a VideoObject JSON-LD draft from verified page details.",
    "fields": [
      {
        "label": "Video name",
        "value": "Example tutorial",
        "type": "text"
      },
      {
        "label": "Description",
        "value": "A tutorial introduction",
        "type": "text"
      },
      {
        "label": "Thumbnail URL",
        "value": "https://example.com/thumb.jpg",
        "type": "text"
      },
      {
        "label": "Upload date",
        "value": "2026-12-01",
        "type": "text"
      },
      {
        "label": "Content URL",
        "value": "https://example.com/video.mp4",
        "type": "text"
      },
      {
        "label": "Duration (ISO 8601)",
        "value": "PT2M30S",
        "type": "text"
      }
    ],
    "example": "Supply a real video title, thumbnail and actual upload date.",
    "limitations": "Starter markup only. Use accurate information visible on the page, check Schema.org and applicable Google documentation, and validate before publishing. This does not guarantee rich results."
  },
  {
    "category": "SEO",
    "slug": "event-schema-generator",
    "name": "Event Schema Generator",
    "description": "Build a Event JSON-LD draft from verified page details.",
    "fields": [
      {
        "label": "Event name",
        "value": "Example workshop",
        "type": "text"
      },
      {
        "label": "Start date",
        "value": "2027-02-01",
        "type": "text"
      },
      {
        "label": "End date",
        "value": "2027-02-02",
        "type": "text"
      },
      {
        "label": "Venue name",
        "value": "Example venue",
        "type": "text"
      },
      {
        "label": "Venue address",
        "value": "Example Street, Example City",
        "type": "text"
      },
      {
        "label": "Event URL",
        "value": "https://example.com/event",
        "type": "text"
      }
    ],
    "example": "Add details for a real, publicly described event.",
    "limitations": "Starter markup only. Use accurate information visible on the page, check Schema.org and applicable Google documentation, and validate before publishing. This does not guarantee rich results."
  },
  {
    "category": "SEO",
    "slug": "about-page-schema-generator",
    "name": "About Page Schema Generator",
    "description": "Build a AboutPage JSON-LD draft from verified page details.",
    "fields": [
      {
        "label": "Page name",
        "value": "About Example",
        "type": "text"
      },
      {
        "label": "Page URL",
        "value": "https://example.com/about",
        "type": "text"
      },
      {
        "label": "Description",
        "value": "Learn about the organization",
        "type": "text"
      }
    ],
    "example": "Describe an actual about page accurately.",
    "limitations": "Starter markup only. Use accurate information visible on the page, check Schema.org and applicable Google documentation, and validate before publishing. This does not guarantee rich results."
  },
  {
    "category": "SEO",
    "slug": "contact-page-schema-generator",
    "name": "Contact Page Schema Generator",
    "description": "Build a ContactPage JSON-LD draft from verified page details.",
    "fields": [
      {
        "label": "Page name",
        "value": "Contact Example",
        "type": "text"
      },
      {
        "label": "Page URL",
        "value": "https://example.com/contact",
        "type": "text"
      },
      {
        "label": "Description",
        "value": "How to get in touch",
        "type": "text"
      }
    ],
    "example": "Describe an actual contact page without inventing contact details.",
    "limitations": "Starter markup only. Use accurate information visible on the page, check Schema.org and applicable Google documentation, and validate before publishing. This does not guarantee rich results."
  },
  {
    "category": "SEO",
    "slug": "collection-page-schema-generator",
    "name": "Collection Page Schema Generator",
    "description": "Build a CollectionPage JSON-LD draft from verified page details.",
    "fields": [
      {
        "label": "Page name",
        "value": "Example tools",
        "type": "text"
      },
      {
        "label": "Page URL",
        "value": "https://example.com/tools",
        "type": "text"
      },
      {
        "label": "Description",
        "value": "A directory of browser utilities",
        "type": "text"
      }
    ],
    "example": "A directory page can be described as a collection of resources.",
    "limitations": "Starter markup only. Use accurate information visible on the page, check Schema.org and applicable Google documentation, and validate before publishing. This does not guarantee rich results."
  }
];

const num=(s:string)=>{if(!s.trim()||!Number.isFinite(Number(s)))throw Error('Enter a finite number.');return Number(s)};
const pos=(s:string)=>{const x=num(s);if(x<=0)throw Error('Enter a positive number.');return x};
const nonneg=(s:string)=>{const x=num(s);if(x<0)throw Error('Enter a nonnegative number.');return x};
const int=(s:string,min:number,max:number)=>{const x=num(s);if(!Number.isInteger(x)||x<min||x>max)throw Error('Enter an integer from '+min+' to '+max+'.');return x};
const fmt=(n:number)=>{if(!Number.isFinite(n))throw Error('Result exceeds numeric range.');return Number(n.toPrecision(12)).toString()};
const money=(n:number)=>{if(!Number.isFinite(n))throw Error('Result exceeds numeric range.');return n.toFixed(2)};
const lines=(s:string)=>s.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
const web=(s:string)=>{const u=new URL(s.trim());if(!['http:','https:'].includes(u.protocol)||u.username||u.password)throw Error('Enter an absolute HTTP or HTTPS URL.');return u};
const required=(s:string)=>{if(!s.trim())throw Error('Complete required fields.');return s.trim()};
const currency=(s:string)=>{if(!/^[A-Z]{3}$/.test(s))throw Error('Use a three-letter uppercase currency code.');return s};
const date=(s:string)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw Error('Use YYYY-MM-DD.');const d=new Date(s+'T00:00:00Z');if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==s)throw Error('Invalid date.');return d.getTime()};
const validatedDate=(s:string)=>{date(s);return s};
const endDate=(a:string,b:string)=>{if(date(b)<date(a))throw Error('End date precedes start date.');return b};
const duration=(s:string)=>{if(!/^PT(?=[0-9])(?:\d+H)?(?:\d+M)?(?:\d+(?:\.\d+)?S)?$/.test(s))throw Error('Enter a duration such as PT2M30S.');return s};
const csv=(s:string)=>'"'+s.replace(/"/g,'""')+'"';
const safeCsv=(s:string)=>csv(/^[=+\-@\t\r]/.test(s)?"'"+s:s);
const unxml=(s:string)=>s.trim().replace(/&(amp|lt|gt|quot|apos);/g,(_,k)=>({amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"} as Record<string,string>)[k]);
const rgb=(s:string)=>{if(!/^#[a-f0-9]{6}$/i.test(s))throw Error('Enter #RRGGBB.');return [1,3,5].map(i=>parseInt(s.slice(i,i+2),16))};
function parseCsv(source:string):string[][]{const text=source.replace(/^\uFEFF/,'');const out:string[][]=[];let row:string[]=[],cell='',quoted=false,closed=false;for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else{quoted=false;closed=true}}else cell+=c;continue}if(c===','){row.push(cell);cell='';closed=false;continue}if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);out.push(row);row=[];cell='';closed=false;continue}if(closed)throw Error('Unexpected content after quoted field.');if(c==='"'){if(cell)throw Error('Unexpected quote in CSV.');quoted=true}else cell+=c}if(quoted)throw Error('Unclosed quoted field.');if(row.length||cell||closed)out.push([...row,cell]);return out}

export function runExtended(slug:string,v:string[]):string{switch(slug){
case "utm-campaign-builder":{const u=web(v[0]);for(const [i,k] of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].entries()){if(v[i+1].trim())u.searchParams.set(k,v[i+1].trim());else if(i<3)throw Error('Source, medium and campaign are required.')}return u.href;}
case "tracking-parameter-remover":{const u=web(v[0]);for(const k of [...u.searchParams.keys()])if(/^utm_/i.test(k)||['gclid','fbclid','msclkid','dclid','gbraid','wbraid','ttclid'].includes(k.toLowerCase()))u.searchParams.delete(k);return u.href;}
case "url-list-domain-grouper":{const m=new Map<string,number>();for(const line of lines(v[0])){const host=web(line).hostname;m.set(host,(m.get(host)||0)+1)}return [...m].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).map(([h,n])=>h+': '+n).join('\n')||'No URLs.';}
case "internal-external-url-classifier":{const h=web(v[0]).hostname;return lines(v[1]).map(l=>{const u=web(l);return (u.hostname===h?'Internal: ':'External: ')+u.href}).join('\n');}
case "url-list-compare":{const a=new Set(lines(v[0]).map(x=>web(x).href)),b=new Set(lines(v[1]).map(x=>web(x).href));return 'Only first:\n'+[...a].filter(x=>!b.has(x)).join('\n')+'\nOnly second:\n'+[...b].filter(x=>!a.has(x)).join('\n')+'\nBoth:\n'+[...a].filter(x=>b.has(x)).join('\n');}
case "url-path-depth-checker":{return lines(v[0]).map(l=>{const u=web(l);return u.pathname.split('/').filter(Boolean).length+' · '+u.href}).join('\n');}
case "meta-description-length-checker":{const n=int(v[1],1,10000);return lines(v[0]).map((l,i)=>{const c=[...l].length;return 'Line '+(i+1)+': '+c+' chars · '+(c>n?'Over limit':'Within limit')}).join('\n');}
case "title-duplicate-checker":{const m=new Map<string,{label:string;count:number}>();for(const l of lines(v[0])){const k=l.toLowerCase();const x=m.get(k);m.set(k,{label:x?.label||l,count:(x?.count||0)+1})}return [...m.values()].filter(x=>x.count>1).map(x=>x.count+' × '+x.label).join('\n')||'No duplicate titles.';}
case "redirect-map-generator":{const out=['old_url,new_url'];for(const l of lines(v[0])){const a=l.split('\t');if(a.length!==2)throw Error('Use two URLs separated by a tab per line.');out.push([web(a[0]).href,web(a[1]).href].map(csv).join(','))}return out.join('\n');}
case "sitemap-url-extractor":{const a=[...v[0].matchAll(/<loc\s*>([^<]+)<\/loc\s*>/gi)].map(m=>unxml(m[1]));return a.map(x=>web(x).href).join('\n')||'No supported loc elements found.';}
case "email-mailto-link-generator":{if(!/^[^\s@?&<>]+@[^\s@?&<>]+\.[^\s@?&<>]+$/.test(v[0]))throw Error('Enter a common email address.');const a=[];if(v[1])a.push('subject='+encodeURIComponent(v[1]));if(v[2])a.push('body='+encodeURIComponent(v[2]));return 'mailto:'+v[0]+(a.length?'?'+a.join('&'):'');}
case "telephone-link-generator":{const s=v[0].replace(/[\s().-]/g,'');if(!/^\+[1-9]\d{6,14}$/.test(s))throw Error('Use an international number starting with +.');return 'tel:'+s;}
case "url-fragment-remover":{const u=web(v[0]);u.hash='';return u.href;}
case "query-string-to-json":{const obj:Record<string,string[]>=Object.create(null);for(const [k,x] of new URLSearchParams(v[0].replace(/^\?/,'')))(obj[k]??=[]).push(x);return JSON.stringify(obj,null,2);}
case "json-to-query-string":{const a=JSON.parse(v[0]);if(!a||typeof a!=='object'||Array.isArray(a))throw Error('Enter an object.');const p=new URLSearchParams();for(const [k,x] of Object.entries(a)){for(const y of Array.isArray(x)?x:[x]){if(y===null||!['string','number','boolean'].includes(typeof y))throw Error('Use primitive non-null values.');p.append(k,String(y))}}return p.toString();}
case "json-array-to-ndjson":{const a=JSON.parse(v[0]);if(!Array.isArray(a))throw Error('Input must be a JSON array.');return a.map(x=>JSON.stringify(x)).join('\n');}
case "ndjson-to-json-array":{return JSON.stringify(lines(v[0]).map(x=>JSON.parse(x)),null,2);}
case "json-pointer-reader":{let x=JSON.parse(v[0]);if(v[1]){if(!v[1].startsWith('/'))throw Error('Pointer must start with /.');for(const token of v[1].slice(1).split('/')){if(/~(?![01])/g.test(token))throw Error('Invalid pointer escape.');const k=token.replace(/~1/g,'/').replace(/~0/g,'~');if(x===null||typeof x!=='object'||!Object.prototype.hasOwnProperty.call(x,k)||Array.isArray(x)&&!/^(0|[1-9]\d*)$/.test(k))throw Error('Pointer not found.');x=x[k]}}return JSON.stringify(x,null,2);}
case "json-object-values-extractor":{const a=JSON.parse(v[0]);if(!a||typeof a!=='object'||Array.isArray(a))throw Error('Enter a JSON object.');return JSON.stringify(Object.values(a),null,2);}
case "json-depth-checker":{const a=JSON.parse(v[0]),q:[unknown,number][]=[[a,0]];let max=0;while(q.length){const [x,d]=q.pop()!;if(x!==null&&typeof x==='object'){max=Math.max(max,d+1);for(const val of Object.values(x))q.push([val,d+1])}}return String(max);}
case "json-array-flattener":{const a=JSON.parse(v[0]);if(!Array.isArray(a))throw Error('Enter a JSON array.');return JSON.stringify(a.flat(int(v[1],0,100)),null,2);}
case "json-array-concatenator":{const a=JSON.parse(v[0]),b=JSON.parse(v[1]);if(!Array.isArray(a)||!Array.isArray(b))throw Error('Both inputs must be arrays.');return JSON.stringify(a.concat(b),null,2);}
case "ascii-code-converter":{if(v[0]==='Text to codes'){const a=[...v[1]].map(c=>c.codePointAt(0)!);if(a.some(n=>n>127))throw Error('Only ASCII characters supported.');return a.join(' ')}return v[1].trim().split(/[\s,]+/).filter(Boolean).map(x=>String.fromCharCode(int(x,0,127))).join('');}
case "hex-to-base64":{const h=v[0].replace(/\s/g,'');if(!/^(?:[a-f\d]{2})*$/i.test(h))throw Error('Enter complete hex pairs.');return btoa((h.match(/../g)||[]).map(x=>String.fromCharCode(parseInt(x,16))).join(''));}
case "base64-to-hex":{const s=v[0].replace(/\s/g,'');if(!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(s))throw Error('Invalid padded Base64.');return [...atob(s)].map(c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join('');}
case "text-rotation-tool":{const a=[...v[0]];if(!a.length)return '';const n=((int(v[1],-1e9,1e9)%a.length)+a.length)%a.length;return a.slice(n).concat(a.slice(0,n)).join('');}
case "text-remove-punctuation":{return v[0].replace(/\p{P}/gu,'');}
case "remove-digits-from-text":{return v[0].replace(/\p{Nd}/gu,'');}
case "text-normalize-unicode":{if(!['NFC','NFD','NFKC','NFKD'].includes(v[1]))throw Error('Choose normalization form.');return v[0].normalize(v[1] as 'NFC'|'NFD'|'NFKC'|'NFKD');}
case "text-lines-to-json":{return JSON.stringify(v[0].split(/\r?\n/),null,2);}
case "json-string-array-to-lines":{const a=JSON.parse(v[0]);if(!Array.isArray(a)||a.some(x=>typeof x!=='string'))throw Error('Enter a JSON array of strings.');return a.join('\n');}
case "sentence-case-converter":{return v[0].toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu,(_,a,b)=>a+b.toUpperCase());}
case "capitalize-first-letter-lines":{return v[0].split(/\r?\n/).map(l=>l.replace(/^(\s*)(\p{L})/u,(_,a,b)=>a+b.toUpperCase())).join('\n');}
case "text-line-length-sorter":{return v[0].split(/\r?\n/).map((s,i)=>({s,i,n:[...s].length})).sort((a,b)=>(v[1]==='Longest first'?b.n-a.n:a.n-b.n)||a.i-b.i).map(x=>x.s).join('\n');}
case "text-shared-prefix":{const a=lines(v[0]).map(s=>[...s]);if(!a.length)return '';let n=0;while(n<a[0].length&&a.every(s=>s[n]===a[0][n]))n++;return a[0].slice(0,n).join('');}
case "text-shared-suffix":{const a=lines(v[0]).map(s=>[...s].reverse());if(!a.length)return '';let n=0;while(n<a[0].length&&a.every(s=>s[n]===a[0][n]))n++;return a[0].slice(0,n).reverse().join('');}
case "text-histogram":{const m=new Map<string,number>();for(const x of v[0])m.set(x,(m.get(x)||0)+1);return [...m].sort((a,b)=>b[1]-a[1]).map(([c,n])=>JSON.stringify(c)+': '+n).join('\n');}
case "csv-column-extractor":{const a=parseCsv(v[0]);if(!a.length)throw Error('No CSV rows.');const i=a[0].indexOf(v[1]);if(i<0)throw Error('Column not found.');if(a.some(r=>r.length!==a[0].length))throw Error('Rows must contain the same number of columns.');return a.slice(1).map(r=>r[i]).join('\n');}
case "csv-column-counter":{const a=parseCsv(v[0]);if(!a.length)return 'No rows.';const n=a[0].length,bad=a.map((x,i)=>({n:x.length,i:i+1})).filter(x=>x.n!==n);return 'Records (including header): '+a.length+'\nHeader columns: '+n+'\nMismatched records: '+(bad.map(x=>x.i+' ('+x.n+')').join(', ')||'None');}
case "csv-transpose":{const a=parseCsv(v[0]);if(!a.length||a.some(r=>r.length!==a[0].length))throw Error('Use a nonempty rectangular table.');if(a.length*a[0].length>50000)throw Error('Table too large.');return a[0].map((_,i)=>a.map(r=>safeCsv(r[i])).join(',')).join('\r\n');}
case "csv-row-deduplicator":{const a=parseCsv(v[0]);if(!a.length)throw Error('No CSV records.');if(a.some(x=>x.length!==a[0].length))throw Error('Unequal column count.');const seen=new Set<string>();return [a[0],...a.slice(1).filter(x=>{const k=JSON.stringify(x);if(seen.has(k))return false;seen.add(k);return true})].map(r=>r.map(safeCsv).join(',')).join('\r\n');}
case "tsv-to-csv":{return v[0].split(/\r?\n/).map(l=>l.split('\t').map(safeCsv).join(',')).join('\r\n');}
case "csv-to-tsv":{const a=parseCsv(v[0]);if(a.some(r=>r.some(x=>/[\t\r\n]/.test(x))))throw Error('TSV output would be ambiguous for embedded tabs or line breaks.');return a.map(r=>r.map(x=>/^[=+\-@]/.test(x)?"'"+x:x).join('\t')).join('\n');}
case "css-hex-alpha-converter":{rgb(v[0]);const p=num(v[1]);if(p<0||p>100)throw Error('Opacity 0–100%.');return v[0].toLowerCase()+Math.round(255*p/100).toString(16).padStart(2,'0');}
case "css-rgba-to-hex":{const a=[int(v[0],0,255),int(v[1],0,255),int(v[2],0,255)],p=num(v[3]);if(p<0||p>1)throw Error('Opacity must be 0–1.');return '#'+[...a,Math.round(p*255)].map(x=>x.toString(16).padStart(2,'0')).join('');}
case "css-animation-keyframes-generator":{const a=pos(v[0]);if(a>600)throw Error('Duration too long.');const out=v[1]==='Fade out';return '@keyframes toolnestFade {\n  from { opacity: '+(out?1:0)+'; }\n  to { opacity: '+(out?0:1)+'; }\n}\n.fade { animation: toolnestFade '+fmt(a)+'s ease both; }\n@media (prefers-reduced-motion: reduce) { .fade { animation: none; opacity: '+(out?0:1)+'; } }';}
case "css-transform-generator":{return 'transform: translate('+fmt(num(v[0]))+'px, '+fmt(num(v[1]))+'px) rotate('+fmt(num(v[2]))+'deg) scale('+fmt(num(v[3]))+');';}
case "css-media-query-generator":{return '@media ('+(v[1]==='Maximum width'?'max':'min')+'-width: '+fmt(nonneg(v[0]))+'px) {\n'+v[2].split('\n').map(l=>'  '+l).join('\n')+'\n}';}
case "css-outline-generator":{rgb(v[2]);if(!['solid','dashed','dotted','double'].includes(v[1]))throw Error('Invalid style.');return 'outline: '+fmt(nonneg(v[0]))+'px '+v[1]+' '+v[2]+';\noutline-offset: '+fmt(num(v[3]))+'px;';}
case "quarter-of-year-calculator":{const d=new Date(date(v[0])),y=d.getUTCFullYear(),q=Math.floor(d.getUTCMonth()/3);const a=new Date(date(String(y).padStart(4,'0')+'-01-01'));a.setUTCMonth(q*3,1);const b=new Date(a.getTime());b.setUTCMonth(q*3+3,0);return 'Q'+(q+1)+' '+y+'\n'+a.toISOString().slice(0,10)+' to '+b.toISOString().slice(0,10);}
case "month-days-calculator":{const y=int(v[0],1,9999),m=int(v[1],1,12);const a=new Date(0);a.setUTCFullYear(y,m,0);return String(a.getUTCDate())+' days';}
case "study-session-planner":{const t=int(v[0],1,10000),s=int(v[1],1,10000),b=int(v[2],0,10000),n=Math.floor(t/(s+b));return 'Full cycles: '+n+'\nStudy minutes: '+n*s+'\nRemaining time: '+(t-n*(s+b))+' minutes';}
case "email-bounce-rate-calculator":{const n=int(v[0],1,1e12);return fmt(int(v[1],0,n)/n*100)+'%';}
case "lead-to-customer-rate":{const n=int(v[0],1,1e12);return fmt(int(v[1],0,n)/n*100)+'%';}
case "revenue-per-visitor-calculator":{return money(nonneg(v[0])/int(v[1],1,1e12))+' per visitor';}
case "average-items-per-order-calculator":{return fmt(nonneg(v[0])/int(v[1],1,1e12))+' items per order';}
case "return-on-ad-cost-break-even":{const p=pos(v[0]);if(p>100)throw Error('Margin must be at most 100%.');return fmt(100/p)+'×';}
case "percentage-point-change-calculator":{return fmt(num(v[1])-num(v[0]))+' percentage points';}
case "split-in-ratio-calculator":{const total=nonneg(v[0]),a=v[1].split(/[\s,:]+/).filter(Boolean).map(pos);if(!a.length||a.length>1000)throw Error('Enter up to 1,000 positive ratio terms.');const sum=a.reduce((s,x)=>s+x,0);return a.map((x,i)=>'Part '+(i+1)+': '+fmt(total*x/sum)).join('\n');}
case "pace-calculator":{const n=Math.round(nonneg(v[1])*60/pos(v[0]));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')+' min/km';}
case "travel-time-calculator":{const m=Math.round(nonneg(v[0])/pos(v[1])*60);return Math.floor(m/60)+' hours '+m%60+' minutes';}
case "fuel-cost-per-km":{return fmt(nonneg(v[0])*nonneg(v[1])/100)+' per km';}
case "monthly-expense-total":{const a=lines(v[1]).map(nonneg),sum=a.reduce((s,x)=>s+x,0);return 'Expenses: '+money(sum)+'\nRemaining: '+money(num(v[0])-sum);}
case "organization-schema-generator":{return JSON.stringify({'@context':'https://schema.org','@type':'Organization',...{name:required(v[0]),url:web(v[1]).href,...(v[2]?{logo:web(v[2]).href}:{}),description:required(v[3])}},null,2);}
case "person-schema-generator":{return JSON.stringify({'@context':'https://schema.org','@type':'Person',...{name:required(v[0]),url:web(v[1]).href,...(v[2]?{jobTitle:v[2]}:{})}},null,2);}
case "local-business-schema-generator":{return JSON.stringify({'@context':'https://schema.org','@type':'LocalBusiness',...{name:required(v[0]),url:web(v[1]).href,address:{'@type':'PostalAddress',streetAddress:required(v[2]),addressLocality:required(v[3]),addressRegion:v[4],postalCode:v[5],addressCountry:required(v[6])}}},null,2);}
case "service-schema-generator":{return JSON.stringify({'@context':'https://schema.org','@type':'Service',...{name:required(v[0]),description:required(v[1]),url:web(v[2]).href,provider:{'@type':'Organization',name:required(v[3])}}},null,2);}
case "software-application-schema-generator":{return JSON.stringify({'@context':'https://schema.org','@type':'SoftwareApplication',...{name:required(v[0]),url:web(v[1]).href,operatingSystem:required(v[2]),applicationCategory:required(v[3]),offers:{'@type':'Offer',price:nonneg(v[4]),priceCurrency:currency(v[5])}}},null,2);}
case "video-object-schema-generator":{return JSON.stringify({'@context':'https://schema.org','@type':'VideoObject',...{name:required(v[0]),description:required(v[1]),thumbnailUrl:web(v[2]).href,uploadDate:validatedDate(v[3]),contentUrl:web(v[4]).href,duration:duration(v[5])}},null,2);}
case "event-schema-generator":{return JSON.stringify({'@context':'https://schema.org','@type':'Event',...{name:required(v[0]),startDate:validatedDate(v[1]),endDate:endDate(v[1],v[2]),location:{'@type':'Place',name:required(v[3]),address:required(v[4])},url:web(v[5]).href}},null,2);}
case "about-page-schema-generator":{return JSON.stringify({'@context':'https://schema.org','@type':'AboutPage',...{name:required(v[0]),url:web(v[1]).href,description:required(v[2])}},null,2);}
case "contact-page-schema-generator":{return JSON.stringify({'@context':'https://schema.org','@type':'ContactPage',...{name:required(v[0]),url:web(v[1]).href,description:required(v[2])}},null,2);}
case "collection-page-schema-generator":{return JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',...{name:required(v[0]),url:web(v[1]).href,description:required(v[2])}},null,2);}
default:return runPractical(slug,v)}}
