# Early Church Map · AD 100–787

The existing React/Leaflet map has been extended to the Second Council of Nicaea (787). It includes the seven ecumenical councils recognized in the Eastern Orthodox and Roman Catholic traditions, selected non-ecumenical and contested councils, Christian writers across different communions, martyrs, and rulers. The dataset is selective, not a complete prosopography.

## Historical data

- The original 177 profiles and active ranges are preserved as migration inputs in `data/legacy/`. Only the four older ecumenical councils have newly attached source references; other legacy entries are labelled as pending source review.
- `data/expansion.json` contains 117 new profiles with references and representative locations. Dates of activity and geographic coordinates are often approximate. The map uses modern base-map tiles, not historical political boundaries.
- `data/schema.sql` defines the normalized catalogue: records, places, multiple active periods, facts, tags, sources, and image credits. The database is `data/early-church.sqlite`, generated deterministically from the seed records.
- `src/data/catalogue.json` is a generated browser snapshot of the SQL catalogue; no runtime database server is required. The DB itself is also downloadable on the site. Do not hand-edit either generated file.
- References include primary sources, modern editions, and bibliographical starting points. The original prose is newly written; no protected source text has been bulk-ingested.
- Later dates are retained where a subject lived beyond 787, but the slider stops in 787. Contested/non-Chalcedonian traditions are identified without treating all Christians outside the Chalcedonian communion as Eutychian.
- Legacy illustrations with existing local files and credit metadata are preserved. New images are drawn from Wikimedia Commons via explicit file titles or exact English-Wikipedia/Wikidata entity links. License, attribution, source URL, and caption are stored with the image; uncertain matches are left blank or marked pending individual review, not represented as authenticated likenesses. No generated portraits.

## Cloud build

GitHub Actions installs dependencies, fetches suitable licensed visual assets, generates the SQLite catalogue, builds the site, validates the data and key browser interactions and publishes a build artifact. Generated files are committed back to the repository. The live Cloudflare site is not changed by this workflow.

Run with Node 24:

```sh
npm ci
npm run images:fetch
npm run build
npm test
```

Example SQLite queries:

```sql
SELECT name, first_year, last_year FROM catalogue
WHERE council_number IS NOT NULL ORDER BY council_number;
SELECT c.name, c.tradition, c.location
FROM catalogue c JOIN active_periods p ON p.record_id=c.id
WHERE 680 BETWEEN p.start_year AND p.end_year;
```

## Production deployment from GitHub Actions

The cloud workflow sources licensed subject-specific images and explicitly labelled contextual illustrations, preserves credits, and requires an image for every catalogue record. See `data/image-coverage-report.json` for the image-quality audit.

To deploy to the existing `earlychurchmap.ashbyapps.com` Cloudflare Pages project, configure repository Actions secrets `CLOUDFLARE_API_TOKEN` (account-level Cloudflare Pages Edit permission) and `CLOUDFLARE_ACCOUNT_ID`, then run **Build catalogue and map in cloud**. The deployment script matches the exact existing custom domain, uses its production branch, and checks the newly served build manifest. It refuses to create or deploy to an unrelated project. No credentials or assets need to be stored on a personal computer.

Primary catalogue images must be at least 640 pixels along the longer side and 320 pixels along the shorter side (no upscaling). Lower-resolution original subject illustrations are retained as credited alternate images in the database when a larger image is substituted. Related people, sites, manuscripts and artworks are transparently labelled as contextual; they are not invented portraits.
