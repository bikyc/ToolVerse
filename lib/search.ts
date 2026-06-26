import { ALL_TOOLS } from "../constants/tools";
import { Tool } from "../types/tool";

export function searchTools(query: string, categorySlug?: string): Tool[] {
  const q = query.trim().toLowerCase();
  
  let tools = ALL_TOOLS;
  if (categorySlug) {
    tools = tools.filter(t => t.category === categorySlug);
  }
  
  if (!q) {
    return tools.slice(0, 8);
  }
  
  return tools.filter(tool =>
    tool.name.toLowerCase().includes(q) ||
    tool.description.toLowerCase().includes(q) ||
    tool.tags.some(tag => tag.toLowerCase().includes(q))
  ).slice(0, 8);
}
