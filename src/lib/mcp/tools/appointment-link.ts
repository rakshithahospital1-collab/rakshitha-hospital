import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { site, whatsappLink } from "@/data/site";

export default defineTool({
  name: "create_appointment_link",
  title: "Create appointment WhatsApp link",
  description:
    "Build a prefilled WhatsApp link a patient can open to request an appointment at Rakshitha Hospital. This does not book anything — the hospital confirms over WhatsApp.",
  inputSchema: {
    patientName: z.string().trim().min(1).optional().describe("Patient's name, if known."),
    department: z
      .string()
      .trim()
      .min(1)
      .optional()
      .describe("Department or specialty the patient wants, e.g. 'Cardiology'."),
    doctor: z.string().trim().min(1).optional().describe("Preferred doctor's name, if any."),
    preferredTime: z
      .string()
      .trim()
      .min(1)
      .optional()
      .describe("Preferred day/time in the patient's own words, e.g. 'tomorrow morning'."),
    notes: z.string().trim().min(1).max(400).optional().describe("Any extra detail to include."),
  },
  annotations: { readOnlyHint: true, openWorldHint: false },
  handler: ({ patientName, department, doctor, preferredTime, notes }) => {
    const parts = [
      "Hi, I'd like to book an appointment at Rakshitha Hospital.",
      patientName && `Name: ${patientName}`,
      department && `Department: ${department}`,
      doctor && `Doctor: ${doctor}`,
      preferredTime && `Preferred time: ${preferredTime}`,
      notes && `Notes: ${notes}`,
    ].filter(Boolean) as string[];

    const message = parts.join("\n");
    const url = whatsappLink(message);

    return {
      content: [
        {
          type: "text" as const,
          text: `Open this WhatsApp link to send the request to ${site.name}:\n${url}\n\nMessage:\n${message}`,
        },
      ],
      structuredContent: { url, message, whatsapp: `+${site.whatsappNumber}` },
    };
  },
});
