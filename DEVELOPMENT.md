# Tutoring

Work on `development` and review the temporary VM preview with Krish before merging into `main`. Use the KrishPAdmin account for commits and pushes. Preserve the domain in `CNAME`.

## Site structure

- `index.html` contains the page content, desktop links, mobile menu, social sidebar and footer. The scrollbar picker uses the section links in the mobile menu.
- `css/base.css` and `css/navigation.css` follow the portfolio’s Manrope typography, neon green accents, geometric background and LimeK watermark. Keep the common styles and links aligned across the five companion sites.
- Page styles live in `css/notes.css`, `css/tutoring.css`. Navigation and scroll behavior live in `js/navigation.js`.
- The site runs independently on GitHub Pages. No build step is required. Serve over HTTP for JavaScript modules.

## Review

Confirm all four rates. The previous Tidio widget URL returned HTTP 404. It is omitted pending a working configuration. Discord, email and the contact form are available. Keep the course search in `js/notes.js` aligned with Notes. PDF links use the Notes domain because the files live there.

Check mobile and desktop widths, navigation, keyboard focus, social links and the back-to-top control. Keep preview addresses out of committed files. Production links use the sites’ custom domains.

## Domain check

The custom domain is [tutor.krishadmin.com](https://tutor.krishadmin.com/). On December 21, 2026, the repository CNAME and GitHub Pages domain matched. Pages served the root of `main`. DNS resolved, HTTP redirected to HTTPS, and the HTTPS page returned the expected site. Recheck after release.

## Shared layout

The six sites use 80% of the viewport for desktop content panels and footers. At 1024 CSS pixels and below they use 92%. Adjust `--content-width` in `css/base.css` consistently across sites. The desktop header highlights the current site and the compact header shows its name beneath Krish Patel.

Keep semester ratings and year dividers synchronized between Notes and Tutoring. Difficulty and resource availability are independent. Semester 8 has two Hard, three Challenging and two Neutral ratings.
