import { useState, useEffect, useRef } from "react";

const GOALS = { proteina: 180, agua: 3.5, carbo: 250, calorias: 2400 };

const DEFAULT_WORKOUTS = {
  Segunda: {
    focus: "Bíceps + Ombro", emoji: "💪", color: "#1E90FF",
    links: [
      { id: 1, source: "Instagram", url: "https://www.instagram.com/reel/DHbAwaHReO7/", title: "Bíceps + Ombro", details: [{ name: "", items: ["Exercícios no vídeo"] }] },
      { id: 2, source: "Instagram", url: "#", title: "Adicionar treino 2", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 3, source: "Instagram", url: "#", title: "Adicionar treino 3", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 4, source: "Instagram", url: "#", title: "Adicionar treino 4", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 5, source: "Instagram", url: "#", title: "Adicionar treino 5", details: [{ name: "", items: ["Adicione seu link"] }] },
    ],
  },
  Terça: {
    focus: "Tríceps + Peito", emoji: "🏋️", color: "#1565C0",
    links: [
      { id: 1, source: "Instagram", url: "https://www.instagram.com/reel/DYFOXgSp9Ae/", title: "Tríceps + Peito", details: [{ name: "", items: ["Exercícios no vídeo"] }] },
      { id: 2, source: "Instagram", url: "#", title: "Adicionar treino 2", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 3, source: "Instagram", url: "#", title: "Adicionar treino 3", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 4, source: "Instagram", url: "#", title: "Adicionar treino 4", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 5, source: "Instagram", url: "#", title: "Adicionar treino 5", details: [{ name: "", items: ["Adicione seu link"] }] },
    ],
  },
  Quarta: {
    focus: "Corpo Todo", emoji: "⚡", color: "#0D47A1",
    links: [
      { id: 1, source: "Instagram", url: "https://www.instagram.com/reel/DVv5iYjjbih/", title: "Corpo Todo", details: [{ name: "", items: ["Exercícios no vídeo"] }] },
      { id: 2, source: "Instagram", url: "#", title: "Adicionar treino 2", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 3, source: "Instagram", url: "#", title: "Adicionar treino 3", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 4, source: "Instagram", url: "#", title: "Adicionar treino 4", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 5, source: "Instagram", url: "#", title: "Adicionar treino 5", details: [{ name: "", items: ["Adicione seu link"] }] },
    ],
  },
  Quinta: {
    focus: "Bíceps + Ombro", emoji: "💪", color: "#1976D2",
    links: [
      { id: 1, source: "Instagram", url: "https://www.instagram.com/reel/DHbAwaHReO7/", title: "Bíceps + Ombro", details: [{ name: "", items: ["Exercícios no vídeo"] }] },
      { id: 2, source: "Instagram", url: "#", title: "Adicionar treino 2", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 3, source: "Instagram", url: "#", title: "Adicionar treino 3", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 4, source: "Instagram", url: "#", title: "Adicionar treino 4", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 5, source: "Instagram", url: "#", title: "Adicionar treino 5", details: [{ name: "", items: ["Adicione seu link"] }] },
    ],
  },
  Sexta: {
    focus: "Tríceps + Peito", emoji: "🏋️", color: "#2196F3",
    links: [
      { id: 1, source: "Instagram", url: "https://www.instagram.com/reel/DYFOXgSp9Ae/", title: "Tríceps + Peito", details: [{ name: "", items: ["Exercícios no vídeo"] }] },
      { id: 2, source: "Instagram", url: "#", title: "Adicionar treino 2", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 3, source: "Instagram", url: "#", title: "Adicionar treino 3", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 4, source: "Instagram", url: "#", title: "Adicionar treino 4", details: [{ name: "", items: ["Adicione seu link"] }] },
      { id: 5, source: "Instagram", url: "#", title: "Adicionar treino 5", details: [{ name: "", items: ["Adicione seu link"] }] },
    ],
  },
};

const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
const STORAGE_KEY = "pbrandao_treino_v1";

function getWeekKey() {
  const now = new Date();
  const jan1 = new Date(now.getFullYear(), 0, 1);
  return `${now.getFullYear()}_w${Math.floor((now - jan1) / (7 * 24 * 60 * 60 * 1000))}`;
}
function getTodayName() {
  return { 1: "Segunda", 2: "Terça", 3: "Quarta", 4: "Quinta", 5: "Sexta" }[new Date().getDay()] || null;
}
function load() { try { const r = localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : null; } catch { return null; } }
function save(s) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch {} }

const motivations = [
  "Consistência bate motivação. Todo. Santo. Dia. 💪",
  "O treino que você não quer fazer é o mais importante.",
  "Força não se herda. Conquista.",
  "Cada série conta. Cada rep importa.",
  "Descansou ontem? Hoje dobra. 🔥",
  "Seu corpo lembra de tudo que você faz por ele.",
];

