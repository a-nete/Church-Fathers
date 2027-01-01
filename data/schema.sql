
PRAGMA foreign_keys = ON;
CREATE TABLE places (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, latitude REAL NOT NULL CHECK(latitude BETWEEN -90 AND 90),
  longitude REAL NOT NULL CHECK(longitude BETWEEN -180 AND 180), region TEXT NOT NULL,
  UNIQUE(name, latitude, longitude, region)
);
CREATE TABLE records (
  id TEXT PRIMARY KEY, type TEXT NOT NULL CHECK(type IN ('father','teacher','council','martyr','emperor')),
  name TEXT NOT NULL, dates TEXT NOT NULL, place_id INTEGER NOT NULL REFERENCES places(id),
  tradition TEXT NOT NULL, summary TEXT NOT NULL, council_level TEXT CHECK(council_level IN ('ecumenical','regional')),
  council_number INTEGER UNIQUE CHECK(council_number BETWEEN 1 AND 7),
  is_martyr INTEGER NOT NULL DEFAULT 0 CHECK(is_martyr IN (0,1)), martyr_note TEXT,
  provenance TEXT NOT NULL CHECK(provenance IN ('legacy','expanded')),
  CHECK((type='council' AND council_level IS NOT NULL) OR (type<>'council' AND council_level IS NULL)),
  CHECK((council_level='ecumenical' AND council_number IS NOT NULL) OR (council_level IS NOT 'ecumenical' AND council_number IS NULL))
);
CREATE TABLE active_periods (
  record_id TEXT NOT NULL REFERENCES records(id), start_year INTEGER NOT NULL, end_year INTEGER NOT NULL,
  CHECK(start_year <= end_year), PRIMARY KEY(record_id,start_year,end_year)
);
CREATE INDEX active_period_year_idx ON active_periods(start_year,end_year);
CREATE INDEX records_place_idx ON records(place_id);
CREATE INDEX records_type_idx ON records(type);
CREATE TABLE facts (record_id TEXT NOT NULL REFERENCES records(id), position INTEGER NOT NULL,
  text TEXT NOT NULL, PRIMARY KEY(record_id, position));
CREATE TABLE tags (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);
CREATE TABLE record_tags (record_id TEXT NOT NULL REFERENCES records(id), tag_id INTEGER NOT NULL REFERENCES tags(id),
  PRIMARY KEY(record_id,tag_id));
CREATE INDEX record_tags_by_tag ON record_tags(tag_id);
CREATE TABLE sources (id TEXT PRIMARY KEY, title TEXT NOT NULL, url TEXT, kind TEXT NOT NULL);
CREATE TABLE record_sources (record_id TEXT NOT NULL REFERENCES records(id), source_id TEXT NOT NULL REFERENCES sources(id),
  PRIMARY KEY(record_id,source_id));
CREATE TABLE images (
  record_id TEXT PRIMARY KEY REFERENCES records(id), local_path TEXT NOT NULL, source_url TEXT NOT NULL,
  commons_file TEXT NOT NULL, author TEXT NOT NULL, license TEXT NOT NULL, license_url TEXT,
  alt TEXT NOT NULL, caption TEXT, status TEXT NOT NULL
);
CREATE TABLE alternate_images (
  record_id TEXT NOT NULL REFERENCES records(id), local_path TEXT NOT NULL, source_url TEXT NOT NULL,
  commons_file TEXT NOT NULL, author TEXT NOT NULL, license TEXT NOT NULL, license_url TEXT,
  alt TEXT NOT NULL, caption TEXT, status TEXT NOT NULL, PRIMARY KEY(record_id,local_path)
);
CREATE VIEW catalogue AS SELECT r.*, p.name as location, p.latitude, p.longitude, p.region,
  (SELECT min(start_year) FROM active_periods a WHERE a.record_id=r.id) as first_year,
  (SELECT max(end_year) FROM active_periods a WHERE a.record_id=r.id) as last_year
FROM records r JOIN places p ON p.id=r.place_id;
