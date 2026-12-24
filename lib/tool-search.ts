import {tools} from './tools';
import {utilityDefinitions,imageDefinitions} from './utility-catalog';
import type {ToolSeo} from './seo-content';

const manual:Record<string,{primary:string;step:string;example:string;limitations:string}>={
  "image-rotator": {
    "primary": "rotate JPG PNG and WebP images online",
    "step": "Choose a local JPG, PNG or WebP and a rotation angle.",
    "example": "Rotate a sideways photo 90 degrees to make it upright.",
    "limitations": "Exports a PNG copy; check orientation and keep the original."
  },
  "line-counter": {
    "primary": "count total and nonempty lines in text",
    "step": "Paste a multiline text block.",
    "example": "Two identical lines and a blank line yield different total, nonempty and unique counts.",
    "limitations": "Blank lines and whitespace affect counts; case is preserved."
  },
  "sort-lines": {
    "primary": "sort text lines alphabetically online",
    "step": "Paste text with one entry per line.",
    "example": "Sort pear, apple and banana into apple, banana and pear.",
    "limitations": "Sort is locale-dependent and keeps duplicates."
  },
  "remove-extra-spaces": {
    "primary": "remove extra spaces from pasted text",
    "step": "Paste text containing repeated horizontal spaces.",
    "example": "Two spaces between words become one.",
    "limitations": "Line breaks are retained; indentation can change."
  },
  "text-repeater": {
    "primary": "repeat text multiple times on separate lines",
    "step": "Enter the repeat count on the first line and text below it.",
    "example": "Put 3 on the first line and hello on the next to repeat hello three times.",
    "limitations": "Maximum 1,000 repeats and 200,000 output characters."
  },
  "html-encoder": {
    "primary": "encode special characters as HTML entities",
    "step": "Paste literal text containing angle brackets or ampersands.",
    "example": "The less-than character becomes &lt;.",
    "limitations": "Escaping text is not a complete HTML sanitization or security solution."
  },
  "html-decoder": {
    "primary": "decode HTML entities into readable text",
    "step": "Paste an HTML entity string.",
    "example": "Decode &amp; to an ampersand.",
    "limitations": "Supports the decoder's recognized entities; does not render a full webpage."
  },
  "binary-to-text": {
    "primary": "convert UTF-8 binary bytes to text",
    "step": "Enter binary bytes in the supported text format.",
    "example": "01000001 represents the letter A.",
    "limitations": "Input must contain valid byte groups; arbitrary binary files may not decode as readable text."
  },
  "text-to-binary": {
    "primary": "convert Unicode text to UTF-8 binary",
    "step": "Paste the text to encode.",
    "example": "A is represented by 01000001.",
    "limitations": "Produces UTF-8 byte representations, not compressed or encrypted data."
  },
  "case-converter": {
    "primary": "convert text between upper lower and title case",
    "step": "Paste text and inspect the available case results.",
    "example": "Convert hello world to HELLO WORLD.",
    "limitations": "Case mapping can vary by language; inspect names and acronyms."
  },
  "remove-duplicate-lines": {
    "primary": "remove repeated lines from a text list",
    "step": "Paste a list with one item per line.",
    "example": "Repeated identical entries can be reduced to one.",
    "limitations": "Case and whitespace can affect whether lines match."
  },
  "text-to-slug": {
    "primary": "convert a page title to URL slug",
    "step": "Paste a title or phrase.",
    "example": "A title such as My New Page can become my-new-page.",
    "limitations": "Review non-Latin text and existing URLs before changing published paths."
  },
  "reverse-text": {
    "primary": "reverse a string of text online",
    "step": "Paste a text string.",
    "example": "abc becomes cba.",
    "limitations": "Combining characters and complex emoji may not reverse visually as expected."
  },
  "base64-encoder": {
    "primary": "encode Unicode text to Base64 online",
    "step": "Paste text to encode.",
    "example": "Hello encodes as SGVsbG8=.",
    "limitations": "Base64 is encoding, not encryption."
  },
  "url-decoder": {
    "primary": "decode percent encoded URL text online",
    "step": "Paste a percent-encoded string.",
    "example": "hello%20world becomes hello world.",
    "limitations": "Malformed escape sequences may cause errors."
  },
  "uuid-generator": {
    "primary": "generate random version 4 UUID online",
    "step": "Run the UUID generator.",
    "example": "Use a generated identifier for a test record.",
    "limitations": "Random UUIDs are not authentication tokens; retain database uniqueness checks."
  },
  "age-calculator": {
    "primary": "calculate age in years months and days",
    "step": "Choose the date of birth.",
    "example": "Use a birthday to calculate elapsed calendar age.",
    "limitations": "Results depend on the reference date and calendar boundaries."
  },
  "palindrome-checker": {
    "primary": "check whether text is a palindrome",
    "step": "Paste a word or phrase.",
    "example": "Racecar is a palindrome.",
    "limitations": "Case, punctuation and non-letter characters are normalized by the checker."
  },
  "sha256-hash-generator": {
    "primary": "generate SHA-256 checksum from text",
    "step": "Paste the exact text to hash.",
    "example": "Hash hello and compare with a trusted expected digest.",
    "limitations": "Text hashes depend on byte representation; not encryption or proof of origin."
  },
  "random-number-generator": {
    "primary": "generate random integer between two numbers",
    "step": "Enter minimum and maximum integers separated by a space.",
    "example": "Enter 1 20 to draw an integer from 1 through 20.",
    "limitations": "Uses browser cryptography within supported ranges; no verifiable fairness guarantee."
  },
  "tip-calculator": {
    "primary": "calculate restaurant tip and split bill",
    "step": "Enter bill amount, tip percentage and optionally the number of people.",
    "example": "80 15 2 yields a 12 tip and 46 per person.",
    "limitations": "Excludes additional charges unless included in the bill amount."
  },
  "discount-calculator": {
    "primary": "calculate sale price after percentage discount",
    "step": "Enter original price and discount percent.",
    "example": "120 25 yields savings of 30 and price of 90.",
    "limitations": "Excludes tax and additional charges."
  },
  "average-calculator": {
    "primary": "calculate average sum and count of numbers",
    "step": "Enter numbers separated by commas or spaces.",
    "example": "2, 4, 6 gives average 4 and sum 12.",
    "limitations": "Arithmetic mean only; extreme values can affect the result."
  },
  "hex-to-rgb": {
    "primary": "convert six digit HEX color to RGB",
    "step": "Enter a hexadecimal color code.",
    "example": "#FF0000 becomes rgb(255, 0, 0).",
    "limitations": "Six-digit HEX only; no alpha channel."
  },
  "rgb-to-hex": {
    "primary": "convert RGB color values to HEX",
    "step": "Enter three RGB integer values from 0 to 255.",
    "example": "255 0 0 becomes #FF0000.",
    "limitations": "No alpha channel; values must be integers in range."
  },
  "pdf-metadata-editor": {
    "primary": "edit PDF title author and metadata online",
    "step": "Select a PDF and fill metadata fields.",
    "example": "Set a report title and author in the new PDF copy.",
    "limitations": "Metadata editing does not remove sensitive content from the pages."
  },
  "pdf-reorder-pages": {
    "primary": "rearrange PDF pages in custom order",
    "step": "Select a PDF and provide the full page order.",
    "example": "Reorder a three-page PDF as 3,1,2.",
    "limitations": "Include every page once; review links and page layout in the copy."
  },
  "pdf-page-number": {
    "primary": "add centered page numbers to PDF",
    "step": "Select the PDF and run the page numbering tool.",
    "example": "Number the pages of a report before sharing.",
    "limitations": "Existing content near page edges may overlap with added numbers."
  },
  "pdf-watermark": {
    "primary": "add translucent text watermark to PDF pages",
    "step": "Select a PDF and enter watermark text.",
    "example": "Add DRAFT to a working copy of a document.",
    "limitations": "A watermark is not a security or redaction mechanism."
  },
  "pdf-viewer": {
    "primary": "view local PDF document in browser",
    "step": "Choose a local PDF file.",
    "example": "Open a downloaded report to inspect its pages.",
    "limitations": "Rendering depends on browser PDF support."
  },
  "audio-to-wav": {
    "primary": "convert browser supported audio file to WAV",
    "step": "Choose a browser-supported audio file.",
    "example": "Export a compatible audio recording as WAV.",
    "limitations": "Browser codec support varies; WAV output may be large."
  },
  "audio-trimmer": {
    "primary": "trim audio by start and end time",
    "step": "Choose audio and specify a time range.",
    "example": "Keep seconds 5 through 15 of a recording.",
    "limitations": "Exports WAV; file support depends on the browser."
  },
  "reverse-audio": {
    "primary": "reverse audio samples and export WAV",
    "step": "Choose a supported audio file.",
    "example": "Reverse a short voice recording for an effect.",
    "limitations": "Exports WAV rather than preserving the input codec."
  },
  "merge-audio": {
    "primary": "join compatible audio files into WAV",
    "step": "Choose compatible audio files in the desired order.",
    "example": "Join two locally recorded clips into a single WAV.",
    "limitations": "Check sample compatibility and order; output may be large."
  },
  "volume-booster": {
    "primary": "adjust audio gain and export WAV",
    "step": "Choose audio and adjust the gain.",
    "example": "Reduce gain on a loud recording or increase a quiet one.",
    "limitations": "Boosting may cause clipping; monitor the result."
  },
  "audio-metadata-viewer": {
    "primary": "check audio duration sample rate and channels",
    "step": "Choose a browser-supported audio file.",
    "example": "Inspect whether a recording is mono or stereo.",
    "limitations": "Reports decoded properties, not every original embedded metadata field."
  },
  "audio-metadata-remover": {
    "primary": "remove embedded audio metadata by WAV export",
    "step": "Choose a supported audio file.",
    "example": "Export a new WAV without the original embedded tags.",
    "limitations": "Does not remove personal information audible in the sound itself."
  },
  "video-metadata-viewer": {
    "primary": "check video duration and pixel dimensions",
    "step": "Select a supported local video.",
    "example": "Inspect resolution before editing a recording.",
    "limitations": "Depends on browser codec support; not all embedded metadata is read."
  },
  "video-thumbnail-generator": {
    "primary": "capture a video frame as PNG",
    "step": "Select a browser-supported video and a playback time.",
    "example": "Capture a frame from the middle of a local clip.",
    "limitations": "Frame availability depends on browser decoding and seeking."
  },
  "notes": {
    "primary": "write private notes in your browser",
    "step": "Open the notes editor and enter text.",
    "example": "Save a short task reminder locally.",
    "limitations": "Browser storage is not encrypted backup; clearing site data can remove notes."
  },
  "to-do-list": {
    "primary": "create a local browser to do list",
    "step": "Add a task and mark it complete when finished.",
    "example": "Track errands or simple daily tasks.",
    "limitations": "Tasks are stored in this browser; no cross-device sync is promised."
  },
  "stopwatch": {
    "primary": "measure elapsed time with lap times",
    "step": "Start the stopwatch and record laps as needed.",
    "example": "Time consecutive practice intervals.",
    "limitations": "Background throttling or device sleep may affect timing behavior."
  },
  "countdown-timer": {
    "primary": "set a countdown in minutes and seconds",
    "step": "Choose a duration and start the timer.",
    "example": "Set a ten-minute countdown for a task.",
    "limitations": "Do not rely on a browser timer for critical alarms."
  },
  "pomodoro-timer": {
    "primary": "set customizable focus and break timers",
    "step": "Choose the available work and break durations.",
    "example": "Use a focus timer followed by a short break.",
    "limitations": "Browser timers may be interrupted by device sleep or tab throttling."
  },
  "calendar": {
    "primary": "view monthly calendar with weekdays",
    "step": "Choose the month you want to browse.",
    "example": "Check which weekday a date falls on.",
    "limitations": "Calendar view is not a synced appointment system."
  }
};
const overrides:Record<string,string>={
  "length-converter": "convert meters centimeters inches and feet",
  "weight-converter": "convert kilograms grams and pounds online",
  "area-converter": "convert square meters to square feet",
  "volume-converter": "convert liters milliliters and US gallons",
  "time-converter": "convert seconds minutes hours and days",
  "speed-converter": "convert kilometers per hour to meters per second",
  "data-storage-converter": "convert megabytes to bytes and gigabytes",
  "energy-converter": "convert joules kilojoules and calories",
  "pressure-converter": "convert pascals bar and PSI units",
  "power-converter": "convert watts kilowatts and mechanical horsepower",
  "temperature-converter": "convert Celsius Fahrenheit and Kelvin",
  "fuel-converter": "convert US MPG to liters per 100 km",
  "currency-converter": "convert currency using a custom exchange rate",
  "character-counter": "count characters with and without spaces",
  "image-compressor": "compress image file size online",
  "pdf-extract-pages": "extract selected pages from a PDF",
  "pdf-split": "split a PDF into selected page ranges",
  "pdf-merge": "combine multiple PDF files into one",
  "cost-savings-calculator": "calculate cost savings from old and new prices",
  "json-formatter": "format and indent JSON data online",
  "json-minifier": "minify JSON without changing data values",
  "word-counter": "count words in a text document",
  "password-generator": "generate a random secure password online",
  "base64-decoder": "decode Base64 encoded text online",
  "image-resizer": "resize image width and height in pixels",
  "image-dimensions-checker": "check image pixel dimensions and aspect ratio",
  "percentage-calculator": "calculate a percentage of a number",
  "jpg-to-webp": "convert JPG images to WebP online",
  "jpg-to-png": "convert JPG images to PNG online",
  "png-to-jpg": "convert PNG images to JPG online",
  "webp-to-jpg": "convert WebP images to JPEG online",
  "png-to-webp": "convert PNG images to WebP online"
};
const definitions=new Map([...utilityDefinitions,...imageDefinitions].map(d=>[d.slug,d]));
const imageSlugs=new Set(imageDefinitions.map(d=>d.slug));
const clean=(s:string)=>s.trim().replace(/[.!?]+$/,'');
const lowerFirst=(s:string)=>s.charAt(0).toLowerCase()+s.slice(1);
const action=/^(calculate|convert|compute|estimate|create|generate|build|find|count|check|compare|remove|extract|format|validate|encode|decode|inspect|measure|read|list|combine|merge|split|sort|normalize|reduce|adjust|select|test|verify|transform|replace|determine|identify|parse|summarize|scale|show|turn|produce|derive|add|edit|rotate|crop|resize|open|view|write|capture|join|reverse|rearrange|set|browse|take|rename|keep|append|delete|sum|average|allocate|render|change|convert)\b/i;
function phrase(t:typeof tools[number],seo?:ToolSeo){
 const d=clean(t.description);
 if(overrides[t.slug])return overrides[t.slug];
 if(manual[t.slug])return manual[t.slug].primary;
 if(action.test(d)&&d.split(/\s+/).length>=4)return lowerFirst(d);
 if(seo?.primary&&seo.primary.split(/\s+/).length>=4)return seo.primary;
 const def=definitions.get(t.slug);
 const labels=def?.fields.slice(0,2).map(f=>f.label.toLowerCase())||[];
 return labels.length?t.name+' using '+labels.join(' and '):t.name+' online in your browser';
}
const cap=(s:string)=>s.charAt(0).toUpperCase()+s.slice(1);
function distinct(values:string[]){const seen=new Set<string>();return values.map(clean).filter(x=>{const k=x.toLowerCase();if(!k||seen.has(k))return false;seen.add(k);return true})}
function baseline(t:typeof tools[number],primary:string):ToolSeo{
 const m=manual[t.slug],def=definitions.get(t.slug),img=imageSlugs.has(t.slug);
 const labels=def?.fields.map(f=>f.label)||[];
 const input=labels.length?labels.join(', '):'the available input';
 const sample=def?.fields.filter(f=>f.value.trim()).slice(0,4).map(f=>f.label+': '+(f.value.length>70?f.value.slice(0,67)+'…':f.value.replace(/\n/g,' / ')))||[];
 const steps=m?[m.step,'Run the tool or use its available controls.','Inspect the result and retain your original data where relevant.']:img?['Choose a supported local image.',labels.length?'Set '+input+'.':'Run the image operation.','Inspect the preview and download the output when available.']:[labels.length?'Enter '+input+'.':'Open the tool and follow its displayed controls.','Run the operation.','Check the result against the expected format before copying or using it.'];
 const example=m?.example||(sample.length?'Try the available example settings: '+sample.join('; ')+'.':t.description+' Try a small nonsensitive sample first.');
 const limit=m?.limitations||(img?'Image decoding and output depend on browser support and image size. Keep the source file.':t.category==='SEO'?'Generated code or analysis is a draft. Check the published page and validate the output; it does not guarantee search visibility.':t.category==='Security'?'Use nonsensitive sample input to test. This utility cannot establish the trustworthiness of a file, account or system.':t.category==='Converter'?'Use supported units and verify precision and rounding for your use case.':t.category==='Calculator'?'Results depend on input values and the assumptions of the displayed calculation; verify consequential calculations independently.':'The tool handles the supported input formats shown in its controls. Review the output before relying on it.');
 return {primary,secondary:[],intro:t.description,steps,example,limitations:limit,faq:[{question:'What does '+t.name.toLowerCase()+' do?',answer:t.description},{question:'What should I check before using the result?',answer:limit}]};
}
export function completeToolSeo(existing:Record<string,ToolSeo>){
 const primarySeen=new Set<string>();
 for(const t of tools){
  const previous=existing[t.slug],base=baseline(t,phrase(t,previous)),p=base.primary;
  const key=p.toLowerCase();
  const primary=primarySeen.has(key)?p+' — '+t.name:p;primarySeen.add(primary.toLowerCase());
  const seo=previous||base;
  const secondary=distinct([...(seo.secondary||[]),t.name+' online',clean(t.description),...(previous?[previous.primary]:[])])
   .filter(x=>x.toLowerCase()!==primary.toLowerCase()).slice(0,5);
  existing[t.slug]={...seo,primary,secondary};
 }
}
export function toolSearchMetadata(t:typeof tools[number],seo:ToolSeo){
 const heading=cap(seo.primary);
 const title=heading.length<=62?heading:t.name;
 const first=cap(clean(t.description))+'.';
 const sentence=first.length<=155?first:clean(first.slice(0,152).replace(/\s+\S*$/,''))+'…';
 const description=sentence.length<=124?sentence+' Free online tool, no signup.':sentence;
 return {heading,title,description};
}
