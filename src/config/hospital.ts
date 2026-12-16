import type { HospitalConfig } from "../types/hospital";

/**
 * Centralized hospital configuration.
 * Only verified reception contact (+91 98221 31205) may be published.
 * Unverified fields remain undefined until confirmed by the hospital.
 */
export const hospitalConfig: HospitalConfig = {
  name: {
    english: "Raman Superspeciality Hospital",
    marathi: "रमण सुपरस्पेशालिटी हॉस्पिटल",
    verificationStatus: "confirmed",
  },
  address: {
    street: "Bhargav Layout, New Doctor Line, Bus Stand Road",
    city: "Parbhani",
    state: "Maharashtra",
    country: "India",
    pinCode: "431401",
    display:
      "Bhargav Layout, New Doctor Line, Bus Stand Road, Parbhani, Maharashtra — 431401, India",
    marathiDisplay:
      "भार्गव ले-आउट, न्यू डॉक्टर लाईन, बस स्टँड रोड, परभणी, महाराष्ट्र — ४३१४०१",
    verificationStatus: "confirmed",
  },
  contact: {
    receptionPhoneDisplay: "+91 98221 31205",
    receptionPhoneE164: "+919822131205",
    whatsappDigits: "919822131205",
    whatsappDefaultMessage:
      "Hello, I would like to enquire about a consultation at Raman Superspeciality Hospital. Please share the available timings.",
    email: undefined,
    privacyGrievanceContact: undefined,
    verificationStatus: "confirmed",
  },
  location: {
    googleMapsUrl: undefined,
    coordinates: undefined,
    verificationStatus: "pending",
  },
  operations: {
    openingHours: undefined,
    opdTimings: undefined,
    establishmentYear: undefined,
    emergencyAvailability: undefined,
    verificationStatus: "pending",
  },
} as const;
