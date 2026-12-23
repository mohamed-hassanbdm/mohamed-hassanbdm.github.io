# Mohamed Hassan · Portfolio

Personal portfolio of Mohamed Hassan, AI Business Automation & Solutions Consultant.
A plain static website (HTML, CSS and a little JavaScript). No frameworks, no build step.

## What's inside

```
index.html                  Home: hero, work, services, how I work, about, contact
assets/css/base.css         Shared styles (colors, fonts, nav, buttons, footer)
assets/css/home.css         Home page styles
assets/js/site.js           Shared script (footer year, discovery call link)
assets/css/case-study.css   Shared case-study styles (chat replay, diagram, gallery)
assets/js/case-study.js     Shared case-study script (chat replay + gallery lightbox)
assets/favicon.svg          "MH" icon
case-studies/smilecare/     SmileCare case study (index.html, script.js = page data, images/)
case-studies/techworld/     Tech World case study (index.html, script.js = page data, images/)
case-studies/sales-follow-up/  Sales follow-up case study (one page with its own style, geist.woff2, images/)
preview/                    Screenshots of the site, not used by the pages
branding/                   GitHub avatar images, not used by the pages
```

## Open it locally

Double-click `index.html`. Everything works offline from the file.

## Add a new case study

1. Copy `case-studies/techworld/` to `case-studies/<name>/` and replace the text, images and the chats/gallery data in `script.js`.
2. Keep the links to `../../assets/css/base.css`, `../../assets/css/case-study.css`, `../../assets/js/site.js`, `../../assets/js/case-study.js` and `../../assets/favicon.svg`.
3. Add a project card in the `#work` section of `index.html`.

## Deploy on GitHub Pages

Live address: **https://mohamed-hassanbdm.github.io/**

1. On GitHub (account `mohamed-hassanbdm`) create a new **public** repository named exactly `mohamed-hassanbdm.github.io`.
2. Upload the contents of this folder so `index.html` is at the repository root. Leave out `preview/` and `branding/` (they are not used by the site).
3. Open **Settings → Pages**, set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`, and save.
4. After a minute or two the site is live at https://mohamed-hassanbdm.github.io/ and the case study at https://mohamed-hassanbdm.github.io/case-studies/smilecare/

The `og:image`, `og:url` and canonical tags already use these absolute addresses, so LinkedIn and WhatsApp show the preview image.
If the username or repository name ever changes, update those tags in both `index.html` files.

## Notes

- All data in the screenshots and chat replays is demo data.
- Contact is LinkedIn only: https://www.linkedin.com/in/mohamed-hassanbdm/
- "Book a free discovery call" buttons (home + end of each case study) open LinkedIn for now. To use a booking page instead, set `DISCOVERY_CALL_URL` at the top of `assets/js/site.js`; all buttons switch and the "Opens LinkedIn" note hides.
