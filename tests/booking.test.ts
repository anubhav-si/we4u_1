import { describe, it, expect } from "vitest";
import { validateBooking, prefilledFormUrl, type BookingValues } from "../src/lib/booking";
const valid: BookingValues = { requester:"Example",senior:"Senior",phone:"9876543210",email:"example@example.com",age:"70",service:"walk",date:"2030-01-02",time:"10:00",duration:"1",pickup:"Dadar",destination:"",corridor:"central",notes:"",consent:true };
describe("booking validation", () => {
  it("accepts a complete enquiry", () => expect(validateBooking(valid,"2030-01-01")).toEqual({}));
  it("identifies missing and invalid fields", () => {
    const errors = validateBooking({...valid,phone:"abc",email:"bad",date:"2020-01-01",consent:false},"2030-01-01");
    expect(Object.keys(errors)).toEqual(expect.arrayContaining(["phone","email","date","consent"]));
  });
  it("does not create a handoff without a valid configuration", () => {
    expect(prefilledFormUrl("","",valid)).toBeNull();
    expect(prefilledFormUrl("https://docs.google.com/forms/d/e/example/viewform","{}",valid)).toBeNull();
  });
  it("maps populated fields into a Google Forms prefill URL", () => {
    const mapping = Object.fromEntries(Object.keys(valid).filter(k=>k!=="consent").map((k,i)=>[k,"entry."+i]));
    const result = prefilledFormUrl("https://docs.google.com/forms/d/e/example/viewform",JSON.stringify(mapping),valid);
    expect(new URL(result!).searchParams.get("entry.0")).toBe("Example");
  });
});
