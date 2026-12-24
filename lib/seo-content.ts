import {completeToolSeo} from './tool-search';
import {workflowDefinitions} from './workflow-tools';
import {practicalDefinitions} from './practical-tools';
import {extendedDefinitions} from './extended-tools';
import {fileTools} from './file-tools';
import {specializedDefinitions} from './specialized-tools';
import {aiPrompts} from './ai-prompts';
export type ToolSeo={primary:string;secondary:string[];intro:string;steps:string[];example:string;limitations:string;faq:{question:string;answer:string}[]};
export const toolSeo:Record<string,ToolSeo>={
'image-compressor':{primary:'compress image online',secondary:['reduce image file size','compress JPG online','compress PNG online'],intro:'Large photographs can slow down a website or make sharing difficult. Image compression reduces the amount of data in an image, usually by trading a little visual detail for a smaller file. The best setting depends on whether you are preparing a photograph, a screenshot or a graphic containing text.',steps:['Select the JPG, PNG or WebP image you want to optimize.','Adjust the available quality setting, then process the image.','Download the result and compare its file size and visual quality with the original.'],example:'For a product photograph that is 2400 pixels wide, first resize it to the actual display width if appropriate. Then compress the resized copy. This avoids storing more pixels than the page needs.',limitations:'Compression cannot restore detail already lost in a low-quality source. Very aggressive compression may introduce blurry edges, color banding or artifacts around text. Keep the original file.',faq:[{question:'Does compressing an image always make it smaller?',answer:'No. An image that is already heavily optimized may not become much smaller, and converting formats can sometimes increase its size.'},{question:'Which format is best for a website?',answer:'JPEG and WebP often work well for photographs. PNG is useful for certain graphics and transparency. Choose based on visual quality and browser compatibility.'}]},
'jpg-to-webp':{primary:'JPG to WebP converter',secondary:['convert JPEG to WebP','JPG to WebP online'],intro:'WebP is a modern image format supported by major browsers. Converting a JPEG photograph to WebP may reduce download size, but the exact savings depend on the image and export settings.',steps:['Select one or more JPG or JPEG files.','Convert the images in your browser.','Download the WebP files and check them at their intended display size.'],example:'A website hero photograph originally saved as JPEG can be converted to WebP and compared side by side. Use the version that preserves acceptable quality at a smaller size.',limitations:'Changing a JPEG to WebP does not recover detail removed by earlier compression. Some older applications may not accept WebP files.',faq:[{question:'Will JPG to WebP improve website speed?',answer:'It can reduce image transfer size, but page speed also depends on image dimensions, caching, loading strategy and other resources.'},{question:'Can WebP images be converted back to JPG?',answer:'Yes, although another lossy conversion may reduce quality. Keep the original when possible.'}]},
'png-to-jpg':{primary:'PNG to JPG converter',secondary:['convert PNG to JPEG','PNG to JPG online'],intro:'JPEG is widely supported and often useful for photographs. PNG supports transparency, while JPEG does not, so converting a transparent graphic to JPEG requires a solid background.',steps:['Select the PNG image to convert.','Run the conversion and download the JPEG.','Check that any transparent areas and fine details look acceptable.'],example:'A large PNG photograph without transparency can often be saved as a smaller JPEG. For a logo with transparent edges, PNG or WebP may be a better choice.',limitations:'JPEG does not support transparent pixels and uses lossy compression. Avoid using it for images that require crisp transparency.',faq:[{question:'Does converting PNG to JPG reduce size?',answer:'It often reduces the size of photographic PNGs, but results vary by content and quality settings.'},{question:'Will the background stay transparent?',answer:'No. JPEG cannot preserve transparency.'}]},
'pdf-merge':{primary:'merge PDF online',secondary:['combine PDF files','PDF merger online'],intro:'Combining PDF documents is useful when you need to submit a report, application or set of receipts as one file. ToolNest merges the pages in the order of the selected documents.',steps:['Choose at least two PDF files from your device.','Check the file selection order before processing.','Merge the PDFs and download the combined document. Open it to verify the page order.'],example:'Combine a two-page application form and a three-page supporting document into a single five-page PDF. Review the merged file before sending it.',limitations:'Password-protected, damaged or very large PDFs may not open. Merging documents does not necessarily reduce their file size. The PDF processing library is loaded from a third-party CDN.',faq:[{question:'Can I merge PDFs without installing an app?',answer:'Yes. The PDF merging workspace runs in a compatible web browser.'},{question:'Are PDF files uploaded to ToolNest?',answer:'The selected documents are processed in your browser; the PDF library itself is downloaded from an external CDN.'}]},
'pdf-split':{primary:'split PDF online',secondary:['extract PDF pages','split PDF pages'],intro:'Splitting a PDF lets you share only the pages someone needs rather than an entire document. Select a page range and create a new PDF containing those pages.',steps:['Select a PDF from your device.','Enter the page range to extract, such as 2-5.','Process the document and download the new PDF.'],example:'From a 20-page manual, extract pages 6 through 9 to share a four-page section with a colleague.',limitations:'Page numbers begin at 1. Encrypted or damaged documents may not load, and the selected range must fit within the original page count.',faq:[{question:'Does splitting remove pages from the original?',answer:'No. A new PDF is created and the original document remains unchanged.'},{question:'Can I select nonconsecutive pages?',answer:'Use the Extract PDF Pages tool to select a list such as 1,3,5-7.'}]},
'word-counter':{primary:'word counter online',secondary:['count words in text','character and word counter'],intro:'Word counts help writers stay within assignment, article and application limits. A word counter is also useful for checking the length of social posts, drafts and other text.',steps:['Paste or type your text into the input field.','Run the counter to review words, characters and other available statistics.','Edit the text and count again if you need to meet a limit.'],example:'If an application asks for a maximum of 250 words, draft the answer, count it and shorten any unnecessary sentences.',limitations:'Different applications may treat hyphenated terms, emojis and punctuation differently. If a publisher defines its own counting rules, use those rules.',faq:[{question:'Are spaces counted as characters?',answer:'Character counts may include spaces; check the specific output label before using the result.'},{question:'Is a word count the same as reading time?',answer:'No. Reading time is an estimate based on reading speed, while word count measures text length.'}]},
'json-formatter':{primary:'JSON formatter online',secondary:['format JSON','JSON beautifier','JSON validator'],intro:'JSON is commonly used for API responses and configuration. Indentation makes nested objects and arrays easier to read, while validation helps catch invalid syntax.',steps:['Paste JSON data into the editor.','Run the formatter to validate and indent the document.','Copy the formatted result into your development workflow.'],example:'A response such as {"user":{"name":"Alex","active":true}} becomes easier to inspect when nested keys appear on separate indented lines.',limitations:'Standard JSON does not allow comments, trailing commas or unquoted property names. Formatting cannot fix every invalid document automatically.',faq:[{question:'Does formatting JSON change its values?',answer:'A normal parse-and-stringify formatting operation preserves JSON data values, although whitespace and formatting change.'},{question:'Can JSON contain comments?',answer:'No. Comments are not part of the standard JSON syntax.'}]},
'password-generator':{primary:'strong password generator',secondary:['random password generator','secure password generator'],intro:'A unique randomly generated password helps protect accounts against guessing and credential reuse. Password length and unpredictability matter more than clever substitutions in common words.',steps:['Choose the available password settings and length.','Generate a password using the browser-based tool.','Save it in a trusted password manager and avoid reusing it.'],example:'For a new account, generate a long random password instead of reusing a familiar phrase or modifying an old password.',limitations:'A generated password is only useful if you store it securely. Enable multifactor authentication or passkeys where available.',faq:[{question:'Should I reuse a strong password?',answer:'No. Use a unique password for every important account.'},{question:'Where should I save generated passwords?',answer:'A reputable password manager is preferable to an unprotected note or email.'}]}
,'jpg-to-png':{primary:'JPG to PNG converter',secondary:['convert JPEG to PNG','JPG to PNG online'],intro:'PNG is useful when a workflow requires lossless saving after conversion or a PNG-compatible file. Converting a JPEG to PNG does not recover image detail that was already removed by JPEG compression, and the PNG may be larger than the original.',steps:['Select a JPG or JPEG image from your device.','Convert it to PNG using the browser tool.','Download the result and confirm the image dimensions and colors.'],example:'A design application may require PNG input even when your source photo is JPEG. Convert the source and check the resulting file before importing it.',limitations:'A JPG-to-PNG conversion does not create transparency or restore lost image quality. The output may use more storage.',faq:[{question:'Does JPG to PNG improve image quality?',answer:'No. The converted file cannot restore detail already lost from the JPEG.'},{question:'Will my PNG file be smaller?',answer:'Not necessarily. PNG can be considerably larger for photographs.'}]}
,'webp-to-jpg':{primary:'WebP to JPG converter',secondary:['convert WebP to JPEG','WebP to JPG online'],intro:'Some document editors and older applications accept JPEG but not WebP. A WebP to JPG converter creates a broadly compatible photograph format for those workflows.',steps:['Choose the WebP file to convert.','Run the converter in your browser.','Download the JPEG and check that it opens in your target application.'],example:'If an upload form only accepts JPG or JPEG, convert a WebP photograph and upload the new file instead.',limitations:'JPEG cannot preserve transparency or animation. Conversion may flatten transparent areas and reduce quality.',faq:[{question:'Can JPG preserve transparent WebP areas?',answer:'No. JPEG does not support transparency.'},{question:'Will an animated WebP stay animated?',answer:'No. JPEG is a still-image format.'}]}
,'png-to-webp':{primary:'PNG to WebP converter',secondary:['convert PNG to WebP','PNG to WebP online'],intro:'WebP supports transparency and efficient image compression. Converting a PNG graphic to WebP can reduce transfer size for some website images, but results depend on image content and encoder settings.',steps:['Select a PNG image.','Convert the image to WebP.','Download the WebP file and compare visual details and transparency.'],example:'A transparent illustration used in a website card may be suitable for WebP. Compare the original PNG and converted WebP before replacing it.',limitations:'Compression may soften fine lines or text. Older editing tools may not open WebP, and a smaller output is not guaranteed.',faq:[{question:'Can WebP preserve transparency?',answer:'Yes. WebP supports alpha transparency, though you should inspect the converted output.'},{question:'Is WebP always smaller than PNG?',answer:'No. Results depend on the source and compression settings.'}]}
,'image-resizer':{primary:'resize image online',secondary:['image resizer','change image dimensions'],intro:'Image dimensions determine how many pixels a picture contains. Resizing can help prepare images for a website layout, profile picture or document without using desktop editing software.',steps:['Choose an image from your device.','Enter the target width and height in pixels.','Resize and download the new image, then check its proportions.'],example:'A 3000-pixel-wide photograph displayed at 1200 pixels can often be resized to 1200 pixels before uploading to a website.',limitations:'Upscaling cannot recreate missing detail. If the width and height ratio changes, the image may look stretched unless the tool preserves proportions.',faq:[{question:'Does resizing reduce file size?',answer:'Reducing pixel dimensions often reduces file size, but the export format and compression also matter.'},{question:'What happens when I enlarge an image?',answer:'The browser interpolates additional pixels; it cannot recover detail absent from the source.'}]}
,'character-counter':{primary:'character counter online',secondary:['count characters','text character counter'],intro:'Character limits are common in forms, short descriptions and social posts. Counting characters before submission helps avoid text being cut off or rejected.',steps:['Paste or type the text to measure.','Run the counter to see the character total and related statistics.','Edit the text and count again until it meets your limit.'],example:'For a form field limited to 160 characters, check the complete text including spaces before submitting it.',limitations:'Some platforms count emojis, combined Unicode characters and line breaks differently. Always check the platform’s own limit when available.',faq:[{question:'Do spaces count as characters?',answer:'Usually yes, but different platforms may apply different rules.'},{question:'Is a character always one visible symbol?',answer:'No. Some visible symbols are made of multiple Unicode code points.'}]}
,'json-minifier':{primary:'JSON minifier online',secondary:['minify JSON','remove JSON whitespace'],intro:'Minifying JSON removes formatting whitespace that is unnecessary for parsing. This can make a JSON payload more compact while preserving its parsed data structure.',steps:['Paste valid JSON into the editor.','Run the minifier to remove indentation and unnecessary spaces.','Copy the compact JSON and test it in the destination application.'],example:'A formatted API sample with many indented lines can be minified into a single line before being included in a small test fixture.',limitations:'JSON comments and trailing commas are invalid. Minification does not compress the underlying transport or guarantee a meaningful network saving.',faq:[{question:'Does minifying JSON remove data?',answer:'No. A normal JSON parse-and-stringify operation preserves supported JSON values.'},{question:'Does minification fix invalid JSON?',answer:'No. Invalid syntax must be corrected before minification.'}]}
,'url-encoder':{primary:'URL encoder online',secondary:['encode URL components','percent encode text'],intro:'URL encoding represents characters that have special meanings in a URL component. It is useful when preparing query parameter values that contain spaces, ampersands or other reserved characters.',steps:['Enter the text to encode.','Run the URL encoder.','Copy the encoded value into the appropriate URL component.'],example:'A search term such as red & blue needs encoding when used as a single query parameter value, so the ampersand is not mistaken for a parameter separator.',limitations:'Encoding an entire URL as though it were one query value can break separators and slashes. Use component encoding for parameter values.',faq:[{question:'Why do spaces become percent codes?',answer:'Percent encoding represents characters using an ASCII-compatible form for URLs.'},{question:'Should I encode a full URL or one parameter?',answer:'For query parameter values, encode each value separately.'}]}
,'percentage-calculator':{primary:'percentage calculator online',secondary:['calculate percentage','what percent is one number of another'],intro:'A percentage expresses a part relative to a whole out of 100. A percentage calculator helps compare values when checking scores, budgets or proportions.',steps:['Enter the two numbers in the format shown by the tool.','Calculate the percentage.','Check which value is treated as the part and which as the whole.'],example:'If 25 items out of 200 are complete, the completed share is 25 divided by 200 multiplied by 100, which equals 12.5%.',limitations:'The whole cannot be zero. Percentage of a total is different from percentage change between two values.',faq:[{question:'How do I calculate a percentage?',answer:'Divide the part by the whole and multiply by 100.'},{question:'Is 20% of 50 the same as 50% of 20?',answer:'Yes. Both equal 10, although they describe different proportions.'}]}

,'pdf-rotate':{"primary":"rotate PDF pages online","secondary":["rotate PDF clockwise","fix sideways PDF pages"],"intro":"A scanned or exported PDF can contain pages that appear sideways or upside down. Rotating PDF pages changes their displayed orientation without rewriting the text in the document. Use this tool when a document is difficult to read because its pages face the wrong direction.","steps":["Select the PDF with incorrectly oriented pages.","Choose a supported rotation angle, such as 90, 180 or 270 degrees.","Apply the rotation and download the new PDF. Open it to check every page."],"example":"A ten-page report was scanned sideways. Rotate the document 90 degrees and check that headings and tables are upright before sharing.","limitations":"This workspace rotates every page by the selected angle. It is not a per-page editor. Password-protected or damaged documents may fail to load.","faq":[{"question":"Can I rotate only one page?","answer":"This tool applies the chosen angle to all pages. Extract individual pages if you need a more selective workflow."},{"question":"Does rotation change the document text?","answer":"Rotation changes page orientation, not the underlying written content."}]},
'pdf-extract-pages':{"primary":"extract PDF pages online","secondary":["save selected PDF pages","PDF page extractor"],"intro":"Extracting pages creates a new PDF containing only the pages you select. It is useful when a large report includes a short section you need to send separately. Unlike splitting a continuous range, extraction can select nonadjacent pages.","steps":["Select a readable PDF document.","Enter the desired page numbers or supported ranges, such as 1,3,5-7.","Download the extracted PDF and verify its page count and order."],"example":"From a twelve-page report, extract pages 2, 6 and 10 to create a three-page reference document.","limitations":"The selected pages must exist in the source. Extraction does not redact sensitive content inside those pages.","faq":[{"question":"Can I select nonconsecutive pages?","answer":"Yes, enter the supported page numbers or ranges."},{"question":"Will extraction change the original?","answer":"The tool creates a separate output file; retain the original as a backup."}]},
'pdf-delete-pages':{"primary":"delete PDF pages online","secondary":["remove pages from PDF","PDF page remover"],"intro":"Removing pages is useful when a PDF contains blank sheets, outdated attachments or material that should not be included in a new copy. The result is a separate PDF containing the pages you keep.","steps":["Select the PDF document.","Enter the page numbers or ranges to remove.","Download the updated PDF and inspect the remaining pages."],"example":"A report contains twelve pages, but pages 4 and 9 are blank. Remove those pages and verify that ten pages remain.","limitations":"Removing whole pages does not securely redact confidential text on the pages you keep. Confirm you are removing the intended page numbers.","faq":[{"question":"Can I undo page deletion?","answer":"Keep your original PDF so you can repeat the operation with different selections."},{"question":"Does this delete the source PDF?","answer":"No, the tool generates a new file."}]},
'pdf-page-counter':{"primary":"PDF page counter online","secondary":["count PDF pages","check PDF number of pages"],"intro":"A PDF page counter reports how many pages are present in a document. It is useful before extracting, splitting or checking whether an attachment meets a page limit.","steps":["Select the PDF you want to inspect.","Run the page counter to read its total.","Compare the total with your requirement or use it to plan a page range."],"example":"A submission allows no more than fifteen pages. Check the PDF page count before sending it.","limitations":"The count reflects actual PDF pages, which may differ from printed page numbers inside the document. A protected or corrupted file may not be readable.","faq":[{"question":"Does a cover page count?","answer":"Yes, if it is a page in the PDF file."},{"question":"Does this tool modify my PDF?","answer":"No. It reads the page count without producing an edited document."}]},
'base64-decoder':{"primary":"Base64 decoder online","secondary":["decode Base64 to text","decode UTF-8 Base64"],"intro":"Decode Base64-encoded text into readable UTF-8 characters. Base64 represents bytes using printable ASCII characters and is commonly used in API payloads, email and data exchange. It is an encoding format, not encryption.","steps":["Paste a standard Base64 string into the input field, such as SGVsbG8=.","Run the decoder and review the decoded text.","Copy the result only if it matches the expected text and encoding."],"example":"SGVsbG8= decodes to Hello. The string Y2Fmw6k= decodes to café when interpreted as UTF-8. These examples demonstrate why the decoded bytes must be interpreted using the correct character encoding.","limitations":"Invalid characters, incorrect padding or a Base64URL alphabet may require correction before decoding. Binary data such as images or archives is not necessarily readable UTF-8 text. Never paste credentials or confidential tokens into an unapproved utility.","faq":[{"question":"Is Base64 encryption?","answer":"No. Anyone with the encoded string can decode it; it does not provide confidentiality."},{"question":"Why does decoded text look corrupted?","answer":"The decoded bytes may represent binary data or use an encoding other than UTF-8. Check the original data format."},{"question":"What does the equals sign mean?","answer":"Standard Base64 can use trailing equals signs as padding to complete a four-character group."}]},
};

