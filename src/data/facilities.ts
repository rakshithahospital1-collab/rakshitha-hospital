export type Facility = {
  name: string;
  description: string;
  icon:
    | "emergency"
    | "diagnostics"
    | "physio"
    | "pharmacy"
    | "ambulance"
    | "bloodbank"
    | "ot"
    | "icu";
  pending?: boolean;
};

/**
 * Confirmed entries come from the client's discovery sheet.
 * Entries marked `pending` are awaiting the client's final facilities list.
 */
export const facilities: Facility[] = [
  {
    name: "24×7 Trauma & Emergency Centre",
    description:
      "An emergency team on duty round the clock for accidents, injuries, chest pain and sudden illness.",
    icon: "emergency",
  },
  {
    name: "Diagnostic Centre",
    description:
      "In-house laboratory, X-ray, ultrasound, ECG and 2D Echo. CT and MRI arranged through partner centres.",
    icon: "diagnostics",
  },
  {
    name: "Physiotherapy & Rehabilitation",
    description:
      "Supervised therapy after surgery, fracture, stroke or long illness to rebuild strength and movement.",
    icon: "physio",
  },
  {
    name: "Operation Theatres",
    description: "Details of theatre count and equipment to be confirmed by the hospital.",
    icon: "ot",
    pending: true,
  },
  {
    name: "Intensive Care",
    description: "ICU / critical care details to be confirmed by the hospital.",
    icon: "icu",
    pending: true,
  },
  {
    name: "Pharmacy",
    description: "Timings and availability to be confirmed by the hospital.",
    icon: "pharmacy",
    pending: true,
  },
  {
    name: "Ambulance Service",
    description: "Coverage and contact number to be confirmed by the hospital.",
    icon: "ambulance",
    pending: true,
  },
  {
    name: "Blood Bank",
    description: "In-house or tie-up arrangement to be confirmed by the hospital.",
    icon: "bloodbank",
    pending: true,
  },
];
