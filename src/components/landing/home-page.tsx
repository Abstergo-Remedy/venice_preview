import { useState } from "react";
import { ArrowRight, ArrowUpRight, Github, RotateCcw, Star } from "lucide-react";
import { asset, faqs, groups, repo, showDemo, studioHref } from "./content";
import { Demo } from "./demo";

export function HomePage() {
  const [area, setArea] = useState(0);
  const [session, setSession] = useState(0);
  const [dark, setDark] = useState(false);

  function open(index: number) {
    setArea(index);
    showDemo();
  }

  return (
    <div className="forge">
      <header>
        <nav aria-label="Page">
          <a className="brand" href="#top">
            <img width="36" height="36" src={asset("favicon.svg")} alt="" />
            Venice Forge
          </a>
          <a href="#features">Features</a>
          <a href="#demo">Demo</a>
          <a href={studioHref()}>Media studio</a>
          <a href="#access">API & pricing</a>
          <a className="outline" href={repo} rel="noreferrer">
            <Github size={17} />
            GitHub <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <div>
            <small>
              <Star size={15} fill="currentColor" /> Local-first desktop studio
            </small>
            <h1>
              One studio for
              <br />
              <em>every idea.</em>
            </h1>
            <p>
              Write, research and create images, video and sound in one workspace for the Venice
              API.
            </p>
            <div className="row">
              <a className="primary" href={studioHref()}>
                Open media studio <ArrowRight size={18} />
              </a>
              <a href="#demo">Try the sample ↓</a>
            </div>
          </div>
          <figure>
            <img
              src={asset("og.jpg")}
              alt="Pink-haired creator at a Venice Forge workstation overlooking the canals at dusk"
            />
            <figcaption>
              Venice Forge <span>✦</span> Desktop edition
            </figcaption>
          </figure>
        </section>
        <section id="demo">
          <div className="between">
            <h2>Inside the studio</h2>
            <small>Offline demo · Sample data</small>
          </div>
          <div className={dark ? "studio dark" : "studio"}>
            <aside aria-label="Studio areas">
              {groups.map(({ icon: Icon, title }, index) => (
                <button
                  type="button"
                  key={title}
                  aria-pressed={area === index}
                  onClick={() => setArea(index)}
                >
                  <Icon size={17} />
                  {title}
                </button>
              ))}
            </aside>
            <div className="panel" aria-label={groups[area].title}>
              <div className="between">
                <h3>{groups[area].title}</h3>
                <button
                  type="button"
                  onClick={() => {
                    setSession((value) => value + 1);
                    setDark(false);
                    setArea(0);
                  }}
                >
                  <RotateCcw size={15} />
                  Reset demo
                </button>
              </div>
              <Demo key={session} area={area} dark={dark} theme={setDark} />
            </div>
          </div>
        </section>
        <section id="features">
          <small>Desktop features</small>
          <h2>From first draft to final cut</h2>
          <p>
            These names match the Electron app. The studio above runs a local sample of each area.
            It does not call a model.
          </p>
          <div className="grid">
            {groups.map(({ title, icon: Icon, detail, tools }, index) => (
              <article key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{detail}</p>
                <details>
                  <summary>{tools.length} tools</summary>
                  {tools.join(" · ")}
                </details>
                <button type="button" onClick={() => open(index)}>
                  Try {title} <ArrowUpRight size={16} />
                </button>
              </article>
            ))}
          </div>
        </section>
        <section id="access">
          <h2>Access & pricing</h2>
          <div className="split">
            <div>
              <h3>This demo</h3>
              <p>Scripted replies and bundled artwork. Reset or reload and the tab forgets them.</p>
            </div>
            <div>
              <h3>Desktop beta</h3>
              <p>The Electron app keeps its workspace on your machine and uses the providers you add.</p>
            </div>
            <div>
              <h3>Media studio</h3>
              <p>Your Venice key stays in this tab. This site forwards requests and does not store the key.</p>
            </div>
            <div>
              <h3>What you pay</h3>
              <p>Forge does not sell a plan. Live generation is billed by Venice at their current rates.</p>
            </div>
          </div>
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          <div className="row">
            <a className="primary" href="https://docs.venice.ai/pricing" rel="noreferrer">
              API rates ↗
            </a>
            <a href="https://venice.ai/pricing" rel="noreferrer">
              Venice plans ↗
            </a>
            <a href={repo} rel="noreferrer">
              Source & setup ↗
            </a>
          </div>
        </section>
      </main>
      <footer>
        Venice Forge · Unofficial desktop client{" "}
        <a href="https://discord.gg/askvenice" rel="noreferrer">
          Venice Discord ↗
        </a>
      </footer>
    </div>
  );
}
