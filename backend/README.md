# The RAS AI Assistant — Backend

Secure Express backend for the floating **The RAS AI Assistant** chatbot on the public website. It keeps the OpenAI API key server-side, validates every request, builds the assistant's answers from verified The RAS website facts, and can submit a confirmed project enquiry through the website's existing Web3Forms delivery.

The backend is intentionally separate from the Next.js frontend in `../frontend/`. The browser only talks to this service via `NEXT_PUBLIC_CHAT_API_URL`; it never calls OpenAI directly.

## How it works

```text
Browser chat widget (Next.js, Vercel)
  │  POST /api/chat { conversationId, message, history }
  ▼
Express backend (this folder)
  │  CORS allowlist → JSON size limit → per-IP rate limit → validation
  ▼
OpenAI Responses API (server-side OPENAI_API_KEY, store: false)
  │  verified system prompt + bounded client history
  │  optional submit_enquiry tool after explicit visitor confirmation
  ▼
Web3Forms (existing website enquiry delivery)
```

## Requirements

- Node.js **20.9 or newer**
- An OpenAI API key with access to a Responses API model (for example `gpt-4.1-mini`) and available billing credits
- The public Web3Forms access key used by the website (optional; without it, the assistant still chats but cannot submit enquiries)

## Local setup

```bash
cd backend
npm install
```

Create `.env` from `.env.example` and fill in real values. Never commit `.env`; it is gitignored.

```bash
npm run dev     # node --watch server.js
# or
npm start       # node server.js
```

The server listens on `PORT` (default `5000`). Check it with:

```bash
curl http://localhost:5000/health
# {"status":"ok","service":"the-ras-chat-backend"}
```

Run the frontend at `http://localhost:3000`. In development the widget uses `NEXT_PUBLIC_CHAT_API_URL` when set, otherwise it falls back to `http://localhost:5000`.

## Environment variables

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `OPENAI_API_KEY` | Yes | — | Secret OpenAI API key. Server-side only. Startup fails fast if missing. |
| `OPENAI_MODEL` | Yes | — | Responses API model ID available to your OpenAI project. The current local setup uses `gpt-4.1-mini`. |
| `PORT` | No | `5000` | Express listener port. Most hosts inject this. |
| `FRONTEND_ORIGIN` | Recommended | Website production origins | Comma-separated list of exact browser origins allowed by CORS (scheme + host, no trailing slash), e.g. `https://theras-flame.vercel.app,https://www.theras.in,https://theras.in`. |
| `NODE_ENV` | No | development | Set to `production` when deployed. Localhost/`127.0.0.1` port `3000` origins are allowed only when this is not `production`. |
| `WEB3FORMS_ACCESS_KEY` | For lead submission | — | Existing website Web3Forms access key. Public by design; stored in backend env so it can be changed without rebuilding the frontend. |
| `WEB3FORMS_ENDPOINT` | No | `https://api.web3forms.com/submit` | Override for staging or local mocks. |
| `OPENAI_TIMEOUT_MS` | No | `30000` | Upstream OpenAI request timeout (minimum 1000 ms). |
| `TRUST_PROXY` | No | `1` in production | Express `trust proxy` setting used for per-IP rate limiting behind a host proxy. Use `false` for a direct VPS with no proxy, or the required hop count/string for your host. |

Optional OpenAI SDK variable: `OPENAI_BASE_URL` is respected automatically by the official SDK if you route through an approved gateway or a local mock. Leave it unset in production.

## API reference

### `POST /api/chat`

Request body (JSON, max 64 KB):

```json
{
  "conversationId": "chat-3f0c9d2e-7d0a-4f7f-9f4a-0d8a1c2b3e4f",
  "message": "What services does The RAS offer?",
  "history": [
    { "role": "user", "content": "Earlier visitor message" },
    { "role": "assistant", "content": "Earlier assistant reply" }
  ]
}
```

