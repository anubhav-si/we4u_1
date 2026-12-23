export const services = ["walk","errand","social","appointment","company"] as const;
export type Service = typeof services[number];
export const steps = [1,2,3,4,5,6];
export const faqs = [1,2,3,4,5,6,7,8,9,10,11];
export const formFields = ["requester","senior","phone","email","age","service","date","time","duration","pickup","destination","corridor","notes"] as const;
export type FormField = typeof formFields[number];
