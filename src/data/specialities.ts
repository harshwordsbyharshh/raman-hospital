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
      "Consultation and evaluation for conditions affecting the urinary system and male reproductive health.",
    iconName: "stethoscope",
    displayOrder: 1,
    isShortlisted: true,
    verificationStatus: "pending",
  },
  {
    id: "orthopaedics-joint-replacement",
    name: "Orthopaedics & Joint Replacement",
    shortDescription:
      "Consultations for bone, joint and musculoskeletal conditions, including joint-related concerns.",
    iconName: "bone",
    displayOrder: 2,
    isShortlisted: true,
    verificationStatus: "pending",
  },
  {
    id: "general-laparoscopic-surgery",
    name: "General & Laparoscopic Surgery",
    shortDescription:
      "Surgical consultations and evaluation for general surgical conditions and minimally invasive procedures.",
    iconName: "activity",
    displayOrder: 3,
    isShortlisted: true,
    verificationStatus: "pending",
  },
  {
    id: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    shortDescription:
      "Consultations for women's health, pregnancy-related care and gynaecological concerns.",
    iconName: "heart-pulse",
    displayOrder: 4,
    isShortlisted: true,
    verificationStatus: "pending",
  },
  {
    id: "infertility-care",
    name: "Infertility Care",
    shortDescription:
      "Fertility consultations and evaluation for individuals and couples seeking reproductive health guidance.",
    iconName: "users",
    displayOrder: 5,
    isShortlisted: true,
    verificationStatus: "pending",
  },
  {
    id: "radiology-diagnostic-imaging",
    name: "Radiology & Diagnostic Imaging",
    shortDescription:
      "Diagnostic imaging services to support medical evaluation and clinical decision-making.",
    iconName: "scan-line",
    displayOrder: 6,
    isShortlisted: true,
    verificationStatus: "pending",
  },
] as const;