for(const p of aiPrompts){toolSeo[p.slug]={primary:p.name,secondary:[],intro:p.description+' This free template-based tool creates editable instructions locally, without calling a model or requiring an account.',steps:['Describe your goal using the first field.','Add the relevant context, formatting and constraints.','Build the prompt, review and edit it, then copy it into your chosen AI service.'],example:p.example,limitations:'This is a local prompt template builder, not an AI model. It does not generate images, videos, summaries or final answers. Results from external AI services must be checked for accuracy and their own privacy and usage rules apply.',faq:[p.faq,{question:'Is an API key required?',answer:'No. Prompt text is assembled in your browser without a third-party API.'},{question:'Can I edit the result?',answer:'Yes. Edit the generated prompt before copying or downloading the text file.'}]};}

// Tool-specific instructions and examples for the specialized utility collection.
Object.assign(toolSeo,{
  "concrete-calculator": {
    "primary": "Concrete Volume Calculator online",
    "secondary": [],
    "intro": "Estimate cubic metres of concrete for a rectangular slab, including a waste allowance. A 5 m by 4 m slab at 10 cm depth requires 2 m³; adding 10% gives 2.2 m³.",
    "steps": [
      "Enter length (m), width (m), depth (cm), extra allowance (%).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A 5 m by 4 m slab at 10 cm depth requires 2 m³; adding 10% gives 2.2 m³.",
    "limitations": "For rectangular volume estimates only; site conditions and structural requirements are not evaluated.",
    "faq": [
      {
        "question": "What inputs does the concrete volume calculator require?",
        "answer": "Use length (m), width (m), depth (cm), extra allowance (%). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "For rectangular volume estimates only; site conditions and structural requirements are not evaluated."
      }
    ]
  },
  "brick-calculator": {
    "primary": "Brick Quantity Calculator online",
    "secondary": [],
    "intro": "Estimate brick count using wall area, brick face dimensions and mortar joint width. Subtract door and window openings from wall area before calculating bricks.",
    "steps": [
      "Enter net wall area (m²), brick length (cm), brick height (cm), joint thickness (cm), waste (%).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "Subtract door and window openings from wall area before calculating bricks.",
    "limitations": "Single face layer only. Bond pattern, wall thickness and local brick sizes can change counts.",
    "faq": [
      {
        "question": "What inputs does the brick quantity calculator require?",
        "answer": "Use net wall area (m²), brick length (cm), brick height (cm), joint thickness (cm), waste (%). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Single face layer only. Bond pattern, wall thickness and local brick sizes can change counts."
      }
    ]
  },
  "paint-calculator": {
    "primary": "Paint Coverage Calculator online",
    "secondary": [],
    "intro": "Estimate paint litres from net surface area, number of coats, coverage and extra allowance. Painting 40 m² twice at 10 m²/L needs 8 L before waste.",
    "steps": [
      "Enter net surface area (m²), coats, coverage (m² per litre), allowance (%).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "Painting 40 m² twice at 10 m²/L needs 8 L before waste.",
    "limitations": "Use the coverage quoted by the paint manufacturer; rough or porous surfaces may need more.",
    "faq": [
      {
        "question": "What inputs does the paint coverage calculator require?",
        "answer": "Use net surface area (m²), coats, coverage (m² per litre), allowance (%). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Use the coverage quoted by the paint manufacturer; rough or porous surfaces may need more."
      }
    ]
  },
  "tile-calculator": {
    "primary": "Tile Quantity Calculator online",
    "secondary": [],
    "intro": "Estimate tile quantity from surface area, tile dimensions and cutting allowance. Twelve square metres of 60 cm square tiles with 10% waste rounds up to 37 tiles.",
    "steps": [
      "Enter area (m²), tile length (cm), tile width (cm), waste (%).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "Twelve square metres of 60 cm square tiles with 10% waste rounds up to 37 tiles.",
    "limitations": "Layout, grout spacing and packaging are not included; order full boxes if required.",
    "faq": [
      {
        "question": "What inputs does the tile quantity calculator require?",
        "answer": "Use area (m²), tile length (cm), tile width (cm), waste (%). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Layout, grout spacing and packaging are not included; order full boxes if required."
      }
    ]
  },
  "steel-weight-calculator": {
    "primary": "Steel Round Bar Weight Calculator online",
    "secondary": [],
    "intro": "Estimate the mass of solid round steel bars from diameter, length and count using 7850 kg/m³ density. Ten six-metre 12 mm bars weigh about 53.3 kg.",
    "steps": [
      "Enter diameter (mm), length per bar (m), bar count.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "Ten six-metre 12 mm bars weigh about 53.3 kg.",
    "limitations": "Assumes solid round bars and nominal steel density; not intended for engineering approval.",
    "faq": [
      {
        "question": "What inputs does the steel round bar weight calculator require?",
        "answer": "Use diameter (mm), length per bar (m), bar count. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Assumes solid round bars and nominal steel density; not intended for engineering approval."
      }
    ]
  },
  "flooring-calculator": {
    "primary": "Flooring Box Calculator online",
    "secondary": [],
    "intro": "Calculate how many flooring packages to buy using room area, pack coverage and waste percentage. Twenty square metres with 10% waste and 2.2 m² packs requires 10 packs.",
    "steps": [
      "Enter area (m²), pack coverage (m²), waste (%).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "Twenty square metres with 10% waste and 2.2 m² packs requires 10 packs.",
    "limitations": "Pattern cuts may require a higher allowance; check manufacturer fitting instructions.",
    "faq": [
      {
        "question": "What inputs does the flooring box calculator require?",
        "answer": "Use area (m²), pack coverage (m²), waste (%). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Pattern cuts may require a higher allowance; check manufacturer fitting instructions."
      }
    ]
  },
  "sand-volume-calculator": {
    "primary": "Sand Volume Calculator online",
    "secondary": [],
    "intro": "Estimate loose sand volume and mass using dimensions and a bulk density you supply. A 4 × 3 m bed at 5 cm depth has a volume of 0.6 m³.",
    "steps": [
      "Enter length (m), width (m), depth (cm), bulk density (kg/m³).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A 4 × 3 m bed at 5 cm depth has a volume of 0.6 m³.",
    "limitations": "Moisture and compaction affect density; confirm the delivered material with your supplier.",
    "faq": [
      {
        "question": "What inputs does the sand volume calculator require?",
        "answer": "Use length (m), width (m), depth (cm), bulk density (kg/m³). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Moisture and compaction affect density; confirm the delivered material with your supplier."
      }
    ]
  },
  "construction-cost-calculator": {
    "primary": "Construction Cost Estimator online",
    "secondary": [],
    "intro": "Estimate a project budget from floor area, cost per square metre and contingency. 100 m² at 500 per m² plus 10% contingency gives 55,000.",
    "steps": [
      "Enter floor area (m²), cost per m² (your currency), contingency (%).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "100 m² at 500 per m² plus 10% contingency gives 55,000.",
    "limitations": "A planning estimate, not a quote; land, approvals, tax and complex labor can be additional.",
    "faq": [
      {
        "question": "What inputs does the construction cost estimator require?",
        "answer": "Use floor area (m²), cost per m² (your currency), contingency (%). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "A planning estimate, not a quote; land, approvals, tax and complex labor can be additional."
      }
    ]
  },
  "wallpaper-calculator": {
    "primary": "Wallpaper Roll Calculator online",
    "secondary": [],
    "intro": "Estimate wallpaper roll count from wall width, height, roll size and pattern repeat. Estimate full wall-height drops; enter zero pattern repeat for plain wallpaper.",
    "steps": [
      "Enter total wall width (m), wall height (m), roll width (m), roll length (m), pattern repeat (m; 0 for none).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "Estimate full wall-height drops; enter zero pattern repeat for plain wallpaper.",
    "limitations": "Does not optimize openings, trimming or staggered patterns; allow extra where needed.",
    "faq": [
      {
        "question": "What inputs does the wallpaper roll calculator require?",
        "answer": "Use total wall width (m), wall height (m), roll width (m), roll length (m), pattern repeat (m; 0 for none). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Does not optimize openings, trimming or staggered patterns; allow extra where needed."
      }
    ]
  },
  "seller-profit-calculator": {
    "primary": "Seller Profit Calculator online",
    "secondary": [],
    "intro": "Calculate net profit per order after product, shipping, variable fees and other expenses. A 50 sale with 20 product cost, 5 shipping, 10% fee and 2 other costs yields 18 profit.",
    "steps": [
      "Enter sale price, product cost, shipping cost, fee (%), other cost.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A 50 sale with 20 product cost, 5 shipping, 10% fee and 2 other costs yields 18 profit.",
    "limitations": "Use your actual fees, taxes and currency; platform fee schedules are not supplied.",
    "faq": [
      {
        "question": "What inputs does the seller profit calculator require?",
        "answer": "Use sale price, product cost, shipping cost, fee (%), other cost. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Use your actual fees, taxes and currency; platform fee schedules are not supplied."
      }
    ]
  },
  "selling-price-calculator": {
    "primary": "Target Margin Selling Price Calculator online",
    "secondary": [],
    "intro": "Calculate the sale price required to reach a specified margin after percentage selling fees. A 30 cost, 10% fee and 20% target margin needs a price of about 42.86.",
    "steps": [
      "Enter total fixed cost per sale, fee (% of sale price), target margin (%).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A 30 cost, 10% fee and 20% target margin needs a price of about 42.86.",
    "limitations": "Assumes fees are proportional to selling price and excludes additional taxes or rounding effects.",
    "faq": [
      {
        "question": "What inputs does the target margin selling price calculator require?",
        "answer": "Use total fixed cost per sale, fee (% of sale price), target margin (%). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Assumes fees are proportional to selling price and excludes additional taxes or rounding effects."
      }
    ]
  },
  "break-even-calculator": {
    "primary": "Break-Even Units Calculator online",
    "secondary": [],
    "intro": "Calculate how many units must be sold to cover fixed costs at a given contribution per unit. With 1,000 fixed costs and 10 contribution per unit, 100 sales are needed.",
    "steps": [
      "Enter fixed costs, sale price per unit, variable cost per unit.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "With 1,000 fixed costs and 10 contribution per unit, 100 sales are needed.",
    "limitations": "Assumes constant selling price and variable costs.",
    "faq": [
      {
        "question": "What inputs does the break-even units calculator require?",
        "answer": "Use fixed costs, sale price per unit, variable cost per unit. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Assumes constant selling price and variable costs."
      }
    ]
  },
  "roas-calculator": {
    "primary": "ROAS Calculator online",
    "secondary": [],
    "intro": "Calculate return on ad spend as a ratio and percentage using ad-attributed revenue. 500 revenue from 100 ad spend means 5× ROAS.",
    "steps": [
      "Enter revenue from ads, ad spend.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "500 revenue from 100 ad spend means 5× ROAS.",
    "limitations": "ROAS measures revenue, not profit; attribution and refund handling affect results.",
    "faq": [
      {
        "question": "What inputs does the roas calculator require?",
        "answer": "Use revenue from ads, ad spend. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "ROAS measures revenue, not profit; attribution and refund handling affect results."
      }
    ]
  },
  "shipping-dimensional-weight-calculator": {
    "primary": "Dimensional Shipping Weight Calculator online",
    "secondary": [],
    "intro": "Compare actual parcel weight with dimensional weight using a carrier divisor you enter. A 40 × 30 × 20 cm parcel at divisor 5000 has dimensional weight 4.8 kg.",
    "steps": [
      "Enter length (cm), width (cm), height (cm), actual weight (kg), divisor (cm³/kg).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A 40 × 30 × 20 cm parcel at divisor 5000 has dimensional weight 4.8 kg.",
    "limitations": "Carrier-specific divisors and rounding rules vary; use the actual carrier policy.",
    "faq": [
      {
        "question": "What inputs does the dimensional shipping weight calculator require?",
        "answer": "Use length (cm), width (cm), height (cm), actual weight (kg), divisor (cm³/kg). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Carrier-specific divisors and rounding rules vary; use the actual carrier policy."
      }
    ]
  },
  "product-markup-calculator": {
    "primary": "Product Markup Calculator online",
    "secondary": [],
    "intro": "Calculate selling price and gross margin from cost and a chosen markup percentage. A 25% markup on 40 gives price 50 and margin 20%.",
    "steps": [
      "Enter unit cost, markup (%).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A 25% markup on 40 gives price 50 and margin 20%.",
    "limitations": "Does not automatically include shipping, fees or taxes; include those costs separately.",
    "faq": [
      {
        "question": "What inputs does the product markup calculator require?",
        "answer": "Use unit cost, markup (%). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Does not automatically include shipping, fees or taxes; include those costs separately."
      }
    ]
  },
  "conversion-rate-calculator": {
    "primary": "Store Conversion Rate Calculator online",
    "secondary": [],
    "intro": "Find the percentage of visits that converted into orders or another defined event. 36 orders from 1,200 visits equals 3%.",
    "steps": [
      "Enter visits, conversions.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "36 orders from 1,200 visits equals 3%.",
    "limitations": "Use consistent time periods and decide whether visits mean sessions or unique users.",
    "faq": [
      {
        "question": "What inputs does the store conversion rate calculator require?",
        "answer": "Use visits, conversions. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Use consistent time periods and decide whether visits mean sessions or unique users."
      }
    ]
  },
  "customer-acquisition-cost-calculator": {
    "primary": "Customer Acquisition Cost Calculator online",
    "secondary": [],
    "intro": "Calculate average marketing and sales spend per newly acquired customer. A 1,200 campaign acquiring 40 new customers costs 30 per customer.",
    "steps": [
      "Enter total acquisition spend, new customers.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A 1,200 campaign acquiring 40 new customers costs 30 per customer.",
    "limitations": "Include relevant acquisition costs and use a consistent attribution period.",
    "faq": [
      {
        "question": "What inputs does the customer acquisition cost calculator require?",
        "answer": "Use total acquisition spend, new customers. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Include relevant acquisition costs and use a consistent attribution period."
      }
    ]
  },
  "weighted-grade-calculator": {
    "primary": "Weighted Grade Calculator online",
    "secondary": [],
    "intro": "Calculate a weighted academic grade from assessment marks and relative weights. An 80 mark weighted 40 and a 90 mark weighted 60 gives 86%.",
    "steps": [
      "Enter scores and weights (one pair per line).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "An 80 mark weighted 40 and a 90 mark weighted 60 gives 86%.",
    "limitations": "Weights are normalized; check whether your institution uses additional grade rules.",
    "faq": [
      {
        "question": "What inputs does the weighted grade calculator require?",
        "answer": "Use scores and weights (one pair per line). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Weights are normalized; check whether your institution uses additional grade rules."
      }
    ]
  },
  "gpa-calculator": {
    "primary": "Credit Weighted GPA Calculator online",
    "secondary": [],
    "intro": "Calculate GPA from numeric grade points and course credits, using the scale you enter. Courses with 4.0 and 3.0 each worth 3 credits plus 3.5 worth 2 credits average 3.5.",
    "steps": [
      "Enter grade points, credits (one course per line), maximum grade point.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "Courses with 4.0 and 3.0 each worth 3 credits plus 3.5 worth 2 credits average 3.5.",
    "limitations": "Use your institution’s official grade points; the calculator does not convert letter grades.",
    "faq": [
      {
        "question": "What inputs does the credit weighted gpa calculator require?",
        "answer": "Use grade points, credits (one course per line), maximum grade point. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Use your institution’s official grade points; the calculator does not convert letter grades."
      }
    ]
  },
  "median-calculator": {
    "primary": "Median Calculator online",
    "secondary": [],
    "intro": "Find the middle value of a sorted numeric dataset, averaging the middle pair for even counts. The median of 2, 8, 3 and 5 is 4.",
    "steps": [
      "Enter numbers.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "The median of 2, 8, 3 and 5 is 4.",
    "limitations": "Median describes the middle value, not average or spread.",
    "faq": [
      {
        "question": "What inputs does the median calculator require?",
        "answer": "Use numbers. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Median describes the middle value, not average or spread."
      }
    ]
  },
  "standard-deviation-calculator": {
    "primary": "Standard Deviation Calculator online",
    "secondary": [],
    "intro": "Calculate population or sample standard deviation from a list of numbers. The population standard deviation of 2,4,4,4,5,5,7,9 is 2.",
    "steps": [
      "Enter numbers, mode.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "The population standard deviation of 2,4,4,4,5,5,7,9 is 2.",
    "limitations": "Choose sample mode when estimating variability from a sample; rounding may occur.",
    "faq": [
      {
        "question": "What inputs does the standard deviation calculator require?",
        "answer": "Use numbers, mode. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Choose sample mode when estimating variability from a sample; rounding may occur."
      }
    ]
  },
  "fraction-simplifier": {
    "primary": "Fraction Simplifier online",
    "secondary": [],
    "intro": "Reduce an integer fraction to lowest terms and normalize its denominator sign. 18/24 reduces to 3/4.",
    "steps": [
      "Enter numerator, denominator.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "18/24 reduces to 3/4.",
    "limitations": "Supports integer numerators and denominators only.",
    "faq": [
      {
        "question": "What inputs does the fraction simplifier require?",
        "answer": "Use numerator, denominator. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Supports integer numerators and denominators only."
      }
    ]
  },
  "gcd-lcm-calculator": {
    "primary": "GCD and LCM Calculator online",
    "secondary": [],
    "intro": "Find the greatest common divisor and least common multiple of two positive integers. 12 and 18 share GCD 6 and LCM 36.",
    "steps": [
      "Enter first integer, second integer.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "12 and 18 share GCD 6 and LCM 36.",
    "limitations": "Inputs must be positive whole numbers.",
    "faq": [
      {
        "question": "What inputs does the gcd and lcm calculator require?",
        "answer": "Use first integer, second integer. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Inputs must be positive whole numbers."
      }
    ]
  },
  "quadratic-equation-solver": {
    "primary": "Quadratic Equation Solver online",
    "secondary": [],
    "intro": "Solve ax² + bx + c = 0 and show real or complex roots. x² − 5x + 6 = 0 has roots 2 and 3.",
    "steps": [
      "Enter a, b, c.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "x² − 5x + 6 = 0 has roots 2 and 3.",
    "limitations": "Floating-point results are approximate for very large or ill-conditioned values.",
    "faq": [
      {
        "question": "What inputs does the quadratic equation solver require?",
        "answer": "Use a, b, c. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Floating-point results are approximate for very large or ill-conditioned values."
      }
    ]
  },
  "pythagorean-calculator": {
    "primary": "Right Triangle Hypotenuse Calculator online",
    "secondary": [],
    "intro": "Calculate the hypotenuse of a right triangle from its two perpendicular sides. A right triangle with legs 3 and 4 has hypotenuse 5.",
    "steps": [
      "Enter leg a, leg b.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A right triangle with legs 3 and 4 has hypotenuse 5.",
    "limitations": "Both legs must use the same unit; assumes a 90-degree included angle.",
    "faq": [
      {
        "question": "What inputs does the right triangle hypotenuse calculator require?",
        "answer": "Use leg a, leg b. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Both legs must use the same unit; assumes a 90-degree included angle."
      }
    ]
  },
  "percentage-change-calculator": {
    "primary": "Percentage Change Calculator online",
    "secondary": [],
    "intro": "Calculate percent increase or decrease from an original value to a new value. An increase from 80 to 100 is 25%.",
    "steps": [
      "Enter original value, new value.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "An increase from 80 to 100 is 25%.",
    "limitations": "Original value must be positive; zero baselines cannot yield a conventional percentage change.",
    "faq": [
      {
        "question": "What inputs does the percentage change calculator require?",
        "answer": "Use original value, new value. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Original value must be positive; zero baselines cannot yield a conventional percentage change."
      }
    ]
  },
  "ipv4-validator": {
    "primary": "IPv4 Address Validator online",
    "secondary": [],
    "intro": "Check whether an IPv4 address uses four valid decimal octets. 192.168.1.10 is valid; 192.168.1.999 is not.",
    "steps": [
      "Enter ipv4 address.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "192.168.1.10 is valid; 192.168.1.999 is not.",
    "limitations": "Syntax validation does not confirm reachability or ownership.",
    "faq": [
      {
        "question": "What inputs does the ipv4 address validator require?",
        "answer": "Use ipv4 address. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Syntax validation does not confirm reachability or ownership."
      }
    ]
  },
  "ipv4-subnet-calculator": {
    "primary": "IPv4 Subnet Calculator online",
    "secondary": [],
    "intro": "Calculate a network address, subnet mask, broadcast address and address count from IPv4 CIDR. A /24 block contains 256 addresses, normally 254 usable hosts.",
    "steps": [
      "Enter ipv4 cidr.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A /24 block contains 256 addresses, normally 254 usable hosts.",
    "limitations": "For /31 point-to-point and /32 host routes, host interpretation depends on network configuration.",
    "faq": [
      {
        "question": "What inputs does the ipv4 subnet calculator require?",
        "answer": "Use ipv4 cidr. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "For /31 point-to-point and /32 host routes, host interpretation depends on network configuration."
      }
    ]
  },
  "download-time-calculator": {
    "primary": "Download Time Calculator online",
    "secondary": [],
    "intro": "Estimate transfer time from file size in MB and connection speed in Mbps. A 1000 MB file at 100 Mbps takes about 80 seconds at ideal throughput.",
    "steps": [
      "Enter file size (decimal mb), connection speed (mbps).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A 1000 MB file at 100 Mbps takes about 80 seconds at ideal throughput.",
    "limitations": "Network overhead, throttling and server performance can increase real download time.",
    "faq": [
      {
        "question": "What inputs does the download time calculator require?",
        "answer": "Use file size (decimal mb), connection speed (mbps). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Network overhead, throttling and server performance can increase real download time."
      }
    ]
  },
  "bandwidth-calculator": {
    "primary": "Required Bandwidth Calculator online",
    "secondary": [],
    "intro": "Calculate ideal transfer bandwidth in Mbps for a file size and target transfer duration. Transferring 500 MB in 60 seconds requires about 66.7 Mbps under ideal conditions.",
    "steps": [
      "Enter file size (decimal mb), time (seconds).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "Transferring 500 MB in 60 seconds requires about 66.7 Mbps under ideal conditions.",
    "limitations": "Real throughput may require extra bandwidth to account for overhead.",
    "faq": [
      {
        "question": "What inputs does the required bandwidth calculator require?",
        "answer": "Use file size (decimal mb), time (seconds). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Real throughput may require extra bandwidth to account for overhead."
      }
    ]
  },
  "url-parser": {
    "primary": "URL Parser online",
    "secondary": [],
    "intro": "Break an absolute HTTP or HTTPS URL into its origin, path, query parameters and fragment. Inspect the sort parameter and fragment separately in a product page link.",
    "steps": [
      "Enter url.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "Inspect the sort parameter and fragment separately in a product page link.",
    "limitations": "Parses locally; does not fetch the URL or verify that it is safe.",
    "faq": [
      {
        "question": "What inputs does the url parser require?",
        "answer": "Use url. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Parses locally; does not fetch the URL or verify that it is safe."
      }
    ]
  },
  "color-contrast-checker": {
    "primary": "WCAG Color Contrast Checker online",
    "secondary": [],
    "intro": "Calculate WCAG contrast ratio for two opaque six-digit HEX colors and check common AA/AAA text thresholds. Dark #222222 text on white has ratio about 15.91:1.",
    "steps": [
      "Enter foreground, background.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "Dark #222222 text on white has ratio about 15.91:1.",
    "limitations": "Contrast alone does not establish WCAG compliance; transparency and backgrounds affect actual contrast.",
    "faq": [
      {
        "question": "What inputs does the wcag color contrast checker require?",
        "answer": "Use foreground, background. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Contrast alone does not establish WCAG compliance; transparency and backgrounds affect actual contrast."
      }
    ]
  },
  "aspect-ratio-calculator": {
    "primary": "Aspect Ratio Calculator online",
    "secondary": [],
    "intro": "Simplify image or video dimensions and calculate proportional height for a new width. 1920×1080 simplifies to 16:9; resizing to width 1280 gives height 720.",
    "steps": [
      "Enter original width (px), original height (px), new width (px).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "1920×1080 simplifies to 16:9; resizing to width 1280 gives height 720.",
    "limitations": "Fractional pixel values must be rounded to fit an actual image grid.",
    "faq": [
      {
        "question": "What inputs does the aspect ratio calculator require?",
        "answer": "Use original width (px), original height (px), new width (px). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Fractional pixel values must be rounded to fit an actual image grid."
      }
    ]
  },
  "unit-price-calculator": {
    "primary": "Unit Price Calculator online",
    "secondary": [],
    "intro": "Compare the cost per single unit for two package options. 12 units at 6 costs 0.50 per unit; 24 units at 10 costs about 0.417.",
    "steps": [
      "Enter package a price, package a quantity, package b price, package b quantity.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "12 units at 6 costs 0.50 per unit; 24 units at 10 costs about 0.417.",
    "limitations": "Both quantities must use identical units; convenience and product quality are not evaluated.",
    "faq": [
      {
        "question": "What inputs does the unit price calculator require?",
        "answer": "Use package a price, package a quantity, package b price, package b quantity. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Both quantities must use identical units; convenience and product quality are not evaluated."
      }
    ]
  },
  "average-speed-calculator": {
    "primary": "Average Speed Calculator online",
    "secondary": [],
    "intro": "Calculate average travel speed in kilometres per hour and metres per second. 150 km in 2.5 hours gives an average of 60 km/h.",
    "steps": [
      "Enter distance (km), elapsed time (hours).",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "150 km in 2.5 hours gives an average of 60 km/h.",
    "limitations": "Average speed does not reveal peak speed or road conditions.",
    "faq": [
      {
        "question": "What inputs does the average speed calculator require?",
        "answer": "Use distance (km), elapsed time (hours). The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Average speed does not reveal peak speed or road conditions."
      }
    ]
  },
  "whatsapp-link-generator": {
    "primary": "WhatsApp Click to Chat Link Generator online",
    "secondary": [],
    "intro": "Create a WhatsApp click-to-chat URL with an international phone number and optional prefilled message. A country code followed by the recipient number creates a shareable click-to-chat link.",
    "steps": [
      "Enter international phone number (digits), message.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "A country code followed by the recipient number creates a shareable click-to-chat link.",
    "limitations": "Does not verify that the number has WhatsApp or send a message.",
    "faq": [
      {
        "question": "What inputs does the whatsapp click to chat link generator require?",
        "answer": "Use international phone number (digits), message. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Does not verify that the number has WhatsApp or send a message."
      }
    ]
  },
  "hashtag-formatter": {
    "primary": "Hashtag Formatter online",
    "secondary": [],
    "intro": "Turn a list of phrases into deduplicated hashtags and count the final tags. web design and SEO tips become #webdesign and #seotips.",
    "steps": [
      "Enter phrases, one per line.",
      "Run the tool to calculate or generate the result.",
      "Review the output against the example and stated limitations before copying or downloading it."
    ],
    "example": "web design and SEO tips become #webdesign and #seotips.",
    "limitations": "Formatting only; does not predict popularity or retrieve trending hashtags.",
    "faq": [
      {
        "question": "What inputs does the hashtag formatter require?",
        "answer": "Use phrases, one per line. The prefilled values can be edited to match your task."
      },
      {
        "question": "What should I check before using the output?",
        "answer": "Formatting only; does not predict popularity or retrieve trending hashtags."
      }
    ]
  }
});

// Practical usage and limitations for the expanded browser utilities.
Object.assign(toolSeo,{
  "word-frequency-counter": {
    "primary": "Word Frequency Counter online",
    "secondary": [],
    "intro": "Count occurrences of each word in a text passage, including common words. Red appears three times in the sample.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Red appears three times in the sample.",
    "limitations": "Case is ignored; letters and digits define words, so punctuation and hyphens split them.",
    "faq": [
      {
        "question": "What inputs does word frequency counter use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Case is ignored; letters and digits define words, so punctuation and hyphens split them."
      }
    ]
  },
  "reading-time-calculator": {
    "primary": "Reading Time Calculator online",
    "secondary": [],
    "intro": "Estimate silent reading time from word count and a custom reading speed. Six words at 200 words per minute take about 1.8 seconds.",
    "steps": [
      "Enter text, words per minute.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Six words at 200 words per minute take about 1.8 seconds.",
    "limitations": "Technical content and reading ability affect actual reading time.",
    "faq": [
      {
        "question": "What inputs does reading time calculator use?",
        "answer": "Enter text, words per minute. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Technical content and reading ability affect actual reading time."
      }
    ]
  },
  "speaking-time-calculator": {
    "primary": "Speaking Time Calculator online",
    "secondary": [],
    "intro": "Estimate a script's spoken duration using a chosen words-per-minute pace. Ten words at 120 words per minute take five seconds.",
    "steps": [
      "Enter script, words per minute.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Ten words at 120 words per minute take five seconds.",
    "limitations": "Pauses, emphasis and audience interaction are not counted.",
    "faq": [
      {
        "question": "What inputs does speaking time calculator use?",
        "answer": "Enter script, words per minute. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Pauses, emphasis and audience interaction are not counted."
      }
    ]
  },
  "line-number-generator": {
    "primary": "Add Line Numbers to Text online",
    "secondary": [],
    "intro": "Prefix every input line with a sequential number starting at a chosen value. Three lines become 1., 2. and 3. followed by their content.",
    "steps": [
      "Enter text, starting number.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Three lines become 1., 2. and 3. followed by their content.",
    "limitations": "Blank lines are numbered; numbering is plain text, not document formatting.",
    "faq": [
      {
        "question": "What inputs does add line numbers to text use?",
        "answer": "Enter text, starting number. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Blank lines are numbered; numbering is plain text, not document formatting."
      }
    ]
  },
  "remove-blank-lines": {
    "primary": "Remove Blank Lines online",
    "secondary": [],
    "intro": "Delete empty or whitespace-only lines while preserving other line content. The two empty lines between first and second are removed.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "The two empty lines between first and second are removed.",
    "limitations": "Whitespace within nonempty lines is retained.",
    "faq": [
      {
        "question": "What inputs does remove blank lines use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Whitespace within nonempty lines is retained."
      }
    ]
  },
  "shuffle-lines": {
    "primary": "Shuffle Text Lines online",
    "secondary": [],
    "intro": "Randomize the order of lines using browser cryptographic randomness. Three input lines are returned in a random order.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Three input lines are returned in a random order.",
    "limitations": "Duplicate lines are retained; a shuffle can produce the original order.",
    "faq": [
      {
        "question": "What inputs does shuffle text lines use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Duplicate lines are retained; a shuffle can produce the original order."
      }
    ]
  },
  "extract-email-addresses": {
    "primary": "Email Address Extractor online",
    "secondary": [],
    "intro": "Extract distinct common email address patterns from pasted text. The text sample contains two email addresses.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "The text sample contains two email addresses.",
    "limitations": "Pattern matching is not deliverability verification; handle personal data responsibly.",
    "faq": [
      {
        "question": "What inputs does email address extractor use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Pattern matching is not deliverability verification; handle personal data responsibly."
      }
    ]
  },
  "extract-urls": {
    "primary": "URL Extractor online",
    "secondary": [],
    "intro": "Find distinct HTTP and HTTPS URLs in plain text without visiting them. Two website links are extracted from the sample.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Two website links are extracted from the sample.",
    "limitations": "Heuristic punctuation trimming may not handle every valid URL; no URLs are fetched.",
    "faq": [
      {
        "question": "What inputs does url extractor use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Heuristic punctuation trimming may not handle every valid URL; no URLs are fetched."
      }
    ]
  },
  "text-prefix-suffix": {
    "primary": "Add Prefix and Suffix to Lines online",
    "secondary": [],
    "intro": "Attach a custom prefix and suffix to every input line. Apple and pear can become bullet-style lines ending with an exclamation mark.",
    "steps": [
      "Enter text, prefix, suffix.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Apple and pear can become bullet-style lines ending with an exclamation mark.",
    "limitations": "Empty input lines also receive the selected prefix and suffix.",
    "faq": [
      {
        "question": "What inputs does add prefix and suffix to lines use?",
        "answer": "Enter text, prefix, suffix. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Empty input lines also receive the selected prefix and suffix."
      }
    ]
  },
  "text-truncator": {
    "primary": "Text Truncator online",
    "secondary": [],
    "intro": "Shorten text to a maximum number of Unicode code points, with an optional ellipsis. A limit of eight shortens Hello world to Hello w… .",
    "steps": [
      "Enter text, maximum characters, add ellipsis.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "A limit of eight shortens Hello world to Hello w… .",
    "limitations": "Unicode code points are not always perceived characters; some emoji may be split.",
    "faq": [
      {
        "question": "What inputs does text truncator use?",
        "answer": "Enter text, maximum characters, add ellipsis. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Unicode code points are not always perceived characters; some emoji may be split."
      }
    ]
  },
  "text-to-hex": {
    "primary": "Text to Hex Converter online",
    "secondary": [],
    "intro": "Encode text as hexadecimal UTF-8 bytes. Hello becomes 48656c6c6f.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Hello becomes 48656c6c6f.",
    "limitations": "This encodes bytes, not encryption.",
    "faq": [
      {
        "question": "What inputs does text to hex converter use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "This encodes bytes, not encryption."
      }
    ]
  },
  "hex-to-text": {
    "primary": "Hex to Text Converter online",
    "secondary": [],
    "intro": "Decode pairs of hexadecimal bytes as UTF-8 text. 48656c6c6f becomes Hello.",
    "steps": [
      "Enter hex bytes.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "48656c6c6f becomes Hello.",
    "limitations": "Non-UTF-8 binary content cannot always be decoded as text.",
    "faq": [
      {
        "question": "What inputs does hex to text converter use?",
        "answer": "Enter hex bytes. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Non-UTF-8 binary content cannot always be decoded as text."
      }
    ]
  },
  "number-base-converter": {
    "primary": "Number Base Converter online",
    "secondary": [],
    "intro": "Convert signed whole numbers between bases 2 through 36 without losing large-integer precision. Hexadecimal FF equals decimal 255.",
    "steps": [
      "Enter number, from base, to base.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Hexadecimal FF equals decimal 255.",
    "limitations": "Whole numbers only; prefixes such as 0x are not accepted.",
    "faq": [
      {
        "question": "What inputs does number base converter use?",
        "answer": "Enter number, from base, to base. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Whole numbers only; prefixes such as 0x are not accepted."
      }
    ]
  },
  "unicode-codepoint-converter": {
    "primary": "Unicode Code Point Inspector online",
    "secondary": [],
    "intro": "List Unicode code point values for characters in a text string. A maps to U+0041 and 😀 maps to U+1F600.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "A maps to U+0041 and 😀 maps to U+1F600.",
    "limitations": "Some displayed graphemes are sequences of multiple code points.",
    "faq": [
      {
        "question": "What inputs does unicode code point inspector use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Some displayed graphemes are sequences of multiple code points."
      }
    ]
  },
  "json-string-escape": {
    "primary": "JSON String Escape online",
    "secondary": [],
    "intro": "Encode text into a valid quoted JSON string literal. A newline is escaped as \\n in the resulting string literal.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "A newline is escaped as \\n in the resulting string literal.",
    "limitations": "Produces a string literal, not a full object schema.",
    "faq": [
      {
        "question": "What inputs does json string escape use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Produces a string literal, not a full object schema."
      }
    ]
  },
  "json-string-unescape": {
    "primary": "JSON String Unescape online",
    "secondary": [],
    "intro": "Decode a quoted JSON string literal back into its original text. A JSON literal containing \\n becomes two lines.",
    "steps": [
      "Enter json string.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "A JSON literal containing \\n becomes two lines.",
    "limitations": "Other JSON types are rejected.",
    "faq": [
      {
        "question": "What inputs does json string unescape use?",
        "answer": "Enter json string. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Other JSON types are rejected."
      }
    ]
  },
  "json-key-extractor": {
    "primary": "JSON Key Path Extractor online",
    "secondary": [],
    "intro": "List paths to fields and array values in a JSON document. The sample includes /user/name and /tags/0 as JSON Pointer paths.",
    "steps": [
      "Enter json.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "The sample includes /user/name and /tags/0 as JSON Pointer paths.",
    "limitations": "Array positions are zero-based; only existing paths are shown.",
    "faq": [
      {
        "question": "What inputs does json key path extractor use?",
        "answer": "Enter json. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Array positions are zero-based; only existing paths are shown."
      }
    ]
  },
  "json-array-sorter": {
    "primary": "JSON Array Sorter online",
    "secondary": [],
    "intro": "Sort a JSON array of numbers or an array of strings. [8,2,10,1] sorts numerically to [1,2,8,10].",
    "steps": [
      "Enter json array, direction.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "[8,2,10,1] sorts numerically to [1,2,8,10].",
    "limitations": "Mixed-type arrays and object entries are not supported.",
    "faq": [
      {
        "question": "What inputs does json array sorter use?",
        "answer": "Enter json array, direction. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Mixed-type arrays and object entries are not supported."
      }
    ]
  },
  "url-query-builder": {
    "primary": "URL Query Builder online",
    "secondary": [],
    "intro": "Append or replace query parameters in an HTTP or HTTPS URL using key=value lines. A query for free tools is encoded with a page parameter.",
    "steps": [
      "Enter base url, parameters.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "A query for free tools is encoded with a page parameter.",
    "limitations": "Repeated parameter keys are replaced; URL is not fetched.",
    "faq": [
      {
        "question": "What inputs does url query builder use?",
        "answer": "Enter base url, parameters. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Repeated parameter keys are replaced; URL is not fetched."
      }
    ]
  },
  "base64url-encoder": {
    "primary": "Base64URL Encoder online",
    "secondary": [],
    "intro": "Encode UTF-8 text into the URL-safe Base64 alphabet without padding. URL-safe encoding replaces plus and slash and removes padding.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "URL-safe encoding replaces plus and slash and removes padding.",
    "limitations": "Encoding is not encryption.",
    "faq": [
      {
        "question": "What inputs does base64url encoder use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Encoding is not encryption."
      }
    ]
  },
  "base64url-decoder": {
    "primary": "Base64URL Decoder online",
    "secondary": [],
    "intro": "Decode URL-safe Base64 text as UTF-8 characters. aGVsbG8_ decodes to hello?.",
    "steps": [
      "Enter base64url.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "aGVsbG8_ decodes to hello?.",
    "limitations": "Binary or non-UTF-8 input may not be readable text.",
    "faq": [
      {
        "question": "What inputs does base64url decoder use?",
        "answer": "Enter base64url. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Binary or non-UTF-8 input may not be readable text."
      }
    ]
  },
  "sha512-hash-generator": {
    "primary": "SHA-512 Hash Generator online",
    "secondary": [],
    "intro": "Generate a SHA-512 hexadecimal digest of UTF-8 text locally. The text abc produces a repeatable 128-character hexadecimal digest.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "The text abc produces a repeatable 128-character hexadecimal digest.",
    "limitations": "Hashing does not encrypt data; do not use plain SHA-512 for password storage.",
    "faq": [
      {
        "question": "What inputs does sha-512 hash generator use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Hashing does not encrypt data; do not use plain SHA-512 for password storage."
      }
    ]
  },
  "sha384-hash-generator": {
    "primary": "SHA-384 Hash Generator online",
    "secondary": [],
    "intro": "Generate a SHA-384 digest from UTF-8 text for checksum comparisons. The text abc yields a 96-character hexadecimal digest.",
    "steps": [
      "Enter text.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "The text abc yields a 96-character hexadecimal digest.",
    "limitations": "Hash output is one-way and not encryption.",
    "faq": [
      {
        "question": "What inputs does sha-384 hash generator use?",
        "answer": "Enter text. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Hash output is one-way and not encryption."
      }
    ]
  },
  "secure-token-generator": {
    "primary": "Secure Random Token Generator online",
    "secondary": [],
    "intro": "Generate random hexadecimal tokens from cryptographically secure browser bytes. 32 bytes produce a token with 64 hexadecimal characters.",
    "steps": [
      "Enter random bytes, number of tokens.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "32 bytes produce a token with 64 hexadecimal characters.",
    "limitations": "Tokens should be treated as secrets; storage and rotation remain your responsibility.",
    "faq": [
      {
        "question": "What inputs does secure random token generator use?",
        "answer": "Enter random bytes, number of tokens. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Tokens should be treated as secrets; storage and rotation remain your responsibility."
      }
    ]
  },
  "hmac-sha256-generator": {
    "primary": "HMAC-SHA256 Generator online",
    "secondary": [],
    "intro": "Compute a keyed HMAC-SHA256 digest for a message using Web Crypto. The example is a common HMAC test vector using key as its test secret.",
    "steps": [
      "Enter message, secret key (test value).",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "The example is a common HMAC test vector using key as its test secret.",
    "limitations": "Use only authorized test values; this does not replace server-side secret management.",
    "faq": [
      {
        "question": "What inputs does hmac-sha256 generator use?",
        "answer": "Enter message, secret key (test value). You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Use only authorized test values; this does not replace server-side secret management."
      }
    ]
  },
  "date-difference-calculator": {
    "primary": "Date Difference Calculator online",
    "secondary": [],
    "intro": "Count calendar days and full weeks between two dates using UTC dates. January 1 to January 31 spans 30 elapsed days.",
    "steps": [
      "Enter start date, end date.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "January 1 to January 31 spans 30 elapsed days.",
    "limitations": "Start day is excluded from elapsed-day count.",
    "faq": [
      {
        "question": "What inputs does date difference calculator use?",
        "answer": "Enter start date, end date. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Start day is excluded from elapsed-day count."
      }
    ]
  },
  "add-days-to-date": {
    "primary": "Add or Subtract Days from Date online",
    "secondary": [],
    "intro": "Find the calendar date a specified number of days before or after a starting date. Seven days after December 24, 2026 is December 31.",
    "steps": [
      "Enter starting date, days to add (negative to subtract).",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Seven days after December 24, 2026 is December 31.",
    "limitations": "Uses calendar days, including weekends and holidays.",
    "faq": [
      {
        "question": "What inputs does add or subtract days from date use?",
        "answer": "Enter starting date, days to add (negative to subtract). You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Uses calendar days, including weekends and holidays."
      }
    ]
  },
  "day-of-week-calculator": {
    "primary": "Day of Week Calculator online",
    "secondary": [],
    "intro": "Find the weekday corresponding to a Gregorian calendar date. December 24, 2026 falls on Thursday.",
    "steps": [
      "Enter date.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "December 24, 2026 falls on Thursday.",
    "limitations": "Uses the proleptic Gregorian calendar, not historical local calendar changes.",
    "faq": [
      {
        "question": "What inputs does day of week calculator use?",
        "answer": "Enter date. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Uses the proleptic Gregorian calendar, not historical local calendar changes."
      }
    ]
  },
  "week-number-calculator": {
    "primary": "ISO Week Number Calculator online",
    "secondary": [],
    "intro": "Find the ISO 8601 week number and week-year for a date. January 1, 2027 belongs to ISO week 53 of 2026.",
    "steps": [
      "Enter date.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "January 1, 2027 belongs to ISO week 53 of 2026.",
    "limitations": "ISO weeks begin on Monday; local week numbering may differ.",
    "faq": [
      {
        "question": "What inputs does iso week number calculator use?",
        "answer": "Enter date. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "ISO weeks begin on Monday; local week numbering may differ."
      }
    ]
  },
  "time-duration-calculator": {
    "primary": "Time Duration Calculator online",
    "secondary": [],
    "intro": "Calculate elapsed minutes and hours between two clock times, crossing midnight if necessary. 22:30 to 01:15 is 2 hours and 45 minutes.",
    "steps": [
      "Enter start time, end time.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "22:30 to 01:15 is 2 hours and 45 minutes.",
    "limitations": "Assumes less than one day; matching times mean zero duration.",
    "faq": [
      {
        "question": "What inputs does time duration calculator use?",
        "answer": "Enter start time, end time. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Assumes less than one day; matching times mean zero duration."
      }
    ]
  },
  "work-hours-calculator": {
    "primary": "Work Hours Calculator online",
    "secondary": [],
    "intro": "Calculate net working hours after a break and estimate pay at a supplied hourly rate. 09:00–17:30 with a 30 minute break yields eight paid hours.",
    "steps": [
      "Enter start time, end time, break minutes, hourly rate.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "09:00–17:30 with a 30 minute break yields eight paid hours.",
    "limitations": "Assumes one shift under 24 hours; overtime, tax and payroll rules are not included.",
    "faq": [
      {
        "question": "What inputs does work hours calculator use?",
        "answer": "Enter start time, end time, break minutes, hourly rate. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Assumes one shift under 24 hours; overtime, tax and payroll rules are not included."
      }
    ]
  },
  "mode-calculator": {
    "primary": "Mode Calculator online",
    "secondary": [],
    "intro": "Find all most frequently occurring numeric values in a dataset. 2 and 3 both appear twice, giving two modes.",
    "steps": [
      "Enter numbers.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "2 and 3 both appear twice, giving two modes.",
    "limitations": "If all numbers occur once, this tool reports no repeated mode.",
    "faq": [
      {
        "question": "What inputs does mode calculator use?",
        "answer": "Enter numbers. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "If all numbers occur once, this tool reports no repeated mode."
      }
    ]
  },
  "range-calculator": {
    "primary": "Data Range Calculator online",
    "secondary": [],
    "intro": "Calculate minimum, maximum and range from a numeric dataset. The range of 5,2,8,12 is 10.",
    "steps": [
      "Enter numbers.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "The range of 5,2,8,12 is 10.",
    "limitations": "Range uses extremes and is sensitive to outliers.",
    "faq": [
      {
        "question": "What inputs does data range calculator use?",
        "answer": "Enter numbers. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Range uses extremes and is sensitive to outliers."
      }
    ]
  },
  "factorial-calculator": {
    "primary": "Factorial Calculator online",
    "secondary": [],
    "intro": "Find the exact factorial of an integer from zero through 1000. 10! is 3628800.",
    "steps": [
      "Enter nonnegative integer.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "10! is 3628800.",
    "limitations": "Only nonnegative integers are accepted; size is capped at 1000.",
    "faq": [
      {
        "question": "What inputs does factorial calculator use?",
        "answer": "Enter nonnegative integer. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Only nonnegative integers are accepted; size is capped at 1000."
      }
    ]
  },
  "prime-number-checker": {
    "primary": "Prime Number Checker online",
    "secondary": [],
    "intro": "Determine whether a whole number up to one trillion is prime. 97 is prime; 99 is divisible by 3.",
    "steps": [
      "Enter integer.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "97 is prime; 99 is divisible by 3.",
    "limitations": "Limited to integers up to one trillion.",
    "faq": [
      {
        "question": "What inputs does prime number checker use?",
        "answer": "Enter integer. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Limited to integers up to one trillion."
      }
    ]
  },
  "permutation-combination-calculator": {
    "primary": "Permutation and Combination Calculator online",
    "secondary": [],
    "intro": "Calculate exact nPr and nCr counts for selections without replacement. Choosing three from ten gives 120 combinations or 720 ordered selections.",
    "steps": [
      "Enter total items n, chosen items r.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Choosing three from ten gives 120 combinations or 720 ordered selections.",
    "limitations": "Assumes distinct items and no replacement.",
    "faq": [
      {
        "question": "What inputs does permutation and combination calculator use?",
        "answer": "Enter total items n, chosen items r. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Assumes distinct items and no replacement."
      }
    ]
  },
  "circle-calculator": {
    "primary": "Circle Calculator online",
    "secondary": [],
    "intro": "Calculate circle area, circumference and diameter from a radius. A radius of 5 gives a diameter of 10 and area near 78.54 square units.",
    "steps": [
      "Enter radius.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "A radius of 5 gives a diameter of 10 and area near 78.54 square units.",
    "limitations": "Results use a floating-point approximation of pi.",
    "faq": [
      {
        "question": "What inputs does circle calculator use?",
        "answer": "Enter radius. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Results use a floating-point approximation of pi."
      }
    ]
  },
  "triangle-area-calculator": {
    "primary": "Triangle Area Calculator online",
    "secondary": [],
    "intro": "Calculate triangle area using perpendicular height and base length. A base of 10 and height of 6 produces area 30.",
    "steps": [
      "Enter base, perpendicular height.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "A base of 10 and height of 6 produces area 30.",
    "limitations": "Height must be perpendicular to the base, with matching units.",
    "faq": [
      {
        "question": "What inputs does triangle area calculator use?",
        "answer": "Enter base, perpendicular height. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Height must be perpendicular to the base, with matching units."
      }
    ]
  },
  "sphere-volume-calculator": {
    "primary": "Sphere Volume Calculator online",
    "secondary": [],
    "intro": "Compute sphere volume and surface area from its radius. Radius 3 produces volume about 113.1 cubic units.",
    "steps": [
      "Enter radius.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Radius 3 produces volume about 113.1 cubic units.",
    "limitations": "Assumes a perfect sphere.",
    "faq": [
      {
        "question": "What inputs does sphere volume calculator use?",
        "answer": "Enter radius. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Assumes a perfect sphere."
      }
    ]
  },
  "angle-converter": {
    "primary": "Angle Converter online",
    "secondary": [],
    "intro": "Convert angles between degrees, radians and turns. 180 degrees equals pi radians.",
    "steps": [
      "Enter angle, from, to.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "180 degrees equals pi radians.",
    "limitations": "Does not normalize angles to a single rotation.",
    "faq": [
      {
        "question": "What inputs does angle converter use?",
        "answer": "Enter angle, from, to. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Does not normalize angles to a single rotation."
      }
    ]
  },
  "frequency-converter": {
    "primary": "Frequency Converter online",
    "secondary": [],
    "intro": "Convert frequency values between Hz, kHz, MHz and GHz. 2400 MHz equals 2.4 GHz.",
    "steps": [
      "Enter frequency, from, to.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "2400 MHz equals 2.4 GHz.",
    "limitations": "Uses decimal SI prefixes.",
    "faq": [
      {
        "question": "What inputs does frequency converter use?",
        "answer": "Enter frequency, from, to. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Uses decimal SI prefixes."
      }
    ]
  },
  "force-converter": {
    "primary": "Force Converter online",
    "secondary": [],
    "intro": "Convert force between newtons, kilonewtons and pound-force. 1 kilonewton equals 1000 newtons.",
    "steps": [
      "Enter force, from, to.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "1 kilonewton equals 1000 newtons.",
    "limitations": "Force is not the same physical quantity as mass.",
    "faq": [
      {
        "question": "What inputs does force converter use?",
        "answer": "Enter force, from, to. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Force is not the same physical quantity as mass."
      }
    ]
  },
  "torque-converter": {
    "primary": "Torque Converter online",
    "secondary": [],
    "intro": "Convert torque between newton metres, pound-feet and pound-inches. 12 pound-inches equals one pound-foot.",
    "steps": [
      "Enter torque, from, to.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "12 pound-inches equals one pound-foot.",
    "limitations": "Follow manufacturer torque specifications; this only converts units.",
    "faq": [
      {
        "question": "What inputs does torque converter use?",
        "answer": "Enter torque, from, to. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Follow manufacturer torque specifications; this only converts units."
      }
    ]
  },
  "data-rate-converter": {
    "primary": "Data Rate Converter online",
    "secondary": [],
    "intro": "Convert decimal data rates between bits and bytes per second. 100 Mbps is 12.5 MB/s before protocol overhead.",
    "steps": [
      "Enter data rate, from, to.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "100 Mbps is 12.5 MB/s before protocol overhead.",
    "limitations": "Decimal prefixes are used, not binary storage units.",
    "faq": [
      {
        "question": "What inputs does data rate converter use?",
        "answer": "Enter data rate, from, to. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Decimal prefixes are used, not binary storage units."
      }
    ]
  },
  "px-rem-converter": {
    "primary": "Pixel to REM Converter online",
    "secondary": [],
    "intro": "Convert CSS pixel values to rem using a custom root font size, or convert rem back to pixels. 24px divided by a 16px root font size equals 1.5rem.",
    "steps": [
      "Enter value, root font size (px), conversion.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "24px divided by a 16px root font size equals 1.5rem.",
    "limitations": "Actual rendering depends on the root font size in the page.",
    "faq": [
      {
        "question": "What inputs does pixel to rem converter use?",
        "answer": "Enter value, root font size (px), conversion. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Actual rendering depends on the root font size in the page."
      }
    ]
  },
  "css-clamp-generator": {
    "primary": "CSS Fluid Clamp Generator online",
    "secondary": [],
    "intro": "Generate a CSS clamp expression for a size that scales between two viewport widths. A 16px to 32px range scales across viewport widths 320px to 1280px.",
    "steps": [
      "Enter minimum size (px), maximum size (px), minimum viewport (px), maximum viewport (px).",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "A 16px to 32px range scales across viewport widths 320px to 1280px.",
    "limitations": "Uses px size bounds; test responsiveness and zoom in your layout.",
    "faq": [
      {
        "question": "What inputs does css fluid clamp generator use?",
        "answer": "Enter minimum size (px), maximum size (px), minimum viewport (px), maximum viewport (px). You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Uses px size bounds; test responsiveness and zoom in your layout."
      }
    ]
  },
  "cost-per-click-calculator": {
    "primary": "Cost per Click Calculator online",
    "secondary": [],
    "intro": "Calculate average advertising spend per click. 150 spend for 300 clicks costs 0.50 each.",
    "steps": [
      "Enter ad spend, clicks.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "150 spend for 300 clicks costs 0.50 each.",
    "limitations": "Does not measure conversion quality or include costs outside the entered spend.",
    "faq": [
      {
        "question": "What inputs does cost per click calculator use?",
        "answer": "Enter ad spend, clicks. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Does not measure conversion quality or include costs outside the entered spend."
      }
    ]
  },
  "cpm-calculator": {
    "primary": "CPM Calculator online",
    "secondary": [],
    "intro": "Calculate advertising cost per thousand impressions from spend and impression count. 75 spend across 30,000 impressions gives CPM 2.50.",
    "steps": [
      "Enter ad spend, impressions.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "75 spend across 30,000 impressions gives CPM 2.50.",
    "limitations": "Impressions can include repeat viewers and do not measure clicks or sales.",
    "faq": [
      {
        "question": "What inputs does cpm calculator use?",
        "answer": "Enter ad spend, impressions. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Impressions can include repeat viewers and do not measure clicks or sales."
      }
    ]
  },
  "ctr-calculator": {
    "primary": "Click Through Rate Calculator online",
    "secondary": [],
    "intro": "Calculate click-through rate from impressions and clicks. 250 clicks from 10000 impressions yields 2.5%.",
    "steps": [
      "Enter impressions, clicks.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "250 clicks from 10000 impressions yields 2.5%.",
    "limitations": "Use comparable click and impression counts from the same period.",
    "faq": [
      {
        "question": "What inputs does click through rate calculator use?",
        "answer": "Enter impressions, clicks. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Use comparable click and impression counts from the same period."
      }
    ]
  },
  "cost-savings-calculator": {
    "primary": "Cost Savings Calculator online",
    "secondary": [],
    "intro": "Calculate amount saved and percentage savings when replacing an old cost with a lower cost. Reducing a cost from 240 to 180 saves 60, or 25%.",
    "steps": [
      "Enter original cost, new cost.",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Reducing a cost from 240 to 180 saves 60, or 25%.",
    "limitations": "A negative savings rate means the new cost is higher.",
    "faq": [
      {
        "question": "What inputs does cost savings calculator use?",
        "answer": "Enter original cost, new cost. You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "A negative savings rate means the new cost is higher."
      }
    ]
  },
  "price-percentage-increase-calculator": {
    "primary": "Price After Percentage Increase online",
    "secondary": [],
    "intro": "Calculate the new price and amount added after a percentage increase. Increasing 80 by 25% yields 100.",
    "steps": [
      "Enter original price, increase (%).",
      "Run the tool to generate the result in your browser.",
      "Check the result against your source input and the example before using it."
    ],
    "example": "Increasing 80 by 25% yields 100.",
    "limitations": "Assumes a single percentage adjustment, not compound increases.",
    "faq": [
      {
        "question": "What inputs does price after percentage increase use?",
        "answer": "Enter original price, increase (%). You can replace the sample values with your own."
      },
      {
        "question": "What are the limitations of this tool?",
        "answer": "Assumes a single percentage adjustment, not compound increases."
      }
    ]
  }
});

Object.assign(toolSeo,{
  "average-order-value-calculator": {
    "primary": "Average Order Value Calculator online",
    "secondary": [],
    "intro": "Calculate average revenue per order for a reporting period. 2,400 revenue across 80 orders gives 30 per order.",
    "steps": [
      "Enter total revenue, orders.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "2,400 revenue across 80 orders gives 30 per order.",
    "limitations": "Use revenue and orders from the same period; refunds and tax depend on reporting definition.",
    "faq": [
      {
        "question": "What does average order value calculator do?",
        "answer": "Calculate average revenue per order for a reporting period."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Use revenue and orders from the same period; refunds and tax depend on reporting definition."
      }
    ]
  },
  "return-rate-calculator": {
    "primary": "Order Return Rate Calculator online",
    "secondary": [],
    "intro": "Calculate the percentage of fulfilled orders returned during a defined cohort. 25 of 500 orders returned equals 5%.",
    "steps": [
      "Enter fulfilled orders, returned orders.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "25 of 500 orders returned equals 5%.",
    "limitations": "Use the same order cohort rather than comparing unrelated periods.",
    "faq": [
      {
        "question": "What does order return rate calculator do?",
        "answer": "Calculate the percentage of fulfilled orders returned during a defined cohort."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Use the same order cohort rather than comparing unrelated periods."
      }
    ]
  },
  "inventory-turnover-calculator": {
    "primary": "Inventory Turnover Calculator online",
    "secondary": [],
    "intro": "Estimate inventory turnover using cost of goods sold and average inventory value. 60,000 cost of goods sold divided by 12,000 average inventory gives five turns.",
    "steps": [
      "Enter cost of goods sold, opening inventory, closing inventory.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "60,000 cost of goods sold divided by 12,000 average inventory gives five turns.",
    "limitations": "Use consistent accounting valuation and periods.",
    "faq": [
      {
        "question": "What does inventory turnover calculator do?",
        "answer": "Estimate inventory turnover using cost of goods sold and average inventory value."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Use consistent accounting valuation and periods."
      }
    ]
  },
  "gross-profit-calculator": {
    "primary": "Gross Profit and Margin Calculator online",
    "secondary": [],
    "intro": "Calculate gross profit, gross margin and cost ratio using net sales and cost of goods sold. Sales 1,000 and costs 650 result in gross profit 350 and margin 35%.",
    "steps": [
      "Enter net sales, cost of goods sold.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "Sales 1,000 and costs 650 result in gross profit 350 and margin 35%.",
    "limitations": "Gross profit excludes operating expenses unless included in cost of goods sold.",
    "faq": [
      {
        "question": "What does gross profit and margin calculator do?",
        "answer": "Calculate gross profit, gross margin and cost ratio using net sales and cost of goods sold."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Gross profit excludes operating expenses unless included in cost of goods sold."
      }
    ]
  },
  "reorder-point-calculator": {
    "primary": "Inventory Reorder Point Calculator online",
    "secondary": [],
    "intro": "Calculate a simple reorder threshold from daily demand, lead time and safety stock. 12 units per day, seven days of lead time, and 20 safety units give 104 units.",
    "steps": [
      "Enter average daily units sold, lead time (days), safety stock (units).",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "12 units per day, seven days of lead time, and 20 safety units give 104 units.",
    "limitations": "Assumes stable demand and lead time; does not calculate safety stock statistically.",
    "faq": [
      {
        "question": "What does inventory reorder point calculator do?",
        "answer": "Calculate a simple reorder threshold from daily demand, lead time and safety stock."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Assumes stable demand and lead time; does not calculate safety stock statistically."
      }
    ]
  },
  "marketplace-fee-calculator": {
    "primary": "Marketplace Fee Calculator online",
    "secondary": [],
    "intro": "Estimate total seller fees with a custom percentage, fixed charge and payment fee. On 100, 12% plus 3% plus 0.30 equals 15.30 in fees.",
    "steps": [
      "Enter sale amount, marketplace fee (%), payment fee (%), fixed charge.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "On 100, 12% plus 3% plus 0.30 equals 15.30 in fees.",
    "limitations": "No platform-specific fees are assumed; use verified current rates.",
    "faq": [
      {
        "question": "What does marketplace fee calculator do?",
        "answer": "Estimate total seller fees with a custom percentage, fixed charge and payment fee."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "No platform-specific fees are assumed; use verified current rates."
      }
    ]
  },
  "ratio-calculator": {
    "primary": "Ratio Simplifier online",
    "secondary": [],
    "intro": "Reduce two positive whole numbers to their simplest ratio. 24:36 simplifies to 2:3.",
    "steps": [
      "Enter first quantity, second quantity.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "24:36 simplifies to 2:3.",
    "limitations": "Both quantities must use compatible units.",
    "faq": [
      {
        "question": "What does ratio simplifier do?",
        "answer": "Reduce two positive whole numbers to their simplest ratio."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Both quantities must use compatible units."
      }
    ]
  },
  "percent-of-number-calculator": {
    "primary": "Percent of a Number Calculator online",
    "secondary": [],
    "intro": "Find a specified percentage of a number. 15% of 200 is 30.",
    "steps": [
      "Enter percentage, number.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "15% of 200 is 30.",
    "limitations": "Negative values are mathematical inputs, not a business recommendation.",
    "faq": [
      {
        "question": "What does percent of a number calculator do?",
        "answer": "Find a specified percentage of a number."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Negative values are mathematical inputs, not a business recommendation."
      }
    ]
  },
  "reverse-percentage-calculator": {
    "primary": "Reverse Percentage Calculator online",
    "secondary": [],
    "intro": "Recover an original positive value from its adjusted value after a percentage increase or decrease. A final price of 80 after a 20% decrease came from 100.",
    "steps": [
      "Enter final value, change (%), direction.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "A final price of 80 after a 20% decrease came from 100.",
    "limitations": "Assumes one percentage adjustment.",
    "faq": [
      {
        "question": "What does reverse percentage calculator do?",
        "answer": "Recover an original positive value from its adjusted value after a percentage increase or decrease."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Assumes one percentage adjustment."
      }
    ]
  },
  "fuel-trip-cost-calculator": {
    "primary": "Fuel Trip Cost Calculator online",
    "secondary": [],
    "intro": "Estimate fuel consumption and trip cost using distance, vehicle consumption and fuel price. A 250 km trip at 8 L/100 km uses 20 litres.",
    "steps": [
      "Enter trip distance (km), fuel consumption (l/100 km), fuel price per litre.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "A 250 km trip at 8 L/100 km uses 20 litres.",
    "limitations": "Traffic, weather and load can affect actual consumption.",
    "faq": [
      {
        "question": "What does fuel trip cost calculator do?",
        "answer": "Estimate fuel consumption and trip cost using distance, vehicle consumption and fuel price."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Traffic, weather and load can affect actual consumption."
      }
    ]
  },
  "electricity-cost-calculator": {
    "primary": "Electricity Usage Cost Calculator online",
    "secondary": [],
    "intro": "Estimate appliance energy use and cost from wattage, daily hours, days and tariff. A 1,000 W device used two hours a day for 30 days consumes 60 kWh.",
    "steps": [
      "Enter power (w), hours per day, days, price per kwh.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "A 1,000 W device used two hours a day for 30 days consumes 60 kWh.",
    "limitations": "Does not include tiered rates or fixed charges.",
    "faq": [
      {
        "question": "What does electricity usage cost calculator do?",
        "answer": "Estimate appliance energy use and cost from wattage, daily hours, days and tariff."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Does not include tiered rates or fixed charges."
      }
    ]
  },
  "cost-per-hour-calculator": {
    "primary": "Cost Per Hour Calculator online",
    "secondary": [],
    "intro": "Allocate a total recurring cost across a supplied number of hours. A 120 cost over eight hours is 15 per hour.",
    "steps": [
      "Enter total cost, number of hours.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "A 120 cost over eight hours is 15 per hour.",
    "limitations": "All costs must use the same currency and time period.",
    "faq": [
      {
        "question": "What does cost per hour calculator do?",
        "answer": "Allocate a total recurring cost across a supplied number of hours."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "All costs must use the same currency and time period."
      }
    ]
  },
  "cylinder-calculator": {
    "primary": "Cylinder Volume and Surface Area Calculator online",
    "secondary": [],
    "intro": "Calculate the volume and total surface area of a closed right circular cylinder. A radius of 3 and height 10 gives volume about 282.74.",
    "steps": [
      "Enter radius, height.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "A radius of 3 and height 10 gives volume about 282.74.",
    "limitations": "Assumes a solid closed cylinder and consistent units.",
    "faq": [
      {
        "question": "What does cylinder volume and surface area calculator do?",
        "answer": "Calculate the volume and total surface area of a closed right circular cylinder."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Assumes a solid closed cylinder and consistent units."
      }
    ]
  },
  "rectangle-calculator": {
    "primary": "Rectangle Area and Perimeter Calculator online",
    "secondary": [],
    "intro": "Calculate rectangle area, perimeter and diagonal from length and width. An 8 by 6 rectangle has area 48, perimeter 28 and diagonal 10.",
    "steps": [
      "Enter length, width.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "An 8 by 6 rectangle has area 48, perimeter 28 and diagonal 10.",
    "limitations": "Use matching length units.",
    "faq": [
      {
        "question": "What does rectangle area and perimeter calculator do?",
        "answer": "Calculate rectangle area, perimeter and diagonal from length and width."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Use matching length units."
      }
    ]
  },
  "fraction-operations-calculator": {
    "primary": "Fraction Operations Calculator online",
    "secondary": [],
    "intro": "Add, subtract, multiply or divide two fractions and reduce the result. One third plus one sixth equals one half.",
    "steps": [
      "Enter first numerator, first denominator, operation, second numerator, second denominator.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "One third plus one sixth equals one half.",
    "limitations": "Integer operands are capped at one million.",
    "faq": [
      {
        "question": "What does fraction operations calculator do?",
        "answer": "Add, subtract, multiply or divide two fractions and reduce the result."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Integer operands are capped at one million."
      }
    ]
  },
  "decimal-to-fraction-calculator": {
    "primary": "Decimal to Fraction Calculator online",
    "secondary": [],
    "intro": "Convert a finite decimal with up to nine fractional digits to a reduced fraction. 0.375 is 3/8.",
    "steps": [
      "Enter decimal.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "0.375 is 3/8.",
    "limitations": "Only finite decimal input is accepted; repeating decimals need a different approach.",
    "faq": [
      {
        "question": "What does decimal to fraction calculator do?",
        "answer": "Convert a finite decimal with up to nine fractional digits to a reduced fraction."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Only finite decimal input is accepted; repeating decimals need a different approach."
      }
    ]
  },
  "linear-equation-solver": {
    "primary": "Linear Equation Solver online",
    "secondary": [],
    "intro": "Solve a single equation of the form ax + b = c. 3x + 4 = 19 gives x = 5.",
    "steps": [
      "Enter coefficient a, constant b, right-hand c.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "3x + 4 = 19 gives x = 5.",
    "limitations": "Only first-degree equations in one variable are supported.",
    "faq": [
      {
        "question": "What does linear equation solver do?",
        "answer": "Solve a single equation of the form ax + b = c."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Only first-degree equations in one variable are supported."
      }
    ]
  },
  "simple-probability-calculator": {
    "primary": "Simple Probability Calculator online",
    "secondary": [],
    "intro": "Calculate the probability of an event from equally likely favorable outcomes and total outcomes. Two favorable outcomes out of six yield one third.",
    "steps": [
      "Enter favorable outcomes, total outcomes.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "Two favorable outcomes out of six yield one third.",
    "limitations": "Assumes equally likely outcomes; does not predict real-world risk.",
    "faq": [
      {
        "question": "What does simple probability calculator do?",
        "answer": "Calculate the probability of an event from equally likely favorable outcomes and total outcomes."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Assumes equally likely outcomes; does not predict real-world risk."
      }
    ]
  },
  "http-status-code-lookup": {
    "primary": "HTTP Status Code Lookup online",
    "secondary": [],
    "intro": "Look up common HTTP response status meanings from a built-in reference. 404 means Not Found; 200 means OK.",
    "steps": [
      "Enter status code.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "404 means Not Found; 200 means OK.",
    "limitations": "Not a live URL status checker; registration is not exhaustive.",
    "faq": [
      {
        "question": "What does http status code lookup do?",
        "answer": "Look up common HTTP response status meanings from a built-in reference."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Not a live URL status checker; registration is not exhaustive."
      }
    ]
  },
  "html-link-generator": {
    "primary": "HTML Link Generator online",
    "secondary": [],
    "intro": "Generate a safe HTML anchor snippet from an absolute HTTP URL and link text. An example URL and label create a reusable anchor element.",
    "steps": [
      "Enter destination, link text, open in new tab.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "An example URL and label create a reusable anchor element.",
    "limitations": "Review destination and accessibility before publishing; tool does not visit URLs.",
    "faq": [
      {
        "question": "What does html link generator do?",
        "answer": "Generate a safe HTML anchor snippet from an absolute HTTP URL and link text."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Review destination and accessibility before publishing; tool does not visit URLs."
      }
    ]
  },
  "html-image-tag-generator": {
    "primary": "HTML Image Tag Generator online",
    "secondary": [],
    "intro": "Generate an HTML image tag from a source URL, alternative text and optional dimensions. Supply meaningful alt text that describes the image purpose.",
    "steps": [
      "Enter image url, alternative text, width (0 omit), height (0 omit).",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "Supply meaningful alt text that describes the image purpose.",
    "limitations": "The URL and actual dimensions are not checked.",
    "faq": [
      {
        "question": "What does html image tag generator do?",
        "answer": "Generate an HTML image tag from a source URL, alternative text and optional dimensions."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "The URL and actual dimensions are not checked."
      }
    ]
  },
  "json-object-merger": {
    "primary": "JSON Object Merger online",
    "secondary": [],
    "intro": "Shallow-merge two JSON objects with later keys replacing earlier keys. Merging a:1,b:2 with b:3,c:4 returns b:3.",
    "steps": [
      "Enter first object, second object.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "Merging a:1,b:2 with b:3,c:4 returns b:3.",
    "limitations": "Shallow merge only; nested objects are replaced rather than recursively merged.",
    "faq": [
      {
        "question": "What does json object merger do?",
        "answer": "Shallow-merge two JSON objects with later keys replacing earlier keys."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Shallow merge only; nested objects are replaced rather than recursively merged."
      }
    ]
  },
  "json-array-deduplicator": {
    "primary": "JSON Array Deduplicator online",
    "secondary": [],
    "intro": "Remove repeated JSON primitive values while preserving order. The second occurrence of 1 and a is removed.",
    "steps": [
      "Enter json array.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "The second occurrence of 1 and a is removed.",
    "limitations": "Nested arrays and objects are not supported.",
    "faq": [
      {
        "question": "What does json array deduplicator do?",
        "answer": "Remove repeated JSON primitive values while preserving order."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Nested arrays and objects are not supported."
      }
    ]
  },
  "json-type-inspector": {
    "primary": "JSON Type Inspector online",
    "secondary": [],
    "intro": "Show the top-level type and length or key count of parsed JSON. An object with name and active has two top-level keys.",
    "steps": [
      "Enter json.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "An object with name and active has two top-level keys.",
    "limitations": "Does not validate a JSON schema or infer nested field types.",
    "faq": [
      {
        "question": "What does json type inspector do?",
        "answer": "Show the top-level type and length or key count of parsed JSON."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Does not validate a JSON schema or infer nested field types."
      }
    ]
  },
  "percent-encode-path-segments": {
    "primary": "URL Path Segment Encoder online",
    "secondary": [],
    "intro": "Encode each slash-separated URL path segment without encoding the path separators. Spaces in folder names become %20 while slashes remain.",
    "steps": [
      "Enter path.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "Spaces in folder names become %20 while slashes remain.",
    "limitations": "Use raw path text; already encoded percent escapes will be encoded again.",
    "faq": [
      {
        "question": "What does url path segment encoder do?",
        "answer": "Encode each slash-separated URL path segment without encoding the path separators."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Use raw path text; already encoded percent escapes will be encoded again."
      }
    ]
  },
  "line-length-checker": {
    "primary": "Line Length Checker online",
    "secondary": [],
    "intro": "Identify text lines that exceed a specified Unicode code point limit. With a limit of five, longer line is flagged.",
    "steps": [
      "Enter text, maximum length.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "With a limit of five, longer line is flagged.",
    "limitations": "Counts code points rather than visual width.",
    "faq": [
      {
        "question": "What does line length checker do?",
        "answer": "Identify text lines that exceed a specified Unicode code point limit."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Counts code points rather than visual width."
      }
    ]
  },
  "sentence-counter": {
    "primary": "Sentence Counter online",
    "secondary": [],
    "intro": "Estimate sentence count from punctuation in a text passage. The sample has three sentences.",
    "steps": [
      "Enter text.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "The sample has three sentences.",
    "limitations": "Abbreviations, decimal points and languages without these punctuation marks can affect counts.",
    "faq": [
      {
        "question": "What does sentence counter do?",
        "answer": "Estimate sentence count from punctuation in a text passage."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Abbreviations, decimal points and languages without these punctuation marks can affect counts."
      }
    ]
  },
  "paragraph-counter": {
    "primary": "Paragraph Counter online",
    "secondary": [],
    "intro": "Count nonempty paragraphs separated by blank lines. Two text blocks separated by a blank line count as two paragraphs.",
    "steps": [
      "Enter text.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "Two text blocks separated by a blank line count as two paragraphs.",
    "limitations": "Single line breaks within a paragraph are not treated as paragraph breaks.",
    "faq": [
      {
        "question": "What does paragraph counter do?",
        "answer": "Count nonempty paragraphs separated by blank lines."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Single line breaks within a paragraph are not treated as paragraph breaks."
      }
    ]
  },
  "word-wrap-text": {
    "primary": "Word Wrap Text online",
    "secondary": [],
    "intro": "Wrap plain text at a maximum line width without breaking ordinary words. At width 10, one two stays on the first line.",
    "steps": [
      "Enter text, maximum width.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "At width 10, one two stays on the first line.",
    "limitations": "Long words are kept intact even if they exceed width; repeated spaces are normalized.",
    "faq": [
      {
        "question": "What does word wrap text do?",
        "answer": "Wrap plain text at a maximum line width without breaking ordinary words."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Long words are kept intact even if they exceed width; repeated spaces are normalized."
      }
    ]
  },
  "unique-word-counter": {
    "primary": "Unique Word Counter online",
    "secondary": [],
    "intro": "Count total and distinct case-insensitive words in text. The sample contains four words and three distinct words.",
    "steps": [
      "Enter text.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "The sample contains four words and three distinct words.",
    "limitations": "Punctuation splits tokens; casing is ignored.",
    "faq": [
      {
        "question": "What does unique word counter do?",
        "answer": "Count total and distinct case-insensitive words in text."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Punctuation splits tokens; casing is ignored."
      }
    ]
  },
  "camel-case-converter": {
    "primary": "Camel Case Converter online",
    "secondary": [],
    "intro": "Convert space-separated or punctuated text into lower camelCase. hello world example becomes helloWorldExample.",
    "steps": [
      "Enter text.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "hello world example becomes helloWorldExample.",
    "limitations": "Does not guarantee a valid identifier in every programming language.",
    "faq": [
      {
        "question": "What does camel case converter do?",
        "answer": "Convert space-separated or punctuated text into lower camelCase."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Does not guarantee a valid identifier in every programming language."
      }
    ]
  },
  "snake-case-converter": {
    "primary": "Snake Case Converter online",
    "secondary": [],
    "intro": "Convert separated words into lowercase snake_case. Hello world becomes hello_world.",
    "steps": [
      "Enter text.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "Hello world becomes hello_world.",
    "limitations": "Existing camelCase boundaries are not inferred.",
    "faq": [
      {
        "question": "What does snake case converter do?",
        "answer": "Convert separated words into lowercase snake_case."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Existing camelCase boundaries are not inferred."
      }
    ]
  },
  "kebab-case-converter": {
    "primary": "Kebab Case Converter online",
    "secondary": [],
    "intro": "Convert Unicode words into lowercase hyphen-separated kebab-case. Hello World Example becomes hello-world-example.",
    "steps": [
      "Enter text.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "Hello World Example becomes hello-world-example.",
    "limitations": "Unicode is retained; this is not an ASCII URL slug generator.",
    "faq": [
      {
        "question": "What does kebab case converter do?",
        "answer": "Convert Unicode words into lowercase hyphen-separated kebab-case."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Unicode is retained; this is not an ASCII URL slug generator."
      }
    ]
  },
  "hex-color-inverter": {
    "primary": "HEX Color Inverter online",
    "secondary": [],
    "intro": "Invert the RGB channels of a six-digit HEX color. The inverse of #123456 is #edcba9.",
    "steps": [
      "Enter hex color.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "The inverse of #123456 is #edcba9.",
    "limitations": "This is RGB inversion, not a perceptual complementary color.",
    "faq": [
      {
        "question": "What does hex color inverter do?",
        "answer": "Invert the RGB channels of a six-digit HEX color."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "This is RGB inversion, not a perceptual complementary color."
      }
    ]
  },
  "color-blend-calculator": {
    "primary": "HEX Color Blend Calculator online",
    "secondary": [],
    "intro": "Interpolate between two HEX colors by a chosen percentage in RGB space. A 50% RGB blend of black and white gives #808080.",
    "steps": [
      "Enter first color, second color, second color share (%).",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "A 50% RGB blend of black and white gives #808080.",
    "limitations": "Not gamma-linear or perceptually uniform color mixing.",
    "faq": [
      {
        "question": "What does hex color blend calculator do?",
        "answer": "Interpolate between two HEX colors by a chosen percentage in RGB space."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Not gamma-linear or perceptually uniform color mixing."
      }
    ]
  },
  "css-flexbox-generator": {
    "primary": "CSS Flexbox Generator online",
    "secondary": [],
    "intro": "Build a flex container declaration with alignment, direction, wrap and gap settings. A row with centering and 12px gap gives a simple flex layout.",
    "steps": [
      "Enter direction, justify content, align items, wrap, gap (px).",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "A row with centering and 12px gap gives a simple flex layout.",
    "limitations": "Test with real content and viewport sizes.",
    "faq": [
      {
        "question": "What does css flexbox generator do?",
        "answer": "Build a flex container declaration with alignment, direction, wrap and gap settings."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Test with real content and viewport sizes."
      }
    ]
  },
  "css-grid-generator": {
    "primary": "CSS Grid Columns Generator online",
    "secondary": [],
    "intro": "Generate an equal-width CSS grid with a chosen column count and gap. Three columns and 16px gap give equal-width tracks.",
    "steps": [
      "Enter columns, gap (px).",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "Three columns and 16px gap give equal-width tracks.",
    "limitations": "Add responsive breakpoints as appropriate.",
    "faq": [
      {
        "question": "What does css grid columns generator do?",
        "answer": "Generate an equal-width CSS grid with a chosen column count and gap."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Add responsive breakpoints as appropriate."
      }
    ]
  },
  "hours-minutes-calculator": {
    "primary": "Hours and Minutes Calculator online",
    "secondary": [],
    "intro": "Add a list of durations written as hours:minutes, allowing hours over 24. 1:30 plus 2:45 plus 0:15 equals 4 hours 30 minutes.",
    "steps": [
      "Enter durations, one per line.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "1:30 plus 2:45 plus 0:15 equals 4 hours 30 minutes.",
    "limitations": "Durations are not time-of-day values.",
    "faq": [
      {
        "question": "What does hours and minutes calculator do?",
        "answer": "Add a list of durations written as hours:minutes, allowing hours over 24."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Durations are not time-of-day values."
      }
    ]
  },
  "seconds-to-clock-format": {
    "primary": "Seconds to HH MM SS Converter online",
    "secondary": [],
    "intro": "Convert a nonnegative number of whole seconds to hours, minutes and seconds. 3661 seconds becomes 01:01:01.",
    "steps": [
      "Enter seconds.",
      "Run the browser-based utility.",
      "Check the result and copy or download it as needed."
    ],
    "example": "3661 seconds becomes 01:01:01.",
    "limitations": "Hours can exceed 24; this is duration formatting.",
    "faq": [
      {
        "question": "What does seconds to hh mm ss converter do?",
        "answer": "Convert a nonnegative number of whole seconds to hours, minutes and seconds."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Hours can exceed 24; this is duration formatting."
      }
    ]
  },
  "image-invert": {
    "primary": "Invert Image Colors online",
    "secondary": [],
    "intro": "Invert image RGB channels while keeping alpha transparency. 100% converts white to black and black to white.",
    "steps": [
      "Choose a supported image from your device.",
      "Adjust invert amount (%).",
      "Review the result and download it if an edited image is produced."
    ],
    "example": "100% converts white to black and black to white.",
    "limitations": "Browser canvas filters are required; animated images use a single frame.",
    "faq": [
      {
        "question": "What does invert image colors do?",
        "answer": "Invert image RGB channels while keeping alpha transparency."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Browser canvas filters are required; animated images use a single frame."
      }
    ]
  },
  "image-saturation": {
    "primary": "Image Saturation Adjuster online",
    "secondary": [],
    "intro": "Adjust color saturation of an image and export a PNG. 0% removes saturation, while 150% increases it.",
    "steps": [
      "Choose a supported image from your device.",
      "Adjust saturation (%).",
      "Review the result and download it if an edited image is produced."
    ],
    "example": "0% removes saturation, while 150% increases it.",
    "limitations": "Canvas filter support varies; output is a still PNG.",
    "faq": [
      {
        "question": "What does image saturation adjuster do?",
        "answer": "Adjust color saturation of an image and export a PNG."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Canvas filter support varies; output is a still PNG."
      }
    ]
  },
  "image-hue-rotate": {
    "primary": "Image Hue Rotator online",
    "secondary": [],
    "intro": "Rotate image hues by an angle using a canvas color filter. 90 degrees shifts hues around the color wheel.",
    "steps": [
      "Choose a supported image from your device.",
      "Adjust hue rotation (degrees).",
      "Review the result and download it if an edited image is produced."
    ],
    "example": "90 degrees shifts hues around the color wheel.",
    "limitations": "Hue rotation is not selective recoloring.",
    "faq": [
      {
        "question": "What does image hue rotator do?",
        "answer": "Rotate image hues by an angle using a canvas color filter."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Hue rotation is not selective recoloring."
      }
    ]
  },
  "image-opacity": {
    "primary": "Image Opacity Adjuster online",
    "secondary": [],
    "intro": "Apply an opacity percentage to image pixels and export transparent PNG. 50% makes opaque pixels half-transparent.",
    "steps": [
      "Choose a supported image from your device.",
      "Adjust opacity (%).",
      "Review the result and download it if an edited image is produced."
    ],
    "example": "50% makes opaque pixels half-transparent.",
    "limitations": "JPEG does not support transparency; PNG output preserves alpha.",
    "faq": [
      {
        "question": "What does image opacity adjuster do?",
        "answer": "Apply an opacity percentage to image pixels and export transparent PNG."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "JPEG does not support transparency; PNG output preserves alpha."
      }
    ]
  },
  "image-pixelate": {
    "primary": "Image Pixelation Tool online",
    "secondary": [],
    "intro": "Downsample and upscale an image without smoothing to create a blocky effect. A block size of 12 produces large visible pixels.",
    "steps": [
      "Choose a supported image from your device.",
      "Adjust block size (px).",
      "Review the result and download it if an edited image is produced."
    ],
    "example": "A block size of 12 produces large visible pixels.",
    "limitations": "Pixelation is not secure redaction; do not rely on it for sensitive data.",
    "faq": [
      {
        "question": "What does image pixelation tool do?",
        "answer": "Downsample and upscale an image without smoothing to create a blocky effect."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Pixelation is not secure redaction; do not rely on it for sensitive data."
      }
    ]
  },
  "image-background-color": {
    "primary": "Image Background Color Tool online",
    "secondary": [],
    "intro": "Place an uploaded image on a solid background color, flattening transparency. Choose white to fill transparent regions of a PNG.",
    "steps": [
      "Choose a supported image from your device.",
      "Adjust background color.",
      "Review the result and download it if an edited image is produced."
    ],
    "example": "Choose white to fill transparent regions of a PNG.",
    "limitations": "Does not detect or remove a background from an opaque image.",
    "faq": [
      {
        "question": "What does image background color tool do?",
        "answer": "Place an uploaded image on a solid background color, flattening transparency."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Does not detect or remove a background from an opaque image."
      }
    ]
  },
  "image-threshold": {
    "primary": "Black and White Threshold Tool online",
    "secondary": [],
    "intro": "Convert RGB pixels to black or white using a selected luminance threshold. Increasing the threshold makes more pixels black.",
    "steps": [
      "Choose a supported image from your device.",
      "Adjust threshold (0–255).",
      "Review the result and download it if an edited image is produced."
    ],
    "example": "Increasing the threshold makes more pixels black.",
    "limitations": "Alpha is preserved; suitable for simple high-contrast graphics.",
    "faq": [
      {
        "question": "What does black and white threshold tool do?",
        "answer": "Convert RGB pixels to black or white using a selected luminance threshold."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Alpha is preserved; suitable for simple high-contrast graphics."
      }
    ]
  },
  "image-posterize": {
    "primary": "Image Posterize Tool online",
    "secondary": [],
    "intro": "Reduce the number of tonal levels in each RGB channel. Four levels create a simplified poster-style effect.",
    "steps": [
      "Choose a supported image from your device.",
      "Adjust levels per channel.",
      "Review the result and download it if an edited image is produced."
    ],
    "example": "Four levels create a simplified poster-style effect.",
    "limitations": "Does not quantify a global limited-color palette.",
    "faq": [
      {
        "question": "What does image posterize tool do?",
        "answer": "Reduce the number of tonal levels in each RGB channel."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Does not quantify a global limited-color palette."
      }
    ]
  },
  "image-dimensions-checker": {
    "primary": "Image Dimensions Checker online",
    "secondary": [],
    "intro": "Read decoded pixel dimensions, aspect ratio and original file size. A 1920×1080 image has a 16:9 aspect ratio.",
    "steps": [
      "Choose a supported image from your device.",
      "Run the tool to inspect the image.",
      "Review the result and download it if an edited image is produced."
    ],
    "example": "A 1920×1080 image has a 16:9 aspect ratio.",
    "limitations": "Reads decoded dimensions; does not inspect all metadata.",
    "faq": [
      {
        "question": "What does image dimensions checker do?",
        "answer": "Read decoded pixel dimensions, aspect ratio and original file size."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Reads decoded dimensions; does not inspect all metadata."
      }
    ]
  },
  "image-square-padding": {
    "primary": "Square Image Padding Tool online",
    "secondary": [],
    "intro": "Center an image on a square canvas without cropping it. A 1200×800 photo becomes a centered 1200×1200 square.",
    "steps": [
      "Choose a supported image from your device.",
      "Adjust padding color.",
      "Review the result and download it if an edited image is produced."
    ],
    "example": "A 1200×800 photo becomes a centered 1200×1200 square.",
    "limitations": "Adds a solid background, not generated content.",
    "faq": [
      {
        "question": "What does square image padding tool do?",
        "answer": "Center an image on a square canvas without cropping it."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Adds a solid background, not generated content."
      }
    ]
  },
  "pdf-reverse-pages": {
    "primary": "Reverse PDF Page Order online",
    "secondary": [],
    "intro": "Reverse the order of every page in a PDF and download a new copy. Pages 1, 2, 3 become 3, 2, 1.",
    "steps": [
      "Select an unencrypted PDF from your device.",
      "Choose the available settings if applicable and run the tool.",
      "Check the result and retain the original document."
    ],
    "example": "Pages 1, 2, 3 become 3, 2, 1.",
    "limitations": "Works with unencrypted PDFs; copied pages may not preserve all document-level features.",
    "faq": [
      {
        "question": "What does reverse pdf page order do?",
        "answer": "Reverse the order of every page in a PDF and download a new copy."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Works with unencrypted PDFs; copied pages may not preserve all document-level features."
      }
    ]
  },
  "pdf-duplicate-pages": {
    "primary": "Duplicate PDF Pages online",
    "secondary": [],
    "intro": "Duplicate selected PDF pages immediately after their originals. Selecting page 2 of a three-page document creates pages 1, 2, 2, 3.",
    "steps": [
      "Select an unencrypted PDF from your device.",
      "Choose the available settings if applicable and run the tool.",
      "Check the result and retain the original document."
    ],
    "example": "Selecting page 2 of a three-page document creates pages 1, 2, 2, 3.",
    "limitations": "Each chosen page is duplicated once; copied pages may not preserve all document-level features.",
    "faq": [
      {
        "question": "What does duplicate pdf pages do?",
        "answer": "Duplicate selected PDF pages immediately after their originals."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Each chosen page is duplicated once; copied pages may not preserve all document-level features."
      }
    ]
  },
  "pdf-odd-even-pages": {
    "primary": "Extract Odd or Even PDF Pages online",
    "secondary": [],
    "intro": "Save just odd-numbered or even-numbered pages in a separate PDF file. Odd mode on a five-page document retains pages 1, 3 and 5.",
    "steps": [
      "Select an unencrypted PDF from your device.",
      "Choose the available settings if applicable and run the tool.",
      "Check the result and retain the original document."
    ],
    "example": "Odd mode on a five-page document retains pages 1, 3 and 5.",
    "limitations": "Page numbering starts at one; encrypted PDFs are not supported.",
    "faq": [
      {
        "question": "What does extract odd or even pdf pages do?",
        "answer": "Save just odd-numbered or even-numbered pages in a separate PDF file."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Page numbering starts at one; encrypted PDFs are not supported."
      }
    ]
  },
  "pdf-insert-blank-page": {
    "primary": "Insert Blank PDF Page online",
    "secondary": [],
    "intro": "Insert a blank page at a chosen position using the dimensions of an adjacent page. Position 2 inserts an empty page immediately before the original second page.",
    "steps": [
      "Select an unencrypted PDF from your device.",
      "Choose the available settings if applicable and run the tool.",
      "Check the result and retain the original document."
    ],
    "example": "Position 2 inserts an empty page immediately before the original second page.",
    "limitations": "The blank page is inserted with matching page dimensions, not necessarily the same rotation.",
    "faq": [
      {
        "question": "What does insert blank pdf page do?",
        "answer": "Insert a blank page at a chosen position using the dimensions of an adjacent page."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "The blank page is inserted with matching page dimensions, not necessarily the same rotation."
      }
    ]
  },
  "pdf-optimize": {
    "primary": "Optimize PDF Structure online",
    "secondary": [],
    "intro": "Rewrite an unencrypted PDF with object streams enabled and compare input and output sizes. A PDF with uncompressed object structure can sometimes become smaller after rewriting.",
    "steps": [
      "Select an unencrypted PDF from your device.",
      "Choose the available settings if applicable and run the tool.",
      "Check the result and retain the original document."
    ],
    "example": "A PDF with uncompressed object structure can sometimes become smaller after rewriting.",
    "limitations": "This is structural rewriting, not image recompression. Output may be larger; signatures may be invalidated.",
    "faq": [
      {
        "question": "What does optimize pdf structure do?",
        "answer": "Rewrite an unencrypted PDF with object streams enabled and compare input and output sizes."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "This is structural rewriting, not image recompression. Output may be larger; signatures may be invalidated."
      }
    ]
  },
  "pdf-metadata-viewer": {
    "primary": "PDF Metadata Viewer online",
    "secondary": [],
    "intro": "Inspect embedded document title, author, subject, keywords, creator, producer and page count. Check whether a shared PDF includes an embedded author or title.",
    "steps": [
      "Select an unencrypted PDF from your device.",
      "Choose the available settings if applicable and run the tool.",
      "Check the result and retain the original document."
    ],
    "example": "Check whether a shared PDF includes an embedded author or title.",
    "limitations": "Metadata can be incomplete, inaccurate or absent; this is not a forensic inspection.",
    "faq": [
      {
        "question": "What does pdf metadata viewer do?",
        "answer": "Inspect embedded document title, author, subject, keywords, creator, producer and page count."
      },
      {
        "question": "What should I check before using the result?",
        "answer": "Metadata can be incomplete, inaccurate or absent; this is not a forensic inspection."
      }
    ]
  }
});

// Specialized tools share a data-driven content definition with the working UI.
for(const t of specializedDefinitions){toolSeo[t.slug]={primary:t.name+' online',secondary:[],intro:t.description+' '+t.example,steps:['Enter '+t.fields.map(f=>f.label.toLowerCase()).join(', ')+'.','Run the tool to calculate the result locally.','Review the result, units and limitations before copying or downloading it.'],example:t.example,limitations:t.limitations,faq:[{question:'What does '+t.name.toLowerCase()+' do?',answer:t.description},{question:'What should I check before using the output?',answer:t.limitations}]};}

for(const t of extendedDefinitions){toolSeo[t.slug]={primary:t.name+' online',secondary:[],intro:t.description+' '+t.example,steps:['Enter '+t.fields.map(f=>f.label.toLowerCase()).join(', ')+'.','Run the browser utility and inspect the result.','Review the example and limitations before copying or downloading the output.'],example:t.example,limitations:t.limitations,faq:[{question:'What does '+t.name.toLowerCase()+' do?',answer:t.description},{question:'What should I check before using the result?',answer:t.limitations}]};}
for(const t of fileTools){toolSeo[t.slug]={primary:t.name+' online',secondary:[],intro:t.description+' '+t.example,steps:[t.multiple?'Select two supported local files.':'Select a supported local file.','Choose any available conversion settings and run the operation.','Review the result and use the download button if a new file is produced.'],example:t.example,limitations:t.limitations,faq:[{question:'Does the '+t.name.toLowerCase()+' upload files?',answer:'No. The selected files are processed locally by browser APIs.'},{question:'What limitations apply?',answer:t.limitations}]};}

for(const t of practicalDefinitions){toolSeo[t.slug]={primary:t.name+' online',secondary:[],intro:t.description+' '+t.example,steps:['Enter '+t.fields.map(f=>f.label.toLowerCase()).join(', ')+'.','Run the browser utility and inspect the result.','Review the example and limitations before using the output.'],example:t.example,limitations:t.limitations,faq:[{question:'What does '+t.name.toLowerCase()+' do?',answer:t.description},{question:'What should I check before using the result?',answer:t.limitations}]};}
Object.assign(toolSeo,{
  "images-to-pdf": {
    "primary": "JPG and PNG to PDF Converter online",
    "secondary": [],
    "intro": "Combine local JPEG and PNG images into a PDF with one image per page. Select two photos and download a two-page PDF in selection order.",
    "steps": [
      "Select local JPEG or PNG images.",
      "Choose any required settings and run the operation.",
      "Inspect the result or download and open the new PDF."
    ],
    "example": "Select two photos and download a two-page PDF in selection order.",
    "limitations": "Supports JPEG and PNG only; pages use fixed A4 portrait size and retain image proportions.",
    "faq": [
      {
        "question": "What does jpg and png to pdf converter do?",
        "answer": "Combine local JPEG and PNG images into a PDF with one image per page."
      },
      {
        "question": "What limitations apply?",
        "answer": "Supports JPEG and PNG only; pages use fixed A4 portrait size and retain image proportions."
      }
    ]
  },
  "text-to-pdf": {
    "primary": "Plain Text to PDF Converter online",
    "secondary": [],
    "intro": "Create a simple paginated PDF from printable ASCII text. Paste a plain English note and download it as an A4 document.",
    "steps": [
      "Enter the text to include in the PDF.",
      "Choose any required settings and run the operation.",
      "Inspect the result or download and open the new PDF."
    ],
    "example": "Paste a plain English note and download it as an A4 document.",
    "limitations": "This tool supports printable ASCII and line breaks only; it does not preserve rich formatting or non-Latin scripts.",
    "faq": [
      {
        "question": "What does plain text to pdf converter do?",
        "answer": "Create a simple paginated PDF from printable ASCII text."
      },
      {
        "question": "What limitations apply?",
        "answer": "This tool supports printable ASCII and line breaks only; it does not preserve rich formatting or non-Latin scripts."
      }
    ]
  },
  "blank-pdf-generator": {
    "primary": "Blank PDF Generator online",
    "secondary": [],
    "intro": "Create a blank multi-page PDF with an A4 or US Letter page size. Choose A4 and five pages to generate an empty five-page document.",
    "steps": [
      "Choose paper size and page count.",
      "Choose any required settings and run the operation.",
      "Inspect the result or download and open the new PDF."
    ],
    "example": "Choose A4 and five pages to generate an empty five-page document.",
    "limitations": "Creates blank pages, not a form template.",
    "faq": [
      {
        "question": "What does blank pdf generator do?",
        "answer": "Create a blank multi-page PDF with an A4 or US Letter page size."
      },
      {
        "question": "What limitations apply?",
        "answer": "Creates blank pages, not a form template."
      }
    ]
  },
  "pdf-page-size-checker": {
    "primary": "PDF Page Size Checker online",
    "secondary": [],
    "intro": "Inspect the media dimensions and rotation of every page in a PDF. Check whether pages are A4, Letter or mixed dimensions by reviewing their measured widths and heights.",
    "steps": [
      "Select the supported local PDF file or files.",
      "Choose any required settings and run the operation.",
      "Inspect the result or download and open the new PDF."
    ],
    "example": "Check whether pages are A4, Letter or mixed dimensions by reviewing their measured widths and heights.",
    "limitations": "Lists raw media size in points and rotation; crop boxes may change visible area.",
    "faq": [
      {
        "question": "What does pdf page size checker do?",
        "answer": "Inspect the media dimensions and rotation of every page in a PDF."
      },
      {
        "question": "What limitations apply?",
        "answer": "Lists raw media size in points and rotation; crop boxes may change visible area."
      }
    ]
  },
  "pdf-rotate-selected-pages": {
    "primary": "Rotate Selected PDF Pages online",
    "secondary": [],
    "intro": "Apply a relative clockwise rotation to selected PDF page numbers, leaving other pages unchanged. Rotate pages 2 and 4 by 90 degrees without rotating the other pages.",
    "steps": [
      "Select the supported local PDF file or files.",
      "Choose any required settings and run the operation.",
      "Inspect the result or download and open the new PDF."
    ],
    "example": "Rotate pages 2 and 4 by 90 degrees without rotating the other pages.",
    "limitations": "Some forms, annotations and signatures may not survive editing; keep the original PDF.",
    "faq": [
      {
        "question": "What does rotate selected pdf pages do?",
        "answer": "Apply a relative clockwise rotation to selected PDF page numbers, leaving other pages unchanged."
      },
      {
        "question": "What limitations apply?",
        "answer": "Some forms, annotations and signatures may not survive editing; keep the original PDF."
      }
    ]
  },
  "pdf-insert-document": {
    "primary": "Insert PDF into Another PDF online",
    "secondary": [],
    "intro": "Insert every page of a second PDF before a chosen page position in the base document. Insert a two-page attachment before page three of a five-page PDF.",
    "steps": [
      "Select the supported local PDF file or files.",
      "Choose any required settings and run the operation.",
      "Inspect the result or download and open the new PDF."
    ],
    "example": "Insert a two-page attachment before page three of a five-page PDF.",
    "limitations": "Unencrypted documents only; document-level features may not be preserved when pages are copied.",
    "faq": [
      {
        "question": "What does insert pdf into another pdf do?",
        "answer": "Insert every page of a second PDF before a chosen page position in the base document."
      },
      {
        "question": "What limitations apply?",
        "answer": "Unencrypted documents only; document-level features may not be preserved when pages are copied."
      }
    ]
  },
  "pdf-interleave-pages": {
    "primary": "Interleave PDF Pages online",
    "secondary": [],
    "intro": "Alternate pages from two PDF files, appending any remaining pages from the longer document. A1, A2 and B1, B2 become A1, B1, A2, B2.",
    "steps": [
      "Select the supported local PDF file or files.",
      "Choose any required settings and run the operation.",
      "Inspect the result or download and open the new PDF."
    ],
    "example": "A1, A2 and B1, B2 become A1, B1, A2, B2.",
    "limitations": "Unencrypted files only; copied pages may not preserve document-level features.",
    "faq": [
      {
        "question": "What does interleave pdf pages do?",
        "answer": "Alternate pages from two PDF files, appending any remaining pages from the longer document."
      },
      {
        "question": "What limitations apply?",
        "answer": "Unencrypted files only; copied pages may not preserve document-level features."
      }
    ]
  },
  "pdf-crop-margins": {
    "primary": "Crop PDF Page Margins online",
    "secondary": [],
    "intro": "Set an inset crop box on each PDF page using a margin in points. An inset of 18 points hides a quarter inch from each media edge.",
    "steps": [
      "Select the supported local PDF file or files.",
      "Choose any required settings and run the operation.",
      "Inspect the result or download and open the new PDF."
    ],
    "example": "An inset of 18 points hides a quarter inch from each media edge.",
    "limitations": "This changes the visible crop box only. Hidden content remains in the PDF; it is not redaction.",
    "faq": [
      {
        "question": "What does crop pdf page margins do?",
        "answer": "Set an inset crop box on each PDF page using a margin in points."
      },
      {
        "question": "What limitations apply?",
        "answer": "This changes the visible crop box only. Hidden content remains in the PDF; it is not redaction."
      }
    ]
  },
  "pdf-reset-crop-box": {
    "primary": "Reset PDF Crop Box online",
    "secondary": [],
    "intro": "Reset each PDF page crop box to its full media box. Restore the full visible media boundary when a previous crop box hid a margin.",
    "steps": [
      "Select the supported local PDF file or files.",
      "Choose any required settings and run the operation.",
      "Inspect the result or download and open the new PDF."
    ],
    "example": "Restore the full visible media boundary when a previous crop box hid a margin.",
    "limitations": "Does not recover removed content or change the source page dimensions.",
    "faq": [
      {
        "question": "What does reset pdf crop box do?",
        "answer": "Reset each PDF page crop box to its full media box."
      },
      {
        "question": "What limitations apply?",
        "answer": "Does not recover removed content or change the source page dimensions."
      }
    ]
  }
});

for(const t of workflowDefinitions){toolSeo[t.slug]={primary:t.name+' online',secondary:[],intro:t.description+' '+t.example,steps:['Enter '+t.fields.map(f=>f.label.toLowerCase()).join(', ')+'.','Run the browser utility and inspect the result.','Review the example and limitations before using the output.'],example:t.example,limitations:t.limitations,faq:[{question:'What does '+t.name.toLowerCase()+' do?',answer:t.description},{question:'What should I check before using the result?',answer:t.limitations}]};}

completeToolSeo(toolSeo);
