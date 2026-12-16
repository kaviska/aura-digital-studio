// Single source of truth for public contact details.
export const CONTACT_EMAIL = "Info@oolingroup.com";

// Sri Lankan mobile 077 191 8704 in international format.
export const CONTACT_PHONE_DISPLAY = "+94 77 191 8704";
export const CONTACT_PHONE_TEL = "+94771918704";

const WHATSAPP_NUMBER = "94771918704";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi OOLLN! I'd like to discuss a project.",
)}`;

export type ContactMessageStatus = "new" | "read";

export type AdminContactMessage = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: ContactMessageStatus;
  createdAt: string;
};
