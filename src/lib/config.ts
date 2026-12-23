export const business = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, ""),
  formUrl: process.env.NEXT_PUBLIC_GOOGLE_FORM_URL || "",
  fieldMap: process.env.NEXT_PUBLIC_FORM_FIELDS || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || "",
  analyticsId: process.env.NEXT_PUBLIC_ANALYTICS_ID || "",
};
