export const BUSINESS_EMAIL = "info@dezoratechnologies.com";
export const BUSINESS_PHONE_E164 = "917837878383";
export const BUSINESS_PHONE_DISPLAY = "+91 78378 78383";
export const BUSINESS_PHONE_TEL = "tel:+917837878383";

const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Dezora Technologies, I would like to know more about your services.";

export function whatsAppLink(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${BUSINESS_PHONE_E164}?text=${encodeURIComponent(message)}`;
}
