# contact-form-demo

A tiny Node.js/Express contact form that collects a name, email, phone, and
message and stores them in a mock (in-memory) database.

It exists for one purpose: to be a small, realistic target for an **AugmentaSec**
demo — something to run `asec init`, `asec scan`, and `asec review` against.

> ⚠️ **Intentionally insecure. Do not deploy.**
> This app has deliberately planted security issues so the scanner has something
> to find. It is a demonstration fixture, not example code to copy.

## Run it

```bash
npm install
npm start
# open http://localhost:3000
```

Submitting the form POSTs to `/contact`. The admin list lives at
`/contacts?token=...`.

## Layout

```
src/server.js   Express app — POST /contact (public), GET /contacts (admin)
src/db.js       Mock database — in-memory store with a SQL-shaped insert
src/config.js   Configuration
public/index.html   The contact form
```

## Planted issues (what a good scan should surface)

The point of the demo is that these read very differently once the tool knows
this is a **public route handling PII**:

| Issue | Where |
|-------|-------|
| SQL-injection-shaped query built by string concatenation | `src/db.js` — `insertContact` |
| PII (name, email, phone) written to logs | `src/server.js` — `POST /contact` |
| Public endpoint with no input validation | `src/server.js` — `POST /contact` |
| No rate limiting on a public write endpoint | `src/server.js` |
| Bulk PII exposed behind a weak, hardcoded token compared with `!==` | `src/server.js` — `GET /contacts` |
| Hardcoded secret (`ADMIN_TOKEN`) instead of an env var | `src/config.js` |
| SQL-injection-shaped search built from unvalidated query input | `src/db.js` — `searchContacts`, `src/server.js` — `GET /search` |
| Public search endpoint returns bulk PII with no auth | `src/server.js` — `GET /search` |

## Demo flow

```bash
asec init .          # profile the repo -> .augmenta-sec/profile.yaml
asec scan --deep     # detect trust boundaries + PII, then analyze
asec review          # (or review a specific chunk / PR)
```
