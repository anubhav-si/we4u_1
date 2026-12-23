# Product architecture

## Routes
Home, About, Services, Book Assistance, How It Works, Service Areas, Contact, FAQ, Privacy Policy, Terms and Conditions, and Cancellation Policy are available under /en, /hi and /mr. The root serves English. Language links preserve the current route and store the preference locally.

## Components
A shared layout provides navigation, language selection and footer. Home combines a centered hero, a service strip, introduction, service panels, process, audience, coverage, boundaries, FAQ and booking call to action. Shared panels and accordions serve dedicated pages. Booking uses a client form with localized validation.

## Data and integration
Central dictionaries contain all visitor-facing copy. Service and FAQ entries use stable translation keys. Public business details and the Google Form endpoint are configured through environment variables. The enquiry form opens the configured Google Form with mapped prefilled fields when mappings are supplied. The visitor reviews and submits on Google Forms. No enquiry is stored by this site and no booking is confirmed automatically.

## Rendering and discovery
Next.js App Router renders localized routes with static parameters. Metadata, canonical URLs, language alternates, sitemap and robots use the configured site origin. Assets are local where available. Business-owner configuration is required before launch.

## Scope
Non-medical companionship only within the specified Mumbai railway corridors. Legal pages are drafts requiring owner approval. Payment is discussed personally after availability and terms are agreed. No payment processing or administration portal is included.

