import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, ZoomControl, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./App.css";
import records from "./data/catalogue.json";

const MIN_YEAR = 100;
const MAX_YEAR = 787;
const ecumenicalCouncils = records.filter(r => r.councilNumber).sort((a,b) => a.councilNumber-b.councilNumber);

const typeOptions = [
  { value: "father", label: "Fathers / writers" },
  { value: "teacher", label: "Contested Teachers" },
  { value: "council", label: "Councils" },
  { value: "martyr", label: "Martyrs" },
  { value: "emperor", label: "Rulers" },
];

const demoStops = [
  {
    recordId: "ignatius-antioch",
    year: 107,
    title: "Apostolic roots in Antioch",
    copy:
      "Begin with Ignatius, whose letters show episcopal leadership, martyrdom, and Eucharistic theology taking shape at the edge of the apostolic age.",
  },
  {
    recordId: "perpetua-felicity",
    year: 203,
    title: "Witness in North Africa",
    copy:
      "Move west to Carthage and the martyrdom of Perpetua and Felicity, a vivid window into catechesis, persecution, and early Christian identity.",
  },
  {
    recordId: "nicaea",
    year: 325,
    title: "Nicaea becomes a turning point",
    copy:
      "Jump to the first ecumenical council, where imperial patronage, episcopal debate, and the confession of the Son's full divinity meet on the map.",
  },
  {
    recordId: "athanasius",
    year: 362,
    title: "Alexandria holds the line",
    copy:
      "Athanasius shows how the Nicene controversy kept unfolding after 325 through exile, return, pastoral politics, and theological clarification.",
  },
  {
    recordId: "basil",
    year: 379,
    title: "Cappadocia clarifies the language",
    copy:
      "Basil of Caesarea points to the Cappadocian contribution: more precise language for Trinitarian theology and the life of the Holy Spirit.",
  },
  {
    recordId: "ephesus-431",
    year: 431,
    title: "Christology moves to Ephesus",
    copy:
      "At Ephesus, the map shifts into the Nestorian controversy and the title Theotokos as shorthand for the unity of Christ's person.",
  },
  {
    recordId: "chalcedon-451",
    year: 451,
    title: "Chalcedon and its aftermath",
    copy:
      "Chalcedon articulates the two-natures formula; disputes over its reception continue for generations.",
  },
  {recordId:"constantinople-553",year:553,title:"Constantinople II",copy:"Justinian seeks to reconcile Chalcedonian and Cyrilline theology by addressing the Three Chapters."},
  {recordId:"lateran-649",year:649,title:"Rome and the two wills",copy:"The Lateran Synod repudiates one-will and one-operation formulas; Maximus and Martin are central to the controversy."},
  {recordId:"constantinople-680",year:681,title:"Constantinople III",copy:"The sixth council confesses Christ's two natural wills and operations."},
  {recordId:"john-damascus",year:740,title:"Images and the Incarnation",copy:"John of Damascus argues in defence of sacred images from the reality of the Incarnation."},
  {recordId:"nicaea-787",year:787,title:"Nicaea II",copy:"The seventh council restores the veneration of icons while distinguishing it from worship owed only to God."},

];
  
 

function getActiveRange(record) {
  return { start: record.start, end: record.end };
}

function getRecordCategory(record) {
  if (record.type === "council") {
    return record.councilLevel === "regional"
      ? "Regional council"
      : "Ecumenical council";
  }
  if (record.type === "teacher") return "Contested teacher";
  if (record.type === "martyr" || record.isMartyr) return "Martyr";
  if (record.type === "emperor") return record.tradition || "Ruler";
  return "Church father / writer";
}

function MapFocus({ selected }) {
  const map = useMap();

  useEffect(() => {
    if (!selected) return;

    map.flyTo([selected.lat, selected.lng], Math.max(map.getZoom(), 5), {
      duration: 0.8,
    });
  }, [map, selected]);

  return null;
}

function DemoPanel({ stop, stepNumber, totalSteps, onPrevious, onNext, onExit }) {
  if (!stop) return null;

  const isFirst = stepNumber === 1;
  const isLast = stepNumber === totalSteps;

  return (
    <aside className="demo-panel" aria-live="polite">
      <div className="demo-kicker">Demo {stepNumber} of {totalSteps}</div>
      <h2>{stop.title}</h2>
      <p>{stop.copy}</p>
      <div className="demo-actions">
        <button type="button" onClick={onPrevious} disabled={isFirst}>
          Previous
        </button>
        <button type="button" className="primary-demo-action" onClick={onNext}>
          {isLast ? "Finish" : "Next"}
        </button>
        <button type="button" onClick={onExit}>
          Exit
        </button>
      </div>
    </aside>
  );
}

