# CCTV Poa (Invata Engineering)

A five-page MERN website: Home, Solutions, How it works, Get a quote, About and contact.
The quote page is an interactive house plan. Customers tap places, see the price update, enter name and phone,
download a PDF quotation and request a technician. Every quotation and its PDF is saved in MongoDB.

## Run it
1. Install MongoDB locally, or create a free MongoDB Atlas database.
2. `cd server && cp .env.example .env`, then set `MONGODB_URI` and a long `ADMIN_KEY`.
3. `cd server && npm install && npm run dev`
4. In another terminal: `cd client && npm install && npm run dev`, then open http://localhost:5173
5. Admin: http://localhost:5173/admin (enter your ADMIN_KEY). Shows quotations, PDFs, downloads, technician requests and messages.

## Go live (one server)
`cd client && npm run build`, then `cd ../server && npm start`. Express serves the website and the API together.

## The four plans
The quote page has four tabs, each a drawn plan with camera spots: Compound (corner cameras plus a dome outside the gate),
Home with rooms (living room, kitchen and dining, master and other bedrooms, with a bedroom stepper that redraws the house),
Shop, and Office. Tap a room or a + spot to switch a camera on; the yellow area is what it sees.
Inside spots use dome cameras, outside spots use bullet cameras, and the dome outside the gate is a vandal-proof dome.

## Things to edit
- `server/catalog.js`: all equipment prices (KES). The website and the PDF both read from it.
- `client/src/site.js`: your phone, WhatsApp number, email and location. Anything left empty is hidden; the WhatsApp button appears once you add a number.
- `client/src/plans/index.js`: the four ready-made packages (which cameras are on, quality, bedrooms).
- `client/src/plans/compound.jsx`, `home.jsx`, `shop.jsx`, `office.jsx`: each plan's drawing and its camera spots (position, direction, field of view, range).

## Saved per quotation
Reference, name, phone, areas, items, total, the PDF file itself, download count and dates, technician request (location, date, notes, status).

## Later
Add Installer and Provider models and assign `technicianRequest` to them. Status already supports new, assigned, done, cancelled.
