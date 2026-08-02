import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { departments } from "@/data/departments";

export default defineTool({
  name: "list_departments",
  title: "List departments",
  description:
    "List the specialty departments at Rakshitha Hospital, with a short description of each. Optionally filter by a search term.",
  inputSchema: {
    search: z
      .string()
      .trim()
      .min(1)
      .optional()
      .describe("Optional case-insensitive term matched against department name and description."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ search }) => {
    const term = search?.toLowerCase();
    const rows = departments
      .filter(
        (d) =>
          !term ||
          d.name.toLowerCase().includes(term) ||
          d.description.toLowerCase().includes(term),
      )
      .map((d) => ({ slug: d.slug, name: d.name, description: d.description }));

    return {
      content: [
        {
          type: "text" as const,
          text: rows.length
            ? rows.map((d) => `${d.name}\n${d.description}`).join("\n\n")
            : "No departments matched that search.",
        },
      ],
      structuredContent: { count: rows.length, departments: rows },
    };
  },
});
