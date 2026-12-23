# we4u

A multilingual Next.js website for non-medical senior companionship in the Mumbai Metropolitan Region.

## Run locally
Install Node.js 20.9 or newer and npm. From this directory run `npm install`, copy `.env.example` to `.env.local`, then run `npm run dev`. Open http://localhost:3000. Run `npm run typecheck`, `npm test` and `npm run build` to check the project. Start the production build with `npm start`.

## Configuration
Set the following public values before building. They are included in the site output, so use only public business information.

- `NEXT_PUBLIC_SITE_URL` is the HTTPS origin, for example your real production domain without a trailing slash. Canonicals and the sitemap require this value.
- `NEXT_PUBLIC_GOOGLE_FORM_URL` is the full Google Forms responder URL ending in /viewform.
- `NEXT_PUBLIC_FORM_FIELDS` is a JSON object mapping each field key to its Google Forms entry identifier. Obtain the identifiers from the form’s prefilled-link feature. Keys are requester, senior, phone, email, age, service, date, time, duration, pickup, destination, corridor and notes. For example, use `{"requester":"entry.123456","senior":"entry.234567"}` as the shape, and supply real identifiers for every populated field.
- Configure the Google Form with matching fields and compatible answer options. Service and corridor values are sent as the selected language’s display labels. Ensure the form accepts these values, or customize the mapping in the booking integration. Date and time fields should accept ISO date and 24-hour time strings. Enable response notifications in Google Forms.
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP` (international number including country code), and `NEXT_PUBLIC_BUSINESS_HOURS` provide public contact details. Unconfigured details show a neutral availability message.
- `NEXT_PUBLIC_ANALYTICS_ID` is reserved for a future owner-approved analytics integration. No analytics script is loaded.

The enquiry page validates locally and opens the configured Google Form with prefilled answers for review and submission. It does not store enquiries or confirm bookings. Prefilled answers appear in the Google Forms URL, so review the privacy implications before launch. A missing or incomplete mapping displays an error. Test with a real form and notification recipient before launch.

## Routes and languages
The root defaults to English. Pages are available at /about, /services, /book-assistance, /how-it-works, /service-areas, /contact, /faq and the three legal routes. Every route also has /en, /hi and /mr variants. The language selector remembers the preference in localStorage and the root redirects to a saved non-English language. Explicit language URLs take precedence.

## Testing
Run `npm test` for route, translation and booking unit tests. Install browser binaries with `npx playwright install chromium`, then run `npm run test:e2e`. The browser suite covers routes, mobile navigation, language persistence, form validation, FAQ and the requested viewport widths. Check real Google Forms submission and notification delivery manually with owner-approved test data. Audit the deployed site with Lighthouse and a screen reader.

## Deployment
Import this directory into Vercel or another Next.js-compatible host. Set the environment values in the host’s production configuration, run the production build, and deploy with HTTPS. Configure the custom domain using the host’s DNS instructions. Rebuild after changing public environment values. Next.js serves optimized image variants and caches static assets. Verify canonical URLs and sitemap after setting the domain. Keep the previous deployment available for rollback. Choose an error-monitoring and analytics provider with the business owner before enabling either.

## Content and launch review
Legal pages are clearly marked drafts. The owner must approve privacy, service terms and cancellation/refund policies, configure the Google Form and contact details, and confirm service availability and the agreed advance process. Review translations with native speakers. No payment collection, booking management, provider portal or custom database is included.

## Photography
Photos are illustrative and do not depict actual we4u customers or companions. Source photos are available under the [Pexels license](https://www.pexels.com/license/).

- [Ekam Juneja, elderly couple](https://www.pexels.com/photo/portrait-of-elderly-couple-in-traditional-clothing-19811308/) — hero.
- [Kushagra Sahu, park walk](https://www.pexels.com/photo/elderly-couple-in-park-15893244/).
- [Ruturaj Raut, companionship](https://www.pexels.com/photo/elderly-couple-in-park-17289959/).
- [Albin Biju, family moment](https://www.pexels.com/photo/grandmother-and-granddaughter-sitting-together-9366087/).
- [Albin Biju, senior portrait](https://www.pexels.com/photo/smiling-elderly-woman-10409585/).

Images are displayed with responsive cropping. Confirm any additional permissions needed for your intended advertising use.

## Verification status
See the final project handoff for the checks actually executed. Business configuration, real form delivery, native-language review and legal approval remain launch requirements.

# we4u_1
