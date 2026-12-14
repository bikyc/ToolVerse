import { Tool } from "../types/tool";

export const ALL_TOOLS: Tool[] = [
  {
    slug: "json-formatter",
    name: "JSON Formatter",
    description: "Format, beautify, and validate JSON data instantly with syntax highlighting.",
    category: "developer",
    tags: ["json", "formatter", "beautifier", "pretty print", "validator", "developer"],
    icon: "Code2",
    isPopular: true,
    isFeatured: true,
    relatedTools: ["base64-encoder", "base64-decoder", "uuid-generator"]
  },
  {
    slug: "base64-encoder",
    name: "Base64 Encoder",
    description: "Encode text strings into secure Base64 format online.",
    category: "developer",
    tags: ["base64", "encoder", "encode text", "binary", "developer"],
    icon: "Binary",
    isPopular: false,
    relatedTools: ["base64-decoder", "json-formatter", "url-encoder"]
  },
  {
    slug: "base64-decoder",
    name: "Base64 Decoder",
    description: "Decode Base64 formatted strings back to plain human-readable text.",
    category: "developer",
    tags: ["base64", "decoder", "decode text", "binary", "developer"],
    icon: "FileCode",
    isPopular: false,
    relatedTools: ["base64-encoder", "json-formatter", "url-decoder"]
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    description: "Generate single or batch RFC 4122-compliant UUID v4 identifiers instantly.",
    category: "developer",
    tags: ["uuid", "guid", "generator", "random id", "developer", "uuid v4"],
    icon: "Hash",
    isPopular: true,
    isFeatured: true,
    relatedTools: ["password-generator", "hash-generator", "json-formatter"]
  },
  {
    slug: "password-generator",
    name: "Password Generator",
    description: "Generate highly secure, customizable random passwords to protect your accounts.",
    category: "developer",
    tags: ["password", "generator", "random password", "secure", "credentials", "developer"],
    icon: "Key",
    isPopular: true,
    isFeatured: true,
    relatedTools: ["uuid-generator", "hash-generator", "base64-encoder"]
  },
  {
    slug: "url-encoder",
    name: "URL Encoder",
    description: "Encode special characters in a string to create URL-safe percent-encoded strings.",
    category: "developer",
    tags: ["url", "encoder", "percent encode", "uri", "developer"],
    icon: "Link2",
    isPopular: false,
    relatedTools: ["url-decoder", "base64-encoder", "json-formatter"]
  },
  {
    slug: "url-decoder",
    name: "URL Decoder",
    description: "Decode percent-encoded URL parameters back to standard text strings.",
    category: "developer",
    tags: ["url", "decoder", "percent decode", "uri", "developer"],
    icon: "Link2Off",
    isPopular: false,
    relatedTools: ["url-encoder", "base64-decoder", "json-formatter"]
  },
  {
    slug: "hash-generator",
    name: "Hash Generator",
    description: "Generate secure cryptographic hashes including MD5, SHA-1, and SHA-256 for any input text.",
    category: "developer",
    tags: ["hash", "md5", "sha256", "sha1", "cryptography", "checksum", "developer"],
    icon: "Fingerprint",
    isPopular: true,
    relatedTools: ["uuid-generator", "password-generator", "base64-encoder"]
  },
  {
    slug: "markdown-preview",
    name: "Markdown Preview",
    description: "Write markdown text and preview the formatted HTML rendering live with styling.",
    category: "developer",
    tags: ["markdown", "preview", "md", "render", "editor", "developer"],
    icon: "Eye",
    isNew: true,
    relatedTools: ["json-formatter", "base64-encoder"]
  },
  {
    slug: "timestamp-converter",
    name: "Timestamp Converter",
    description: "Convert Unix epoch timestamps to human-readable date/time formats and vice-versa.",
    category: "developer",
    tags: ["timestamp", "epoch", "date converter", "unix timestamp", "time", "developer"],
    icon: "Clock",
    isPopular: true,
    isNew: true,
    relatedTools: ["json-formatter", "uuid-generator"]
  },
  {
    slug: "json-validator",
    name: "JSON Validator",
    description: "Validate JSON syntax, identify errors with line numbers, and verify standard compliance.",
    category: "developer",
    tags: ["json", "validator", "linter", "syntax check", "developer"],
    icon: "ShieldAlert",
    isNew: true,
    relatedTools: ["json-formatter", "json-repair"]
  },
  {
    slug: "jwt-decoder",
    name: "JWT Decoder",
    description: "Decode JSON Web Tokens (JWT) headers and payloads instantly client-side.",
    category: "developer",
    tags: ["jwt", "decoder", "token", "auth", "developer"],
    icon: "KeyRound",
    isNew: true,
    relatedTools: ["base64-decoder", "json-formatter"]
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    description: "Test regular expressions in real-time with full match highlighting and groups.",
    category: "developer",
    tags: ["regex", "regexp", "regular expression", "tester", "pattern", "developer"],
    icon: "Binary",
    isNew: true,
    relatedTools: ["json-formatter", "uuid-generator"]
  },
  {
    slug: "color-picker",
    name: "Color Picker",
    description: "Select, adjust, and convert colors between HEX, RGB, HSL, and CMYK formats.",
    category: "developer",
    tags: ["color", "picker", "hex", "rgb", "hsl", "cmyk", "palette", "developer"],
    icon: "Palette",
    isNew: true,
    relatedTools: ["url-encoder"]
  },
  {
    slug: "sql-formatter",
    name: "SQL Formatter",
    description: "Beautify, indent, and format SQL queries with customizable casing options.",
    category: "developer",
    tags: ["sql", "formatter", "query", "beautifier", "developer"],
    icon: "Database",
    isNew: true,
    relatedTools: ["json-formatter", "xml-formatter"]
  },
  {
    slug: "xml-formatter",
    name: "XML Formatter",
    description: "Format, beautify, and minify XML markup with proper tag indentation.",
    category: "developer",
    tags: ["xml", "formatter", "beautifier", "pretty print", "developer"],
    icon: "FileCode2",
    isNew: true,
    relatedTools: ["json-formatter", "sql-formatter", "yaml-formatter"]
  },
  {
    slug: "yaml-formatter",
    name: "YAML Formatter",
    description: "Format, validate, and convert YAML documents to standard formats.",
    category: "developer",
    tags: ["yaml", "formatter", "linter", "json to yaml", "developer"],
    icon: "FileJson2",
    isNew: true,
    relatedTools: ["json-formatter", "xml-formatter"]
  },
  {
    slug: "json-repair",
    name: "JSON Repair",
    description: "Automatically repair and convert corrupted or malformed JSON into valid JSON.",
    category: "developer",
    tags: ["json", "repair", "fix", "convert", "json fixer", "developer"],
    icon: "Wrench",
    isNew: true,
    isPopular: true,
    relatedTools: ["json-formatter", "json-validator"]
  },
  {
    slug: "image-compressor",
    name: "Image Compressor",
    description: "Compress JPG, PNG, and WebP images client-side to reduce file size without losing visual quality.",
    category: "image",
    tags: ["image", "compress", "compressor", "compress jpg", "reduce size", "optimize", "webp", "jpg"],
    icon: "Minimize2",
    isPopular: true,
    isNew: true,
    relatedTools: ["compress-png", "image-editor", "image-converter"]
  },
  {
    slug: "image-editor",
    name: "Image Editor",
    description: "Rotate, flip, crop, and resize images all in one place directly in your browser.",
    category: "image",
    tags: ["image", "editor", "resize", "crop", "rotate", "flip", "mirror", "transform"],
    icon: "Sliders",
    isPopular: true,
    isNew: true,
    relatedTools: ["image-compressor", "image-converter", "blur-image"]
  },
  {
    slug: "image-converter",
    name: "Image Converter",
    description: "Convert images between PNG, JPG, and WebP formats instantly with quality and background controls.",
    category: "image",
    tags: ["image", "convert", "converter", "png to jpg", "jpg to webp", "format"],
    icon: "RefreshCw",
    isPopular: true,
    isNew: true,
    relatedTools: ["image-compressor", "compress-png", "image-editor"]
  },
  {
    slug: "blur-image",
    name: "Blur Image",
    description: "Apply smooth adjustable Gaussian blur to any image locally in your browser.",
    category: "image",
    tags: ["image", "blur", "gaussian blur", "censor", "privacy", "filter"],
    icon: "Droplets",
    isNew: true,
    relatedTools: ["image-editor", "image-compressor", "image-converter"]
  },
  {
    slug: "compress-png",
    name: "Compress PNG",
    description: "Reduce PNG file size using color quantization and scaling while preserving transparency.",
    category: "image",
    tags: ["png", "compress png", "optimize png", "transparent", "image"],
    icon: "FileImage",
    isNew: true,
    relatedTools: ["image-compressor", "image-converter", "image-editor"]
  }
];