function HowToDialog({ onClose }) {
  return (
    <div className="help-backdrop" onMouseDown={onClose}>
      <section
        className="help-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="help-header">
          <div>
            <div className="help-kicker">Map guide</div>
            <h2 id="help-title">How to use</h2>
          </div>
          <button
            type="button"
            className="help-close"
            aria-label="Close how to use guide"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="help-grid">
          <article className="help-step">
            <span>1</span>
            <h3>Click a marker</h3>
            <p>Select any point on the map to open its popup and load the full profile in the side panel.</p>
          </article>

          <article className="help-step">
            <span>2</span>
            <h3>Filter the map</h3>
            <p>Use the category buttons, search box, and theme menu to narrow the people, councils, martyrs, and emperors shown.</p>
          </article>

          <article className="help-step">
            <span>3</span>
            <h3>Move through time</h3>
            <p>Drag the year slider to see what has appeared by that date, or switch to active mode to show only records active in that year.</p>
          </article>

          <article className="help-step">
            <span>4</span>
            <h3>Try the demo</h3>
            <p>Press Demo for a short guided route through the early Church and the ecumenical councils, ending with Nicaea II in 787.</p>
          </article>
        </div>
      </section>
    </div>
  );
}

function PersonImage({ selected }) {
  const [failed, setFailed] = useState(false);
  const imageEntry = selected.image;
  const src = imageEntry?.localPath;
  const showImage = Boolean(src) && !failed;
  const category = getRecordCategory(selected);

  if (!showImage) {
    return (
      <div className="portrait placeholder" aria-label={`No image available for ${selected.name}`}>
        <span>{selected.name}</span>
        <small>{category}</small>
      </div>
    );
  }

  return (
    <figure className="portrait-block">
      <img
        src={src}
        alt={imageEntry?.alt || selected.name}
        className="portrait"
        loading="lazy"
        onError={() => setFailed(true)}
      />
      {imageEntry?.caption && <figcaption className="historical-caption">{imageEntry.caption}</figcaption>}
      {imageEntry?.sourceUrl && (
        <details className="image-credit">
          <summary>Image credit</summary>
          <span>
            <a href={imageEntry.sourceUrl} target="_blank" rel="noreferrer">
              {imageEntry.commonsFile || "Wikimedia Commons"}
            </a>
            {imageEntry.author ? ` · ${imageEntry.author}` : ""}
            {imageEntry.license && <> · {imageEntry.licenseUrl ? <a href={imageEntry.licenseUrl} target="_blank" rel="noreferrer">{imageEntry.license}</a> : imageEntry.license} · display copy resized</>}
            {imageEntry.imageStatus === "entity-linked" && " · Wikimedia entity-linked, pending individual review"}
          </span>
        </details>
      )}
    </figure>
  );
}

function RecordPicker({ records, selected, onSelect }) {
  return <label className="record-picker">Browse matching records
    <select value={records.some(r=>r.id===selected?.id)?selected.id:""} onChange={e => {
      const record=records.find(r=>r.id===e.target.value); if(record) onSelect(record);
    }}>
      <option value="">Choose a person or council ({records.length})</option>
      {records.map(r=><option value={r.id} key={r.id}>{r.name} · {r.dates}</option>)}
    </select>
  </label>
}

