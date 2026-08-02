import { type AnyToolDefinition, defineMcp } from "@lovable.dev/mcp-js";
import appointmentLinkTool from "./tools/appointment-link";
import hospitalInfoTool from "./tools/hospital-info";
import listDepartmentsTool from "./tools/list-departments";
import listDoctorsTool from "./tools/list-doctors";
import listFacilitiesTool from "./tools/list-facilities";

export default defineMcp({
  name: "rakshitha-health-hub",
  title: "Rakshitha Health Hub",
  version: "0.1.0",
  instructions:
    "Public tools for Rakshitha Hospital, a multi-specialty hospital in Dilsukhnagar, Hyderabad. Use `list_departments` and `list_doctors` to find the right specialty or consultant, `list_facilities` for services, `get_hospital_info` for address and phone numbers, and `create_appointment_link` to produce a prefilled WhatsApp appointment request. No tool books an appointment directly — the hospital confirms over WhatsApp or phone.",
  // defineTool widens outputSchema to `undefined`, which the readonly list type
  // rejects under exactOptionalPropertyTypes; the runtime shape is correct.
  tools: [
    listDepartmentsTool,
    listDoctorsTool,
    listFacilitiesTool,
    hospitalInfoTool,
    appointmentLinkTool,
  ] as unknown as AnyToolDefinition[],
});
