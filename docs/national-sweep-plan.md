# National bar-trivia sweep plan

Already swept: Québec, Manitoba, Yukon, NWT, Nunavut, Labrador (Dec 1–2, 2026).
Remaining source: the SK/BC/AB/NL/NS/NB/PE/ON place list, 5,604 rows → 4,571 unique
places after removing repeats and folding 269 BC neighbourhoods ("within the City of X")
into their parent city. Phase lists live in `private/sweep/` (gitignored).

## Method (same for every phase)

Searching 4,571 names one by one would mostly hit hamlets, localities and reserves with
no bar. Most bar trivia is either run by a host company or listed on an aggregator, so
each phase works from widest to narrowest:

1. **Host sweep.** Find every trivia host company and pub chain running nights in the
   province and pull its full venue schedule. One host page often gives 10–100 venues.
2. **Hub radius sweep.** Pick hub towns so every listed place sits within ~50 km of one,
   and query Eventbrite's `/d/canada--<hub>/trivia/` pages (plus venue/event sites) for each hub.
3. **Town-by-town search.** Targeted web search for every city and town-tier place
   ("<town> trivia night", "<town> pub quiz", French terms in NB).
4. **Small places.** Villages, hamlets, localities and reserves are covered by steps 1–2
   plus one batched search per county or regional district. They are logged as checked
   through their hub rather than searched individually.
5. **Add and verify.** Usual catalog rules: evidence URL and check date, `validUntil`
   ≤ 60 days, a geocoded street-address pin (never a town centre), a new area page in
   `regions.ts` plus a search suggestion when a phase opens a new area, then
   `npm run check:catalog`, `npm test`, `npm run build`, commit, and a coverage log entry.

## Phases

| # | Scope | Places | Notes |
|---|-------|-------:|-------|
| 1 | PEI + New Brunswick | 151 | Charlottetown, Moncton, Fredericton, Saint John; French searches for NB |
| 2 | Nova Scotia | 516 | Halifax host sweep first, then Cape Breton, Valley, South Shore |
| 3 | Newfoundland (island) | 778 | St. John's metro is most of the yield; outports via hubs |
| 4 | Alberta cities + province-wide host sweep | 19 | Calgary, Edmonton, Red Deer, Lethbridge, etc.; heaviest host phase |
| 5 | Alberta towns, villages, hamlets, counties | 732 | Mostly hub coverage from phase 4 hosts |
| 6 | Saskatchewan | 826 | Regina, Saskatoon, then 15 other cities and hubs |
| 7 | BC: Metro Vancouver, Fraser Valley, Sea-to-Sky | ≈300 | BC list split by region at phase 7 start |
| 8 | BC: Vancouver Island, Gulf Islands, Sunshine Coast | ≈350 | |
| 9 | BC: Okanagan, Kootenays, Interior, North | ≈450 | ≈320 reserve names in the BC list are covered via nearby towns |
| 10 | Ontario gap-fill | 406 | Places on the list with no venue yet, plus a re-sweep for hosts not in the catalog |
| 11 | Wrap-up | — | National host cross-check, refresh expiring schedules, README counts |

Phases 1–3 are small enough to finish in one pass each. Phases 4 and 7 can produce
the most venues and may need a second pass if a host lists more than ~100 venues.

## Status (December 2, 2026)

| # | Result |
|---|--------|
| 1 | Done: 4 venues (Charlottetown, Summerside, Moncton) |
| 2 | Done: 25 venues (Halifax, Dartmouth, Cape Breton) |
| 3 | Done: no venue with a usable schedule; St. John's leads are Facebook-only |
| 4–5 | Done: 115 venues (Calgary, Edmonton, Red Deer, Fort McMurray, Brooks and suburbs) |
| 6 | Done: 17 venues (Regina, Saskatoon) plus Meadow Lake |
| 7–9 | Done: 153 venues (aggregator pass, then Eventbrite and tourism calendars for 37 towns) |
| 10 | Done: 181 venues (Ontario, Québec and Manitoba aggregator gap-fill) |
| 11 | README counts updated. Still open: refreshing expired and expiring schedules (see `npm run check:catalog`), and a Facebook-based pass for Atlantic Canada, which this method can't reach |
