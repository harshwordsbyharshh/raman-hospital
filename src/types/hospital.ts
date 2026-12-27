export type VerificationStatus = "confirmed" | "pending" | "placeholder";

export type DeployEnvironment = "development" | "preview" | "production";

export interface HospitalConfig {
  name: {
    english: string;
    marathi: string;
    verificationStatus: VerificationStatus;
  };
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    pinCode?: string;
    display: string;
    marathiDisplay?: string;
    verificationStatus: VerificationStatus;
  };
  contact: {
    receptionPhoneDisplay: string;
    receptionPhoneE164: string;
    emergencyPhoneDisplay?: string;
    emergencyPhoneE164?: string;
    whatsappDigits: string;
    whatsappDefaultMessage: string;
    email?: string;
    instagramUrl?: string;
    privacyGrievanceContact?: string;
    verificationStatus: VerificationStatus;
  };
  location: {
    googleMapsUrl?: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
    verificationStatus: VerificationStatus;
  };
  operations: {
    openingHours?: string;
    opdTimings?: string;
    establishmentYear?: number;
    emergencyAvailability?: string;
    verificationStatus: VerificationStatus;
  };
}

export interface Doctor {
  id: string;
  name: string;
  qualifications: string;
  designation: string;
  speciality: string;
  registrationNumber?: string;
  isMainDoctor?: boolean;
  image?: string;
  imageStatus: VerificationStatus;
  displayOrder: number;
  verificationStatus: VerificationStatus;
}

export interface Speciality {
  id: string;
  name: string;
  shortDescription: string;
  iconName: string;
  displayOrder: number;
  isShortlisted: boolean;
  verificationStatus: VerificationStatus;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  image?: string;
  imageStatus: VerificationStatus;
  verificationStatus: VerificationStatus;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  siteName: string;
  defaultLanguage: "en";
  deployEnv: DeployEnvironment;
  allowPlaceholders: boolean;
  siteUrl?: string;
  isProductionIndexingEnabled: boolean;
  robotsMetaContent: "index, follow" | "noindex, nofollow";
  defaultOgImagePath?: string;
}
