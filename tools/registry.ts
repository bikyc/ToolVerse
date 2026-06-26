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
  }
};
