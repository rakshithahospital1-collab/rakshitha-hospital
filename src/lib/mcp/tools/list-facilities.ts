import { defineTool } from "@lovable.dev/mcp-js";
import { facilities } from "@/data/facilities";

export default defineTool({
  name: "list_facilities",
  title: "List facilities",
  description:
    "List the facilities and support services available at Rakshitha Hospital, such as emergency care, diagnostics and pharmacy.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const rows = facilities.map((f) => ({
      name: f.name,
      description: f.description,
      confirmed: !f.pending,
    }));

    return {
      content: [
        {
          type: "text" as const,
          text: rows
            .map((f) => `${f.name}${f.confirmed ? "" : " (to be confirmed)"}\n${f.description}`)
            .join("\n\n"),
        },
      ],
      structuredContent: { count: rows.length, facilities: rows },
    };
  },
});
