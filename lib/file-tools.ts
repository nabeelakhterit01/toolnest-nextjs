export type FileToolDefinition={category:string;slug:string;name:string;description:string;example:string;limitations:string;accept:string;kind:string;multiple?:boolean;inputLabel?:string;inputValue?:string;selectLabel?:string;options?:string[]};
export const fileTools:FileToolDefinition[]=[
  {
    "category": "Security",
    "slug": "file-sha256-checksum",
    "name": "File SHA-256 Checksum",
    "description": "Compute a SHA-256 digest of a local file without uploading it.",
    "example": "Compare a downloaded file's digest with a separately trusted checksum.",
    "limitations": "A matching hash does not establish authenticity unless the expected digest comes from a trusted source.",
    "accept": "",
    "kind": "sha256"
  },
  {
    "category": "Security",
    "slug": "file-sha512-checksum",
    "name": "File SHA-512 Checksum",
    "description": "Compute a SHA-512 hexadecimal digest from a local file.",
    "example": "A SHA-512 digest is 128 hexadecimal characters.",
    "limitations": "Use a trusted independently obtained reference digest for verification.",
    "accept": "",
    "kind": "sha512"
  },
  {
    "category": "Security",
    "slug": "file-sha384-checksum",
    "name": "File SHA-384 Checksum",
    "description": "Compute a SHA-384 hexadecimal digest from a local file.",
    "example": "A SHA-384 digest is 96 hexadecimal characters.",
    "limitations": "Hashing is not encryption and does not prove authorship.",
    "accept": "",
    "kind": "sha384"
  },
  {
    "category": "Security",
    "slug": "file-checksum-verifier",
    "name": "File Checksum Verifier",
    "description": "Verify a local file against a supplied SHA-256, SHA-384 or SHA-512 hexadecimal digest.",
    "example": "Paste an expected publisher checksum and select the file.",
    "limitations": "Only checks equality of the supplied digest; authenticity depends on the trusted source.",
    "accept": "",
    "kind": "verify",
    "inputLabel": "Expected hexadecimal checksum",
    "inputValue": ""
  },
  {
    "category": "Developer",
    "slug": "file-hex-viewer",
    "name": "File Hex Viewer",
    "description": "Inspect the first 4096 bytes of a file as hexadecimal bytes and printable ASCII.",
    "example": "Inspect the opening bytes of an unknown binary file.",
    "limitations": "Preview only; does not execute or fully inspect files.",
    "accept": "",
    "kind": "hex"
  },
  {
    "category": "Developer",
    "slug": "file-signature-checker",
    "name": "File Signature Checker",
    "description": "Inspect common magic bytes to identify likely PNG, JPEG, WebP, GIF, PDF, ZIP or GZIP file formats.",
    "example": "A PNG starts with the standard eight-byte PNG signature.",
    "limitations": "A signature is only a clue; malformed or malicious files can mimic it.",
    "accept": "",
    "kind": "signature"
  },
  {
    "category": "Developer",
    "slug": "file-to-base64",
    "name": "File to Base64 Encoder",
    "description": "Encode up to one MiB of local file bytes as standard Base64.",
    "example": "Encode a small binary fixture for development tests.",
    "limitations": "Base64 is not encryption and increases size; the output can be sensitive.",
    "accept": "",
    "kind": "base64"
  },
  {
    "category": "Developer",
    "slug": "base64-file-decoder",
    "name": "Base64 File Decoder",
    "description": "Decode standard Base64 text from a local text file into downloadable binary bytes.",
    "example": "A text file containing SGVsbG8= decodes to the five bytes for Hello.",
    "limitations": "File extension is not inferred; open unknown binary data only with appropriate precautions.",
    "accept": ".txt,text/plain",
    "kind": "decode64"
  },
  {
    "category": "Office",
    "slug": "file-size-comparison",
    "name": "File Size Comparison",
    "description": "Compare two local file sizes in bytes and calculate percentage difference.",
    "example": "Compare an original export with a compressed copy.",
    "limitations": "Only compares file sizes, not visual quality or content.",
    "accept": "",
    "kind": "sizes",
    "multiple": true
  },
  {
    "category": "Office",
    "slug": "binary-file-compare",
    "name": "Binary File Comparison",
    "description": "Compare two files byte-for-byte and report the first differing byte offset.",
    "example": "Verify whether two exported copies contain identical bytes.",
    "limitations": "Does not explain semantic differences or show entire contents.",
    "accept": "",
    "kind": "compare",
    "multiple": true
  },
  {
    "category": "Office",
    "slug": "text-file-statistics",
    "name": "Text File Statistics",
    "description": "Count lines, words, Unicode code points and bytes in a UTF-8 text file.",
    "example": "Check text length without pasting a large file into a form.",
    "limitations": "Only valid UTF-8 text is supported; newline conventions affect counts.",
    "accept": ".txt,.csv,.log,.md,text/*",
    "kind": "stats"
  },
  {
    "category": "Office",
    "slug": "utf8-bom-remover",
    "name": "UTF-8 BOM Remover",
    "description": "Remove an initial UTF-8 byte order mark from a text file, preserving the remaining bytes.",
    "example": "Some systems expect UTF-8 without the initial EF BB BF marker.",
    "limitations": "Does not change encoding or remove internal BOM characters.",
    "accept": ".txt,.csv,.json,.xml,.md,text/*",
    "kind": "removebom"
  },
  {
    "category": "Office",
    "slug": "utf8-bom-adder",
    "name": "UTF-8 BOM Adder",
    "description": "Add a UTF-8 byte order mark at the beginning of valid UTF-8 text if absent.",
    "example": "Some spreadsheet import workflows use a BOM to detect UTF-8.",
    "limitations": "Not all software expects a BOM; verify your target format.",
    "accept": ".txt,.csv,.json,.xml,.md,text/*",
    "kind": "addbom"
  },
  {
    "category": "Office",
    "slug": "text-file-newline-converter",
    "name": "Text File Newline Converter",
    "description": "Convert line endings in a UTF-8 text file to LF or CRLF.",
    "example": "Use CRLF for software that expects Windows-style line endings.",
    "limitations": "Only line breaks are changed; UTF-8 BOM is preserved if present.",
    "accept": ".txt,.csv,.md,.log,.json,.xml,text/*",
    "kind": "newline",
    "selectLabel": "Output line endings",
    "options": [
      "LF",
      "CRLF"
    ]
  },
  {
    "category": "Office",
    "slug": "gzip-file-compressor",
    "name": "GZIP File Compressor",
    "description": "Compress one local file using the browser's GZIP stream and download .gz.",
    "example": "Compress a text or CSV file into a GZIP stream.",
    "limitations": "GZIP wraps a single file; already compressed files may grow.",
    "accept": "",
    "kind": "gzip"
  },
  {
    "category": "Office",
    "slug": "gzip-file-decompressor",
    "name": "GZIP File Decompressor",
    "description": "Decompress a GZIP file locally with a bounded output size.",
    "example": "Unpack a .gz text file to recover its bytes.",
    "limitations": "Maximum decompressed size is 50 MiB; does not extract tar archives.",
    "accept": ".gz,application/gzip",
    "kind": "gunzip"
  },
  {
    "category": "Image",
    "slug": "webp-to-png",
    "name": "WebP to PNG Converter",
    "description": "Convert a local WebP image to PNG with alpha transparency preserved where supported.",
    "example": "Convert a WebP graphic to PNG for compatibility.",
    "limitations": "Animated images are decoded as one frame; PNG can be larger.",
    "accept": "image/webp,.webp",
    "kind": "image/png"
  },
  {
    "category": "Image",
    "slug": "bmp-to-png",
    "name": "BMP to PNG Converter",
    "description": "Decode a supported BMP bitmap and export PNG.",
    "example": "Convert a BMP screenshot to PNG for sharing.",
    "limitations": "Browser must support the BMP encoding; unusual BMP variants may fail.",
    "accept": "image/bmp,.bmp",
    "kind": "image/png"
  },
  {
    "category": "Image",
    "slug": "gif-to-png",
    "name": "GIF to PNG Frame Converter",
    "description": "Export a single decoded GIF frame as a PNG image.",
    "example": "Convert a still GIF logo to PNG.",
    "limitations": "Animation is not preserved; this exports one decoded frame.",
    "accept": "image/gif,.gif",
    "kind": "image/png"
  },
  {
    "category": "Image",
    "slug": "bmp-to-jpg",
    "name": "BMP to JPG Converter",
    "description": "Convert a supported BMP bitmap to JPEG using adjustable quality.",
    "example": "Export a bitmap as a smaller lossy JPEG copy.",
    "limitations": "Transparency is flattened on white and JPEG can introduce artifacts.",
    "accept": "image/bmp,.bmp",
    "kind": "image/jpeg",
    "selectLabel": "JPEG quality",
    "options": [
      "0.9",
      "0.8",
      "0.6",
      "0.4"
    ]
  },
  {
    "category": "Image",
    "slug": "gif-to-jpg",
    "name": "GIF to JPG Frame Converter",
    "description": "Export a single decoded GIF frame as JPEG with white background.",
    "example": "Create a JPEG still from a GIF image.",
    "limitations": "Animation and transparency are not preserved.",
    "accept": "image/gif,.gif",
    "kind": "image/jpeg",
    "selectLabel": "JPEG quality",
    "options": [
      "0.9",
      "0.8",
      "0.6",
      "0.4"
    ]
  },
  {
    "category": "Image",
    "slug": "gif-to-webp",
    "name": "GIF to WebP Frame Converter",
    "description": "Export a single decoded GIF frame to WebP using browser canvas encoding.",
    "example": "Convert a still GIF to WebP for a website.",
    "limitations": "This does not preserve animation; browser WebP encoding is required.",
    "accept": "image/gif,.gif",
    "kind": "image/webp",
    "selectLabel": "WebP quality",
    "options": [
      "0.9",
      "0.8",
      "0.6",
      "0.4"
    ]
  },
  {
    "category": "Image",
    "slug": "bmp-to-webp",
    "name": "BMP to WebP Converter",
    "description": "Convert a supported BMP image to WebP using adjustable quality.",
    "example": "Convert a bitmap to a web-friendly WebP file.",
    "limitations": "The browser must support BMP decoding and WebP encoding.",
    "accept": "image/bmp,.bmp",
    "kind": "image/webp",
    "selectLabel": "WebP quality",
    "options": [
      "0.9",
      "0.8",
      "0.6",
      "0.4"
    ]
  }
];
