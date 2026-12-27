import type { Speciality } from "../types/hospital";

/**
 * Preliminary medical speciality categories from docs/PRD.md.
 * Detailed treatments and clinical capabilities are pending hospital verification.
 */
export const specialities: readonly Speciality[] = [
  {
    id: "urology-andrology",
    name: "Urology & Andrology",
    shortDescription:
      "Specialist urology and andrology consultations in Parbhani for evaluating conditions affecting the kidneys, urinary tract, bladder, and male reproductive health.",
    iconName: "stethoscope",
    displayOrder: 1,
    isShortlisted: true,
    verificationStatus: "confirmed",
  },
  {
    id: "orthopaedics-joint-replacement",
    name: "Orthopaedics & Joint Replacement",
    shortDescription:
      "Orthopaedic consultations in Parbhani for bone, joint, and musculoskeletal conditions, including evaluation for joint-related concerns and joint replacement guidance.",
    iconName: "bone",
    displayOrder: 2,
    isShortlisted: true,
    verificationStatus: "confirmed",
  },
  {
    id: "general-laparoscopic-surgery",
    name: "General & Laparoscopic Surgery",
    shortDescription:
      "General and laparoscopic surgical consultations in Parbhani for evaluating surgical conditions and discussing minimally invasive care options.",
    iconName: "activity",
    displayOrder: 3,
    isShortlisted: true,
    verificationStatus: "confirmed",
  },
  {
    id: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    shortDescription:
      "Obstetrics and gynaecology consultations in Parbhani for women's health, pregnancy-related care, and gynaecological concerns.",
    iconName: "heart-pulse",
    displayOrder: 4,
    isShortlisted: true,
    verificationStatus: "confirmed",
  },
  {
    id: "infertility-care",
    name: "Infertility Care",
    shortDescription:
      "Infertility care consultations in Parbhani for individuals and couples seeking reproductive health evaluation and guidance.",
    iconName: "users",
    displayOrder: 5,
    isShortlisted: true,
    verificationStatus: "confirmed",
  },
  {
    id: "radiology-diagnostic-imaging",
    name: "Radiology & Diagnostic Imaging",
    shortDescription:
      "Radiology and diagnostic imaging support in Parbhani to assist clinical evaluation and specialist decision-making.",
    iconName: "scan-line",
    displayOrder: 6,
    isShortlisted: true,
    verificationStatus: "confirmed",
  },
] as const;