function HexProgress({ days, checkedDays, workouts }) {
  const cx = 80, cy = 80;
  const trainedCount = Object.keys(checkedDays).length;
  const pct = Math.round((trainedCount / days.length) * 100);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width="160" height="160" viewBox="0 0 160 160">
        {days.map((day, i) => {
          const angle = (i / days.length) * 2 * Math.PI - Math.PI / 2;
          const done = checkedDays[day];
          const color = workouts[day].color;
          const r = done ? 58 : 22;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          return (
            <g key={day}>
              <line x1={cx} y1={cy} x2={cx + Math.cos(angle) * 58} y2={cy + Math.sin(angle) * 58} stroke={done ? color : "#1a1a2e"} strokeWidth={done ? 3 : 1} />
              <circle cx={x} cy={y} r={done ? 12 : 6} fill={done ? color : "#111"} stroke={color} strokeWidth="1.5" style={{ transition: "all 0.4s ease" }} />
              {done && <text x={x} y={y + 4} textAnchor="middle" fill="#000" fontSize="8" fontWeight="700">✓</text>}
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="26" fill="#0a0a0f" stroke="#1565C0" strokeWidth="2" />
        <text x={cx} y={cy - 5} textAnchor="middle" fill="#1E90FF" fontSize="16" fontWeight="700">{pct}%</text>
        <text x={cx} y={cy + 10} textAnchor="middle" fill="#555" fontSize="9">{trainedCount}/{days.length}</text>
      </svg>
      <div style={{ fontSize: 11, color: "#555", marginTop: 4 }}>
        {trainedCount === 5 ? "🏆 Semana fechada!" : trainedCount >= 3 ? `${5 - trainedCount} dias restantes` : "Bora! 💪"}
      </div>
    </div>
  );
}

export default function App() {
  const todayName = getTodayName();
  const [tab, setTab] = useState("treino");
  const [selectedDay, setSelectedDay] = useState(todayName || "Segunda");
  const [expandedLink, setExpandedLink] = useState(null);
  const [editDay, setEditDay] = useState(null);
  const [editIdx, setEditIdx] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", source: "", url: "" });
  const [saveMsg, setSaveMsg] = useState("");
  const [notifHour, setNotifHour] = useState("06");
  const [notifMin, setNotifMin] = useState("00");
  const [notifStatus, setNotifStatus] = useState("");
  const photoRef = useRef();

  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const [stopwatchSeconds, setStopwatchSeconds] = useState(0);
  const [stopwatchWorkout, setStopwatchWorkout] = useState(null);
  const stopwatchRef = useRef(null);
  const stopwatchStartRef = useRef(null);

  const [timerWork, setTimerWork] = useState(45);
  const [timerRest, setTimerRest] = useState(15);
  const [timerRounds, setTimerRounds] = useState(4);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerPhase, setTimerPhase] = useState("work");
  const [timerSeconds, setTimerSeconds] = useState(45);
  const [timerCurrentRound, setTimerCurrentRound] = useState(1);
  const timerRef = useRef(null);
  const audioCtx = useRef(null);

  const [state, setState] = useState(() => {
    const saved = load();
    const today = new Date().toDateString();
    const weekKey = getWeekKey();
    const def = { weekKey, checkedDays: {}, doneWorkouts: {}, checklist: { treino: false, agua: false, creatina: false, whey: false }, nutrition: { proteina: 0, agua: 0, carbo: 0, calorias: 0 }, checklistDay: null, nutritionDay: null, customWorkouts: null, photo: null, history: [] };
    if (!saved) return def;
    return { ...def, ...saved, weekKey, checkedDays: saved.weekKey === weekKey ? (saved.checkedDays || {}) : {}, doneWorkouts: saved.weekKey === weekKey ? (saved.doneWorkouts || {}) : {}, checklist: saved.checklistDay === today ? (saved.checklist || def.checklist) : def.checklist, nutrition: saved.nutritionDay === today ? (saved.nutrition || def.nutrition) : def.nutrition, checklistDay: saved.checklistDay === today ? saved.checklistDay : null, nutritionDay: saved.nutritionDay === today ? saved.nutritionDay : null };
  });

  useEffect(() => { save(state); }, [state]);

  const workouts = {};
  days.forEach(day => {
    const def = DEFAULT_WORKOUTS[day];
    const custom = state.customWorkouts?.[day];
    workouts[day] = { ...def, links: def.links.map((l, i) => custom?.[i] ? { ...l, ...custom[i] } : l) };
  });

  const workout = workouts[selectedDay];
  const accentColor = workout.color;
  const today = new Date().toDateString();

  function toggleDay(day) { setState(s => { const n = { ...s.checkedDays }; if (n[day]) delete n[day]; else n[day] = true; return { ...s, checkedDays: n }; }); }
  function markWorkoutDone(day, idx) {
    setState(s => {
      const done = { ...(s.doneWorkouts || {}) };
      const dayDone = [...(done[day] || [])];
      if (dayDone.includes(idx)) { done[day] = dayDone.filter(i => i !== idx); }
      else { dayDone.push(idx); done[day] = dayDone; if (!s.checkedDays[day]) return { ...s, doneWorkouts: done, checkedDays: { ...s.checkedDays, [day]: true } }; if (dayDone.length >= 5) done[day] = []; }
      return { ...s, doneWorkouts: done };
    });
  }
  function toggleChecklist(key) { setState(s => ({ ...s, checklistDay: today, checklist: { ...s.checklist, [key]: !s.checklist[key] } })); }
  function updateNutrition(key, val) { setState(s => ({ ...s, nutritionDay: today, nutrition: { ...s.nutrition, [key]: parseFloat(val) || 0 } })); }
  function handlePhoto(e) { const file = e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = ev => setState(s => ({ ...s, photo: ev.target.result })); reader.readAsDataURL(file); }
  function openEdit(day, idx) { const link = workouts[day].links[idx]; setEditDay(day); setEditIdx(idx); setEditForm({ title: link.title, source: link.source, url: link.url }); }
  function saveEdit() { setState(s => { const custom = { ...(s.customWorkouts || {}) }; if (!custom[editDay]) custom[editDay] = {}; custom[editDay][editIdx] = { ...editForm }; return { ...s, customWorkouts: custom }; }); setEditDay(null); setEditIdx(null); setSaveMsg("Salvo!"); setTimeout(() => setSaveMsg(""), 2500); }
  function resetLink(day, idx) { setState(s => { const custom = { ...(s.customWorkouts || {}) }; if (custom[day]) { const d = { ...custom[day] }; delete d[idx]; custom[day] = d; } return { ...s, customWorkouts: custom }; }); setSaveMsg("Resetado!"); setTimeout(() => setSaveMsg(""), 2500); }

  function startStopwatch(day, idx, title) {
    if (stopwatchRunning) return;
    setStopwatchWorkout({ day, idx, title });
    setStopwatchSeconds(0);
    setStopwatchRunning(true);
    stopwatchStartRef.current = Date.now();
    stopwatchRef.current = setInterval(() => { setStopwatchSeconds(Math.floor((Date.now() - stopwatchStartRef.current) / 1000)); }, 1000);
  }
  function stopStopwatch() {
    if (!stopwatchRunning) return;
    clearInterval(stopwatchRef.current);
    setStopwatchRunning(false);
    const totalSec = Math.floor((Date.now() - stopwatchStartRef.current) / 1000);
    if (totalSec < 5 || !stopwatchWorkout) return;
    const now = new Date();
    const entry = { date: now.toLocaleDateString("pt-BR"), dateKey: `${now.getFullYear()}-${now.getMonth()+1}`, day: stopwatchWorkout.day, workoutIdx: stopwatchWorkout.idx + 1, title: stopwatchWorkout.title, duration: totalSec };
    setState(s => ({ ...s, history: [entry, ...(s.history || [])].slice(0, 200) }));
    setStopwatchWorkout(null); setStopwatchSeconds(0);
  }
  function formatTime(sec) {
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    if (h > 0) return `${h}h ${String(m).padStart(2,"0")}min`;
    if (m > 0) return `${String(m).padStart(2,"0")}min ${String(s).padStart(2,"0")}s`;
    return `${s}s`;
  }

  async function requestNotifications() {
    if (!('Notification' in window)) { setNotifStatus("Navegador não suporta notificações."); return; }
    const perm = await Notification.requestPermission();
    if (perm === 'granted') { scheduleNotification(parseInt(notifHour), parseInt(notifMin)); setNotifStatus(`✓ Ativado para ${notifHour}:${notifMin}!`); }
    else setNotifStatus("Permissão negada.");
  }
  function scheduleNotification(h, m) { const now = new Date(), next = new Date(); next.setHours(h, m, 0, 0); if (next <= now) next.setDate(next.getDate() + 1); setTimeout(() => { if (Notification.permission === 'granted') new Notification('P.Brandão 💪', { body: 'Hora de treinar!', icon: '/icon192.png' }); scheduleNotification(h, m); }, next - now); }

  function playBeep(type) { try { if (!audioCtx.current) audioCtx.current = new (window.AudioContext || window.webkitAudioContext)(); const ctx = audioCtx.current; const osc = ctx.createOscillator(); const gain = ctx.createGain(); osc.connect(gain); gain.connect(ctx.destination); osc.frequency.value = type === "work" ? 660 : 330; osc.type = "square"; gain.gain.setValueAtTime(0.3, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2); osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.2); } catch {} }
  function startTimer() { setTimerPhase("work"); setTimerSeconds(timerWork); setTimerCurrentRound(1); setTimerRunning(true); playBeep("work"); }
  function resetTimer() { clearInterval(timerRef.current); setTimerRunning(false); setTimerPhase("work"); setTimerSeconds(timerWork); setTimerCurrentRound(1); }

  useEffect(() => {
    if (!timerRunning) { clearInterval(timerRef.current); return; }
    timerRef.current = setInterval(() => {
      setTimerSeconds(s => {
        if (s <= 1) {
          setTimerPhase(phase => {
            if (phase === "work") { playBeep("rest"); setTimerSeconds(timerRest); return "rest"; }
            else { setTimerCurrentRound(r => { if (r >= timerRounds) { clearInterval(timerRef.current); setTimerRunning(false); setTimerPhase("done"); return r; } playBeep("work"); setTimerSeconds(timerWork); return r + 1; }); return "work"; }
          }); return s;
        } return s - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [timerRunning, timerWork, timerRest, timerRounds]);

  const trainedDays = Object.keys(state.checkedDays).length;

  return (
    <div style={{ minHeight: "100vh", background: "#050508", fontFamily: "'DM Sans', sans-serif", color: "#f0f0f0", paddingBottom: 80, maxWidth: 480, margin: "0 auto" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Bebas+Neue&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-thumb{background:#1a1a2e;border-radius:2px}
        .tab-btn{flex:1;padding:10px 2px;background:transparent;border:none;color:#2a2a3e;font-family:'DM Sans',sans-serif;font-size:10px;font-weight:600;letter-spacing:1px;text-transform:uppercase;cursor:pointer;transition:color 0.2s;position:relative}
        .day-chip{padding:7px 12px;border-radius:4px;border:1px solid #1a1a2e;background:transparent;color:#444;font-family:'DM Sans',sans-serif;font-size:11px;font-weight:600;cursor:pointer;transition:all 0.2s;white-space:nowrap;text-transform:uppercase;letter-spacing:1px}
        .day-chip.active{border-color:transparent;color:#000;font-weight:800}
        .link-card{background:#0a0a0f;border:1px solid #1a1a2e;border-radius:8px;padding:14px;cursor:pointer;transition:all 0.2s;margin-bottom:8px}
        .link-card:hover{border-color:#1E90FF33}
        .checklist-row{display:flex;align-items:center;gap:12px;padding:14px 16px;background:#0a0a0f;border:1px solid #1a1a2e;border-radius:8px;margin-bottom:8px;cursor:pointer}
        .check-box{width:22px;height:22px;border-radius:4px;border:2px solid #1a1a2e;display:flex;align-items:center;justify-content:center;transition:all 0.2s;flex-shrink:0}
        .nutrition-card{background:#0a0a0f;border:1px solid #1a1a2e;border-radius:8px;padding:14px 16px;margin-bottom:8px}
        .progress-bar-bg{height:4px;background:#1a1a2e;border-radius:2px;overflow:hidden}
        .progress-bar-fill{height:100%;border-radius:2px;transition:width 0.4s ease}
        .num-input{background:#0a0a0f;border:1px solid #1a1a2e;border-radius:4px;color:#f0f0f0;font-family:'DM Sans',sans-serif;font-size:18px;font-weight:700;width:80px;padding:6px 8px;text-align:center;outline:none}
        .num-input:focus{border-color:#1E90FF}
        .insta-btn{display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border-radius:4px;border:none;font-family:'DM Sans',sans-serif;font-size:12px;font-weight:700;cursor:pointer;text-decoration:none}
        .edit-input{width:100%;background:#0a0a0f;border:1px solid #1a1a2e;border-radius:4px;color:#f0f0f0;font-family:'DM Sans',sans-serif;font-size:13px;padding:10px 12px;outline:none;margin-bottom:8px}
        .edit-card{background:#0a0a0f;border:1px solid #1a1a2e;border-radius:8px;padding:14px;margin-bottom:8px;cursor:pointer}
        .btn-primary{padding:10px 20px;border-radius:4px;border:none;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:700;cursor:pointer;letter-spacing:1px;text-transform:uppercase}
        .btn-ghost{padding:8px 14px;border-radius:4px;border:1px solid #1a1a2e;background:transparent;color:#444;font-family:'DM Sans',sans-serif;font-size:12px;font-weight:600;cursor:pointer}
        .time-input{background:#0a0a0f;border:1px solid #1a1a2e;border-radius:4px;color:#f0f0f0;font-family:'Bebas Neue',sans-serif;font-size:28px;width:64px;padding:8px;text-align:center;outline:none}
        .counter-btn{width:36px;height:36px;border-radius:4px;background:#0a0a0f;border:1px solid #1a1a2e;color:#aaa;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center}
        @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .fade-up{animation:fadeUp 0.25s ease both}
      `}</style>

      {/* HEADER */}
      <div style={{ padding: "24px 20px 0", background: "linear-gradient(180deg,#0a0a0f 0%,#050508 100%)", borderBottom: "1px solid #0d0d1a" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div onClick={() => photoRef.current.click()} style={{ width: 44, height: 44, borderRadius: 4, border: `2px solid ${accentColor}`, overflow: "hidden", cursor: "pointer", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {state.photo ? <img src={state.photo} alt="perfil" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ fontSize: 20 }}>👤</span>}
            </div>
            <input ref={photoRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePhoto} />
            <div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 26, letterSpacing: 3, color: accentColor, lineHeight: 1 }}>P.BRANDÃO</div>
              <div style={{ fontSize: 10, color: "#2a2a3e", letterSpacing: 2, textTransform: "uppercase" }}>{new Date().toLocaleDateString("pt-BR", { weekday: "short", day: "numeric", month: "short" })}</div>
            </div>
          </div>
          {todayName && (
            <div style={{ display: "flex", alignItems: "center", gap: 5, background: "#0a0a0f", border: `1px solid ${accentColor}33`, borderRadius: 4, padding: "5px 10px" }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: accentColor, boxShadow: `0 0 6px ${accentColor}` }} />
              <span style={{ fontSize: 10, color: accentColor, fontWeight: 700, letterSpacing: 1 }}>HOJE</span>
            </div>
          )}
        </div>
        <div style={{ background: "#0a0a0f", border: `1px solid #1a1a2e`, borderLeft: `3px solid ${accentColor}`, borderRadius: 6, padding: "8px 14px", marginBottom: 12, fontSize: 12, color: "#444", fontStyle: "italic" }}>
          {motivations[trainedDays % motivations.length]}
        </div>
        <div style={{ display: "flex", borderBottom: "1px solid #0d0d1a" }}>
          {[["treino","🏋️","Treino"],["checklist","✅","Check"],["timer","⏱","Timer"],["historico","📋","Hist."],["config","⚙️","Config"]].map(([key, icon, label]) => (
            <button key={key} className={`tab-btn ${tab === key ? "active" : ""}`} onClick={() => setTab(key)}
              style={tab === key ? { color: accentColor } : {}}>
              {tab === key && <span style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: accentColor }} />}
              {icon} {label}
            </button>
          ))}
        </div>
      </div>

      {/* TREINO */}
      {tab === "treino" && (
        <div className="fade-up" style={{ padding: "16px 20px" }}>
          <div style={{ display: "flex", gap: 6, overflowX: "auto", marginBottom: 16, paddingBottom: 4 }}>
            {days.map(day => (
              <button key={day} className={`day-chip ${selectedDay === day ? "active" : ""}`}
                style={selectedDay === day ? { background: workouts[day].color } : {}}
                onClick={() => { setSelectedDay(day); setExpandedLink(null); }}>
                {state.checkedDays[day] ? "✓ " : ""}{day.slice(0,3).toUpperCase()}
              </button>
            ))}
          </div>

          <div style={{ background: `linear-gradient(135deg,${workout.color}15,#050508)`, border: `1px solid ${workout.color}40`, borderRadius: 8, padding: "16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ fontSize: 40 }}>{workout.emoji}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, letterSpacing: 2, color: workout.color }}>{selectedDay.toUpperCase()}</div>
              <div style={{ fontSize: 13, color: "#aaa", fontWeight: 600, marginTop: 1, textTransform: "uppercase", letterSpacing: 1 }}>{workout.focus}</div>
            </div>
            <button onClick={() => toggleDay(selectedDay)} style={{ background: state.checkedDays[selectedDay] ? workout.color : "transparent", border: `2px solid ${state.checkedDays[selectedDay] ? workout.color : "#1a1a2e"}`, borderRadius: 6, padding: "8px 12px", color: state.checkedDays[selectedDay] ? "#000" : "#444", fontSize: 16, cursor: "pointer" }}>
              {state.checkedDays[selectedDay] ? "✓" : "○"}
            </button>
          </div>

          {stopwatchRunning && stopwatchWorkout?.day === selectedDay && (
            <div style={{ background: "linear-gradient(135deg,#001a0a,#0a0a0f)", border: "1px solid #2a5a00", borderRadius: 8, padding: "12px 16px", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 10, color: "#4ade80", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>⏱ TREINANDO AGORA</div>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 30, color: "#4ade80", letterSpacing: 2 }}>{String(Math.floor(stopwatchSeconds/3600)).padStart(2,"0")}:{String(Math.floor((stopwatchSeconds%3600)/60)).padStart(2,"0")}:{String(stopwatchSeconds%60).padStart(2,"0")}</div>
                <div style={{ fontSize: 11, color: "#444", marginTop: 2 }}>{stopwatchWorkout.title}</div>
              </div>
              <button onClick={stopStopwatch} style={{ background: "#E63946", border: "none", borderRadius: 6, padding: "10px 16px", color: "#fff", fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 1, cursor: "pointer" }}>
                ⏹ FINALIZAR
              </button>
            </div>
          )}

          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: "#2a2a3e", textTransform: "uppercase", marginBottom: 10 }}>TREINOS — MARQUE O QUE FEZ</div>

          {workout.links.map((link, idx) => {
            const isDone = (state.doneWorkouts?.[selectedDay] || []).includes(idx);
            const isRunning = stopwatchRunning && stopwatchWorkout?.day === selectedDay && stopwatchWorkout?.idx === idx;
            return (
              <div key={link.id} className="link-card"
                style={isDone ? { borderColor: `${workout.color}60`, background: `${workout.color}08` } : isRunning ? { borderColor: "#4ade8060", background: "#001a0a" } : {}}
                onClick={() => setExpandedLink(expandedLink === idx ? null : idx)}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <button onClick={e => { e.stopPropagation(); markWorkoutDone(selectedDay, idx); }}
                      style={{ width: 28, height: 28, borderRadius: 4, background: isDone ? workout.color : "#0a0a0f", border: `2px solid ${isDone ? workout.color : "#1a1a2e"}`, color: isDone ? "#000" : "#444", fontSize: 11, fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {isDone ? "✓" : idx + 1}
                    </button>
                    <div>
                      <div style={{ fontSize: 10, color: "#2a2a3e", textTransform: "uppercase", letterSpacing: 1 }}>{link.source}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: isDone ? workout.color : isRunning ? "#4ade80" : "#ccc" }}>{link.title}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {!stopwatchRunning && !isDone && (
                      <button onClick={e => { e.stopPropagation(); startStopwatch(selectedDay, idx, link.title); }}
                        style={{ background: "#14532d", border: "1px solid #16a34a", borderRadius: 4, padding: "5px 10px", color: "#4ade80", fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1, cursor: "pointer" }}>
                        ▶ INICIAR
                      </button>
                    )}
                    {isRunning && (
                      <button onClick={e => { e.stopPropagation(); stopStopwatch(); }}
                        style={{ background: "#7f1d1d", border: "1px solid #dc2626", borderRadius: 4, padding: "5px 10px", color: "#f87171", fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, letterSpacing: 1, cursor: "pointer" }}>
                        ⏹ PARAR
                      </button>
                    )}
                    <span style={{ color: "#2a2a3e", fontSize: 11 }}>{expandedLink === idx ? "▲" : "▼"}</span>
                  </div>
                </div>
                {expandedLink === idx && (
                  <div style={{ marginTop: 12, borderTop: "1px solid #0d0d1a", paddingTop: 12 }}>
                    {link.details.map((s, i) => (
                      <div key={i} style={{ marginBottom: 8 }}>
                        {s.name && <div style={{ fontSize: 9, fontWeight: 700, color: "#2a2a3e", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>{s.name}</div>}
                        {s.items.map((item, j) => (
                          <div key={j} style={{ fontSize: 12, color: "#666", padding: "3px 0", borderBottom: "1px solid #0d0d1a", display: "flex", gap: 8 }}>
                            <span style={{ color: workout.color, fontSize: 9, marginTop: 4 }}>▶</span>{item}
                          </div>
                        ))}
                      </div>
                    ))}
                    {link.url !== "#" && (
                      <a href={link.url} target="_blank" rel="noopener noreferrer" className="insta-btn"
                        style={{ background: "#0a0a0f", color: "#aaa", border: "1px solid #1a1a2e", marginTop: 8 }} onClick={e => e.stopPropagation()}>
                        📱 Ver no Instagram
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* CHECKLIST */}
      {tab === "checklist" && (
        <div className="fade-up" style={{ padding: "20px" }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, letterSpacing: 2, color: accentColor, marginBottom: 4 }}>CHECKLIST</div>
          <div style={{ fontSize: 10, color: "#2a2a3e", marginBottom: 20, textTransform: "uppercase", letterSpacing: 1 }}>{new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</div>
          {[
            { key: "treino", icon: "🏋️", label: "Treino feito", sub: todayName ? `${todayName} — ${workouts[todayName]?.focus}` : "Descanso hoje" },
            { key: "agua", icon: "💧", label: "Água bebida", sub: "Meta: 3,5L por dia" },
            { key: "creatina", icon: "💊", label: "Creatina tomada", sub: "5g com água" },
            { key: "whey", icon: "🥤", label: "Whey tomado", sub: "Pós-treino" },
          ].map(({ key, icon, label, sub }) => {
            const checked = state.checklist[key];
            return (
              <div key={key} className="checklist-row" onClick={() => toggleChecklist(key)}>
                <div className="check-box" style={checked ? { background: accentColor, borderColor: accentColor } : {}}>
                  {checked && <span style={{ color: "#000", fontSize: 13, fontWeight: 800 }}>✓</span>}
                </div>
                <div style={{ fontSize: 20 }}>{icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: checked ? "#fff" : "#888" }}>{label}</div>
                  <div style={{ fontSize: 11, color: "#2a2a3e", marginTop: 1 }}>{sub}</div>
                </div>
              </div>
            );
          })}
          <div style={{ background: "#0a0a0f", border: "1px solid #1a1a2e", borderRadius: 8, padding: "14px 16px", marginTop: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, color: "#2a2a3e", letterSpacing: 2 }}>PROGRESSO</span>
              <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, color: accentColor }}>{Object.values(state.checklist).filter(Boolean).length}/4</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${(Object.values(state.checklist).filter(Boolean).length / 4) * 100}%`, background: accentColor }} />
            </div>
          </div>

          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, letterSpacing: 2, color: accentColor, margin: "20px 0 14px" }}>NUTRIÇÃO</div>
          {[
            { key: "proteina", icon: "🥩", label: "Proteína", unit: "g", goal: GOALS.proteina, color: "#1E90FF" },
            { key: "agua", icon: "💧", label: "Água", unit: "L", goal: GOALS.agua, color: "#00BFFF" },
            { key: "carbo", icon: "🍚", label: "Carboidrato", unit: "g", goal: GOALS.carbo, color: "#1565C0" },
            { key: "calorias", icon: "🔥", label: "Calorias", unit: "kcal", goal: GOALS.calorias, color: "#0D47A1" },
          ].map(({ key, icon, label, unit, goal, color }) => {
            const val = state.nutrition[key] || 0;
            const pct = Math.min((val / goal) * 100, 100);
            const done = val >= goal;
            return (
              <div key={key} className="nutrition-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 18 }}>{icon}</span>
                    <div>
                      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 13, letterSpacing: 1, color: "#aaa" }}>{label.toUpperCase()}</div>
                      <div style={{ fontSize: 10, color: "#2a2a3e" }}>Meta: {goal}{unit}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <input type="number" className="num-input" value={val || ""} placeholder="0" onChange={e => updateNutrition(key, e.target.value)} style={{ borderColor: done ? color : "#1a1a2e" }} />
                    <span style={{ fontSize: 11, color: "#2a2a3e", width: 28 }}>{unit}</span>
                  </div>
                </div>
                <div className="progress-bar-bg">
                  <div className="progress-bar-fill" style={{ width: `${pct}%`, background: done ? color : `${color}66` }} />
                </div>
                {done && <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 10, color, fontWeight: 700, marginTop: 4, textAlign: "right", letterSpacing: 1 }}>✓ META</div>}
              </div>
            );
          })}
        </div>
      )}

      {/* TIMER */}
      {tab === "timer" && (
        <div className="fade-up" style={{ padding: "20px" }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, letterSpacing: 2, color: accentColor, marginBottom: 4 }}>TIMER</div>
          <div style={{ fontSize: 10, color: "#2a2a3e", marginBottom: 24, textTransform: "uppercase", letterSpacing: 1 }}>Configure execução, pausa e rounds</div>

          {!timerRunning && timerPhase !== "done" && (
            <div style={{ background: "#0a0a0f", border: "1px solid #1a1a2e", borderRadius: 8, padding: "16px", marginBottom: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                {[
                  { label: "Execução", unit: "seg", val: timerWork, set: setTimerWork, max: 300 },
                  { label: "Pausa", unit: "seg", val: timerRest, set: setTimerRest, max: 300 },
                  { label: "Rounds", unit: "×", val: timerRounds, set: setTimerRounds, max: 50 },
                ].map(({ label, unit, val, set, max }) => (
                  <div key={label} style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "#2a2a3e", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                      <button className="counter-btn" onClick={() => set(v => Math.max(1, v - 1))}>−</button>
                      <div style={{ minWidth: 36, textAlign: "center" }}>
                        <div style={{ fontFamily: "'Bebas Neue'", fontSize: 26, color: "#f0f0f0", lineHeight: 1 }}>{val}</div>
                        <div style={{ fontSize: 9, color: "#2a2a3e" }}>{unit}</div>
                      </div>
                      <button className="counter-btn" onClick={() => set(v => Math.min(max, v + 1))}>+</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ background: "#0a0a0f", border: `1px solid ${timerPhase === "work" && timerRunning ? `${accentColor}40` : "#1a1a2e"}`, borderRadius: 8, padding: "28px 20px", textAlign: "center", marginBottom: 20 }}>
            {timerPhase === "done" ? (
              <div>
                <div style={{ fontSize: 48 }}>🏆</div>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 32, letterSpacing: 3, color: accentColor, marginTop: 8 }}>CONCLUÍDO!</div>
                <div style={{ fontSize: 13, color: "#444", marginTop: 4 }}>{timerRounds} ROUNDS</div>
              </div>
            ) : (
              <div>
                <div style={{ display: "inline-block", padding: "3px 14px", borderRadius: 2, background: timerPhase === "work" ? `${accentColor}20` : "#1a1a2e", border: `1px solid ${timerPhase === "work" ? `${accentColor}40` : "#2a2a3e"}`, fontSize: 10, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", color: timerPhase === "work" ? accentColor : "#666", marginBottom: 16 }}>
                  {timerRunning ? (timerPhase === "work" ? "▶ EXECUTE" : "⏸ PAUSA") : "AGUARDANDO"}
                </div>
                <div style={{ position: "relative", width: 160, height: 160, margin: "0 auto 16px" }}>
                  <svg width="160" height="160" style={{ transform: "rotate(-90deg)" }}>
                    <circle cx="80" cy="80" r="70" fill="none" stroke="#0d0d1a" strokeWidth="6" />
                    <circle cx="80" cy="80" r="70" fill="none" stroke={accentColor} strokeWidth="6" strokeLinecap="square"
                      strokeDasharray={`${2 * Math.PI * 70}`}
                      strokeDashoffset={`${2 * Math.PI * 70 * (1 - timerSeconds / (timerPhase === "work" ? timerWork : timerRest))}`}
                      style={{ transition: "stroke-dashoffset 0.9s linear" }} />
                  </svg>
                  <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", textAlign: "center" }}>
                    <div style={{ fontFamily: "'Bebas Neue'", fontSize: 56, color: "#f0f0f0", lineHeight: 1 }}>{timerSeconds}</div>
                    <div style={{ fontSize: 9, color: "#2a2a3e", letterSpacing: 2 }}>SEG</div>
                  </div>
                </div>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 16, letterSpacing: 2, color: "#444" }}>ROUND {timerCurrentRound} / {timerRounds}</div>
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            {timerPhase === "done" ? (
              <button onClick={resetTimer} className="btn-primary" style={{ background: accentColor, color: "#000", padding: "14px 40px" }}>REINICIAR</button>
            ) : timerRunning ? (
              <>
                <button onClick={() => setTimerRunning(false)} className="btn-primary" style={{ background: "#0a0a0f", color: "#aaa", border: "1px solid #1a1a2e", padding: "14px 28px" }}>⏸ PAUSAR</button>
                <button onClick={resetTimer} className="btn-ghost" style={{ padding: "14px 20px" }}>⏹ ZERAR</button>
              </>
            ) : timerCurrentRound > 1 || (timerCurrentRound === 1 && timerSeconds !== timerWork) ? (
              <>
                <button onClick={() => setTimerRunning(true)} className="btn-primary" style={{ background: "#1565C0", color: "#fff", padding: "14px 28px" }}>▶ CONTINUAR</button>
                <button onClick={resetTimer} className="btn-ghost" style={{ padding: "14px 20px" }}>⏹ ZERAR</button>
              </>
            ) : (
              <button onClick={startTimer} className="btn-primary" style={{ background: accentColor, color: "#000", padding: "14px 48px", fontSize: 16 }}>▶ INICIAR</button>
            )}
          </div>
        </div>
      )}

      {/* HISTÓRICO */}
      {tab === "historico" && (
        <div className="fade-up" style={{ padding: "20px" }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, letterSpacing: 2, color: accentColor, marginBottom: 4 }}>HISTÓRICO</div>
          <div style={{ fontSize: 10, color: "#2a2a3e", marginBottom: 20, textTransform: "uppercase", letterSpacing: 1 }}>Todos os treinos registrados</div>

          {(!state.history || state.history.length === 0) ? (
            <div style={{ background: "#0a0a0f", border: "1px solid #1a1a2e", borderRadius: 8, padding: "32px", textAlign: "center" }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>📋</div>
              <div style={{ fontSize: 13, color: "#444" }}>Nenhum treino registrado ainda.</div>
              <div style={{ fontSize: 11, color: "#2a2a3e", marginTop: 4 }}>Aperte ▶ INICIAR em um treino para começar!</div>
            </div>
          ) : (() => {
            const now = new Date();
            const grouped = {};
            (state.history || []).forEach(entry => {
              const key = entry.dateKey || `${now.getFullYear()}-${now.getMonth()+1}`;
              if (!grouped[key]) grouped[key] = [];
              grouped[key].push(entry);
            });
            return Object.entries(grouped).sort((a,b) => b[0].localeCompare(a[0])).map(([monthKey, entries]) => {
              const [year, month] = monthKey.split('-');
              const meses = ['','Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
              const totalMin = Math.round(entries.reduce((acc, e) => acc + e.duration, 0) / 60);
              return (
                <div key={monthKey} style={{ marginBottom: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 3, height: 14, background: accentColor, borderRadius: 2, display: "block" }} />
                      <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, letterSpacing: 2, color: "#ddd" }}>{meses[parseInt(month)]} {year}</span>
                    </div>
                    <span style={{ fontSize: 11, color: "#2a2a3e" }}>{entries.length} treinos · {totalMin}min</span>
                  </div>
                  {entries.map((entry, i) => (
                    <div key={i} style={{ background: "#0a0a0f", border: "1px solid #1a1a2e", borderRadius: 8, padding: "12px 14px", marginBottom: 6, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontSize: 10, color: "#2a2a3e", marginBottom: 2, textTransform: "uppercase", letterSpacing: 1 }}>{entry.date} · {entry.day}</div>
                        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 15, letterSpacing: 1, color: "#ccc" }}>TREINO {entry.workoutIdx}</div>
                        <div style={{ fontSize: 11, color: "#444", marginTop: 1 }}>{entry.title}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: accentColor, letterSpacing: 1 }}>{formatTime(entry.duration)}</div>
                        <div style={{ fontSize: 9, color: "#2a2a3e", textTransform: "uppercase", letterSpacing: 1 }}>duração</div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            });
          })()}
        </div>
      )}

      {/* CONFIG */}
      {tab === "config" && (
        <div className="fade-up" style={{ padding: "20px" }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, letterSpacing: 2, color: accentColor, marginBottom: 4 }}>CONFIG</div>
          <div style={{ fontSize: 10, color: "#2a2a3e", marginBottom: 20, textTransform: "uppercase", letterSpacing: 1 }}>Foto, notificações e treinos</div>

          <div style={{ background: "#0a0a0f", border: "1px solid #1a1a2e", borderRadius: 8, padding: "16px", marginBottom: 16 }}>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, color: "#2a2a3e", letterSpacing: 2, marginBottom: 12 }}>FOTO DE PERFIL</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 56, height: 56, borderRadius: 4, border: `2px solid ${accentColor}`, overflow: "hidden", background: "#050508", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                {state.photo ? <img src={state.photo} alt="perfil" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ fontSize: 24 }}>👤</span>}
              </div>
              <div>
                <button className="btn-primary" onClick={() => photoRef.current.click()} style={{ background: accentColor, color: "#000", marginBottom: 6 }}>📷 {state.photo ? "TROCAR" : "ADICIONAR"}</button>
                {state.photo && <div><button className="btn-ghost" onClick={() => setState(s => ({ ...s, photo: null }))}>Remover</button></div>}
              </div>
            </div>
          </div>

          <div style={{ background: "#0a0a0f", border: "1px solid #1a1a2e", borderRadius: 8, padding: "16px", marginBottom: 16 }}>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, color: "#2a2a3e", letterSpacing: 2, marginBottom: 12 }}>LEMBRETE</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <input type="text" className="time-input" value={notifHour} maxLength="2" onChange={e => { const v = e.target.value.replace(/\D/g, ""); if (v === "" || parseInt(v) <= 23) setNotifHour(v); }} onBlur={e => setNotifHour(e.target.value.padStart(2, "0"))} />
              <span style={{ fontFamily: "'Bebas Neue'", fontSize: 28, color: "#1a1a2e" }}>:</span>
              <input type="text" className="time-input" value={notifMin} maxLength="2" onChange={e => { const v = e.target.value.replace(/\D/g, ""); if (v === "" || parseInt(v) <= 59) setNotifMin(v); }} onBlur={e => setNotifMin(e.target.value.padStart(2, "0"))} />
            </div>
            <button className="btn-primary" onClick={requestNotifications} style={{ background: accentColor, color: "#000" }}>🔔 ATIVAR</button>
            {notifStatus && <div style={{ fontSize: 11, color: notifStatus.startsWith("✓") ? accentColor : "#E63946", marginTop: 8, fontWeight: 700 }}>{notifStatus}</div>}
          </div>

          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 12, color: "#2a2a3e", letterSpacing: 2, marginBottom: 12 }}>GERENCIAR TREINOS</div>
          {saveMsg && <div style={{ background: "#001a0a", border: "1px solid #003a1a", borderRadius: 6, padding: "10px 14px", marginBottom: 14, fontSize: 12, color: accentColor, fontWeight: 700 }}>✓ {saveMsg}</div>}

          {editDay !== null && (
            <div style={{ background: "#0a0a14", border: `1px solid ${workouts[editDay].color}40`, borderRadius: 8, padding: "18px", marginBottom: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div style={{ fontFamily: "'Bebas Neue'", fontSize: 14, letterSpacing: 2, color: workouts[editDay].color }}>{editDay} · TREINO {editIdx + 1}</div>
                <button className="btn-ghost" onClick={() => { setEditDay(null); setEditIdx(null); }}>✕</button>
              </div>
              <input className="edit-input" value={editForm.title} onChange={e => setEditForm(f => ({ ...f, title: e.target.value }))} placeholder="Título do treino" />
              <input className="edit-input" value={editForm.source} onChange={e => setEditForm(f => ({ ...f, source: e.target.value }))} placeholder="@perfil" />
              <input className="edit-input" value={editForm.url} onChange={e => setEditForm(f => ({ ...f, url: e.target.value }))} placeholder="https://www.instagram.com/..." />
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn-primary" onClick={saveEdit} style={{ background: workouts[editDay].color, color: "#000" }}>SALVAR</button>
                <button className="btn-ghost" onClick={() => { resetLink(editDay, editIdx); setEditDay(null); setEditIdx(null); }}>RESETAR</button>
              </div>
            </div>
          )}

          {days.map(day => (
            <div key={day} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 14 }}>{workouts[day].emoji}</span>
                <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 14, letterSpacing: 2, color: workouts[day].color }}>{day.toUpperCase()}</span>
                <span style={{ fontSize: 10, color: "#2a2a3e", textTransform: "uppercase", letterSpacing: 1 }}>— {workouts[day].focus}</span>
              </div>
              {workouts[day].links.map((link, idx) => (
                <div key={idx} className="edit-card" style={state.customWorkouts?.[day]?.[idx] ? { borderColor: `${workouts[day].color}40` } : {}} onClick={() => openEdit(day, idx)}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <span style={{ width: 20, height: 20, borderRadius: 2, background: state.customWorkouts?.[day]?.[idx] ? workouts[day].color : "#1a1a2e", color: state.customWorkouts?.[day]?.[idx] ? "#000" : "#444", fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{idx + 1}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: "#aaa" }}>{link.title}</span>
                    </div>
                    <span style={{ fontSize: 14, color: workouts[day].color }}>✎</span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* BOTTOM NAV */}
      <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 480, background: "#050508", borderTop: "1px solid #0d0d1a", display: "flex", padding: "8px 0 16px" }}>
        {[["treino","🏋️","Treino"],["checklist","✅","Check"],["timer","⏱","Timer"],["historico","📋","Hist."],["config","⚙️","Config"]].map(([key, icon, label]) => (
          <button key={key} onClick={() => setTab(key)}
            style={{ flex: 1, background: "transparent", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "4px 0" }}>
            <span style={{ fontSize: 18 }}>{icon}</span>
            <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 10, letterSpacing: 1, color: tab === key ? accentColor : "#1a1a2e" }}>{label.toUpperCase()}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
