# THEERVON website redesign

## Direction
- Hybrid visual system: premium corporate clarity with a restrained futuristic technology character.
- Audience: Indian and international businesses.
- Brand identity: THEERVON wordmark with the existing otter mascot.
- Core message: Ideas into Digital Reality.

## What changed
- Rebuilt the homepage around a clearer business proposition, stronger calls to action and a more structured service overview.
- Introduced a light/dark section rhythm to balance credibility and technology-forward styling.
- Reworked navigation and footer to match the new visual system and improve mobile usability.
- Updated global design tokens, typography hierarchy, buttons, fields and focus styling.
- Updated site metadata to reflect the broader software development and digital solutions positioning.
- Preserved existing routes, data, enquiry flow and project detail pages.

## Before publishing
1. Verify the public email address and WhatsApp number in environment variables. Current fallbacks in `src/lib/data.ts` are placeholders and must not be used for production contact.
2. Verify all portfolio descriptions, project statuses, technology stacks and client permissions.
3. Add approved real project screenshots where available.
4. Confirm business address wording and legal identity before publishing.
5. Configure `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP` and analytics environment variables.
6. Run `npm ci` and `npm run build` in an environment with package registry access, then test all forms and routes.
