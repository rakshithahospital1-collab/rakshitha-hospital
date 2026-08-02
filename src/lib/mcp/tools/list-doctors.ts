import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { doctors } from "@/data/doctors";

export default defineTool({
  name: "list_doctors",
  title: "List doctors",
  description:
    "List the consulting doctors at Rakshitha Hospital with their qualifications and department. Optionally filter by department or by name.",
  inputSchema: {
    department: z
      .string()
      .trim()
      .min(1)
      .optional()
      .describe("Department name to filter by, e.g. 'Cardiology'. Partial matches allowed."),
    name: z.string().trim().min(1).optional().describe("Partial doctor name to search for."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ department, name }) => {
    const dept = department?.toLowerCase();
    const who = name?.toLowerCase();
    const rows = doctors.filter(
      (d) =>
        (!dept || d.department.toLowerCase().includes(dept)) &&
        (!who || d.name.toLowerCase().includes(who)),
    );

    return {
      content: [
        {
          type: "text" as const,
          text: rows.length
            ? rows.map((d) => `${d.name} — ${d.qualification} (${d.department})`).join("\n")
            : "No doctors matched that filter.",
        },
      ],
      structuredContent: { count: rows.length, doctors: rows },
    };
  },
});