function InfoPanel({ selected, visibleRecords, onSelect }) {
  if (!selected) {
    return (
      <aside className="info-panel empty">
        <h2>Early Church Map</h2>
        <p>Select any marker or browse the matching records below.</p>
        <RecordPicker records={visibleRecords} selected={selected} onSelect={onSelect} />
        <p className="hint">
          Explore AD 100–787, from the early Church through the seventh ecumenical council. The map uses representative historical locations; it is not a reconstruction of ancient borders.
        </p>
      </aside>
    );
  }
const activeRange = getActiveRange(selected);
const activeDateLabel =

  activeRange.start === activeRange.end
    ? `AD ${activeRange.start}`
    : selected.periods.length > 1 ? selected.periods.map(([start,end]) => `${start}–${end}`).join(", ")+" AD" : `AD ${activeRange.start}–${activeRange.end}`;
  
  return (
    <aside className="info-panel">
      <RecordPicker records={visibleRecords} selected={selected} onSelect={onSelect} />
      <div className="type-label">
        {selected.type === "council"
          ? selected.councilLevel === "regional"
             ? "Regional / non-ecumenical council"
             : `Ecumenical Council ${selected.councilNumber}`
          : selected.type === "teacher"
             ? "Contested Teacher"
             : selected.type === "martyr"
               ? "Martyr"
               : selected.type === "emperor"
                  ? selected.tradition || "Ruler"
                  : "Church father / writer"}
</div>
        {selected.type === "council" && (
           <p>
           <strong>Council level:</strong>{" "}
            {selected.councilLevel === "regional"
            ? "Regional / non-ecumenical"
            : "Ecumenical"}
  </p>
)}

      <PersonImage key={selected.id} selected={selected} />

      <h2>{selected.name}</h2>
        <p className="dates">{selected.dates}</p>
        <p className="location">{selected.location}</p>
        <p className="active-dates">Active/dated: {activeDateLabel}</p>
        <p className="historical-caption">Tradition: {selected.tradition} · activity dates and map locations may be approximate.</p>

        {selected.isMartyr && selected.type !== "martyr" && (
           <p>
             <strong>Martyr:</strong> Yes
           </p>
)}

{selected.martyrNote && (
  <p>
    <strong>Note:</strong> {selected.martyrNote}
  </p>
)}

      <p>{selected.summary}</p>

      <h3>Why this matters</h3>
      <ul>
        {selected.keyFacts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>

      <h3>Sources and further reading</h3>
      {selected.sources.length ? <ul className="source-list">{selected.sources.map(s => <li key={s.id}>{s.url ? <a href={s.url} target="_blank" rel="noreferrer">{s.title}</a> : s.title}<small>{s.kind}</small></li>)}</ul> : <p className="historical-caption">Legacy record; source-level verification still pending.</p>}
      <div className="tags">
        {selected.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </aside>
  );
}

export default function App() {
  const [selected, setSelected] = useState(null);

const [selectedTypes, setSelectedTypes] = useState(
  typeOptions.map((option) => option.value)
);
  const [demoIndex, setDemoIndex] = useState(null);
  const [showHelp, setShowHelp] = useState(false);

const allTypesSelected = selectedTypes.length === typeOptions.length;

function toggleType(type) {
  setDemoIndex(null);
  setSelectedTypes((currentTypes) =>
    currentTypes.includes(type)
      ? currentTypes.filter((currentType) => currentType !== type)
      : [...currentTypes, type]
  );
}

function showAllTypes() {
  setDemoIndex(null);
  setSelectedTypes(typeOptions.map((option) => option.value));
}
  const [tagFilter, setTagFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [timelineYear, setTimelineYear] = useState(MAX_YEAR);
  const [timelineMode, setTimelineMode] = useState("cumulative");

  useEffect(() => {
    if (!showHelp) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setShowHelp(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showHelp]);

  const demoRecords = useMemo(() => {
    return demoStops
      .map((stop) => ({
        ...stop,
        record: records.find((record) => record.id === stop.recordId),
      }))
      .filter((stop) => Boolean(stop.record));
  }, []);

  const activeDemoStop =
    demoIndex === null ? null : demoRecords[demoIndex] || null;

  function applyDemoStop(index) {
    const stop = demoRecords[index];
    if (!stop) return;

    setDemoIndex(index);
    setSelected(stop.record);
    setSelectedTypes(typeOptions.map((option) => option.value));
    setTagFilter("all");
    setSearch("");
    setTimelineMode("cumulative");
    setTimelineYear(stop.year);
  }

  function startDemo() {
    applyDemoStop(0);
  }

  function exitDemo() {
    setDemoIndex(null);
  }

  function showPreviousDemoStop() {
    if (demoIndex === null) return;
    applyDemoStop(Math.max(demoIndex - 1, 0));
  }

  function showNextDemoStop() {
    if (demoIndex === null) return;

    if (demoIndex >= demoRecords.length - 1) {
      exitDemo();
      return;
    }

    applyDemoStop(demoIndex + 1);
  }

  function selectRecord(record) {
    setDemoIndex(null);
    setSelected(record);
  }

  const allTags = useMemo(() => {
  const tags = records.flatMap((record) => record.tags || []);
  return ["all", ...Array.from(new Set(tags)).sort()];
}, []);

const visibleRecords = useMemo(() => {
  return records.filter((record) => {
    const matchesType =
  selectedTypes.includes(record.type) ||
  (selectedTypes.includes("martyr") && record.isMartyr === true);

    const matchesTag =
      tagFilter === "all" || record.tags?.includes(tagFilter);

    const searchText = [
      record.name,
      record.location,
      record.summary,
      record.dates,
      record.tradition,
      record.keyFacts?.join(" "),
      record.tags?.join(" ")
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      search.trim() === "" || searchText.includes(search.trim().toLowerCase());

    const activeRange = getActiveRange(record);

    const matchesTimeline =
      timelineMode === "cumulative"
        ? activeRange.start <= timelineYear
        : record.periods.some(([start,end]) => start <= timelineYear && end >= timelineYear);

    return matchesType && matchesTag && matchesSearch && matchesTimeline;
  });
}, [selectedTypes, tagFilter, search, timelineYear, timelineMode]);

  function getMarkerIcon(record) {
  if (record.type === "council" && record.councilLevel !== "regional") {
    return L.divIcon({
      className: "custom-div-icon",
      html: `
        <div style="
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          line-height: 34px;
          color: #6d28d9;
          font-family: Georgia, 'Times New Roman', serif;
          text-shadow:
            -1px -1px 0 white,
            1px -1px 0 white,
            -1px 1px 0 white,
            1px 1px 0 white,
            0 2px 8px rgba(0, 0, 0, 0.55);
        ">☦</div>
      `,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
      popupAnchor: [0, -17],
    });
  }

  if (record.type === "council" && record.councilLevel === "regional") {
    return L.divIcon({
      className: "custom-div-icon",
      html: `
        <div style="
          width: 14px;
          height: 14px;
          border-radius: 999px;
          background: #7c3aed;
          border: 2px solid white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
        "></div>
    `,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
      popupAnchor: [0, -10],
    });
  }

  if (record.type === "teacher") {
    return L.divIcon({
      className: "custom-div-icon",
      html: `
        <div style="
          width: 18px;
          height: 18px;
          border-radius: 4px;
          background: #111827;
          border: 2px solid white;
          transform: rotate(45deg);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
        "></div>
      `,
      iconSize: [22, 22],
      iconAnchor: [11, 11],
      popupAnchor: [0, -11],
    });
  }

      if (record.type === "martyr" || record.isMartyr === true) {
    return L.divIcon({
      className: "custom-div-icon",
      html: `
        <div style="
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          line-height: 28px;
          text-shadow:
            -1px -1px 0 white,
            1px -1px 0 white,
            -1px 1px 0 white,
            1px 1px 0 white,
            0 2px 8px rgba(0, 0, 0, 0.45);
        ">🩸</div>
      `,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14],
    });
  }

  if (record.type === "emperor") {
    return L.divIcon({
      className: "custom-div-icon",
      html: `
        <div style="
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          line-height: 28px;
          color: #111827;
          background: #f59e0b;
          border: 2px solid white;
          border-radius: 6px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
        ">♔</div>
      `,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      popupAnchor: [0, -16],
    });
  }

  return L.divIcon({
    className: "custom-div-icon",
    html: `
      <div style="
        width: 18px;
        height: 18px;
        border-radius: 999px;
        background: #2563eb;
        border: 2px solid white;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
      "></div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    popupAnchor: [0, -11],
  });
}
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <h1>Interactive Map of the Early Church</h1>
          <p>Christian writers and ecumenical councils, AD 100–787</p>
        </div>

        <div className="controls">
 <button
    type="button"
    className={`demo-button ${activeDemoStop ? "active" : ""}`}
    onClick={activeDemoStop ? exitDemo : startDemo}
  >
    {activeDemoStop ? "Exit demo" : "Demo"}
  </button>

 <button
    type="button"
    className="help-button"
    onClick={() => setShowHelp(true)}
  >
    How to use
  </button>

 <div className="filters" aria-label="Map categories">
  <button
    type="button"
    className={allTypesSelected ? "active" : ""}
    onClick={showAllTypes}
  >
    All
  </button>

  {typeOptions.map((option) => (
    <button
      type="button"
      key={option.value}
      className={selectedTypes.includes(option.value) ? "active" : ""}
      onClick={() => toggleType(option.value)}
    >
      {option.label}
    </button>
  ))}
</div>

  <input
    className="search-box"
    type="text"
    placeholder="Search Athanasius, Trinity, Alexandria..."
    value={search}
    onChange={(event) => {
      setDemoIndex(null);
      setSearch(event.target.value);
    }}
  />

  <select
    className="tag-select"
    value={tagFilter}
    onChange={(event) => {
      setDemoIndex(null);
      setTagFilter(event.target.value);
    }}
  >
    {allTags.map((tag) => (
      <option key={tag} value={tag}>
        {tag === "all" ? "All themes" : tag}
      </option>
    ))}
  </select>
<div className="timeline-control">
  <label htmlFor="timeline">
    {timelineMode === "cumulative" ? "Up to" : "Active in"} AD{" "}
    <strong>{timelineYear}</strong>
  </label>
  <input
    id="timeline"
    type="range"
    min={MIN_YEAR}
    max={MAX_YEAR}
    step="1"
    value={timelineYear}
    onChange={(event) => {
      setDemoIndex(null);
      setTimelineYear(Number(event.target.value));
    }}
  />
</div>

<select
  className="mode-select"
  value={timelineMode}
  onChange={(event) => {
    setDemoIndex(null);
    setTimelineMode(event.target.value);
  }}
>
  <option value="cumulative">Up to this year</option>
  <option value="active">Active in this year</option>
</select>

<div className="result-count">
  {visibleRecords.length} shown
</div>

<div className="result-count">
  Total records: {records.length}
</div>
</div>
      </header>

      <nav className="council-nav" aria-label="Seven ecumenical councils">
        {ecumenicalCouncils.map(r=><button type="button" key={r.id} aria-pressed={selected?.id===r.id} onClick={()=>{
          setDemoIndex(null); setSelected(r);setTimelineMode("cumulative");setTimelineYear(r.end);setSearch("");setTagFilter("all");setSelectedTypes(typeOptions.map(t=>t.value));
        }}><strong>{r.councilNumber}. {r.name.replace(" Council of "," ").replace("Council of ","")}</strong><span>{r.dates}</span></button>)}
      </nav>
      <main className="map-layout">
        <section className={`map-card ${activeDemoStop ? "demo-active" : ""}`}>
          <MapContainer
            center={[36.5, 22]}
            zoom={4}
            minZoom={3}
            maxZoom={8}
            zoomControl={false}
            className="map"
          >
            <MapFocus selected={selected} />
            <ZoomControl position="bottomright" />
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {visibleRecords.map((record) => (
              <Marker
                key={record.id}
                position={[record.lat, record.lng]}
                icon={getMarkerIcon(record)}
                eventHandlers={{
                  click: () => selectRecord(record),
                }}
             >
                <Popup>
                  <strong>{record.name}</strong>
                  <br />
                  {record.dates}
                  <br />
                  {record.location}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
          <div className="map-legend">
  <h3>Legend</h3>

  <div className="legend-row">
    <span className="legend-dot legend-father"></span>
    <span>Fathers / writers</span>
  </div>

  <div className="legend-row">
    <span className="legend-diamond legend-teacher"></span>
    <span>Contested teachers</span>
  </div>

  <div className="legend-row">
    <span className="legend-cross">☦</span>
    <span>Ecumenical councils</span>
  </div>

  <div className="legend-row">
    <span className="legend-dot legend-regional-council"></span>
    <span>Regional councils</span>
  </div>

  <div className="legend-row">
    <span className="legend-blood">🩸</span>
    <span>Martyrs</span>
  </div>

  <div className="legend-row">
    <span className="legend-emperor">♔</span>
    <span>Rulers</span>
  </div>
</div>
          <DemoPanel
            stop={activeDemoStop}
            stepNumber={demoIndex === null ? 0 : demoIndex + 1}
            totalSteps={demoRecords.length}
            onPrevious={showPreviousDemoStop}
            onNext={showNextDemoStop}
            onExit={exitDemo}
          />
        </section>

        <InfoPanel selected={selected} visibleRecords={visibleRecords} onSelect={selectRecord} />
      </main>

      <footer className="data-footer"><a href="/data/early-church.sqlite" download>Download SQLite catalogue</a><span>Copyright Ashby Neterer 2027</span></footer>
      {showHelp && <HowToDialog onClose={() => setShowHelp(false)} />}
    </div>
  );
}
