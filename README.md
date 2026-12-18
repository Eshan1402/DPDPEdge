# DPDP Edge website

MERN stack: React (Vite) frontend in `client/`, Express + MongoDB API in `server/`.

## Run locally

Needs Node 20.6+ and MongoDB.

```bash
npm install
cp server/.env.example server/.env   # then set MONGODB_URI
brew services start mongodb-community   # or use a MongoDB Atlas URI
npm run dev
```

- Website: http://localhost:5173
- API: http://localhost:5050 (Vite proxies `/api` to it; port 5000 is avoided because macOS AirPlay uses it)

`npm test` runs the server's validation tests.

## Production

```bash
npm run build   # builds client/dist
npm start       # Express serves the API and the built site on $PORT
```

Set `MONGODB_URI` and `PORT` on the host. Put it behind HTTPS. If the host puts a proxy or load balancer in front of the app (most do), set `TRUST_PROXY=1` so the rate limit sees real visitor IPs; leave it unset otherwise.

## Where things live

```
client/src/
  pages/         Home, About, Services, WhoWeServe, Hub, ReadinessCheck, Academy, Partner, Insights, Contact, legal/
  sections/home/ one component per home-page block (hero, trust bar, timeline, journey, ...)
  components/    brand/ (Logo, HeroToggle), layout/ (CountdownStrip, Header, ClosingBand, Footer), forms/, ui/, legal/
  data/          all page copy: site, services, serve, hub, readiness, more; company.js holds facts to confirm
server/src/
  routes/enquiries.js     POST /api/enquiries (contact, readiness review, partner) and /api/rights-requests
  models/                 Enquiry (deleted after 12 months), RightsRequest (reference number, kept 3 years)
  validation/enquiry.js   shared rules, tested in server/test/
```

## Before launch

1. Fill in every `[placeholder]` in `client/src/data/company.js` and the other `client/src/data/` files. Unfilled values show with a dashed underline on the site.
2. Replace the domain in `client/public/robots.txt` and `client/public/sitemap.xml` if it is not www.dpdpedge.com.
3. Have a lawyer review the legal pages.

The previous static HTML version is kept in `archive/static-site/`.
