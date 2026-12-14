import React from "react";
import JsonFormatter from "./json-formatter";
import Base64Encoder from "./base64-encoder";
import Base64Decoder from "./base64-decoder";
import UuidGenerator from "./uuid-generator";
import PasswordGenerator from "./password-generator";
import UrlEncoder from "./url-encoder";
import UrlDecoder from "./url-decoder";
import HashGenerator from "./hash-generator";
import MarkdownPreview from "./markdown-preview";
import TimestampConverter from "./timestamp-converter";
import JsonValidator from "./json-validator";
import JwtDecoder from "./jwt-decoder";
import RegexTester from "./regex-tester";
import ColorPicker from "./color-picker";
import SqlFormatter from "./sql-formatter";
import XmlFormatter from "./xml-formatter";
import YamlFormatter from "./yaml-formatter";
import JsonRepair from "./json-repair";
import ImageCompressor from "./image-compressor";
import ImageEditor from "./image-editor";
import ImageConverter from "./image-converter";
import BlurImage from "./blur-image";
import CompressPng from "./compress-png";

export interface ToolRegistryItem {
  component: React.ComponentType;
  title: string;
  description: string;
  keywords: string[];
  faq: { q: string; a: string }[];
  guide: {
    title: string;
    steps: string[];
  };
}

