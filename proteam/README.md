# Proteam website

Static site for Proteam ID Venture. No build step and no dependencies; it is separate from the app in the repository root.

- `index.html`: home page (services, process, about, credentials, contact)
- `work.html`: project galleries
- `style.css`, `script.js`, `img/`, `fonts/` (League Spartan and Hanken Grotesk, SIL Open Font License)

Preview: `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

Deploy: serve this folder as the site root. Once there is a domain, make the `og:image` URLs absolute so link previews show a picture.

The enquiry form opens WhatsApp (+60 12-375 2846) or the visitor's email app. It stores nothing.