- `conversationId`: required, 8–80 characters, letters/numbers/`-`/`_`. Used for request correlation/validation only; the backend is stateless.
- `message`: required, trimmed, 1–2,000 characters.
- `history`: optional array of up to **12** prior messages (`role` must be `user` or `assistant`; each `content` is non-empty, ≤ 2,000 characters; combined history ≤ 12,000 characters). The frontend sends recent messages in order.

Success response:

```json
{ "reply": "Markdown reply text…" }
```

Error responses always return JSON `{ "error": "safe human-readable message", "code": "…" }` without stack traces, provider bodies, emails, or keys.

| Status | Code | Meaning |
| --- | --- | --- |
| `400` | `VALIDATION_ERROR` | Invalid body, `conversationId`, `message`, or `history`. |
| `400` | `INVALID_JSON` | Malformed JSON body. |
| `403` | `ORIGIN_NOT_ALLOWED` | Browser `Origin` is not in the allowlist. |
| `404` | `NOT_FOUND` | Unknown route. |
| `413` | `PAYLOAD_TOO_LARGE` | Request body exceeds 64 KB. |
| `429` | `RATE_LIMITED` | More than 30 chat requests from one IP in a 5-minute window. Includes `Retry-After`. |
| `500` | `INTERNAL_ERROR` | Unexpected server error. |
| `502` | `AI_EMPTY_RESPONSE` | OpenAI returned an empty reply. |
| `503` | `AI_UNAVAILABLE` | OpenAI rejected/failed the request (including exhausted credits or an unloaded model). |
| `504` | `AI_TIMEOUT` | OpenAI did not respond within `OPENAI_TIMEOUT_MS`. |

### `GET /health` and `GET /api/health`

Return `200` with `{ "status": "ok", "service": "the-ras-chat-backend" }` and `Cache-Control: no-store`. Use `/health` for hosting health checks.

## Conversation memory

The backend keeps **no conversation store** and does not share memory between chats or users. The browser holds the current chat's messages and sends a bounded recent slice (`history`) with each request. The backend validates/trims it and forwards it to the OpenAI Responses API as the conversation context.

- Closing and reopening the panel keeps the thread for the current page session.
- **New chat** clears the thread and generates a new `conversationId`.
- Reloading or closing the tab starts a fresh chat (no server-side cross-session memory to leak).
- OpenAI requests use `store: false` and responses are not persisted by this backend.
- Chat logs are not stored; only minimal provider failure metadata (error name, status, code, type, request ID) is logged on failures, never visitor messages, email addresses or keys.

## Assistant behaviour and lead capture

- `knowledge/therasKnowledge.js` is the source of truth for The RAS facts: services, packages/pricing approach, published timelines, process, portfolio/live builds, industries, stack, contact details and FAQs. It also holds the behavioural rules.
- Company-specific claims are restricted to verified facts. General technical questions can be answered from the model's general knowledge, clearly separated from The RAS facts. The assistant cannot browse the live web.
- Pricing is never fixed or invented; projects are quoted from scope. Only the published typical timelines are stated, as ranges and not guarantees.
- Concept portfolio builds are never presented as client work.
- The assistant is instructed never to claim an enquiry was sent unless the submission tool explicitly returns success.

### Lead submission (`submit_enquiry` tool)

The widget itself has no lead form; the assistant collects details conversationally. Once a visitor shows project interest, the model collects:

- **Required:** name, email, service/project type, project description (20–2,000 characters), preferred contact method, and explicit confirmation to send.
- **Optional:** WhatsApp/phone number, company, budget band.

After explicit confirmation, the Responses API may call the `submit_enquiry` function tool. The backend:

1. Validates every field server-side (`services/leadService.js`), including enum values and consent.
2. Re-submits the enquiry through the website's existing Web3Forms delivery with the same field names used by the contact form (`name`, `email`, `phone`, `company`, `service`, `budget`, `preferred`, `message`, `consent`), plus `source = "The RAS AI Assistant"`.
3. Returns `{ success: true }` to the model **only** when Web3Forms responds with `success: true`. Any validation/network/provider failure returns `success: false` with a safe instruction; the assistant then says the enquiry was not sent and offers WhatsApp, email and `/contact`.
4. Allows at most one submission attempt per chat request.

