import { useState, useEffect, useCallback } from "react";

const vocab = [
  { lat: "is", forms: "ea, id", de: "dieser, derjenige" },
  { lat: "tempus", forms: "temporis, n", de: "die Zeit" },
  { lat: "miles", forms: "militis, m", de: "der Soldat" },
  { lat: "Rōmānus", forms: "-a, -um", de: "römisch" },
  { lat: "praeesse", forms: "praesum, praefuī, praefutūrus", de: "befehligen, den Oberbefehl haben" },
  { lat: "postquam", forms: "+ Ind. Perf.", de: "nachdem" },
  { lat: "urbs", forms: "urbis, f", de: "die Stadt" },
  { lat: "capere", forms: "capiō, cēpī, captum", de: "fangen, ergreifen, erobern, nehmen" },
  { lat: "imperāre", forms: "imperō, imperāvī, imperātum", de: "befehlen, auftragen" },
  { lat: "ut", forms: "+ Konj.", de: "dass, damit, um … zu" },
  { lat: "convenīre", forms: "conveniō, convēnī, conventum", de: "treffen, zusammenkommen" },
  { lat: "omnis", forms: "omne", de: "jeder, ganz, alle, alles" },
  { lat: "pōstulāre", forms: "pōstulō, pōstulāvī, pōstulātum", de: "fordern" },
  { lat: "nē", forms: "+ Konj.", de: "damit nicht" },
  { lat: "cīvis", forms: "cīvis, m/f", de: "der Bürger" },
  { lat: "caedere", forms: "caedō, cecīdī, caesum", de: "schlachten, töten" },
  { lat: "nōnnūllī", forms: "-ae, -a", de: "einige, manche" },
  { lat: "mandāre", forms: "mandō, mandāvī, mandātum", de: "auftragen, übergeben" },
  { lat: "quaerere", forms: "quaerō, quaesīvī, quaesītum", de: "suchen" },
  { lat: "ūnus", forms: "-a, -um", de: "einer, ein" },
  { lat: "fōrma", forms: "-ae, f", de: "die Form" },
  { lat: "geōmetricus", forms: "-a, -um", de: "geometrisch" },
  { lat: "scrībere", forms: "scrībō, scrīpsī, scrīptum", de: "schreiben" },
  { lat: "invenīre", forms: "inveniō, invēnī, inventum", de: "finden" },
  { lat: "quī", forms: "quae, quod", de: "welcher, der" },
  { lat: "tam", forms: "—", de: "so" },
  { lat: "occupātus", forms: "-a, -um", de: "beschäftigt" },
  { lat: "esse", forms: "sum, fuī", de: "sein" },
  { lat: "clāmor", forms: "clāmōris, m", de: "der Krach, das Geschrei, der Lärm" },
  { lat: "hostis", forms: "hostis, m/f", de: "der Feind" },
  { lat: "audīre", forms: "audiō, audīvī, audītum", de: "hören, zuhören" },
  { lat: "accēdere", forms: "accēdō, accessī, accessum", de: "herbeikommen, sich nähern" },
  { lat: "ad", forms: "+ Akk.", de: "nach, an, bei" },
  { lat: "dūcere", forms: "dūcō, dūxī, ductum", de: "führen" },
  { lat: "animadvertere", forms: "animadvertō, animadvertī, animadversum", de: "merken, bemerken" },
  { lat: "surgere", forms: "surgō, surrēxī, surrēctum", de: "aufstehen, sich erheben" },
  { lat: "ā / ab", forms: "+ Abl.", de: "von, von … her, von … an" },
  { lat: "ē / ex", forms: "+ Abl.", de: "aus, aus … heraus, seit" },
  { lat: "ei / eis", forms: "Dat. Sg. / Pl. von is", de: "ihm, ihr / ihnen" },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getWrongOptions(correct, all, key) {
  const others = all.filter(v => v[key] !== correct[key]);
  return shuffle(others).slice(0, 3).map(v => v[key]);
}

// ── FLASHCARD MODE ──────────────────────────────────────────
function Flashcard({ card, onKnow, onDontKnow, index, total }) {
  const [flipped, setFlipped] = useState(false);
  const [anim, setAnim] = useState(false);

  useEffect(() => { setFlipped(false); setAnim(false); }, [card]);

  const handleFlip = () => {
    setAnim(true);
    setTimeout(() => { setFlipped(f => !f); setAnim(false); }, 150);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      <div style={{ fontSize: 13, color: "#94a3b8", letterSpacing: 2 }}>
        {index + 1} / {total}
      </div>
      <div
        onClick={handleFlip}
        style={{
          width: "100%", maxWidth: 480, minHeight: 200,
          background: flipped ? "#1e3a5f" : "#0f172a",
          border: `2px solid ${flipped ? "#3b82f6" : "#1e293b"}`,
          borderRadius: 20, cursor: "pointer",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: "40px 32px", gap: 12,
          transition: "all 0.15s",
          transform: anim ? "scale(0.96)" : "scale(1)",
          boxShadow: flipped ? "0 0 40px #3b82f620" : "none",
        }}
      >
        <div style={{ fontSize: 11, color: "#475569", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>
          {flipped ? "Deutsch" : "Latein"}
        </div>
        <div style={{ fontSize: flipped ? 20 : 28, fontWeight: 700, color: "#f1f5f9", textAlign: "center", lineHeight: 1.3 }}>
          {flipped ? card.de : card.lat}
        </div>
        {flipped && (
          <div style={{ fontSize: 13, color: "#64748b", marginTop: 4, fontStyle: "italic" }}>
            {card.forms}
          </div>
        )}
        {!flipped && (
          <div style={{ fontSize: 12, color: "#334155", marginTop: 12 }}>
            Tippen zum Umdrehen
          </div>
        )}
      </div>

      {flipped && (
        <div style={{ display: "flex", gap: 16, width: "100%", maxWidth: 480 }}>
          <button onClick={onDontKnow} style={{
            flex: 1, padding: "14px 0", borderRadius: 12, border: "2px solid #7f1d1d",
            background: "#450a0a", color: "#fca5a5", fontSize: 15, fontWeight: 600, cursor: "pointer",
          }}>✗ Noch nicht</button>
          <button onClick={onKnow} style={{
            flex: 1, padding: "14px 0", borderRadius: 12, border: "2px solid #14532d",
            background: "#052e16", color: "#86efac", fontSize: 15, fontWeight: 600, cursor: "pointer",
          }}>✓ Gewusst</button>
        </div>
      )}
    </div>
  );
}

// ── QUIZ MODE ───────────────────────────────────────────────
function Quiz({ cards, onDone }) {
  const [qi, setQi] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [questions] = useState(() => shuffle(cards).map(card => {
    const wrongs = getWrongOptions(card, cards, "de");
    const opts = shuffle([card.de, ...wrongs]);
    return { card, opts };
  }));

  const q = questions[qi];
  const isCorrect = selected === q?.card.de;
  const done = qi >= questions.length;

  const handleSelect = (opt) => {
    if (selected) return;
    setSelected(opt);
    if (opt === q.card.de) setScore(s => s + 1);
  };

  const next = () => {
    setSelected(null);
    setQi(i => i + 1);
  };

  if (done) return (
    <div style={{ textAlign: "center", padding: 32 }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>
        {score / questions.length >= 0.8 ? "🏆" : score / questions.length >= 0.5 ? "📚" : "💪"}
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: "#f1f5f9", marginBottom: 8 }}>
        {score} / {questions.length}
      </div>
      <div style={{ color: "#64748b", marginBottom: 32 }}>
        {score / questions.length >= 0.8 ? "Ausgezeichnet!" : score / questions.length >= 0.5 ? "Gut gemacht!" : "Weiter üben!"}
      </div>
      <button onClick={onDone} style={{
        padding: "12px 32px", borderRadius: 12, border: "none",
        background: "#3b82f6", color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer",
      }}>Nochmal</button>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b", fontSize: 13 }}>
        <span>{qi + 1} / {questions.length}</span>
        <span>✓ {score}</span>
      </div>
      <div style={{
        background: "#0f172a", border: "2px solid #1e293b", borderRadius: 16,
        padding: "32px 28px", textAlign: "center",
      }}>
        <div style={{ fontSize: 11, color: "#475569", letterSpacing: 3, marginBottom: 12 }}>WAS BEDEUTET</div>
        <div style={{ fontSize: 26, fontWeight: 800, color: "#f1f5f9" }}>{q.card.lat}</div>
        <div style={{ fontSize: 12, color: "#475569", marginTop: 6, fontStyle: "italic" }}>{q.card.forms}</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {q.opts.map(opt => {
          let bg = "#0f172a", border = "#1e293b", color = "#cbd5e1";
          if (selected) {
            if (opt === q.card.de) { bg = "#052e16"; border = "#16a34a"; color = "#86efac"; }
            else if (opt === selected) { bg = "#450a0a"; border = "#dc2626"; color = "#fca5a5"; }
            else { color = "#334155"; }
          }
          return (
            <button key={opt} onClick={() => handleSelect(opt)} style={{
              padding: "16px 12px", borderRadius: 12, border: `2px solid ${border}`,
              background: bg, color, fontSize: 13, fontWeight: 500, cursor: selected ? "default" : "pointer",
              textAlign: "center", lineHeight: 1.3, transition: "all 0.15s",
            }}>{opt}</button>
          );
        })}
      </div>
      {selected && (
        <button onClick={next} style={{
          padding: "13px 0", borderRadius: 12, border: "none",
          background: "#3b82f6", color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer",
        }}>Weiter →</button>
      )}
    </div>
  );
}

// ── WRITE MODE ──────────────────────────────────────────────
function WriteMode({ cards, onDone }) {
  const [questions] = useState(() => shuffle(cards));
  const [qi, setQi] = useState(0);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const q = questions[qi];
  const done = qi >= questions.length;

  const normalize = s => s.trim().toLowerCase().replace(/[āă]/g,"a").replace(/[ēĕ]/g,"e").replace(/[īĭ]/g,"i").replace(/[ōŏ]/g,"o").replace(/[ūŭ]/g,"u");

  const check = () => {
    if (!input.trim()) return;
    setChecked(true);
    if (normalize(input) === normalize(q.de) || normalize(input) === normalize(q.lat))
      setScore(s => s + 1);
  };

  const next = () => { setInput(""); setChecked(false); setQi(i => i + 1); };

  if (done) return (
    <div style={{ textAlign: "center", padding: 32 }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>
        {score / questions.length >= 0.8 ? "🏆" : "📝"}
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: "#f1f5f9", marginBottom: 8 }}>
        {score} / {questions.length}
      </div>
      <button onClick={onDone} style={{
        marginTop: 24, padding: "12px 32px", borderRadius: 12, border: "none",
        background: "#3b82f6", color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer",
      }}>Nochmal</button>
    </div>
  );

  const correct = checked && (normalize(input) === normalize(q.de) || normalize(input) === normalize(q.lat));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b", fontSize: 13 }}>
        <span>{qi + 1} / {questions.length}</span><span>✓ {score}</span>
      </div>
      <div style={{ background: "#0f172a", border: "2px solid #1e293b", borderRadius: 16, padding: "32px 28px", textAlign: "center" }}>
        <div style={{ fontSize: 11, color: "#475569", letterSpacing: 3, marginBottom: 12 }}>ÜBERSETZE INS DEUTSCHE</div>
        <div style={{ fontSize: 26, fontWeight: 800, color: "#f1f5f9" }}>{q.lat}</div>
        <div style={{ fontSize: 12, color: "#475569", marginTop: 6, fontStyle: "italic" }}>{q.forms}</div>
      </div>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => { if (e.key === "Enter") checked ? next() : check(); }}
        disabled={checked}
        placeholder="Deine Antwort…"
        style={{
          padding: "14px 18px", borderRadius: 12, fontSize: 16,
          border: checked ? `2px solid ${correct ? "#16a34a" : "#dc2626"}` : "2px solid #1e293b",
          background: "#0f172a", color: "#f1f5f9", outline: "none",
        }}
      />
      {checked && !correct && (
        <div style={{ color: "#86efac", fontSize: 14, background: "#052e16", borderRadius: 10, padding: "12px 16px" }}>
          ✓ Richtig: <strong>{q.de}</strong>
        </div>
      )}
      {!checked
        ? <button onClick={check} style={{ padding: "13px 0", borderRadius: 12, border: "none", background: "#3b82f6", color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Prüfen</button>
        : <button onClick={next} style={{ padding: "13px 0", borderRadius: 12, border: "none", background: "#3b82f6", color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Weiter →</button>
      }
    </div>
  );
}

// ── MAIN APP ─────────────────────────────────────────────────
export default function App() {
  const [mode, setMode] = useState(null);
  const [deck, setDeck] = useState(() => shuffle(vocab));
  const [cardIndex, setCardIndex] = useState(0);
  const [known, setKnown] = useState([]);
  const [again, setAgain] = useState([]);
  const [quizKey, setQuizKey] = useState(0);

  const current = deck[cardIndex];
  const flashDone = cardIndex >= deck.length;

  const handleKnow = () => {
    setKnown(k => [...k, current]);
    setCardIndex(i => i + 1);
  };

  const handleDontKnow = () => {
    setAgain(a => [...a, current]);
    setCardIndex(i => i + 1);
  };

  const resetFlash = (useAgain = false) => {
    const newDeck = shuffle(useAgain && again.length > 0 ? again : vocab);
    setDeck(newDeck); setCardIndex(0); setKnown([]); setAgain([]);
  };

  const modes = [
    { id: "flash", label: "Karteikarten", icon: "🃏", desc: "Klassisch umdrehen" },
    { id: "quiz", label: "Multiple Choice", icon: "🎯", desc: "4 Antworten wählen" },
    { id: "write", label: "Schreiben", icon: "✍️", desc: "Selbst eintippen" },
  ];

  if (!mode) return (
    <div style={{ minHeight: "100vh", background: "#020617", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, fontFamily: "'Georgia', serif" }}>
      <div style={{ marginBottom: 8, fontSize: 12, color: "#3b82f6", letterSpacing: 4, textTransform: "uppercase" }}>Pontes 24 · 10–18</div>
      <h1 style={{ fontSize: 32, fontWeight: 800, color: "#f1f5f9", margin: "0 0 8px", textAlign: "center" }}>Vokabeltrainer</h1>
      <div style={{ color: "#475569", marginBottom: 48, fontSize: 14 }}>40 Vokabeln · Latein</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: 360 }}>
        {modes.map(m => (
          <button key={m.id} onClick={() => setMode(m.id)} style={{
            padding: "20px 24px", borderRadius: 16, border: "2px solid #1e293b",
            background: "#0f172a", color: "#f1f5f9", cursor: "pointer",
            display: "flex", alignItems: "center", gap: 16, textAlign: "left",
            transition: "border-color 0.15s",
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "#3b82f6"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "#1e293b"}
          >
            <span style={{ fontSize: 28 }}>{m.icon}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{m.label}</div>
              <div style={{ color: "#64748b", fontSize: 12, marginTop: 2 }}>{m.desc}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#020617", display: "flex", flexDirection: "column", alignItems: "center", padding: "24px 16px", fontFamily: "'Georgia', serif" }}>
      <div style={{ width: "100%", maxWidth: 520 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <button onClick={() => { setMode(null); setQuizKey(k => k + 1); resetFlash(); }} style={{
            background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: 22, padding: 0,
          }}>←</button>
          <div style={{ fontSize: 13, color: "#475569", letterSpacing: 2 }}>
            {mode === "flash" ? "KARTEIKARTEN" : mode === "quiz" ? "MULTIPLE CHOICE" : "SCHREIBEN"}
          </div>
          <div style={{ width: 28 }} />
        </div>

        {mode === "flash" && !flashDone && (
          <Flashcard card={current} onKnow={handleKnow} onDontKnow={handleDontKnow} index={cardIndex} total={deck.length} />
        )}
        {mode === "flash" && flashDone && (
          <div style={{ textAlign: "center", padding: 32 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: "#f1f5f9", marginBottom: 8 }}>Fertig!</div>
            <div style={{ color: "#64748b", marginBottom: 32 }}>
              Gewusst: {known.length} · Nochmal: {again.length}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {again.length > 0 && (
                <button onClick={() => resetFlash(true)} style={{ padding: "12px 24px", borderRadius: 12, border: "2px solid #1e3a5f", background: "#0f172a", color: "#93c5fd", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                  Nur falsche wiederholen ({again.length})
                </button>
              )}
              <button onClick={() => resetFlash(false)} style={{ padding: "12px 24px", borderRadius: 12, border: "none", background: "#3b82f6", color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                Alle nochmal
              </button>
            </div>
          </div>
        )}
        {mode === "quiz" && <Quiz key={quizKey} cards={vocab} onDone={() => setQuizKey(k => k + 1)} />}
        {mode === "write" && <WriteMode key={quizKey} cards={vocab} onDone={() => setQuizKey(k => k + 1)} />}
      </div>
    </div>
  );
}
