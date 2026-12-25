import { defineTool } from "@lovable.dev/mcp-js";
import { site } from "@/data/site";
import { departments } from "@/data/departments";
import { doctors } from "@/data/doctors";

export default defineTool({
  name: "get_hospital_info",
  title: "Get hospital info",
  description:
    "Get Rakshitha Hospital's address, phone numbers, email, emergency line and directions link.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const info = {
      name: site.name,
      tagline: site.tagline,
      established: site.established,
      address: site.addressOneLine,
      phones: Object.values(site.phones).map((p) => ({ label: p.label, number: p.display })),
      email: site.email,
      whatsapp: `+${site.whatsappNumber}`,
      departments: departments.length,
      doctors: doctors.length,
      directions: `https://www.google.com/maps/dir/?api=1&destination=${site.mapsQuery}`,
    };

    return {
      content: [{ type: "text" as const, text: JSON.stringify(info, null, 2) }],
      structuredContent: info,
    };
  },
});
