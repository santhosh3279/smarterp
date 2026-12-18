# Smart ERP — product website

Marketing + user-guide site built with [VitePress](https://vitepress.dev). Standalone project,
separate from the ssplbilling Frappe app.

## Where to edit

| What | File |
|---|---|
| Plan rates / extras (**placeholders — set real prices**) | `.vitepress/data/plans.js` |
| Landing page | `index.md` |
| Pricing page | `pricing.md` |
| Contact details (**placeholders**) | `contact.md` |
| User guide | `guide/*.md` |
| Nav / sidebar | `.vitepress/config.mjs` |
| Module list | `.vitepress/data/modules.json` — dashboard tiles grouped for visitors; ids must match `LICENSE_TIERS` in `apps/ssplbilling/ssplbilling/api/license_api.py` |
| Plan per screen | `.vitepress/data/tiers.json` — copy of `license_tiers` from `apps/ssplbilling/license_features.json`; re-copy when tiers change |

## Commands

```bash
npm install
npm run dev       # dev server on 0.0.0.0:5175, hot reload
npm run build     # static site → .vitepress/dist/
npm run preview   # serve the built site on :5176
```

Serving under a sub-path (e.g. `https://erp.example.com/site/`): build with
`SITE_BASE=/site/ npm run build` (or start dev with the same variable).

## SEO

- Each page has a `description` in its frontmatter; the home page also sets `title`. Keep descriptions under ~160 characters.
- Set the public address when building so the sitemap, canonical links, `robots.txt` sitemap line and absolute share-image URLs are written:
  `SITE_URL=https://your-domain npm run build` (or `SITE_URL=https://your-domain ./deploy.sh`).
- The link-preview image is `public/og-image.png` (1200×630).
- Home page structured data (Organization + SoftwareApplication with the starting price) is in `.vitepress/config.mjs`.

## Deploy (build here, pull on the server)

```bash
./deploy.sh        # builds, commits .vitepress/dist/ to the `deploy` branch, pushes
```

On the nginx server (one time), then `git pull` after every deploy:

```bash
git clone -b deploy --single-branch https://github.com/santhosh3279/smarterp.git /var/www/smarterp
```

## nginx

### Dev mode (proxy to the VitePress dev server)

Keep `npm run dev` running (e.g. in tmux or a systemd unit), then:

```nginx
server {
    listen 80;
    server_name billing.example.com;

    location / {
        proxy_pass http://127.0.0.1:5175;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header Upgrade $http_upgrade;     # hot-reload websocket
        proxy_set_header Connection "upgrade";
    }
}
```

### Production (static files from the deploy branch, no Node on the server)

```nginx
server {
    listen 80;
    server_name billing.example.com;

    root /var/www/smarterp;
    index index.html;

    location ~ /\.git { deny all; }   # clone's .git sits in the web root

    location / {
        try_files $uri $uri.html $uri/ =404;
    }

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    error_page 404 /404.html;
}
```

nginx's user (often `www-data`) needs read + execute on every directory in that path.
Reload with `sudo nginx -t && sudo systemctl reload nginx`.
