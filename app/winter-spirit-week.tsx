import "./winter-spirit-week.css";

const poster = "/images/winter-spirit-week-2026.webp";
const themes = [
  ["14", "Mon", "Winter Colours", "Blue, white or silver"],
  ["15", "Tue", "Festive Hat", "A favourite winter or Christmas hat"],
  ["16", "Wed", "Winter Character", "Dress as a winter or Christmas character"],
  ["17", "Thu", "Cozy Sweater", "A favourite cozy or Christmas sweater"],
  ["18", "Fri", "PJ Day", "Pyjamas or comfy clothes"],
];

export default function WinterSpiritWeek({ today }: { today: string }) {
  if (today < "2026-12-09" || today > "2026-12-18") return null;
  return <section className="winter-spirit-week" aria-labelledby="winter-spirit-title">
    <div>
      <p className="eyebrow">WALNUT ROAD · DECEMBER 14–18</p>
      <h2 id="winter-spirit-title">Winter Spirit Week</h2>
      <p>Join in on any day you like. Dressing up is optional.</p>
      <ul>{themes.map(([day, weekday, theme, detail]) => <li key={day}>
        <time dateTime={`2026-12-${day}`}>{weekday} {day}</time>
        <span><strong>{theme}</strong><small>{detail}</small></span>
      </li>)}</ul>
      <a className="winter-spirit-open" href={poster} target="_blank" rel="noreferrer">Open full-size colour poster ↗</a>
    </div>
    <a className="winter-spirit-art" href={poster} target="_blank" rel="noreferrer" aria-label="Open the Winter Spirit Week colour poster in a new tab">
      <img src={poster} alt="" width={1199} height={1312} decoding="async" />
    </a>
  </section>;
}
