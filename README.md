# Nexvora Facility Management Services website

Static website. Plain HTML, CSS and JavaScript, with no build step.

## Pages
- `index.html` – home, with the call back form
- `services.html` – all services, with scope and pricing basis
- `sectors.html`, `about.html`, `careers.html`
- `contact.html` – contact details and the enquiry form
- `proposal.html` – proposal form for contracts and on-site teams
- One page per service, written for search (file names contain `hyderabad`)
- `privacy-policy.html`, `refund-policy.html` – linked from every footer; change the "last updated" date when the terms change
- `404.html`, `robots.txt`, `sitemap.xml` – add any new page to the sitemap
- `css/style.css` – styles; colours are at the top
- `js/app.js` – menu, enquiry list and forms
- `images/logo-mark.svg` (emblem), `wordmark.svg` (NEXVORA lettering, header) and `wordmark-light.svg` (footer)
- `images/` – most photos come as a pair, `name.webp` and `name-640.webp` (phones); replace both together

## Editing
- **Links:** leave `.html` out (`href="services"`, home is `href="./"`). `vercel.json` (`cleanUrls`) serves the pages that way and
  redirects old `.html` addresses. Opening the files directly from a folder will not follow these links; use `npx serve`.
- **Services:** edit the `<li class="svc">` rows in `services.html` and in that service's own page. Each needs a unique `data-id`,
  a `data-title`, and `data-aud` set to `home`, `business` or `both`.
- **Phone, email, WhatsApp:** change `CONTACT` at the top of `js/app.js` (phone and WhatsApp), and the links in every page.
- **Header, Services menu and footer:** these are repeated in every page, so change every HTML file.

## Forms
All forms are emailed to **bknexvora@gmail.com** (`FORM_ENDPOINT` in `js/app.js`) through [FormSubmit](https://formsubmit.co).
The address shown to visitors stays avp@nexvorafacility.com.
The first submission from the live site sends a one-time activation email to that inbox: open it
and click *Activate Form*. If sending fails, the visitor is offered WhatsApp instead.

## Analytics
Google Analytics is set up in `js/app.js` (`GA_ID`) and runs only on nexvorafacility.com. It loads only after the visitor chooses Accept in the privacy popup. It counts page views,
`phone_click`, `whatsapp_click`, `email_click`, `generate_lead` (form sent) and `form_error`.
Keep "Outbound clicks" off in Analytics: the WhatsApp link shown after a form holds the visitor's details.

## Hosting
Pushing to `main` deploys to Vercel (project `nexvora-facility`), which serves www.nexvorafacility.com.
It also deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Photo credits
Photos from [Pexels](https://www.pexels.com) (free licence), plus the company's own photos from the
previous site.
