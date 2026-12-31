<div align="center">
  <a href="https://kpimperial.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./public/kp-imperial-white.png">
      <img src="./public/kp-imperial-navy.png" alt="KP Imperial" width="320">
    </picture>
  </a>

  <p><strong>Residential and commercial properties in Greater Noida</strong></p>
  <p>
    <a href="https://kpimperial.com">Visit website</a> &nbsp; · &nbsp;
    <a href="https://kpimperial.com/properties">Browse properties</a> &nbsp; · &nbsp;
    <a href="#local-setup">Local setup</a>
  </p>
</div>

---

KP Imperial helps buyers compare homes, shops and offices by location, budget and property type. Visitors can view photo galleries and video tours, send an enquiry or request a site visit without creating an account.

## Inside the platform

| Area | What you can do |
| --- | --- |
| Property search | Filter listings by project, location, category and budget. Explore related properties when there’s no exact match. |
| Listing management | Create drafts, upload photos and videos, preview listings and publish them. |
| Enquiries and visits | Review customer messages, check requested visit dates, update statuses and follow up by phone or WhatsApp. |

**Built with** Next.js 15 · React 19 · MongoDB · Mongoose · Framer Motion

## Local setup

Use Node.js 22 or later, npm and a local MongoDB instance or MongoDB Atlas.

### 1. Install dependencies

```sh
git clone https://github.com/kpspphaire/KP-Imperial.git
cd KP-Imperial
npm ci
```

### 2. Configure the environment

Copy [`.env.example`](./.env.example) to `.env.local` in the project root. Keep real credentials out of Git.

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | Connection string including the database name |
| `JWT_SECRET` | Random signing secret unique to this environment |
| `ADMIN_EMAIL` | Initial admin login email |
| `ADMIN_PASSWORD` | Initial admin password |

The production domain is defined in [`lib/siteUrl.js`](./lib/siteUrl.js). It supplies the base URL for link previews, the sitemap and robots.txt.

### 3. Start the app

```sh
npm run dev
```

Open the [local website](http://localhost:3000) or [admin panel](http://localhost:3000/admin). On first sign-in, the app creates the admin account if none exists.

<details>
  <summary><strong>Optional · Add sample listings</strong></summary>

Run `npm run seed` only with a development database. The [seed script](./scripts/seed.mjs) adds six published sample properties and skips existing sample IDs.

</details>

## Production

Configure the environment variables on the hosting platform and connect [kpimperial.com](https://kpimperial.com). For a self-hosted deployment, build and start the production server from the project root.

```sh
npm run build
npm start
```
