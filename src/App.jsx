import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  getTopics,
  getTopicsStats,
  getTopic,
  getWords,
  getWordsStats,
  getProgress,
  putProgress,
  deleteProgress,
} from "./api";

/* ============================================================
   B1 GRAMMATIK — Prüfungstrainer
   27 Themen · Auffrischung A1–A2 / Fundament / Kern / Feinschliff
   Blocktypen: regel · tabelle · liste · bsp
   Aufgabentypen: mc (Kreis) · luecke (Quadrat) · satzbau (Dreieck)
   ============================================================ */

/* ---------- helpers ---------- */

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/[.,!?;:]/g, "")
    .replace(/\s+/g, " ")
    .trim();

function Rich({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|_[^_]+_)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**"))
          return (
            <strong key={i} className="hl">
              {p.slice(2, -2)}
            </strong>
          );
        if (p.startsWith("_") && p.endsWith("_"))
          return (
            <em key={i} className="bsp">
              {p.slice(1, -1)}
            </em>
          );
        return <span key={i}>{p}</span>;
      })}
    </>
  );
}

const MARKS = { mc: "circle", luecke: "square", satzbau: "triangle" };
const MARK_LABEL = { mc: "Wahl", luecke: "Lücke", satzbau: "Satzbau" };
const TIER_KEYS = [0, 1, 2, 3];
const TIERS = {
  0: {
    name: "Auffrischung A1–A2",
    note: "Die Basis. Ein Fehler hier produziert automatisch drei Fehler auf B1-Niveau.",
  },
  1: {
    name: "Fundament B1",
    note: "Ohne diese Themen bricht alles andere zusammen.",
  },
  2: { name: "Kern B1", note: "Das eigentliche Prüfungsniveau." },
  3: {
    name: "Feinschliff",
    note: "Der Unterschied zwischen bestanden und gut bestanden.",
  },
};

function Mark({ type, size = 12 }) {
  const shape = MARKS[type];
  if (shape === "circle")
    return (
      <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
        <circle cx="6" cy="6" r="6" fill="currentColor" />
      </svg>
    );
  if (shape === "square")
    return (
      <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
        <rect width="12" height="12" fill="currentColor" />
      </svg>
    );
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
      <polygon points="6,0 12,12 0,12" fill="currentColor" />
    </svg>
  );
}

/* ---------- study blocks ---------- */