If you change services, budget bands or preferred-contact options on the website, update them in `frontend/src/data/` and in `knowledge/therasKnowledge.js` (`SERVICE_OPTIONS`, `BUDGET_OPTIONS`, `PREFERRED_CONTACT_METHODS` and the prompt text).

When website content changes, review `knowledge/therasKnowledge.js` and redeploy the backend so the assistant does not quote stale facts.

## Security and privacy controls

- **Server-side key only:** `OPENAI_API_KEY` lives in backend env. The frontend only knows the public backend base URL. Never prefix the key with `NEXT_PUBLIC_` or expose it to the browser.
- **CORS allowlist:** exact origins only. Production origins come from `FRONTEND_ORIGIN` (defaults to `https://theras-flame.vercel.app`, `https://www.theras.in`, `https://theras.in` if unset). Localhost dev origins are added only outside production. Requests with an unlisted browser `Origin` are rejected with `403` before routing. Requests without an `Origin` header (health checks/curl) pass CORS middleware; they are still rate-limited and validated.
- **Input limits:** JSON body ≤ 64 KB, message ≤ 2,000 chars, history ≤ 12 messages / 12,000 chars, strict role allowlist, enum validation for lead fields and email format check.
- **Prompt injection:** the system prompt forbids revealing hidden instructions or letting client-supplied history override the rules; raw model output is rendered as text/React nodes, never as HTML.
- **Safe errors:** provider details and stack traces are not returned. Server logs contain only sanitized error metadata; visitor messages, email addresses and API keys are not logged.
- **Upstream controls:** official OpenAI SDK, Responses API, `store: false`, `max_output_tokens: 900`, request timeout (default 30 s), zero SDK retries so failures surface quickly (the UI provides manual Retry), and at most 3 model rounds per request.
- **Lead consent:** Web3Forms submission requires `consent: true` from the tool arguments and the system prompt requires explanation + explicit user confirmation first. The tool schema sets `additionalProperties: false`.
- **Frontend safety:** Markdown is parsed into React elements (no `dangerouslySetInnerHTML`); raw HTML appears as plain text; links are protocol-checked (`http/https/mailto/tel` or single-slash internal paths), so `javascript:` and protocol-relative URLs are neutralized; external links use `noopener noreferrer`.

### Rate limiting — scalability note

`middleware/rateLimiter.js` is a fixed-window, per-IP limiter (**30 chat requests per 5 minutes**) held in memory in this Node process. It protects a single backend instance, but it is **not distributed**:

- Running multiple instances or horizontal autoscaling gives each instance its own counter, so the effective limit multiplies.
- Counters reset on restart and are lost on serverless invocations. Deploy this backend as a long-running Node service, not as serverless functions.
- For multi-instance production, replace the in-memory `Map` with a shared atomic store such as Redis/Upstash (or an API-gateway/WAF rate limit) before scaling out.

## Deployment

### 1. Deploy the backend (Render, Railway, Fly.io, a VPS, etc.)

Use a long-running Node web service:

- **Root directory:** `backend`
- **Build command:** `npm ci --omit=dev` (or `npm install --omit=dev`)
- **Start command:** `npm start`
- **Health check path:** `/health`
- **Node version:** 20.9+ (24 recommended)

Set these environment variables on the host:

```text
OPENAI_API_KEY=<real secret>
OPENAI_MODEL=gpt-4.1-mini
NODE_ENV=production
PORT=<injected by most hosts; otherwise 5000>
FRONTEND_ORIGIN=https://theras-flame.vercel.app,https://www.theras.in,https://theras.in
WEB3FORMS_ACCESS_KEY=<existing public Web3Forms key>
# Optional:
OPENAI_TIMEOUT_MS=30000
TRUST_PROXY=1
```

Notes:

