# Cerino

**Try it: https://madsreuther99-droid.github.io/cerino/**

An open source restaurant app. Every place is a matchbook, and every match is a free table.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/madsreuther99-droid/cerino)

## What it does

- **Your places.** Continue with Google brings in your saved places. A shared Google Maps list is read again each time the app opens.
- **Tables.** Free times from Google Maps reservations, now or later, plus a lookout that sends a message to your phone.
- **Map.** Every place in the world, day and night, dinner time right now, tilted streets, sun and free tables on the pins.
- **Sun.** Satellite radiation from Open-Meteo, the path of the sun and the buildings around the terrace.
- **Critics.** Papers, guides, creators and well known guests. Nothing without a link.
- **Kitchen.** Head chef, where they cooked before, and the team the restaurant or the press presents. Follow a chef and get a message when they move.
- **What's on.** Pop-ups, guest chefs and big dinners with date and source.
- **Grand tour.** A day or a week from your saved places, with opening hours checked by code.
- **People.** Friends, followers, top tastebuds and professional accounts for chefs, sommeliers and waiters.
- **Ranking.** Two places at a time, never stars.

## Two ways to run it

**GitHub Pages, no server.** Map, sun, places, hours, import from a file, ranking, sharing and pictures work. Pictures are links that the Photos workflow collects once a week from the restaurants' own pages.

**With the small server in `src`.** Adds Continue with Google, lists that update by themselves, friends and followers, messages, free tables and the agent.

## Run it

`npm install && npm run dev`, tests with `npm test`. The tests use imitated sources and cost nothing.

Cerino runs with no paid keys. Each phone asks the open sources itself, so there is no shared limit that more users can fill.

| Part | Source | Cost |
|---|---|---|
| Places, hours, websites, terraces | OpenStreetMap | Free |
| Sun and clouds | Open-Meteo | Free for non-commercial use |
| Shared Google lists | The list itself | Free |
| Photos | A link to the picture on the restaurant's own site | Free |
| Booking | The restaurant's booking page, with date, time and guests filled in | Free |
| Messages on the phone | Web push | Free |

Optional keys add more. Answers are kept per restaurant and shared by everyone, so the cost follows the number of restaurants and not the number of people.

| Secret | Adds |
|---|---|
| `GOOGLE_PLACES_KEY` | Google Maps photos where the restaurant has none. 1,000 a month are free, then Google charges |
| `SERPAPI_KEY` | Free tables shown as matches, and the table lookout |
| `ANTHROPIC_API_KEY` | Agent, critics, chefs, events, tours. In Claude these run on each person's own plan |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Continue with Google |
| `OWNER_KEY` | Verifying professionals |

Google setup: create a project, enable the Data Portability API, add the scope `dataportability.saved.collections` and the redirect address `https://YOUR-ADDRESS/api/google/callback`. Until Google has approved the app, only the test users you add can log in, and access lasts 7 days at a time.

## Worth knowing

- Google allows one new export per account each day. Shared lists have no such limit, so connect those for places that must show up at once.
- The shared list format is not documented by Google and can change.
- Google's export is offered in the EEA and a few other countries.
- Only people presented in their job by the restaurant or the press are shown. Everyone else adds themselves.
- Photos are web links. Cerino keeps no copies, and shows who took each picture, as Google requires.
- Street tiles come from OpenStreetMap. Use your own tile server if you get many visitors.
- Verify a professional with `PUT /api/top/CODE` and your owner key.

MIT licence.

## Keys

The server runs without any keys. Add these later as secrets on the server, or in `.dev.vars` on your own machine.

| Key | What it turns on |
|---|---|
| `SERPAPI_KEY` | Free tables, hours and photos from Google Maps |
| `ANTHROPIC_API_KEY` | The agent, critics, chefs and tours |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Continue with Google |
| `GOOGLE_PLACES_KEY` | Photos straight from Google Maps |
| `OWNER_KEY` | Your own long code, for verifying professionals |
