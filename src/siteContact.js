export const BUSINESS_NAME = "Dezora Technologies";
export const BUSINESS_EMAIL = "info@dezoratechnologies.com";
export const BUSINESS_PHONE_E164 = "917837878383";
export const BUSINESS_PHONE_DISPLAY = "+91 78378 78383";
export const BUSINESS_PHONE_TEL = "tel:+917837878383";
export const BUSINESS_STREET = "South Avenue, Street No. 5";
export const BUSINESS_LOCALITY = "Abohar";
export const BUSINESS_REGION = "Punjab";
export const BUSINESS_POSTAL_CODE = "152116";
export const BUSINESS_COUNTRY = "IN";
export const BUSINESS_ADDRESS_DISPLAY = "South Avenue, Street No. 5, Abohar, Punjab - 152116";
export const BUSINESS_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=South+Avenue,+Street+No.+5,+Abohar,+Punjab+152116";
export const BUSINESS_HOURS_DISPLAY = "Monday – Saturday";
export const BUSINESS_SOCIAL = {
  instagram: "https://www.instagram.com/dezoratechnologies",
  linkedin: "https://www.linkedin.com/company/dezoratechnologies",
  facebook: "https://www.facebook.com/dezoratechnologies",
};

const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Dezora Technologies, I would like to know more about your services.";

export function whatsAppLink(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${BUSINESS_PHONE_E164}?text=${encodeURIComponent(message)}`;
}
