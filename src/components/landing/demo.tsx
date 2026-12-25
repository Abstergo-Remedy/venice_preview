import { useState } from "react";
import { Bookmark, WandSparkles } from "lucide-react";
import { asset, cast, groups, jobs, lines, samples, scenes } from "./content";

const briefs = [
  "Wide shot of the lagoon → close-up of the desk → fade to blue.",
  "",
  "Instrumental · 80 BPM · felt piano with brushed percussion.",
];

export function Demo({
  area,
  dark,
  theme,
}: {
  area: number;
  dark: boolean;
  theme: (value: boolean) => void;
}) {
  const [turns, setTurns] = useState<number[]>([0]);
  const [cursor, setCursor] = useState(0);
  const [saved, setSaved] = useState<number[]>([]);
  const [art, setArt] = useState(0);
  const [ratio, setRatio] = useState("2 / 1");
  const [filter, setFilter] = useState("Original");
  const [media, setMedia] = useState(0);
  const [queue, setQueue] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState(0);
  const [scene, setScene] = useState(0);
  const [step, setStep] = useState(0);

  const safeCursor = Math.min(cursor, turns.length - 1);
  const current = turns[safeCursor] ?? 0;
  const person = cast[role];
  const picture = art ? "Badge collection" : "Neon workstation";
  const job = jobs[media];
  const line = lines[scene];
  const needle = query.trim().toLowerCase();
  const matches = groups.filter((group) =>
    [group.detail, ...group.tools].join(" ").toLowerCase().includes(needle),
  );

  function ask(sample: number) {
    const next = [...turns, sample].slice(-20);
    setTurns(next);
    setCursor(next.length - 1);
  }

  function invalidate() {
    setStep(0);
  }

  switch (area) {
    case 0:
      return (
        <>
          <div className="bubble">{samples[current][0]}</div>
          <div className="reply" aria-live="polite">
            <WandSparkles size={20} />
            {samples[current][1]}
          </div>
          <div className="row">
            {samples.map(([question], index) => (
              <button
                type="button"
                className="chip"
                key={question}
                aria-pressed={current === index && safeCursor === turns.length - 1}
                onClick={() => ask(index)}
              >
                {question}
              </button>
            ))}
          </div>
          <div className="row">
            <button
              type="button"
              onClick={() =>
                setSaved((prev) =>
                  prev.includes(current) ? prev.filter((item) => item !== current) : [...prev, current],
                )
              }
            >
              <Bookmark size={16} fill={saved.includes(current) ? "currentColor" : "none"} />
              {saved.includes(current) ? "Unsave" : "Save prompt"}
            </button>
            <label>
              History
              <select value={safeCursor} onChange={(event) => setCursor(Number(event.target.value))}>
                {turns.map((sample, index) => (
                  <option key={`${index}-${sample}`} value={index}>
                    {index + 1}. {samples[sample][0]}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <details>
            <summary>Prompt Library ({saved.length})</summary>
            {saved.length === 0 ? (
              <p className="empty">Nothing saved yet. Save the reply you are viewing.</p>
            ) : (
              <div className="library">
                {saved.map((index) => (
                  <button type="button" key={index} onClick={() => ask(index)}>
                    {samples[index][0]}
                  </button>
                ))}
              </div>
            )}
          </details>
        </>
      );
    case 1:
      return (
        <>
          <div className="row">
            <label>
              Gallery
              <select
                value={art}
                onChange={(event) => {
                  invalidate();
                  setArt(Number(event.target.value));
                }}
              >
                <option value={0}>Neon workstation</option>
                <option value={1}>Badge collection</option>
              </select>
            </label>
            <label>
              Crop
              <select
                value={ratio}
                onChange={(event) => {
                  invalidate();
                  setRatio(event.target.value);
                }}
              >
                {["2 / 1", "1 / 1", "9 / 16"].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
            <label>
              Look
              <select
                value={filter}
                onChange={(event) => {
                  invalidate();
                  setFilter(event.target.value);
                }}
              >
                {["Original", "Mono", "Warm"].map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
          </div>
          <img
            className="preview"
            alt={picture}
            src={asset(art ? "badges.jpg" : "og.jpg")}
            style={{
              aspectRatio: ratio,
              filter: filter === "Mono" ? "grayscale(1)" : filter === "Warm" ? "sepia(.6)" : "none",
            }}
          />
          <p>
            {picture} · {art ? "1536 × 1024" : "1774 × 887"} · {filter} · crop {ratio}
          </p>
        </>
      );
    case 2:
      return (
        <>
          <div className="row">
            {["Video", "Audio", "Music"].map((label, index) => (
              <button
                type="button"
                className="chip"
                key={label}
                aria-pressed={media === index}
                onClick={() => {
                  invalidate();
                  setMedia(index);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <h3>{job}</h3>
          <p>
            {scenes[scene]} ·{" "}
            {media === 1 ? `${person.name} reads softly, “${line}”` : briefs[media]}
          </p>
          <button
            type="button"
            className="primary"
            disabled={queue.length >= 5}
            onClick={() => setQueue((prev) => [...prev.slice(-4), `${job} · ${scenes[scene]}`])}
          >
            {queue.length >= 5 ? "Sample queue is full" : "Add to sample queue"}
          </button>
          <p aria-live="polite">Simulation only · No rendering</p>
          {queue.length > 0 && (
            <ul className="queue">
              {queue.map((item, index) => (
                <li key={`${item}-${index}`}>
                  <button
                    type="button"
                    aria-label={`Remove ${item}`}
                    onClick={() => setQueue((prev) => prev.filter((_, itemIndex) => itemIndex !== index))}
                  >
                    {item}
                    <span>Remove</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      );
    case 3:
      return (
        <>
          <label>
            Search this page’s feature index
            <input
              type="search"
              value={query}
              placeholder="Try lorebooks or image"
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>
          <p aria-live="polite">
            {matches.length} {matches.length === 1 ? "section" : "sections"} found. This is not the
            desktop manual.
          </p>
          {matches.map((group) => (
            <details key={group.title}>
              <summary>{group.title}</summary>
              {group.detail} {group.tools.join(" · ")}
            </details>
          ))}
        </>
      );
    case 4:
      return (
        <>
          <div className="row">
            <label>
              Character
              <select
                value={role}
                onChange={(event) => {
                  invalidate();
                  setRole(Number(event.target.value));
                }}
              >
                {cast.map((personOption, index) => (
                  <option key={personOption.name} value={index}>
                    {personOption.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              RP scene
              <select
                value={scene}
                onChange={(event) => {
                  invalidate();
                  setScene(Number(event.target.value));
                }}
              >
                {scenes.map((name, index) => (
                  <option key={name} value={index}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <h3>
            {person.name} · {person.role}
          </h3>
          <p className="reply">“{line}”</p>
          <p>Scene and character also feed the voiceover in Motion & sound.</p>
        </>
      );
    case 5:
      return (
        <>
          <p>Build a scene from your current selections. Changing them above starts this preview over.</p>
          <ol className="queue">
            {[`${scenes[scene]} · ${person.name}`, `${picture} · ${filter} · ${ratio}`, job].map(
              (value, index) => (
                <li key={value}>
                  <p>
                    {index < step ? "Done" : "Waiting"} · {value}
                  </p>
                </li>
              ),
            )}
          </ol>
          <button type="button" className="primary" onClick={() => setStep((value) => (value + 1) % 4)}>
            {step === 3 ? "Restart preview" : "Run next step"}
          </button>
          <p aria-live="polite">{Math.min(step, 3)}/3 simulated steps complete</p>
        </>
      );
    default:
      return (
        <>
          <p>Workspace appearance</p>
          <button type="button" className="chip" aria-pressed={dark} onClick={() => theme(!dark)}>
            Switch to {dark ? "light" : "dark"} theme
          </button>
          <p>Provider disconnected · No API key</p>
          <p>
            {saved.length} saved prompts · {queue.length} queued examples · This tab only
          </p>
          <p>Browser storage from older versions of this page is left untouched and is not read.</p>
        </>
      );
  }
}