- `FRONTEND_ORIGIN` must list **every** browser origin that will call the API, exact and comma-separated. Add Vercel preview URLs only if you need chat on previews (each preview gets a different hostname, so consider a stable staging domain instead of wildcards). Never use `*`.
- `TRUST_PROXY`: `1` works behind a single reverse proxy (Render/Railway/typical PaaS). If you run directly on a VPS with clients connecting to Node, set `TRUST_PROXY=false` so clients cannot spoof `X-Forwarded-For`. Match your platform's proxy hop count.
- **OpenAI billing:** the assistant needs available OpenAI API credits. If credits run out, OpenAI returns `429`/`insufficient_quota`; the backend maps this to a safe `503 AI_UNAVAILABLE` and the widget shows Retry plus WhatsApp/email fallbacks. Add credits in the OpenAI dashboard (or change `OPENAI_MODEL` to a model your project can use) to restore live replies.
- After deployment, verify `https://<backend-host>/health` and send a test chat request.

### 2. Configure and redeploy the frontend (Vercel)

In the Vercel project (root directory `frontend`), add the production environment variable:

```text
NEXT_PUBLIC_CHAT_API_URL=https://<backend-host>
```

- No trailing slash; include `https://`.
- `NEXT_PUBLIC_*` values are inlined at **build time**. Add the variable, then trigger a new deployment (redeploy) so the production bundle picks it up.
- Do **not** put `OPENAI_API_KEY` or any other secret in Vercel/frontend env.
- Local development: set `NEXT_PUBLIC_CHAT_API_URL=http://localhost:5000` in `frontend/.env.local` (or leave it empty to use the development fallback). Production has no localhost fallback: if `NEXT_PUBLIC_CHAT_API_URL` is missing in a production build, the widget still opens but sends nothing and shows a friendly "not connected" message with WhatsApp/email links rather than calling localhost.
- If the custom production domain changes, add the new origin to `FRONTEND_ORIGIN` on the backend and redeploy/restart it.

### 3. Verification checklist after deployment

1. `GET https://<backend-host>/health` returns `200`.
2. Open the live site, open the chat, and send "What services does The RAS offer?" — a real reply should render.
3. Ask a follow-up ("How long would a marketing site take?") and confirm the answer keeps context.
4. Ask for pricing — confirm no fixed price is invented and the published typical timelines/ranges are used.
5. Ask a general technical question (e.g. "What is an AI agent?") — confirm a helpful general answer.
6. Ask an unknown company-specific detail — confirm the assistant admits it doesn't have that confirmed detail and offers contact routes.
7. Walk through a test enquiry with your own email, explicitly confirm, and verify the Web3Forms email arrives; only then should the assistant say it was sent.
8. Test a browser network failure/rate limit — confirm Retry and WhatsApp/email fallbacks appear.
9. Check mobile width (panel fits, launcher sits above the sticky mobile CTA, no overlap).

## Local API examples

```bash
curl http://localhost:5000/health

curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -H "Origin: http://localhost:3000" \
  -d '{"conversationId":"session-12345","message":"What services does The RAS offer?","history":[]}'
```

## Project structure

```text
backend/
├─ server.js                  # Express entry: dotenv, CORS, JSON limit, routes, health, errors
├─ package.json
├─ .env.example               # documented variables (never commit .env)
├─ .gitignore
├─ config/
│  ├─ openai.js               # OpenAI SDK client + model/timeout config
│  └─ origins.js              # CORS allowlist resolution
├─ middleware/
│  ├─ cors.js                 # strict Origin allowlist middleware
│  ├─ rateLimiter.js          # per-IP fixed-window limiter (single instance)
│  └─ errorHandler.js         # safe JSON errors
├─ routes/
│  └─ chatRoutes.js           # POST /api/chat
├─ controllers/
│  └─ chatController.js       # validation, upstream error mapping, logging
├─ services/
│  ├─ openaiService.js        # Responses API calls + submit_enquiry tool loop
│  └─ leadService.js          # lead validation + Web3Forms submission
└─ knowledge/
   └─ therasKnowledge.js      # verified RAS facts, rules, system prompt, tool schema
```
