# Bar Trivia Now

A bilingual directory for finding pub trivia and other venue events across Canada (every province except Newfoundland and Labrador, plus Yukon), New York State and Colorado. Browse by radius, date, weekday, fee, prize and event language. The reviewed catalog contains 1,219 trivia schedules at 1,154 venues, plus three other events. Coverage is partial; see the regional source notes below.

```sh
npm ci
npm run check:catalog
npm test
npm run build
npm run preview
```

Open http://127.0.0.1:8787/en/ for the local Worker preview. Node.js 24 is required.

- [Regional coverage and sources](docs/coverage.md)
- [SEO plan](docs/seo-plan.md)
- [Review, deployment and recovery](docs/operations.md)
- [Pilot catalog](src/data/catalog.json)

The preview serves the public catalog without database credentials. The optional private correction queue requires the Supabase migration and Worker secrets described in the operations guide.
