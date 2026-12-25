import { doctorPhotos } from "@/data/doctor-photos";

export type Doctor = {
  name: string;
  qualification: string;
  department: string;
  /** Add a photo import path here once the client's headshots arrive. */
  photo?: string;
  /** Registration council and number (NMC guidelines, Expl. IV to cl. 3.2), e.g. "Telangana State Medical Council, No. 12345". */
  registration?: string;
  /** OP days and hours, e.g. "Mon–Sat, 10 AM – 2 PM". */
  opTimings?: string;
};

const allDoctors: Doctor[] = [
  { name: "Dr. Gautam Gorityala", qualification: "MBBS, DNB", department: "General Medicine" },
  { name: "Dr. G. Aravind", qualification: "MBBS, DNB", department: "General Medicine" },

  { name: "Dr. Shashi Kiran", qualification: "MBBS, MS", department: "General & Laparoscopic Surgery" },
  { name: "Dr. Mahender", qualification: "MBBS, MS", department: "General & Laparoscopic Surgery" },
  { name: "Dr. P. Mallikarjun", qualification: "MBBS, MS", department: "General & Laparoscopic Surgery" },
  { name: "Dr. C. Prathyusha", qualification: "MS", department: "General & Laparoscopic Surgery" },

  { name: "Dr. K. R. Venu Gopal Reddy", qualification: "MD, DM", department: "Gastroenterology" },

  { name: "Dr. I. Anupama", qualification: "MBBS, MS", department: "Obstetrics & Gynaecology" },
  { name: "Dr. B. Bhagya Laxmi", qualification: "MBBS, DGO", department: "Obstetrics & Gynaecology" },
  { name: "Dr. Himabindu", qualification: "MS", department: "Obstetrics & Gynaecology" },
  { name: "Dr. Tejaswini V", qualification: "MBBS, DGO", department: "Obstetrics & Gynaecology" },

  { name: "Dr. Srinivas Reddy", qualification: "MD, DM", department: "Cardiology" },
  { name: "Dr. Mallindra Swamy", qualification: "MBBS, MD, DM", department: "Cardiology" },

  { name: "Dr. Rajashekar Reddy", qualification: "MBBS, MS", department: "ENT" },

  { name: "Dr. Sunil P", qualification: "MBBS, MS", department: "Orthopaedics" },
  { name: "Dr. Srinivas Bodla", qualification: "MBBS, D.Ortho", department: "Orthopaedics" },
  { name: "Dr. Vamshidhar Reddy J", qualification: "MBBS, DNB", department: "Orthopaedics" },

  { name: "Dr. Vikas", qualification: "MBBS, DDVL", department: "Dermatology" },

  { name: "Dr. S. Rakesh Roshan", qualification: "MD", department: "Pulmonology" },

  { name: "Dr. Nazna", qualification: "MD, DM", department: "Nephrology" },

  { name: "Dr. Harikumar Rava", qualification: "MBBS, DPM", department: "Psychiatry" },
  { name: "Dr. Ravindra Edam", qualification: "MBBS, MD", department: "Psychiatry" },

  { name: "Dr. Jayavardhan", qualification: "MBBS, MS, MCh", department: "Neurology & Neurosurgery" },
  { name: "Dr. Prashanta Chihnara", qualification: "MBBS, MCh, MS", department: "Neurology & Neurosurgery" },
  { name: "Dr. Gauri Shankar J", qualification: "MBBS, MS, MCh", department: "Neurology & Neurosurgery" },

  { name: "Dr. A. Ranjeeth Kumar", qualification: "MS, MCh", department: "Vascular Surgery" },

  { name: "Dr. A. Suboon Shakeoose", qualification: "MBBS, MD, DNB", department: "Oncology – Medical & Surgical" },
  { name: "Dr. K. Girish Kumar", qualification: "MS, DNB, MCh", department: "Oncology – Medical & Surgical" },
  { name: "Dr. Ravinder Reddy", qualification: "MS, DNB", department: "Oncology – Medical & Surgical" },

  { name: "Dr. Praneeth Reddy", qualification: "MBBS, DCH", department: "Paediatrics" },
  { name: "Dr. K. Srikanth", qualification: "MBBS, DCH", department: "Paediatrics" },
  { name: "Dr. K. Srinivas", qualification: "MBBS, DCH", department: "Paediatrics" },

  { name: "Dr. R. K. Prasad", qualification: "MS, MCh", department: "Urology" },

  { name: "Dr. Vamshi Srirangam", qualification: "MD, DM", department: "Endocrinology & Diabetology" },

  { name: "Dr. K. V. Anil Kumar", qualification: "MD, DNB, Rheumatology", department: "Rheumatology" },

  { name: "Dr. G. Praveen Harish", qualification: "MBBS, MS, MCh", department: "Plastic Surgery" },
  { name: "Dr. Krishna Chaitanya", qualification: "MS, MCh", department: "Plastic Surgery" },
];

/** Only doctors whose headshots the hospital has shared are listed on the site. */
export const doctors: Doctor[] = allDoctors.filter((d) => Boolean(doctorPhotos[d.name]));

export const doctorDepartments = Array.from(new Set(doctors.map((d) => d.department))).sort();