export const TOOL_REGISTRY: Record<string, ToolRegistryItem> = {
  "json-formatter": {
    component: JsonFormatter,
    title: "JSON Formatter Online — Format & Validate JSON | ToolVerse",
    description: "Format, beautify, and validate JSON data instantly. Free online tool with syntax highlighting, custom indentation, and copy/paste support.",
    keywords: ["json formatter", "json beautifier", "format json online", "validate json"],
    faq: [
      { q: "What is a JSON Formatter?", a: "A JSON Formatter takes raw, unformatted JSON data and outputs it with proper indentation, spacing, and styling to make it readable for humans." },
      { q: "Is my JSON data secure here?", a: "Yes. All processing is done client-side inside your browser. No data is sent to our servers, keeping your raw JSON 100% private." },
      { q: "What happens if my JSON is invalid?", a: "The tool will display a clear validation error indicating the line and character where the syntax issue resides." }
    ],
    guide: {
      title: "How to format JSON online",
      steps: [
        "Paste your raw JSON text into the input editor.",
        "Choose your preferred indentation level (2 spaces, 4 spaces, or tabs).",
        "The formatted output will automatically update in real-time.",
        "Use the Copy button to capture the beautified JSON to your clipboard."
      ]
    }
  },
  "base64-encoder": {
    component: Base64Encoder,
    title: "Base64 Encoder Online — Convert Text to Base64 | ToolVerse",
    description: "Convert plain text strings into secure Base64 encoded format. Fast, free, client-side, and no installation required.",
    keywords: ["base64 encoder", "text to base64", "base64 encode online"],
    faq: [
      { q: "What is Base64 encoding?", a: "Base64 is a binary-to-text encoding scheme that represents binary data in an ASCII string format, often used to transmit data over media designed for textual characters." },
      { q: "Is Base64 encryption?", a: "No, Base64 is NOT encryption. It is a simple encoding scheme that can be decoded easily back to the original text without any key." }
    ],
    guide: {
      title: "How to encode text to Base64",
      steps: [
        "Enter or paste the plain text you want to encode in the Input box.",
        "The Base64 encoded output will update immediately in the Output box.",
        "Click the Copy button to save the encoded string."
      ]
    }
  },
  "base64-decoder": {
    component: Base64Decoder,
    title: "Base64 Decoder Online — Convert Base64 to Text | ToolVerse",
    description: "Decode Base64 formatted strings back to standard, readable text instantly and securely client-side.",
    keywords: ["base64 decoder", "base64 to text", "decode base64 online"],
    faq: [
      { q: "How does the Base64 decoder work?", a: "It processes the input Base64 character sequence, translates the 6-bit values back to 8-bit bytes, and converts them to a readable UTF-8 string." },
      { q: "What happens if the input is not valid Base64?", a: "The decoder will display a validation error notifying you that the string does not follow Base64 specifications." }
    ],
    guide: {
      title: "How to decode Base64 online",
      steps: [
        "Paste your Base64 encoded string into the input area.",
        "The decoded plain text will be displayed in real-time.",
        "Click the Copy button to copy the plain text."
      ]
    }
  },
  "uuid-generator": {
    component: UuidGenerator,
    title: "UUID Generator Online — Free Bulk UUID v4 | ToolVerse",
    description: "Generate standard RFC 4122-compliant UUID v4 (universally unique identifiers) in bulk instantly.",
    keywords: ["uuid generator", "guid generator", "generate uuid v4", "bulk uuid generator"],
    faq: [
      { q: "What is a UUID v4?", a: "A Universally Unique Identifier version 4 is a 128-bit identifier generated using random numbers. It has a negligible probability of collision." },
      { q: "Are the UUIDs generated here standard?", a: "Yes, they follow the RFC 4122 specifications for version 4 UUIDs (hexadecimal characters with specific version and variant bits)." }
    ],
    guide: {
      title: "How to generate UUIDs in bulk",
      steps: [
        "Specify the number of UUIDs you want to generate (up to 500).",
        "Toggle capitalization or hyphens options if desired.",
        "Click 'Generate' to create a new list of UUIDs.",
        "Copy all or individual UUIDs using the copy features."
      ]
    }
  },
  "password-generator": {
    component: PasswordGenerator,
    title: "Password Generator — Secure Custom Passwords | ToolVerse",
    description: "Generate cryptographically secure, fully customizable passwords. Select length, symbols, numbers, and casing.",
    keywords: ["password generator", "strong password generator", "secure passwords", "generate password"],
    faq: [
      { q: "What makes a password secure?", a: "A secure password is long (at least 12–16 characters) and contains a mix of uppercase, lowercase, numbers, and special symbols, making it resistant to brute-force attacks." },
      { q: "Are these passwords saved or shared?", a: "No. The generation runs entirely locally in your browser. No password data is sent over the network." }
    ],
    guide: {
      title: "How to generate a strong password",
      steps: [
        "Adjust the length slider (we recommend 16+ characters).",
        "Toggle checkmarks for Uppercase, Lowercase, Numbers, and Special Symbols.",
        "Click 'Generate' to create a new random password.",
        "Copy it securely using the copy function."
      ]
    }
  },
  "url-encoder": {
    component: UrlEncoder,
    title: "URL Encoder Online — Percent Encode URLs | ToolVerse",
    description: "Encode text into URL-safe percent-encoded format online for use in query parameters and URIs.",
    keywords: ["url encoder", "percent encoding", "urlencode online"],
    faq: [
      { q: "Why do we need to encode URLs?", a: "URLs can only contain characters from the standard ASCII character set. Special characters like spaces, question marks, and ampersands must be encoded to avoid breaking URL structure." }
    ],
    guide: {
      title: "How to encode a URL",
      steps: [
        "Enter the text or URL you wish to encode.",
        "Watch the URL-encoded string update in real-time.",
        "Copy the output to use in your hyperlinks or API requests."
      ]
    }
  },
  "url-decoder": {
    component: UrlDecoder,
    title: "URL Decoder Online — Decode Percent Encoding | ToolVerse",
    description: "Decode percent-encoded URL parameters back into readable plain text strings.",
    keywords: ["url decoder", "urldecode online", "decode query parameters"],
    faq: [
      { q: "What is percent-decoding?", a: "It translates percent-encoded triplets (like '%20' for a space) back into their corresponding characters." }
    ],
    guide: {
      title: "How to decode URL parameters",
      steps: [
        "Paste the percent-encoded URL string into the input field.",
        "The decoded UTF-8 text will output automatically.",
        "Click Copy to save the formatted result."
      ]
    }
  },
  "hash-generator": {
    component: HashGenerator,
    title: "Hash Generator Online — MD5, SHA-1, SHA-256 | ToolVerse",
    description: "Generate secure SHA-256, SHA-1, and MD5 cryptographic hashes from text data client-side.",
    keywords: ["hash generator", "sha256 generator", "md5 generator", "sha1 generator"],
    faq: [
      { q: "Can hashes be reversed?", a: "Cryptographic hashes are one-way functions, meaning they cannot be reversed back to original text under normal computational limits. MD5 and SHA-1 have security weaknesses, while SHA-256 is currently secure." }
    ],
    guide: {
      title: "How to calculate cryptographic hashes",
      steps: [
        "Type or paste your text input.",
        "Select your preferred hash algorithm (MD5, SHA-1, or SHA-256).",
        "The generated hash checksum appears instantly.",
        "Copy the checksum to verify file integrity or secure data."
      ]
    }
  },
  "markdown-preview": {
    component: MarkdownPreview,
    title: "Markdown Preview Online — Live MD Editor | ToolVerse",
    description: "Write and edit Markdown syntax live and preview the fully styled HTML layout side-by-side.",
    keywords: ["markdown editor", "markdown preview", "live markdown converter", "md viewer"],
    faq: [
      { q: "What is Markdown?", a: "Markdown is a lightweight markup language with plain-text-formatting syntax designed so that it can be converted to HTML and other formats easily." }
    ],
    guide: {
      title: "How to edit and preview Markdown",
      steps: [
        "Type markdown syntax on the left pane (headings, lists, bold text, links).",
        "Observe the rendered HTML design on the right pane in real-time.",
        "Copy the raw Markdown or copy the rendered content."
      ]
    }
  },
  "timestamp-converter": {
    component: TimestampConverter,
    title: "Timestamp Converter — Unix Epoch to Date | ToolVerse",
    description: "Convert Unix epoch timestamps to human-readable date/time formats and vice-versa instantly.",
    keywords: ["timestamp converter", "unix timestamp", "epoch converter", "unix epoch to date"],
    faq: [
      { q: "What is a Unix timestamp?", a: "A Unix timestamp represents the number of seconds (or milliseconds) that have elapsed since January 1, 1970 (UTC), known as the Unix Epoch." }
    ],
    guide: {
      title: "How to convert Unix timestamps",
      steps: [
        "Input a Unix epoch timestamp (seconds or milliseconds) to view the human date.",
        "Or, select a human date to generate the corresponding Unix timestamp.",
        "Convert to local time or UTC timezone easily."
      ]
    }
  },
  "json-validator": {
    component: JsonValidator,
    title: "JSON Validator Online — Validate JSON Syntax | ToolVerse",
    description: "Validate your JSON data against standard JSON rules. Highlights errors with exact line and column numbers.",
    keywords: ["json validator", "validate json online", "json linter", "json parser check"],
    faq: [
      { q: "Why should I use a JSON validator?", a: "A validator tests if your JSON is syntactically correct, helping you locate missing commas, unescaped characters, or unmatched quotes that cause parsing crashes." }
    ],
    guide: {
      title: "How to validate JSON",
      steps: [
        "Paste your JSON content into the validator text area.",
        "The validator runs immediately. If it's valid, a success confirmation and a structural tree view will load.",
        "If there are errors, they will be highlighted with the line number and exact character description."
      ]
    }
  },
  "jwt-decoder": {
    component: JwtDecoder,
    title: "JWT Decoder Online — Decode JSON Web Tokens | ToolVerse",
    description: "Decode JWT header, payload, and signature locally. Extract claims, metadata, and token expiration information in real-time.",
    keywords: ["jwt decoder", "decode jwt online", "json web token", "jwt parser"],
    faq: [
      { q: "Is it secure to decode JWTs here?", a: "Absolutely. Decodes are performed using standard client-side base64 decoding. No token data ever leaves your device." }
    ],
    guide: {
      title: "How to decode a JSON Web Token",
      steps: [
        "Paste your encoded JWT string (header.payload.signature) into the input box.",
        "The tool will instantly parse and color-code the header, payload, and cryptographic details.",
        "View the expiration time, issuer, and user details in readable JSON format."
      ]
    }
  },
  "regex-tester": {
    component: RegexTester,
    title: "Regex Tester Online — Real-Time Regular Expressions | ToolVerse",
    description: "Test your regular expressions in real-time with syntax and match highlighting, capture groups, and flag selection.",
    keywords: ["regex tester", "regex evaluator", "regular expression checker", "regex helper"],
    faq: [
      { q: "How do I use flags in the tester?", a: "You can toggle flags like 'g' (global), 'i' (case-insensitive), or 'm' (multiline) using the selector switches to control match behavior." }
    ],
    guide: {
      title: "How to test regular expressions",
      steps: [
        "Enter your regex pattern in the Pattern field.",
        "Type or paste your test text in the Subject area.",
        "Tweak flags and watch the highlights and count of match results update instantly."
      ]
    }
  },
  "color-picker": {
    component: ColorPicker,
    title: "Color Picker & Converter — Hex, RGB, HSL | ToolVerse",
    description: "Visually select colors and convert instantly between HEX, RGB, HSL, and CMYK formats. Generate beautiful custom palettes.",
    keywords: ["color picker", "color converter", "hex to rgb", "rgb to hsl", "palette generator"],
    faq: [
      { q: "Which formats are supported?", a: "We support HEX, RGB (Red, Green, Blue), HSL (Hue, Saturation, Lightness), and CMYK (Cyan, Magenta, Yellow, Key/Black)." }
    ],
    guide: {
      title: "How to pick and convert colors",
      steps: [
        "Click the color picker canvas or insert a custom HEX/RGB value.",
        "Adjust colors using the sliders or select a generated palette option.",
        "Copy your preferred format directly using the copy button."
      ]
    }
  },
  "sql-formatter": {
    component: SqlFormatter,
    title: "SQL Formatter Online — Prettify SQL Queries | ToolVerse",
    description: "Prettify, format, and align SQL queries online. Standardize SQL statements with custom tab indentation and keywords casing.",
    keywords: ["sql formatter", "format sql online", "prettify sql query", "sql beautifier"],
    faq: [
      { q: "Will this validate my SQL syntax?", a: "This tool focuses on visual alignment, casing, and indentation, but it does not execute queries or validate schema-level rules." }
    ],
    guide: {
      title: "How to beautify SQL statements",
      steps: [
        "Paste your minified or unorganized SQL code in the input area.",
        "Choose keyword capitalization preferences (UPPERCASE or lowercase).",
        "Copy the formatted output with indentation applied."
      ]
    }
  },
  "xml-formatter": {
    component: XmlFormatter,
    title: "XML Formatter Online — Pretty Print XML | ToolVerse",
    description: "Format, beautify, and minify XML structures. Clean tag indentation, custom indent sizing, and real-time syntax checking.",
    keywords: ["xml formatter", "beautify xml online", "xml pretty print", "minify xml"],
    faq: [
      { q: "Can this minify XML?", a: "Yes. Use the Minify toggle to strip whitespaces, comments, and empty lines to reduce payload sizes." }
    ],
    guide: {
      title: "How to format XML online",
      steps: [
        "Paste your XML string into the editor.",
        "Set the indentation preferences to apply.",
        "Copy the clean formatted XML code."
      ]
    }
  },
  "yaml-formatter": {
    component: YamlFormatter,
    title: "YAML Formatter Online — Format & Align YAML | ToolVerse",
    description: "Validate, align, and format YAML documents. Support for clean spacing indentation and JSON serialization check.",
    keywords: ["yaml formatter", "yaml validator", "format yaml online", "yaml linter"],
    faq: [
      { q: "Why is indentation critical in YAML?", a: "YAML uses white space and indentation (usually 2 spaces) to structure data hierarchy instead of braces. Incorrect indentation will cause parse errors." }
    ],
    guide: {
      title: "How to format and validate YAML",
      steps: [
        "Paste your YAML document into the formatter.",
        "Check for alignment warnings or parsing errors.",
        "Use formatting adjustments to output valid, pretty YAML."
      ]
    }
  },
  "json-repair": {
    component: JsonRepair,
    title: "JSON Repair Online — Fix Malformed JSON | ToolVerse",
    description: "Automatically repair and convert corrupted or deformed JSON. Fixes missing quotes, curly braces, unquoted keys, and trailing commas instantly.",
    keywords: ["json repair", "json fixer", "fix invalid json online", "json converter"],
    faq: [
      { q: "What types of JSON issues can be repaired?", a: "This tool repairs missing closing brackets/braces, single quotes converted to double quotes, unquoted keys, trailing commas, non-standard JavaScript objects, and unescaped characters." }
    ],
    guide: {
      title: "How to repair corrupted JSON online",
      steps: [
        "Paste your invalid or malformed JSON into the input box.",
        "Click the Repair button to trigger automated lint fixing.",
        "Copy the resulting valid, formatted JSON code."
      ]
    }
  },
  "image-compressor": {
    component: ImageCompressor,
    title: "Image Compressor Online — Compress Images Client-Side | ToolVerse",
    description: "Compress JPG, PNG, and WebP images directly in your browser without uploading to any server. Fast, free, and 100% private.",
    keywords: ["image compressor", "compress image online", "reduce image size", "optimize images"],
    faq: [
      { q: "Are my images uploaded to a server?", a: "No. All image compression runs 100% locally in your browser using the HTML5 Canvas API." },
      { q: "Which format gives the smallest file size?", a: "WebP typically produces the smallest file size with great visual quality, followed by JPEG." }
    ],
    guide: {
      title: "How to compress an image online",
      steps: [
        "Drop or select an image file from your device.",
        "Adjust the quality slider and optionally choose an output format or max width.",
        "Compare the original and compressed sizes, then click Download."
      ]
    }
  },
  "image-editor": {
    component: ImageEditor,
    title: "Image Editor Online — Rotate, Flip, Crop & Resize | ToolVerse",
    description: "Rotate, flip, crop, and resize images in one unified client-side editor. No uploads, 100% private and instant.",
    keywords: ["image editor", "resize image", "crop image", "rotate image", "flip image"],
    faq: [
      { q: "Can I combine crop, resize, rotate, and flip on one image?", a: "Yes. You can switch between the Rotate/Flip, Crop, and Resize tabs on the same uploaded image and download the final combined result." },
      { q: "Are my images uploaded to a server?", a: "No. Everything runs 100% locally in your browser using HTML5 Canvas." }
    ],
    guide: {
      title: "How to edit an image online",
      steps: [
        "Drop or select an image file from your device.",
        "Use the Rotate/Flip, Crop, and Resize tabs to adjust your image.",
        "Choose your preferred output format and click Download Edited Image."
      ]
    }
  },
  "image-converter": {
    component: ImageConverter,
    title: "Image Converter Online — Convert PNG, JPG, WebP | ToolVerse",
    description: "Convert images between PNG, JPEG, and WebP formats instantly in your browser with quality and background fill controls.",
    keywords: ["image converter", "png to jpg", "jpg to webp", "webp to png", "convert image"],
    faq: [
      { q: "What happens to transparency when converting PNG to JPG?", a: "JPEG does not support transparency, so you can choose a background fill color (default white) for transparent areas." },
      { q: "Why convert images to WebP?", a: "WebP offers superior lossless and lossy compression for the web, making pages load faster." }
    ],
    guide: {
      title: "How to convert an image format",
      steps: [
        "Drop or select any PNG, JPG, WebP, GIF, or SVG image.",
        "Select your target format (PNG, JPEG, or WebP) and adjust quality if needed.",
        "Click Download Converted Image to save the result."
      ]
    }
  },
  "blur-image": {
    component: BlurImage,
    title: "Blur Image Online — Add Gaussian Blur to Photos | ToolVerse",
    description: "Add smooth, adjustable Gaussian blur to any image directly in your browser. Ideal for obscuring backgrounds or sensitive details.",
    keywords: ["blur image", "blur photo online", "gaussian blur", "image blur tool"],
    faq: [
      { q: "How strong can I make the blur?", a: "You can adjust the blur radius smoothly from 0px up to 40px." },
      { q: "Is it safe for sensitive photos?", a: "Yes, your photo never leaves your device because blurring happens locally on HTML5 Canvas." }
    ],
    guide: {
      title: "How to blur an image online",
      steps: [
        "Upload the image you want to blur.",
        "Move the Blur Intensity slider or click a quick preset (2px–24px).",
        "Download the blurred image in PNG, JPG, or WebP."
      ]
    }
  },
  "compress-png": {
    component: CompressPng,
    title: "Compress PNG Online — Reduce PNG Size With Transparency | ToolVerse",
    description: "Compress PNG images locally in your browser using color precision optimization and resolution scaling while keeping transparency.",
    keywords: ["compress png", "png compressor", "reduce png size", "optimize png"],
    faq: [
      { q: "Does Compress PNG preserve transparency?", a: "Yes, the alpha channel is preserved intact during compression." },
      { q: "How does PNG compression reduce file size?", a: "Lowering color precision per channel reduces entropy so the PNG deflate encoder compresses pixels much more tightly." }
    ],
    guide: {
      title: "How to compress a PNG image",
      steps: [
        "Drop or select a PNG file.",
        "Adjust Color Precision and optionally Resolution Scale.",
        "Inspect the space saved and click Download Compressed PNG."
      ]
    }
  }
};
