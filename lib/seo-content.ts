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
