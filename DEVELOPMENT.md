# Tutoring

Work on `development` and review the temporary VM preview with Krish before merging into `main`. Use the KrishPAdmin account for commits and pushes. Preserve the domain in `CNAME`.

## Site structure

- `index.html` contains the page content, desktop links, mobile menu, social sidebar and footer. The scrollbar picker uses the section links in the mobile menu.
- `css/base.css` and `css/navigation.css` follow the portfolio’s Chakra Petch headings and Space Grotesk body text, neon green accents, geometric background and LimeK watermark. Keep the common styles and links aligned across the five companion sites.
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

## Visual trial

Chakra Petch Bold (Fontsource 5.3.1) is used for headings, navigation and buttons. Space Grotesk Variable (Fontsource 5.3.1) is used for body text. The background retains the geometric texture and LimeK watermark. Circuit pulses respect reduced motion and can be paused in the footer.

Wait for Krish to approve the rendered changes before capturing any landing pages. The planned captures use a 2560 × 1440 browser viewport at 1× scale. Refresh the linked site previews in the main portfolio and Server Uses only after that review.

The bottom-right K uses the original LimeK asset and one continuous outer path in one 510 × 510 SVG. The pulse travels around the outside of the K. The circuit layer reserves this corner at all screen sizes. The footer motion control pauses both the K and the circuit traces. Reduced motion keeps the watermark static.

## Navigation and heading motion

Home, About Me and Projects lead the desktop navigation. The mobile menu places Projects immediately after About Me. The scrollbar picker follows the page’s reading order. Only page titles and second-level section headings have a fine moving underline. Each light follows the rendered text width, including the widest line on wrapped headings. It gets its own randomized starting phase and speed when the page loads. The footer animation control pauses it along with the circuit and watermark, and reduced motion leaves the rule static. Keep the bottom-right corner clear for the K.
