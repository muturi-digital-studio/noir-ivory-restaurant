# Noir & Ivory Restaurant Website Template

A responsive, multi-page restaurant website template built with plain HTML, CSS and JavaScript.

## Pages
- index.html — homepage
- menu.html — menu with category filters
- about.html — restaurant story and values
- reservations.html — reservation request form demo
- contact.html — contact information and contact form demo

## Run locally
Open the folder in VS Code and use the Live Server extension, or run a simple local server:
`python -m http.server 8000`
Then visit http://localhost:8000

## Before selling or launching
1. Replace Noir & Ivory branding, copy, images, prices and all bracketed contact details.
2. Replace sample menu entries with the restaurant's real menu and dietary/allergen information.
3. Connect the reservation form to a real booking provider or secure backend. It currently only validates and displays a demo message; it does not send or store bookings.
4. Connect the contact form to a form provider or backend. It currently does not send messages.
5. Replace social links and add a real map embed using the verified business address.
6. Add real customer reviews only with permission.
7. Add a favicon, social sharing image, canonical URLs, analytics (with consent where required), and a privacy notice if collecting personal information.
8. Optimize and locally host appropriately licensed images; add width/height attributes and consider modern WebP/AVIF assets.
9. Test all pages, links, forms, keyboard navigation and mobile layouts on real devices.

Fonts are loaded from Google Fonts and images are currently remote Unsplash URLs, so a live internet connection is needed for those assets.


## Restaurant admin dashboard
- Open `admin/index.html` to preview the matching restaurant dashboard.
- The dashboard includes overview, reservation management, menu editing, sample orders, customer list and website settings.
- Demo changes are stored in the current browser using `localStorage`; they are not shared between devices or users.
- Sample reservations, customers and orders are demonstration data. No login, database, payment, email or real booking integration is included yet.
- Before using with a real restaurant, add authentication, a secure database, server-side validation, role permissions, backups and privacy controls.
