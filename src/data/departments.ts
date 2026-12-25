/**
 * Department copy is written in plain, warm language as a placeholder.
 * When the client sends their final verbatim descriptions, replace the
 * `description` strings here — nothing else needs to change.
 */
export type Department = {
  slug: string;
  name: string;
  description: string;
  /** Matches Doctor.department for cross-linking. */
  doctorGroup?: string;
  pendingConfirmation?: boolean;
};

export const departments: Department[] = [
  {
    slug: "general-medicine",
    name: "General Medicine",
    description:
      "Your first stop for fevers, infections, blood pressure, diabetes and everyday health worries. Our physicians examine you carefully, explain what is going on in simple words, and refer you onward only when it is genuinely needed.",
    doctorGroup: "General Medicine",
  },
  {
    slug: "general-laparoscopic-surgery",
    name: "General & Laparoscopic Surgery",
    description:
      "Routine and keyhole (laparoscopic) surgery for hernia, gallbladder, appendix, piles and abdominal problems. Your surgeon will explain whether laparoscopic or open surgery suits you, and the risks and recovery time of each.",
    doctorGroup: "General & Laparoscopic Surgery",
  },
  {
    slug: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    description:
      "Care for women through every stage — periods and hormonal concerns, infertility guidance, pregnancy check-ups, safe delivery and after-birth support for mother and baby.",
    doctorGroup: "Obstetrics & Gynaecology",
  },
  {
    slug: "orthopaedics",
    name: "Orthopaedics",
    description:
      "Treatment for fractures, joint pain, back and knee problems, sports injuries and joint replacement. We aim to get you walking and moving comfortably again.",
    doctorGroup: "Orthopaedics",
  },
  {
    slug: "paediatrics",
    name: "Paediatrics",
    description:
      "Gentle, child-friendly care from newborn to teenage years — vaccinations, growth checks, fevers, breathing trouble and nutrition advice for parents.",
    doctorGroup: "Paediatrics",
  },
  {
    slug: "urology",
    name: "Urology",
    description:
      "Help with kidney stones, urinary infections, prostate problems and passing-urine difficulties, including minimally invasive stone and prostate procedures.",
    doctorGroup: "Urology",
  },
  {
    slug: "oncology",
    name: "Oncology – Medical & Surgical",
    description:
      "Cancer diagnosis, surgery and chemotherapy under one roof, with a team that sits down with you and your family to plan treatment step by step.",
    doctorGroup: "Oncology – Medical & Surgical",
  },
  {
    slug: "anaesthesiology",
    name: "Anaesthesiology",
    description:
      "Our anaesthetists assess you before surgery, give anaesthesia during it, manage pain afterwards and care for patients in intensive care.",
  },
  {
    slug: "cardiology",
    name: "Cardiology",
    description:
      "Heart care including ECG, 2D Echo and treadmill testing, plus management of chest pain, blood pressure, heart failure and rhythm problems.",
    doctorGroup: "Cardiology",
  },
  {
    slug: "neurology-neurosurgery",
    name: "Neurology & Neurosurgery",
    description:
      "Care for stroke, fits, severe headaches, spine and nerve conditions — with medical treatment and, when required, brain and spine surgery.",
    doctorGroup: "Neurology & Neurosurgery",
  },
  {
    slug: "nephrology",
    name: "Nephrology",
    description:
      "Kidney care for reduced kidney function, protein in urine, swelling and long-term kidney disease, including dialysis planning and follow-up.",
    doctorGroup: "Nephrology",
  },
  {
    slug: "pulmonology",
    name: "Pulmonology",
    description:
      "Treatment for asthma, COPD, long-standing cough, tuberculosis, sleep-related breathing problems and chest infections.",
    doctorGroup: "Pulmonology",
  },
  {
    slug: "gastroenterology",
    name: "Gastroenterology – Medical & Surgical",
    description:
      "Care for acidity, ulcers, liver disease, jaundice and bowel problems, with endoscopy and surgery available when required.",
    doctorGroup: "Gastroenterology",
  },
  {
    slug: "endocrinology-diabetology",
    name: "Endocrinology & Diabetology",
    description:
      "Focused care for diabetes, thyroid disorders, obesity and hormone imbalance, with practical diet and medicine plans you can actually follow.",
    doctorGroup: "Endocrinology & Diabetology",
  },
  {
    slug: "rheumatology",
    name: "Rheumatology",
    description:
      "Treatment for joint swelling, arthritis, gout and auto-immune conditions that cause long-standing pain and stiffness.",
    doctorGroup: "Rheumatology",
  },
  {
    slug: "psychiatry",
    name: "Psychiatry",
    description:
      "Private, respectful support for stress, sleeplessness, depression, anxiety, addiction and memory concerns. Consultations are private, and what you share is kept confidential except where the law requires otherwise.",
    doctorGroup: "Psychiatry",
  },
  {
    slug: "dermatology",
    name: "Dermatology",
    description:
      "Care for skin, hair and nail concerns — acne, allergies, fungal infections, hair fall and pigmentation, along with minor skin procedures.",
    doctorGroup: "Dermatology",
  },
  {
    slug: "ent",
    name: "ENT",
    description:
      "Treatment for ear pain and hearing loss, sinus and nose blockage, tonsils, throat and voice problems, plus ENT surgery when needed.",
    doctorGroup: "ENT",
  },
  {
    slug: "trauma-emergency",
    name: "Trauma & Emergency Centre",
    description:
      "Open 24 hours, every day, for accidents, injuries, chest pain, breathlessness and other emergencies — with a duty doctor and team in casualty at all hours.",
  },
  {
    slug: "physiotherapy-rehabilitation",
    name: "Physiotherapy & Rehabilitation",
    description:
      "Guided exercise and therapy after surgery, fracture, stroke or long illness, so you regain strength, balance and independence safely.",
  },
  {
    slug: "preventive-health-care",
    name: "Preventive Health Care Centre",
    description:
      "Health check-ups and screening tests, with a doctor's review of your results.",
  },
  {
    slug: "healthy-ageing",
    name: "Healthy Ageing (Geriatric) Centre",
    description:
      "Unhurried care for older adults, covering multiple conditions, medicine review, memory, mobility and fall prevention, with family kept in the loop.",
  },
  {
    slug: "diagnostic-centre",
    name: "Diagnostic Centre",
    description:
      "In-house laboratory, X-ray, ultrasound, ECG and 2D Echo, with CT and MRI arranged through partner centres — so your reports reach your doctor quickly.",
  },
  {
    slug: "vascular-surgery",
    name: "Vascular Surgery",
    description:
      "Treatment for varicose veins, blocked leg arteries, diabetic foot circulation problems and dialysis access procedures.",
    doctorGroup: "Vascular Surgery",
    pendingConfirmation: true,
  },
  {
    slug: "plastic-surgery",
    name: "Plastic Surgery",
    description:
      "Reconstructive surgery after injury, burns or cancer, along with hand surgery, wound cover and selected cosmetic procedures.",
    doctorGroup: "Plastic Surgery",
    pendingConfirmation: true,
  },
];
