# N.J Gutters and steel work

Website for N.J Gutters and steel work — Expert Gutters, Steel Fabrication & Property Maintenance in Vosloorus (and surrounding areas).

## Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Run the production build and lint checks with:

```bash
npm run build
npm run lint
```

The site is built with Next.js. The canonical business name, phone, address, Maps listing, and service areas are centralized in `src/data/siteData.ts`.

Optional SMTP or Web3Forms delivery requires `ESTIMATE_RECIPIENT_EMAIL`; without it, estimate requests can be handed off through WhatsApp or phone.
