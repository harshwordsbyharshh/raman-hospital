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
      "Specialist consultations and clinical evaluation for urological and andrological conditions.",
    iconName: "stethoscope",
    displayOrder: 1,
    isShortlisted: true,
    verificationStatus: "pending",
  },
  {
    id: "orthopaedics-joint-replacement",
    name: "Orthopaedics & Joint Replacement",
    shortDescription:
      "Specialist consultations for bone, joint, and musculoskeletal care.",
    iconName: "bone",
    displayOrder: 2,
    isShortlisted: true,
    verificationStatus: "pending",
  },
  {
    id: "general-laparoscopic-surgery",
    name: "General & Laparoscopic Surgery",
    shortDescription:
      "Specialist surgical consultations and evaluation for minimally invasive and general surgical care.",
    iconName: "activity",
    displayOrder: 3,
    isShortlisted: true,
    verificationStatus: "pending",
  },
  {
    id: "obstetrics-gynaecology",
    name: "Obstetrics & Gynaecology",
    shortDescription:
      "Specialist consultations for women's health, obstetrics, and gynaecological care.",
    iconName: "heart-pulse",
    displayOrder: 4,
    isShortlisted: true,
    verificationStatus: "pending",
  },
  {
    id: "infertility-care",
    name: "Infertility Care",
    shortDescription:
      "Specialist consultations for fertility evaluation and reproductive health guidance.",
    iconName: "users",
    displayOrder: 5,
    isShortlisted: true,
    verificationStatus: "pending",
  },
  {
    id: "radiology-diagnostic-imaging",
    name: "Radiology & Diagnostic Imaging",
    shortDescription:
      "Radiology consultations and diagnostic imaging evaluation.",
    iconName: "scan-line",
    displayOrder: 6,
    isShortlisted: true,
    verificationStatus: "pending",
  },
] as const;
