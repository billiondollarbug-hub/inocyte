# INOCYTE

Building Enduring Companies — [inocyte.com](https://inocyte.com)

## Project Structure

```
inocyte/
├── frontend/     # Next.js website (inocyte.com)
├── backend/      # Backend services
├── worker/       # Cloudflare Workers
├── wrangler.jsonc
├── render.yaml
└── package.json
```

## Setup

```bash
npm install
```

## Development

```bash
# Run frontend
npm run dev

# Run backend
npm run dev:backend

# Run worker
npm run dev:worker
```

## Environment Variables

Create a `.env.local` file in the `frontend/` directory:

```
RESEND_API_KEY=re_your_api_key_here
SALES_EMAIL=contact@inocyte.com
```

## Deployment

### Cloudflare Pages
- Framework preset: Next.js
- Build command: `cd frontend && npm install && npm run build`
- Build output: `frontend/.next`
- Add `RESEND_API_KEY` and `SALES_EMAIL` in environment variables

### Render
- Uses `render.yaml` for auto-configuration
