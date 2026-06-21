import data from "@/data/tools.json";
import type { Tool, ToolCategory } from "@/types";

export const tools = data as Tool[];

export const TOOL_CATEGORIES: ToolCategory[] = [
  "Core",
  "Identity",
  "Commerce",
  "Payments",
  "Development",
];

export function getFeaturedTools(): Tool[] {
  return tools.filter((t) => t.featured);
}
