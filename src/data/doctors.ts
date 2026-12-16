import type { Doctor } from "../types/hospital";

/**
 * Five finalized specialist doctors from docs/PRD.md.
 * Dr. Sainath Balaji Revanwar is listed first (main doctor).
 * English spellings, qualifications, designations, and portraits remain pending client verification.
 */
export const doctors: readonly Doctor[] = [
  {
    id: "dr-sainath-balaji-revanwar",
    name: "Dr. Sainath Balaji Revanwar",
    qualifications:
      "MBBS, MS (General Surgery), DNB (General Surgery), DrNB (Genito Urinary Surgery), FMAS (Minimally Invasive Surgery)",
    designation: "Consultant Urologist & Andrologist",
    speciality: "Urology & Andrology",
    registrationNumber: "2015/03/1141",
    isMainDoctor: true,
    image: undefined,
    imageStatus: "placeholder",
    displayOrder: 1,
    verificationStatus: "pending",
  },
  {
    id: "dr-mahesh-deshmukh",
    name: "Dr. Mahesh Deshmukh",
    qualifications: "MBBS, MS Orthopedics, Fellowship in Joint Replacement",
    designation: "Orthopaedics & Joint Replacement",
    speciality: "Orthopaedics & Joint Replacement",
    image: undefined,
    imageStatus: "placeholder",
    displayOrder: 2,
    verificationStatus: "pending",
  },
  {
    id: "dr-pradeep-pawar-patil",
    name: "Dr. Pradeep Pawar (Patil)",
    qualifications: "MBBS, MS (General Surgery), DNB, FIAGES",
    designation: "General & Laparoscopic Surgery",
    speciality: "General & Laparoscopic Surgery",
    image: undefined,
    imageStatus: "placeholder",
    displayOrder: 3,
    verificationStatus: "pending",
  },
  {
    id: "dr-kanchan-venkatesh-harale",
    name: "Dr. Kanchan Venkatesh Harale",
    qualifications: "MBBS, DGO (Mumbai)",
    designation: "Obstetrics, Gynaecology & Infertility",
    speciality: "Obstetrics, Gynaecology & Infertility",
    image: undefined,
    imageStatus: "placeholder",
    displayOrder: 4,
    verificationStatus: "pending",
  },
  {
    id: "dr-shalaka-sainath-revanwar-madurwar",
    name: "Dr. Shalaka Sainath Revanwar (Madurwar)",
    qualifications: "MBBS, DMRE (Mumbai)",
    designation: "Consultant Radiologist",
    speciality: "Radiology & Diagnostic Imaging",
    image: undefined,
    imageStatus: "placeholder",
    displayOrder: 5,
    verificationStatus: "pending",
  },
] as const;
