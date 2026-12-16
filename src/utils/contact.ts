import { hospitalConfig } from "../config/hospital";

/**
 * Builds the centralized WhatsApp consultation URL using only a generic
 * administrative enquiry message (never patient PII or medical conditions).
 */
export function getWhatsAppConsultationUrl(
  message: string = hospitalConfig.contact.whatsappDefaultMessage,
): string {
  const digits = hospitalConfig.contact.whatsappDigits.replace(/\D/g, "");
  if (!digits) {
    throw new Error("WhatsApp reception number is not configured.");
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds the centralized click-to-call href for hospital reception.
 */
export function getTelHref(): string {
  return `tel:${hospitalConfig.contact.receptionPhoneE164}`;
}

/**
 * Returns the Google Maps directions URL only when confirmed.
 */
export function getGoogleMapsDirectionsUrl(): string | undefined {
  if (
    hospitalConfig.location.verificationStatus === "confirmed" &&
    hospitalConfig.location.googleMapsUrl
  ) {
    return hospitalConfig.location.googleMapsUrl;
  }

  return undefined;
}
