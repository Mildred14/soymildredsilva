# soymildredsilva

My website, [soymildredsilva.com](https://soymildredsilva.com): web development for businesses, with fixed-price packages, my projects and a contact form. In English and Spanish.

## Run it

```bash
npm install
npm start      # opens http://localhost:3000
npm test       # runs the tests
npm run build  # builds the site into build/
```

## Where things are

| What | Where |
| --- | --- |
| All English text | `src/content/en.js` |
| All Spanish text | `src/content/es.js` |
| Projects, reviews, tools and links | `src/content/data.js` |
| Home page sections | `src/pages/Home.js` |
| All projects page | `src/pages/Projects.js` |
| Contact form | `src/components/Contact.js` |
| Styles | `src/styles/site.scss` |

Addresses: `/` and `/projects` in English, `/es` and `/es/projects` in Spanish.

To change a price, a delivery time or the offer date, edit it in both `en.js` and `es.js`.

## Hosting on Netlify

The site is set up for Netlify (`netlify.toml` and `public/_redirects`).

1. In Netlify, choose **Add new project → Import an existing project**, and pick this GitHub repo.
2. Netlify reads the build settings from `netlify.toml`, so there is nothing to fill in.
3. Add the custom domain soymildredsilva.com under **Domain management**.

### Contact form

The form uses Netlify Forms. Netlify finds it on the first deploy through the hidden form in `public/index.html`.

- Messages appear in Netlify under **Forms → contact**.
- To get each message by email: **Project configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification → Email notification**.
- If you add or rename a field in `Contact.js`, change the hidden form in `public/index.html` the same way, or Netlify will drop that field.
- The form only sends from the deployed site. With `npm start`, it shows the error message, because there is no Netlify there.
