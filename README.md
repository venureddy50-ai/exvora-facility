# Nexvora Facility Management Services – Website

Static website for **www.nexvorafacility.com**. Plain HTML, CSS and JavaScript; no build step.

## Structure
- `index.html` – the whole page (Home, Services, Corporate, About, Careers, FAQ, Contact)
- `css/style.css` – styles
- `js/app.js` – service catalogue, booking cart, slider, forms
- `images/` – logo and photos

## Editing
- **Services / prices:** edit the `SERVICES` list at the top of `js/app.js`.
- **Phone / email / WhatsApp:** `CONTACT` at the top of `js/app.js`, plus the links in `index.html`.

## Forms
All forms (call back, quote, booking cart, corporate proposal, job application) are emailed to
**avp@nexvorafacility.com** through [FormSubmit](https://formsubmit.co).
The first time a form is submitted from the live site, FormSubmit sends a one-time
**activation email** to that inbox: open it and click *Activate Form*. After that, every
submission arrives as an email. If sending ever fails, the visitor is offered WhatsApp instead.

## Hosting
Any static host works (GitHub Pages, Vercel, Netlify, cPanel). Upload the folder as-is and
point the domain at it.

## Photo credits
Photos from [Pexels](https://www.pexels.com) (free licence), plus the company's own photos
from the previous site.
