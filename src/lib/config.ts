export const business = {
  name: "We4U",
  phone: "+91 8600884839",
  phoneUrl: "tel:+918600884839",
  whatsapp: "+918600884839",
  whatsappUrl: "https://wa.me/918600884839",
  email: "we4u.admin@gmail.com",
  emailUrl: "mailto:we4u.admin@gmail.com",
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdDGwhEJmbNOjxauq6XyxqUT-S-gY6Vu55iprNP81M5AvIKFQ/viewform",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, ""),
  fieldMap: process.env.NEXT_PUBLIC_FORM_FIELDS || "",
  hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS || "",
  analyticsId: process.env.NEXT_PUBLIC_ANALYTICS_ID || "",
};
