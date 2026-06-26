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
  }
];