function Block({ b }) {
  if (b.t === "regel")
    return (
      <section className="blk">
        <h3 className="blk-h">{b.h}</h3>
        <ul className="regel-list">
          {b.punkte.map((p, i) => (
            <li key={i}>
              <Rich text={p} />
            </li>
          ))}
        </ul>
      </section>
    );

  if (b.t === "tabelle")
    return (
      <section className="blk">
        <h3 className="blk-h">{b.h}</h3>
        <div className="tab-scroll">
          <table className="tab">
            <thead>
              <tr>
                {b.kopf.map((k, i) => (
                  <th key={i}>{k}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.zeilen.map((z, i) => (
                <tr key={i}>
                  {z.map((c, j) => (
                    <td key={j} className={j === 0 ? "tab-first" : ""}>
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {b.hinweis && <p className="tab-note">{b.hinweis}</p>}
      </section>
    );

  if (b.t === "liste")
    return (
      <section className="blk">
        <h3 className="blk-h">{b.h}</h3>
        <dl className="dl">
          {b.items.map(([l, r], i) => (
            <div className="dl-row" key={i}>
              <dt>
                <Rich text={l} />
              </dt>
              <dd>
                <Rich text={r} />
              </dd>
            </div>
          ))}
        </dl>
      </section>
    );

  if (b.t === "bsp")
    return (
      <section className="blk">
        <h3 className="blk-h">{b.h}</h3>
        <div className="bsp-list">
          {b.paare.map(([de, note], i) => (
            <div className="bsp-row" key={i}>
              <div className="bsp-de">
                <Rich text={de} />
              </div>
              <div className="bsp-note">{note}</div>
            </div>
          ))}
        </div>
      </section>
    );

  return null;
}

/* ---------- exercises ---------- */

function MC({ ex, state, onAnswer }) {
  return (
    <div className="opts">
      {ex.o.map((o, i) => {
        let cls = "opt";
        if (state) {
          if (i === ex.a) cls += " opt-right";
          else if (i === state.picked) cls += " opt-wrong";
          else cls += " opt-dim";
        }
        return (
          <button
            key={i}
            className={cls}
            disabled={!!state}
            onClick={() => onAnswer(i === ex.a, { picked: i })}
          >
            <span className="opt-key">{String.fromCharCode(65 + i)}</span>
            <span>{o}</span>
          </button>
        );
      })}
    </div>
  );
}

function Luecke({ ex, state, onAnswer }) {
  const [v, setV] = useState("");
  const check = () => {
    if (!v.trim()) return;
    const ok = ex.a.some((a) => norm(a) === norm(v));
    onAnswer(ok, { typed: v });
  };
  return (
    <div className="fill">
      <input
        className={
          "fill-in" + (state ? (state.correct ? " fill-right" : " fill-wrong") : "")
        }
        value={state ? state.typed : v}
        disabled={!!state}
        placeholder="Antwort eintippen…"
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && check()}
        aria-label="Antwort"
      />
      {!state && (
        <button className="btn btn-solid" onClick={check}>
          Prüfen
        </button>
      )}
      {state && !state.correct && (
        <div className="fill-answer">
          Richtig: <strong>{ex.a[0]}</strong>
        </div>
      )}
    </div>
  );
}

function Satzbau({ ex, state, onAnswer }) {
  const [pool, setPool] = useState(() =>
    [...ex.chips].sort(() => Math.random() - 0.5)
  );
  const [built, setBuilt] = useState([]);
  const check = () => onAnswer(norm(built.join(" ")) === norm(ex.a), {
    built: built.join(" "),
  });
  const reset = () => {
    setBuilt([]);
    setPool([...ex.chips].sort(() => Math.random() - 0.5));
  };
  return (
    <div className="build">
      <div
        className={
          "build-line" +
          (state ? (state.correct ? " build-right" : " build-wrong") : "")
        }
      >
        {state ? (
          <span>{state.built}</span>
        ) : built.length === 0 ? (
          <span className="build-ghost">Wörter unten antippen →</span>
        ) : (
          built.map((w, i) => (
            <button
              key={i}
              className="chip chip-placed"
              onClick={() => {
                setBuilt(built.filter((_, j) => j !== i));
                setPool([...pool, w]);
              }}
            >
              {w}
            </button>
          ))
        )}
      </div>

      {!state && (
        <>
          <div className="pool">
            {pool.map((w, i) => (
              <button
                key={i}
                className="chip"
                onClick={() => {
                  setBuilt([...built, w]);
                  setPool(pool.filter((_, j) => j !== i));
                }}
              >
                {w}
              </button>
            ))}
          </div>
          <div className="build-actions">
            <button className="btn btn-ghost" onClick={reset}>
              Zurücksetzen
            </button>
            <button className="btn btn-solid" disabled={pool.length > 0} onClick={check}>
              Prüfen
            </button>
          </div>
        </>
      )}

      {state && !state.correct && (
        <div className="fill-answer">
          Richtig: <strong>{ex.a}</strong>
        </div>
      )}
    </div>
  );
}

/* ---------- app ---------- */

const WORTART = {n:'Nomen',v:'Verb',a:'Adjektiv',d:'Adverb',p:'Präposition',k:'Konjunktion',z:'Zahl',r:'Pronomen',t:'Artikel',i:'Partikel',j:'Ausruf',x:'Ausdruck',s:'Sonstiges'};

const WA_GRUPPEN = {
  Alle: null,
  Nomen: ["n"],
  Verben: ["v"],
  Adjektive: ["a"],
  Adverbien: ["d"],
  Funktionswörter: ["p", "k", "r", "t", "i", "j"],
  Zahlen: ["z"],
};

const ART_FARBE = { der: "art-der", die: "art-die", das: "art-das" };

/* ---------- Wortschatz: Bildschirm ---------- */

function useDebounced(value, delay) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function Wortschatz() {
  const [level, setLevel] = useState("A1");
  const [gruppe, setGruppe] = useState("Alle");
  const [suche, setSuche] = useState("");
  const sucheDebounced = useDebounced(suche, 300);
  const [offen, setOffen] = useState(null);

  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [laden, setLaden] = useState(true);
  const [mehrLaden, setMehrLaden] = useState(false);
  const [fehler, setFehler] = useState(null);

  const [stats, setStats] = useState(null);

  useEffect(() => {
    getWordsStats()
      .then(setStats)
      .catch(() => {});
  }, []);

  const filter = useMemo(
    () => ({
      level: level === "Alle" ? undefined : level,
      wortart: WA_GRUPPEN[gruppe] ? WA_GRUPPEN[gruppe].join(",") : undefined,
      q: sucheDebounced.trim() || undefined,
    }),
    [level, gruppe, sucheDebounced]
  );

  useEffect(() => {
    let abgebrochen = false;
    setLaden(true);
    setOffen(null);
    setItems([]);
    getWords({ ...filter, page: 1 })
      .then((res) => {
        if (abgebrochen) return;
        setItems(res.items);
        setPage(res.page);
        setTotalPages(res.totalPages);
        setTotal(res.total);
        setFehler(null);
      })
      .catch((e) => !abgebrochen && setFehler(e.message))
      .finally(() => !abgebrochen && setLaden(false));
    return () => {
      abgebrochen = true;
    };
  }, [filter]);

  const mehr = () => {
    setMehrLaden(true);
    getWords({ ...filter, page: page + 1 })
      .then((res) => {
        setItems((prev) => [...prev, ...res.items]);
        setPage(res.page);
        setTotalPages(res.totalPages);
      })
      .catch((e) => setFehler(e.message))
      .finally(() => setMehrLaden(false));
  };

  const zaehler = stats?.byLevel || { A1: 0, A2: 0, B1: 0 };
  const uebSchon = stats?.translatedByLevel || { A1: 0, A2: 0, B1: 0 };

  if (fehler) return <div className="wl-info">Wortschatz konnte nicht geladen werden: {fehler}</div>;

  return (
    <>
      <div className="wl-bar">
        <div className="wl-tabs" role="tablist">
          {["A1", "A2", "B1", "Alle"].map((l) => (
            <button
              key={l}
              role="tab"
              aria-selected={level === l}
              className={"wl-tab" + (level === l ? " an" : "")}
              onClick={() => setLevel(l)}
            >
              {l}
              <small>{l === "Alle" ? (stats?.total ?? "…") : zaehler[l]}</small>
            </button>
          ))}
        </div>
        <input
          className="wl-suche"
          value={suche}
          onChange={(e) => setSuche(e.target.value)}
          placeholder="Wort suchen …"
          aria-label="Wort suchen"
        />
      </div>

      <div className="wl-chips">
        {Object.keys(WA_GRUPPEN).map((g) => (
          <button
            key={g}
            className={"wl-chip" + (gruppe === g ? " an" : "")}
            onClick={() => setGruppe(g)}
          >
            {g}
          </button>
        ))}
      </div>

      <div className="wl-meta">
        <span className="mono">
          {total} {total === 1 ? "Wort" : "Wörter"}
          {level !== "Alle" && uebSchon[level] > 0 && (
            <> · {uebSchon[level]} mit Übersetzung</>
          )}
        </span>
      </div>

      <div className="wl-list">
        {items.map((w) => {
          const d = w.en ? { en: w.en, tr: w.tr, bsp: w.bsp, bsp_en: w.bsp_en } : null;
          const auf = offen === (w.level + w.lemma);
          return (
            <div key={w.level + w.lemma} className={"wl-item" + (auf ? " auf" : "")}>
              <button
                className="wl-head"
                onClick={() => setOffen(auf ? null : w.level + w.lemma)}
              >
                <span className="wl-wort">
                  {w.artikel && (
                    <span className={"wl-art " + (ART_FARBE[w.artikel] || "")}>
                      {w.artikel}
                    </span>
                  )}
                  <span className="wl-lemma">
                    {w.lemma}
                    {w.nurPlural && <span className="wl-pl-tag"> pl.</span>}
                  </span>
                </span>
                <span className="wl-rechts">
                  {d && !auf && <span className="wl-vorschau">{d.en}</span>}
                  <span className="wl-pos">{WORTART[w.wortart] || w.wortart}</span>
                  <span className={"wl-lvl lvl-" + w.level}>{w.level}</span>
                </span>
              </button>

              {auf && (
                <div className="wl-body">
                  {d ? (
                    <>
                      <div className="wl-uebs">
                        <div className="wl-ueb">
                          <span className="wl-flag">EN</span>
                          {d.en}
                        </div>
                        <div className="wl-ueb">
                          <span className="wl-flag">TR</span>
                          {d.tr}
                        </div>
                      </div>
                      {d.bsp && (
                        <div className="wl-bsp">
                          <div className="wl-bsp-de">{d.bsp}</div>
                          <div className="wl-bsp-en">{d.bsp_en}</div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="wl-lade">
                      Für dieses Wort liegt noch keine Übersetzung vor.
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {laden && <div className="wl-info">Lädt …</div>}

      {!laden && page < totalPages && (
        <button className="wl-mehr" onClick={mehr} disabled={mehrLaden}>
          {mehrLaden
            ? "Lädt …"
            : `Weitere ${Math.min(80, total - items.length)} von ${
                total - items.length
              } anzeigen`}
        </button>
      )}

      {!laden && total === 0 && <div className="wl-info">Kein Wort gefunden.</div>}

      <div className="wl-quelle">
        Wortlisten: Goethe-Zertifikat A1 · A2 · B1, Quelle: DWDS (dwds.de).{" "}
        {stats?.total ?? "…"} Wörter, dedupliziert nach niedrigstem Niveau.
        Übersetzungen und Beispielsätze werden Wort für Wort ergänzt — aktuell
        vollständig für A1.
      </div>
    </>
  );
}

export default function B1Trainer() {
  const [seite, setSeite] = useState("grammatik"); // grammatik | wortschatz
  const [view, setView] = useState("home"); // home | lernen | ueben | fertig
  const [topicId, setTopicId] = useState(null);
  const [idx, setIdx] = useState(0);
  const [state, setState] = useState(null);
  const [progress, setProgress] = useState({});
  const [dark, setDark] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tierData, setTierData] = useState(() =>
    Object.fromEntries(TIER_KEYS.map((t) => [t, { items: [], page: 0, totalPages: 1 }]))
  );
  const [topicsStats, setTopicsStats] = useState({ totalTopics: 0, totalExercises: 0 });
  const [topicsLoading, setTopicsLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [topic, setTopic] = useState(null); // full detail of the open topic
  const [topicLoading, setTopicLoading] = useState(false);
  const topicCache = useRef({});

  const loadTierPage = (tier, page) => {
    setTierData((d) => ({ ...d, [tier]: { ...d[tier], loading: true } }));
    return getTopics({ tier, page }).then((res) => {
      setTierData((d) => ({
        ...d,
        [tier]: {
          items: page === 1 ? res.items : [...d[tier].items, ...res.items],
          page: res.page,
          totalPages: res.totalPages,
          loading: false,
        },
      }));
    });
  };

  useEffect(() => {
    Promise.all([
      ...TIER_KEYS.map((t) => loadTierPage(t, 1)),
      getProgress().then(setProgress),
      getTopicsStats().then(setTopicsStats),
    ])
      .catch((e) => setLoadError(e.message))
      .finally(() => setTopicsLoading(false));
  }, []);

  // Fetch the open topic's full content (study blocks, traps, exercises) on
  // demand, since the home screen only ever loads lightweight summaries.
  useEffect(() => {
    if (!topicId) return;
    if (topicCache.current[topicId]) {
      setTopic(topicCache.current[topicId]);
      return;
    }
    setTopic(null);
    setTopicLoading(true);
    getTopic(topicId)
      .then((t) => {
        topicCache.current[topicId] = t;
        setTopic(t);
      })
      .catch((e) => setLoadError(e.message))
      .finally(() => setTopicLoading(false));
  }, [topicId]);

  // Paint the host page behind the app, or short screens show a white gap below.
  useEffect(() => {
    const bg = dark ? "#101215" : "#FCFBF9";
    const prevBody = document.body.style.background;
    const prevHtml = document.documentElement.style.background;
    document.body.style.background = bg;
    document.body.style.margin = "0";
    document.documentElement.style.background = bg;
    return () => {
      document.body.style.background = prevBody;
      document.documentElement.style.background = prevHtml;
    };
  }, [dark]);

  const scoreOf = (t) => {
    const p = progress[t.id] || {};
    const right = Object.values(p).filter(Boolean).length;
    const total = t.ueCount;
    return { right, total, pct: total ? right / total : 0 };
  };

  const totals = useMemo(() => {
    let right = 0;
    Object.values(progress).forEach((exMap) => {
      right += Object.values(exMap).filter(Boolean).length;
    });
    return { right, total: topicsStats.totalExercises };
  }, [progress, topicsStats]);

  const openTopic = (id) => {
    setTopicId(id);
    setIdx(0);
    setState(null);
    setView("lernen");
    window.scrollTo?.(0, 0);
  };

  const answer = (correct, meta) => {
    setState({ correct, ...meta });
    setProgress({
      ...progress,
      [topic.id]: { ...(progress[topic.id] || {}), [idx]: correct },
    });
    setSaving(true);
    putProgress(topic.id, idx, correct)
      .catch(() => {
        /* Schreiben fehlgeschlagen — Fortschritt bleibt in dieser Sitzung erhalten */
      })
      .finally(() => setSaving(false));
  };

  const resetProgress = () => {
    setProgress({});
    deleteProgress().catch(() => {
      /* Schreiben fehlgeschlagen — Fortschritt bleibt in dieser Sitzung erhalten */
    });
  };

  const nextEx = () => {
    setState(null);
    if (idx + 1 < topic.ue.length) setIdx(idx + 1);
    else setView("fertig");
  };

  const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&display=swap');

.b1 * { box-sizing:border-box; }
.b1 {
  font-family:'Inter',system-ui,-apple-system,sans-serif;
  line-height:1.6; color:var(--text); background:var(--bg);
  min-height:100vh; min-height:100dvh; width:100%;
  padding:0 0 max(64px, env(safe-area-inset-bottom));
  overflow-x:hidden;
  -webkit-tap-highlight-color:transparent;
  -webkit-text-size-adjust:100%;
  transition:background .25s ease, color .25s ease;
}
.b1 button { -webkit-tap-highlight-color:transparent; touch-action:manipulation; }
.b1.dark {
  --bg:#101215; --surface:#181B20; --surface-2:#1F2329;
  --text:#E7E5E0; --muted:#8A8F98; --line:#2A2F36;
  --accent:#7B9BFF; --accent-soft:#7B9BFF22;
  --wrong:#FF6B5A; --wrong-soft:#FF6B5A1F;
  --gold:#E8B349; --gold-soft:#E8B34922;
}
.b1.light {
  --bg:#FCFBF9; --surface:#FFFFFF; --surface-2:#F3F1EC;
  --text:#1B1D21; --muted:#767B84; --line:#E2E0DA;
  --accent:#2F4FD8; --accent-soft:#2F4FD810;
  --wrong:#CE3A2A; --wrong-soft:#CE3A2A10;
  --gold:#B07C14; --gold-soft:#B07C1416;
}
.b1 .wrap { max-width:760px; margin:0 auto; padding:0 22px; }
.b1 .mono {
  font-size:11px; font-weight:500; letter-spacing:.09em;
  text-transform:uppercase; color:var(--muted);
}

/* header */
.b1 .kopf { border-bottom:1px solid var(--line); margin-bottom:30px; padding:34px 0 22px; }
.b1 .kopf-in { display:flex; align-items:flex-end; justify-content:space-between; gap:20px; flex-wrap:wrap; }
.b1 h1 {
  font-family:'Inter',sans-serif; font-weight:500; font-size:40px;
  line-height:1.05; letter-spacing:-0.015em; margin:0;
}
.b1 h1 em { font-style:italic; color:var(--accent); }
.b1 .kopf-right { display:flex; align-items:center; gap:16px; }
.b1 .kopf-meta { text-align:right; }
.b1 .kopf-meta b {
  display:block; font-family:'Inter',sans-serif; font-weight:500;
  font-size:24px; line-height:1.2; font-variant-numeric:tabular-nums;
}
.b1 .kopf-meta small {
  font-size:11px; font-weight:500; letter-spacing:.08em;
  text-transform:uppercase; color:var(--muted);
}
.b1 .theme {
  width:34px; height:34px; border-radius:50%; border:1px solid var(--line);
  background:var(--surface); color:var(--muted); cursor:pointer;
  display:grid; place-items:center; flex-shrink:0;
}
.b1 .theme:hover { color:var(--text); border-color:var(--muted); }
.b1 .theme:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }

/* topic list */

.b1 .stufe { margin:38px 0 6px; display:flex; align-items:baseline; gap:12px; }
.b1 .stufe::after { content:''; flex:1; height:1px; background:var(--line); }
.b1 .stufe-note { font-size:13px; color:var(--muted); margin:0 0 12px; }
.b1 .karte {
  position:relative; overflow:hidden;
  width:100%; text-align:left; background:var(--surface);
  border:1px solid var(--line); border-radius:9px;
  padding:15px 18px; margin-bottom:6px; cursor:pointer;
  display:flex; align-items:center; gap:18px; font:inherit; color:inherit;
  transition:border-color .14s, background .14s, transform .14s;
}
.b1 .karte-fill {
  position:absolute; left:0; top:0; bottom:0;
  background:var(--accent-soft); pointer-events:none;
  transition:width .35s ease;
}
.b1 .karte-voll { border-color:var(--gold); }
.b1 .karte-voll .karte-fill { background:var(--gold-soft); }
.b1 .karte > *:not(.karte-fill) { position:relative; }
.b1 .karte:hover { border-color:var(--accent); background:var(--surface-2); transform:translateX(3px); }
.b1 .karte:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.b1 .karte-n { font-size:12px; font-weight:600; color:var(--muted); font-variant-numeric:tabular-nums; }
.b1 .karte-txt { flex:1; min-width:0; }
.b1 .karte-t { display:block; font-family:'Inter',sans-serif; font-weight:500; font-size:19px; line-height:1.3; }
.b1 .karte-u { display:block; font-size:13px; color:var(--muted); }
.b1 .karte-score {
  font-size:12px; font-weight:600; color:var(--muted); white-space:nowrap;
  font-variant-numeric:tabular-nums; padding:3px 9px; border-radius:99px; background:var(--surface-2);
}
.b1 .karte-score.voll { color:var(--gold); background:var(--gold-soft); }

/* study */
.b1 .zurueck {
  background:none; border:none; padding:0; margin:28px 0 18px; cursor:pointer;
  font-size:12px; font-weight:500; letter-spacing:.06em;
  text-transform:uppercase; color:var(--muted);
}
.b1 .zurueck:hover { color:var(--accent); }
.b1 h2 {
  font-family:'Inter',sans-serif; font-weight:500; font-size:34px;
  line-height:1.15; letter-spacing:-0.015em; margin:0 0 2px;
}
.b1 .h2sub { color:var(--muted); font-size:15px; }

.b1 .kern {
  margin:22px 0 8px; padding:18px 20px; border-radius:10px;
  background:var(--accent-soft); border-left:3px solid var(--accent);
  font-family:'Inter',sans-serif; font-size:19px; line-height:1.5;
}

.b1 .blk { margin-top:30px; }
.b1 .blk-h {
  font-size:12px; font-weight:600; letter-spacing:.08em; text-transform:uppercase;
  color:var(--muted); margin:0 0 12px; padding-bottom:8px; border-bottom:1px solid var(--line);
}
.b1 .regel-list { margin:0; padding:0; list-style:none; }
.b1 .regel-list li {
  padding:9px 0 9px 18px; border-left:2px solid var(--line);
  margin-bottom:8px; font-size:15.5px;
}
.b1 .regel-list li:last-child { margin-bottom:0; }
.b1 .hl { font-weight:600; color:var(--text); background:var(--gold-soft); padding:1px 4px; border-radius:3px; }
.b1 .bsp { font-family:'Inter',sans-serif; font-style:italic; font-size:17px; color:var(--accent); }

/* table */
.b1 .tab-scroll { overflow-x:auto; border:1px solid var(--line); border-radius:9px; }
.b1 .tab { width:100%; border-collapse:collapse; font-size:14.5px; min-width:min(100%,520px); }
.b1 .tab th {
  text-align:left; padding:10px 14px; background:var(--surface-2);
  font-size:11px; font-weight:600; letter-spacing:.07em; text-transform:uppercase;
  color:var(--muted); border-bottom:1px solid var(--line); white-space:nowrap;
}
.b1 .tab td { padding:10px 14px; border-bottom:1px solid var(--line); vertical-align:top; }
.b1 .tab tr:last-child td { border-bottom:none; }
.b1 .tab tbody tr:hover { background:var(--surface); }
.b1 .tab-first { font-weight:600; color:var(--accent); white-space:nowrap; }
.b1 .tab .hl { background:transparent; padding:0; color:var(--gold); }
.b1 .tab-note { margin:10px 2px 0; font-size:13.5px; color:var(--muted); line-height:1.5; }

/* definition list */
.b1 .dl { margin:0; border:1px solid var(--line); border-radius:9px; overflow:hidden; }
.b1 .dl-row {
  display:grid; grid-template-columns:minmax(150px,32%) 1fr; gap:16px;
  padding:10px 14px; border-bottom:1px solid var(--line);
}
.b1 .dl-row:last-child { border-bottom:none; }
.b1 .dl-row:hover { background:var(--surface); }
.b1 .dl dt { font-weight:600; font-size:14.5px; color:var(--accent); }
.b1 .dl dt .hl { background:transparent; padding:0; color:var(--accent); }
.b1 .dl dd { margin:0; font-size:14.5px; color:var(--text); }
.b1 .dl dd .hl { background:var(--gold-soft); }

/* examples */
.b1 .bsp-list { border:1px solid var(--line); border-radius:9px; overflow:hidden; }
.b1 .bsp-row { padding:12px 16px; border-bottom:1px solid var(--line); }
.b1 .bsp-row:last-child { border-bottom:none; }
.b1 .bsp-de { font-family:'Inter',sans-serif; font-size:18px; line-height:1.45; }
.b1 .bsp-de .hl { background:var(--gold-soft); font-family:'Inter',sans-serif; }
.b1 .bsp-note { font-size:13px; color:var(--muted); margin-top:2px; }

/* traps + english + exam */
.b1 .fallen { margin-top:30px; }
.b1 .falle-item {
  padding:12px 16px; border-radius:8px; background:var(--wrong-soft);
  margin-bottom:8px; font-size:14.5px; line-height:1.55;
}
.b1 .falle-item .hl { background:transparent; padding:0; color:var(--wrong); }
.b1 .notiz {
  margin-top:14px; padding:16px 18px; border-radius:10px;
  background:var(--surface-2); font-size:14.5px;
}
.b1 .notiz-l { display:block; margin-bottom:5px; }
.b1 .pruef {
  margin-top:10px; padding:16px 18px; border-radius:10px;
  background:var(--surface); border:1px solid var(--line);
  border-left:3px solid var(--gold); font-size:14.5px;
}
.b1 .pruef-l { display:block; margin-bottom:5px; color:var(--gold); }

.b1 .cta {
  width:100%; margin-top:26px; padding:15px; cursor:pointer;
  border:1px solid var(--accent); border-radius:8px;
  background:var(--accent); color:var(--bg);
  font-family:'Inter',sans-serif; font-weight:600; font-size:15px;
}
.b1.light .cta { color:#fff; }
.b1 .cta:hover { filter:brightness(1.1); }
.b1 .cta:focus-visible { outline:2px solid var(--text); outline-offset:2px; }

/* exercise */
.b1 .fortschritt { display:flex; gap:4px; margin:0 0 24px; }
.b1 .balken { flex:1; height:3px; border-radius:2px; background:var(--line); }
.b1 .balken.on { background:var(--accent); }
.b1 .balken.jetzt { background:var(--text); }
.b1 .typ { display:inline-flex; align-items:center; gap:8px; color:var(--accent); margin-bottom:14px; }
.b1 .frage {
  font-family:'Inter',sans-serif; font-size:24px; line-height:1.45;
  margin-bottom:24px; letter-spacing:-0.005em;
}
.b1 .opts { display:flex; flex-direction:column; gap:8px; }
.b1 .opt {
  display:flex; align-items:center; gap:14px; width:100%; text-align:left;
  padding:14px 18px; border:1px solid var(--line); border-radius:8px;
  background:var(--surface); font:inherit; font-size:15.5px; color:inherit; cursor:pointer;
}
.b1 .opt:hover:not(:disabled) { border-color:var(--accent); background:var(--surface-2); }
.b1 .opt:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.b1 .opt-key { font-size:12px; font-weight:600; color:var(--muted); }
.b1 .opt-right { border-color:var(--accent); background:var(--accent-soft); }
.b1 .opt-right .opt-key { color:var(--accent); }
.b1 .opt-wrong { border-color:var(--wrong); background:var(--wrong-soft); }
.b1 .opt-wrong .opt-key { color:var(--wrong); }
.b1 .opt-dim { opacity:.35; }

.b1 .fill { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
.b1 .fill-in {
  flex:1; min-width:200px; padding:14px 16px; border-radius:8px;
  border:1px solid var(--line); background:var(--surface);
  font-family:'Inter',sans-serif; font-size:19px; color:var(--text);
}
.b1 .fill-in::placeholder { font-family:'Inter',sans-serif; font-size:15px; color:var(--muted); }
.b1 .fill-in:focus { outline:none; border-color:var(--accent); }
.b1 .fill-right { border-color:var(--accent); background:var(--accent-soft); }
.b1 .fill-wrong { border-color:var(--wrong); background:var(--wrong-soft); }
.b1 .fill-answer { width:100%; font-size:14px; margin-top:10px; color:var(--muted); }
.b1 .fill-answer strong {
  font-family:'Inter',sans-serif; font-style:italic; font-size:17px;
  color:var(--accent); font-weight:500;
}

.b1 .build-line {
  min-height:58px; border:1px solid var(--line); border-radius:8px;
  background:var(--surface); padding:9px; margin-bottom:14px;
  display:flex; flex-wrap:wrap; gap:6px; align-items:center;
  font-family:'Inter',sans-serif; font-size:19px;
}
.b1 .build-right { border-color:var(--accent); background:var(--accent-soft); padding:16px; }
.b1 .build-wrong { border-color:var(--wrong); background:var(--wrong-soft); padding:16px; }
.b1 .build-ghost { font-family:'Inter',sans-serif; color:var(--muted); font-size:14px; padding-left:6px; }
.b1 .pool { display:flex; flex-wrap:wrap; gap:6px; margin-bottom:16px; }
.b1 .chip {
  padding:9px 14px; border:1px solid var(--line); border-radius:7px;
  background:var(--surface); font-family:'Inter',sans-serif; font-size:18px;
  color:var(--text); cursor:pointer;
}
.b1 .chip:hover { border-color:var(--accent); background:var(--surface-2); }
.b1 .chip:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.b1 .chip-placed { background:var(--accent-soft); border-color:var(--accent); }
.b1 .build-actions { display:flex; gap:8px; justify-content:flex-end; }

.b1 .btn {
  padding:12px 20px; border-radius:8px; cursor:pointer;
  font-family:'Inter',sans-serif; font-size:14px; font-weight:500;
  border:1px solid var(--line); background:var(--surface); color:var(--text);
}
.b1 .btn:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.b1 .btn-solid { background:var(--accent); border-color:var(--accent); color:var(--bg); font-weight:600; }
.b1.light .btn-solid { color:#fff; }
.b1 .btn-solid:hover:not(:disabled) { filter:brightness(1.1); }
.b1 .btn-solid:disabled { opacity:.3; cursor:not-allowed; }
.b1 .btn-ghost:hover { border-color:var(--muted); }

.b1 .warum {
  margin-top:20px; padding:16px 18px; border-radius:9px;
  background:var(--surface); border:1px solid var(--line);
  border-left-width:3px; font-size:15px; line-height:1.6;
}
.b1 .warum.ja { border-left-color:var(--accent); }
.b1 .warum.nein { border-left-color:var(--wrong); }
.b1 .warum-l {
  display:block; margin-bottom:5px; font-size:11px; font-weight:600;
  letter-spacing:.09em; text-transform:uppercase;
}
.b1 .warum.ja .warum-l { color:var(--accent); }
.b1 .warum.nein .warum-l { color:var(--wrong); }
.b1 .warum .hl { background:transparent; padding:0; color:var(--accent); }

.b1 .fertig { text-align:center; padding:56px 0; }
.b1 .fertig-zahl {
  font-family:'Inter',sans-serif; font-weight:500; font-size:80px; line-height:1;
  color:var(--accent); letter-spacing:-0.03em; font-variant-numeric:tabular-nums;
}
.b1 .fertig-txt { color:var(--muted); margin:10px 0 30px; font-size:15px; }
.b1 .fertig-btns { display:flex; gap:8px; justify-content:center; flex-wrap:wrap; }

.b1 .fuss {
  margin-top:48px; padding-top:18px; border-top:1px solid var(--line);
  display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;
  font-size:11px; font-weight:500; letter-spacing:.07em;
  text-transform:uppercase; color:var(--muted);
}
.b1 .fuss button {
  background:none; border:none; font:inherit; color:var(--muted);
  cursor:pointer; text-decoration:underline; text-underline-offset:3px;
}
.b1 .fuss button:hover { color:var(--wrong); }
.b1 .legende { display:flex; gap:16px; }
.b1 .legende span { display:inline-flex; align-items:center; gap:6px; }


/* ---------- Wortschatz ---------- */
.b1 .wl-bar { display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:12px; }
.b1 .wl-tabs { display:flex; gap:6px; background:var(--surface); border:1px solid var(--line); border-radius:9px; padding:4px; }
.b1 .wl-tab {
  border:none; background:none; cursor:pointer; padding:8px 14px; border-radius:6px;
  font-family:'Inter',sans-serif; font-size:14px; font-weight:600; color:var(--muted);
  display:flex; align-items:center; gap:6px;
}
.b1 .wl-tab.an { background:var(--accent); color:var(--bg); }
.b1.light .wl-tab.an { color:#fff; }
.b1 .wl-tab small { font-size:10.5px; font-weight:500; opacity:.75; font-variant-numeric:tabular-nums; }
.b1 .wl-tab:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }

.b1 .wl-suche {
  flex:1; min-width:160px; padding:11px 14px; border-radius:9px;
  border:1px solid var(--line); background:var(--surface); color:var(--text);
  font-family:'Inter',sans-serif; font-size:14.5px;
}
.b1 .wl-suche:focus { outline:none; border-color:var(--accent); }
.b1 .wl-suche::placeholder { color:var(--muted); }

.b1 .wl-chips { display:flex; flex-wrap:wrap; gap:7px; margin-bottom:16px; }
.b1 .wl-chip {
  padding:7px 13px; border-radius:99px; border:1px solid var(--line);
  background:var(--surface); color:var(--muted); font-size:13px; font-weight:500; cursor:pointer;
}
.b1 .wl-chip:hover { border-color:var(--accent); color:var(--text); }
.b1 .wl-chip.an { background:var(--accent-soft); border-color:var(--accent); color:var(--accent); }
.b1 .wl-chip:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }

.b1 .wl-meta { margin:2px 2px 10px; }

.b1 .wl-list { border:1px solid var(--line); border-radius:10px; overflow:hidden; }
.b1 .wl-item { border-bottom:1px solid var(--line); }
.b1 .wl-item:last-child { border-bottom:none; }
.b1 .wl-item.auf { background:var(--surface); }
.b1 .wl-head {
  display:flex; align-items:center; justify-content:space-between; gap:12px;
  width:100%; padding:12px 16px; border:none; background:none; cursor:pointer;
  text-align:left; font:inherit; color:inherit;
}
.b1 .wl-head:hover { background:var(--surface); }
.b1 .wl-head:focus-visible { outline:2px solid var(--accent); outline-offset:-2px; }

.b1 .wl-wort { display:flex; align-items:baseline; gap:9px; min-width:0; }
.b1 .wl-art {
  font-family:'Inter',sans-serif; font-style:italic; font-size:14px;
  color:var(--muted); flex-shrink:0; width:28px;
}
.b1 .wl-art.art-der { color:var(--accent); }
.b1 .wl-art.art-die { color:var(--wrong); }
.b1 .wl-art.art-das { color:var(--gold); }
.b1 .wl-lemma { font-family:'Inter',sans-serif; font-size:17.5px; }
.b1 .wl-pl-tag { font-family:'Inter',sans-serif; font-size:11px; color:var(--muted); }

.b1 .wl-rechts { display:flex; align-items:center; gap:8px; flex-shrink:0; }
.b1 .wl-vorschau {
  font-size:13px; color:var(--muted); max-width:140px; overflow:hidden;
  text-overflow:ellipsis; white-space:nowrap;
}
.b1 .wl-pos {
  font-size:11px; font-weight:500; color:var(--muted);
  padding:3px 9px; border-radius:99px; background:var(--surface-2); white-space:nowrap;
}
.b1 .wl-lvl {
  font-size:10.5px; font-weight:700; letter-spacing:.03em;
  padding:3px 8px; border-radius:6px; color:var(--bg);
}
.b1 .wl-lvl.lvl-A1 { background:var(--accent); }
.b1 .wl-lvl.lvl-A2 { background:var(--gold); }
.b1 .wl-lvl.lvl-B1 { background:var(--wrong); }
.b1.light .wl-lvl { color:#fff; }

.b1 .wl-body { padding:2px 16px 16px; }
.b1 .wl-uebs { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:10px; }
.b1 .wl-ueb {
  display:flex; align-items:center; gap:8px; padding:8px 12px; border-radius:8px;
  background:var(--accent-soft); font-size:14.5px;
}
.b1 .wl-flag {
  font-size:10px; font-weight:700; letter-spacing:.04em; color:var(--accent);
  background:var(--surface); padding:2px 6px; border-radius:5px;
}
.b1 .wl-bsp { padding:10px 12px; border-radius:8px; background:var(--surface-2); }
.b1 .wl-bsp-de { font-family:'Inter',sans-serif; font-size:16px; }
.b1 .wl-bsp-en { font-size:13px; color:var(--muted); margin-top:3px; }
.b1 .wl-lade { font-size:13.5px; color:var(--muted); padding:6px 2px; }

.b1 .wl-mehr {
  width:100%; margin-top:14px; padding:14px; border-radius:9px;
  border:1px dashed var(--line); background:none; color:var(--muted);
  font:inherit; font-size:14px; cursor:pointer;
}
.b1 .wl-mehr:hover { border-color:var(--accent); color:var(--accent); }

.b1 .wl-info {
  text-align:center; padding:40px 20px; color:var(--muted); font-size:14.5px;
}
.b1 .wl-quelle {
  margin-top:22px; padding-top:16px; border-top:1px solid var(--line);
  font-size:12px; color:var(--muted); line-height:1.6;
}

/* nav between Grammatik and Wortschatz */
.b1 .haupt-nav {
  display:flex; gap:6px; background:var(--surface); border:1px solid var(--line);
  border-radius:10px; padding:4px; margin-bottom:26px;
}
.b1 .haupt-nav button {
  flex:1; border:none; background:none; cursor:pointer; padding:11px;
  border-radius:7px; font-family:'Inter',sans-serif; font-size:14px; font-weight:600;
  color:var(--muted);
}
.b1 .haupt-nav button.an { background:var(--accent); color:var(--bg); }
.b1.light .haupt-nav button.an { color:#fff; }
.b1 .haupt-nav button:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }

@media (max-width:430px) {
  .b1 .wl-tabs { flex:1; }
  .b1 .wl-tab { flex:1; justify-content:center; padding:8px 6px; }
  .b1 .wl-suche { flex-basis:100%; }
  .b1 .wl-art { width:24px; font-size:13px; }
  .b1 .wl-lemma { font-size:16px; }
  .b1 .wl-pos { display:none; }
}

/* ---------- tablet ---------- */
@media (max-width:900px) {
  .b1 .wrap { padding:0 20px; }
  .b1 h1 { font-size:36px; }
  .b1 h2 { font-size:30px; }
  .b1 .frage { font-size:22px; }
  .b1 .kern { font-size:18px; }
}

/* ---------- small tablet / large phone ---------- */
@media (max-width:700px) {
  .b1 .wrap { padding:0 16px; }
  .b1 .kopf { padding:26px 0 18px; margin-bottom:24px; }
  .b1 .kopf-in { flex-direction:row; align-items:center; }
  .b1 h1 { font-size:28px; }
  .b1 .kopf-meta { text-align:right; }
  .b1 .kopf-meta b { font-size:20px; }

  .b1 h2 { font-size:26px; }
  .b1 .h2sub { font-size:14px; }
  .b1 .kern { font-size:17px; padding:16px; }
  .b1 .blk { margin-top:26px; }

  .b1 .karte { padding:14px 15px; gap:13px; }
  .b1 .karte-t { font-size:17px; }
  .b1 .karte-u { font-size:12.5px; }

  .b1 .dl-row { grid-template-columns:1fr; gap:2px; padding:11px 14px; }
  .b1 .regel-list li { font-size:15px; }
  .b1 .bsp-de { font-size:17px; }

  .b1 .frage { font-size:20px; margin-bottom:20px; }
  .b1 .opt { padding:15px 16px; font-size:15px; }
  .b1 .chip { padding:11px 14px; font-size:17px; }
  .b1 .build-line { font-size:17px; }
  .b1 .fill-in { font-size:17px; padding:15px 14px; }
  .b1 .btn { padding:13px 18px; }
  .b1 .cta { padding:16px; }

  .b1 .fertig { padding:40px 0; }
  .b1 .fertig-zahl { font-size:64px; }
}

/* ---------- phone ---------- */
@media (max-width:430px) {
  .b1 .wrap { padding:0 14px; }
  .b1 h1 { font-size:24px; }
  .b1 h2 { font-size:23px; }
  .b1 .frage { font-size:19px; }
  .b1 .kern { font-size:16px; }

  .b1 .karte-n { display:none; }
  .b1 .karte { padding:13px 14px; gap:10px; }

  .b1 .tab { font-size:13.5px; }
  .b1 .tab th, .b1 .tab td { padding:9px 11px; }
  .b1 .tab-scroll { position:relative; }

  .b1 .fill { flex-direction:column; align-items:stretch; }
  .b1 .fill-in { min-width:0; width:100%; }
  .b1 .fill .btn { width:100%; }

  .b1 .build-actions { flex-direction:column-reverse; }
  .b1 .build-actions .btn { width:100%; }

  .b1 .fuss { flex-direction:column; align-items:flex-start; gap:14px; }
  .b1 .legende { gap:14px; flex-wrap:wrap; }
}

/* keep the input from triggering iOS zoom */
@media (hover:none) and (pointer:coarse) {
  .b1 .fill-in { font-size:17px; }
}

@media (prefers-reduced-motion:reduce) {
  .b1 *, .b1 *::before, .b1 *::after { transition:none !important; }
}
`;

  const Fuss = () => (
    <div className="fuss">
      <div className="legende">
        <span><Mark type="mc" size={9} /> Wahl</span>
        <span><Mark type="luecke" size={9} /> Lücke</span>
        <span><Mark type="satzbau" size={9} /> Satzbau</span>
      </div>
      <button onClick={resetProgress}>Fortschritt löschen</button>
    </div>
  );

  if (topicsLoading) return <div style={{ padding: 24 }}>Lädt …</div>;
  if (loadError) return <div style={{ padding: 24 }}>Fehler beim Laden: {loadError}</div>;

  return (
    <div className={"b1 " + (dark ? "dark" : "light")}>
      <style>{CSS}</style>

      <div className="kopf">
        <div className="wrap">
          <div className="kopf-in">
            <h1>
              B1 Grammatik
              <br />
              <em>Prüfungstrainer</em>
            </h1>
            <div className="kopf-right">
              <div className="kopf-meta">
                <b>{totals.right}/{totals.total}</b>
                <small>{saving ? "speichert…" : "gelöst"}</small>
              </div>
              <button
                className="theme"
                onClick={() => setDark(!dark)}
                aria-label={dark ? "Helles Design" : "Dunkles Design"}
              >
                {dark ? (
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="3.2" fill="currentColor" />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
                      <line key={d} x1="8" y1="1" x2="8" y2="2.8"
                        stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"
                        transform={`rotate(${d} 8 8)`} />
                    ))}
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 16 16">
                    <path d="M13.5 10.2A5.8 5.8 0 0 1 5.8 2.5a5.8 5.8 0 1 0 7.7 7.7Z" fill="currentColor" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <div className="haupt-nav">
          <button
            className={seite === "grammatik" ? "an" : ""}
            onClick={() => setSeite("grammatik")}
          >
            Grammatik
          </button>
          <button
            className={seite === "wortschatz" ? "an" : ""}
            onClick={() => setSeite("wortschatz")}
          >
            Wortschatz
          </button>
        </div>
      </div>

      {seite === "wortschatz" && (
        <div className="wrap">
          <Wortschatz />
        </div>
      )}

      {seite === "grammatik" && (
      <div className="wrap">
        {view === "home" && (
          <>
            {TIER_KEYS.map((tier) => (
              <div key={tier}>
                <div className="stufe">
                  <span className="mono">{TIERS[tier].name}</span>
                </div>
                <p className="stufe-note">{TIERS[tier].note}</p>
                {tierData[tier].items.map((t) => {
                  const s = scoreOf(t);
                  return (
                    <button
                      key={t.id}
                      className={"karte" + (s.pct === 1 ? " karte-voll" : "")}
                      onClick={() => openTopic(t.id)}
                    >
                      <span
                        className="karte-fill"
                        style={{ width: `${s.pct * 100}%` }}
                        aria-hidden="true"
                      />
                      <span className="karte-n">{t.n}</span>
                      <span className="karte-txt">
                        <span className="karte-t">{t.titel}</span>
                        <span className="karte-u">{t.unter}</span>
                      </span>
                      <span className={"karte-score" + (s.pct === 1 ? " voll" : "")}>
                        {s.right}/{s.total}
                      </span>
                    </button>
                  );
                })}
                {tierData[tier].page < tierData[tier].totalPages && (
                  <button
                    className="wl-mehr"
                    onClick={() => loadTierPage(tier, tierData[tier].page + 1)}
                    disabled={tierData[tier].loading}
                  >
                    {tierData[tier].loading ? "Lädt …" : "Weitere Themen anzeigen"}
                  </button>
                )}
              </div>
            ))}
            <Fuss />
          </>
        )}

        {view === "lernen" && !topic && (
          <div style={{ padding: 24 }}>{topicLoading ? "Lädt …" : null}</div>
        )}

        {view === "lernen" && topic && (
          <>
            <button className="zurueck" onClick={() => setView("home")}>
              ← Alle Themen
            </button>
            <h2>{topic.titel}</h2>
            <div className="h2sub">{topic.unter}</div>

            <div className="kern">{topic.kern}</div>

            {topic.bloecke.map((b, i) => (
              <Block key={i} b={b} />
            ))}

            <div className="fallen">
              <h3 className="blk-h">Typische Fehler</h3>
              {topic.fallen.map((f, i) => (
                <div className="falle-item" key={i}>
                  <Rich text={f} />
                </div>
              ))}
            </div>

            <div className="notiz">
              <span className="notiz-l mono">In English</span>
              {topic.en}
            </div>

            <div className="pruef">
              <span className="pruef-l mono">In der Prüfung</span>
              {topic.pruefung}
            </div>

            <button
              className="cta"
              onClick={() => {
                setIdx(0);
                setState(null);
                setView("ueben");
                window.scrollTo?.(0, 0);
              }}
            >
              Üben — {topic.ue.length} Aufgaben
            </button>
            <Fuss />
          </>
        )}

        {view === "ueben" && topic && (
          <>
            <button className="zurueck" onClick={() => setView("lernen")}>
              ← Regel nochmal lesen
            </button>

            <div className="fortschritt">
              {topic.ue.map((_, i) => {
                const p = (progress[topic.id] || {})[i];
                return (
                  <div
                    key={i}
                    className={"balken" + (i === idx ? " jetzt" : p === true ? " on" : "")}
                  />
                );
              })}
            </div>

            {(() => {
              const ex = topic.ue[idx];
              return (
                <div key={topic.id + ":" + idx}>
                  <div className="typ mono">
                    <Mark type={ex.t} size={10} />
                    {MARK_LABEL[ex.t]} · {idx + 1} von {topic.ue.length}
                  </div>
                  <div className="frage">{ex.f}</div>

                  {ex.t === "mc" && <MC ex={ex} state={state} onAnswer={answer} />}
                  {ex.t === "luecke" && <Luecke ex={ex} state={state} onAnswer={answer} />}
                  {ex.t === "satzbau" && <Satzbau ex={ex} state={state} onAnswer={answer} />}

                  {state && (
                    <>
                      <div className={"warum " + (state.correct ? "ja" : "nein")}>
                        <span className="warum-l">
                          {state.correct ? "Richtig" : "Noch nicht"}
                        </span>
                        <Rich text={ex.w} />
                      </div>
                      <button className="cta" onClick={nextEx}>
                        {idx + 1 < topic.ue.length ? "Weiter →" : "Thema abschließen"}
                      </button>
                    </>
                  )}
                </div>
              );
            })()}
            <Fuss />
          </>
        )}

        {view === "fertig" && topic && (
          <div className="fertig">
            <div className="fertig-zahl">
              {scoreOf(topic).right}/{scoreOf(topic).total}
            </div>
            <div className="fertig-txt">
              {topic.titel} —{" "}
              {scoreOf(topic).pct === 1
                ? "alles richtig. Nächstes Thema."
                : "Die falschen Aufgaben lohnen einen zweiten Durchgang."}
            </div>
            <div className="fertig-btns">
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setIdx(0);
                  setState(null);
                  setView("ueben");
                }}
              >
                Nochmal üben
              </button>
              <button className="btn btn-solid" onClick={() => setView("home")}>
                Alle Themen
              </button>
            </div>
          </div>
        )}
      </div>
      )}
    </div>
  );
}
