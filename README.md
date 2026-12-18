# CHANGAN

Mobile-first PWA scaffold for a 2023 Changan CS55 Plus with StarLine ES96P.

## Current status

- Responsive dark interface and PWA shell are included.
- The API health endpoint is implemented.
- Live StarLine authentication/telemetry adapter is **not yet implemented**.
- Vehicle commands are deliberately locked (HTTP 423). No command is sent to the car.
- Do not enter StarLine credentials into source files or commit them to GitHub.

## Run locally

```sh
npm install
npm start
``

Open `http://localhost:3000`.

## Server environment

Set these only in the hosting provider's encrypted environment variables:

- `STARLINE_APP_ID`
- `STARLINE_APP_SECRET`
- `STARLINE_LOGIN`
- `STARLINE_PASSWORD`
- `CHANGAN_OWNER_TOKEN`

The StarLine adapter must implement the official API authentication flow, handle possible 2FA/captcha, retrieve the authorized device state, and be validated against the official StarLine app before enabling any controls.

## Deploy

Deploy this repository as a Node.js service. Build command: `npm install`. Start command: `npm start`.