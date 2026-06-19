const express = require("express");
const path = require("path");
const fs = require("fs");
const os = require("os");
const Database = require("better-sqlite3");
const { WEEKS } = require("./data");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// DB location: default to a per-user local app dir (NOT the cloud-synced project folder,
// which breaks SQLite's file locking). Override with DSA_DB if you want it elsewhere.
function resolveDbPath() {
  if (process.env.DSA_DB) return process.env.DSA_DB;
  const dir = path.join(os.homedir(), ".dsa-trainer");
  try { fs.mkdirSync(dir, { recursive: true }); return path.join(dir, "dsa.db"); }
  catch { return path.join(__dirname, "dsa.db"); } // fallback
}
const DB_PATH = resolveDbPath();
const db = new Database(DB_PATH);
// DELETE journal mode (not WAL) so it works even on synced/network folders.
db.pragma("journal_mode = DELETE");
db.pragma("synchronous = NORMAL");

// ---------- Schema ----------
db.exec(`
CREATE TABLE IF NOT EXISTS problems (
  id TEXT PRIMARY KEY,        -- week-day-idx
  week INTEGER, day INTEGER, idx INTEGER,
  title TEXT, slug TEXT, diff TEXT, pattern TEXT,
  hints TEXT, day_label TEXT, day_note TEXT,
  week_topic TEXT
);
CREATE TABLE IF NOT EXISTS attempts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  problem_id TEXT, solved INTEGER DEFAULT 0,
  note TEXT, solved_at TEXT
);
CREATE TABLE IF NOT EXISTS daily_log (
  day TEXT PRIMARY KEY, count INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS user_stats (
  k TEXT PRIMARY KEY, v TEXT
);
CREATE TABLE IF NOT EXISTS badges (
  code TEXT PRIMARY KEY, earned_at TEXT
);
`);

// ---------- Seed problems (idempotent) ----------
function seed() {
  const ins = db.prepare(`INSERT OR IGNORE INTO problems
    (id,week,day,idx,title,slug,diff,pattern,hints,day_label,day_note,week_topic)
    VALUES (@id,@week,@day,@idx,@title,@slug,@diff,@pattern,@hints,@day_label,@day_note,@week_topic)`);
  const tx = db.transaction(() => {
    WEEKS.forEach((wk, wi) => wk.days.forEach((day, di) => day.q.forEach((q, qi) => {
      ins.run({
        id: `${wi}-${di}-${qi}`, week: wi, day: di, idx: qi,
        title: q.title, slug: q.slug, diff: q.diff, pattern: q.pattern,
        hints: JSON.stringify(q.hints), day_label: day.d, day_note: day.n || "",
        week_topic: wk.t + " — " + wk.topic,
      });
    })));
  });
  tx();
}
seed();

function getStat(k, def) {
  const r = db.prepare("SELECT v FROM user_stats WHERE k=?").get(k);
  return r ? r.v : def;
}
function setStat(k, v) {
  db.prepare("INSERT INTO user_stats(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v")
    .run(k, String(v));
}
function today() { return new Date().toISOString().slice(0, 10); }

// XP weights & level curve
const XP = { easy: 10, med: 25, hard: 50 };
function levelFor(xp) {
  // each level needs progressively more: L requires 100*L*(L-1)/2 ... use simple curve
  let lvl = 1, need = 100, acc = 0;
  while (xp >= acc + need) { acc += need; lvl++; need = Math.round(need * 1.35); }
  return { level: lvl, into: xp - acc, need, floor: acc };
}

// ---------- Badge logic ----------
const BADGE_DEFS = [
  { code: "first_blood", name: "First Blood", desc: "Solve your first problem", emoji: "🩸" },
  { code: "streak_3", name: "On a Roll", desc: "3-day streak", emoji: "🔥" },
  { code: "streak_7", name: "Week Warrior", desc: "7-day streak", emoji: "⚔️" },
  { code: "streak_30", name: "Unstoppable", desc: "30-day streak", emoji: "🚀" },
  { code: "ten_club", name: "Double Digits", desc: "Solve 10 problems", emoji: "🔟" },
  { code: "fifty_club", name: "Half Centurion", desc: "Solve 50 problems", emoji: "🏅" },
  { code: "hundred_club", name: "Centurion", desc: "Solve 100 problems", emoji: "💯" },
  { code: "hard_slayer", name: "Hard Slayer", desc: "Solve 5 Hard problems", emoji: "🐉" },
  { code: "week_clear", name: "Topic Crusher", desc: "Clear an entire week", emoji: "🧱" },
  { code: "goal_hit", name: "Goal Getter", desc: "Hit your daily goal", emoji: "🎯" },
  { code: "level_5", name: "Rising Star", desc: "Reach level 5", emoji: "⭐" },
  { code: "finisher", name: "A2Z Finisher", desc: "Complete the whole sheet", emoji: "👑" },
];

function streakValue() {
  let s = 0; const d = new Date();
  for (;;) {
    const ds = d.toISOString().slice(0, 10);
    const r = db.prepare("SELECT count FROM daily_log WHERE day=?").get(ds);
    if (r && r.count > 0) { s++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return s;
}

function computeStats() {
  const total = db.prepare("SELECT COUNT(*) c FROM problems").get().c;
  const solvedRows = db.prepare(`SELECT p.diff, p.week FROM attempts a JOIN problems p ON p.id=a.problem_id WHERE a.solved=1`).all();
  const solved = solvedRows.length;
  let xp = 0, e = 0, m = 0, h = 0;
  const byDiff = { easy: 0, med: 0, hard: 0 };
  solvedRows.forEach(r => { xp += XP[r.diff] || 0; byDiff[r.diff]++; });
  const totalsByDiff = { easy: 0, med: 0, hard: 0 };
  db.prepare("SELECT diff, COUNT(*) c FROM problems GROUP BY diff").all().forEach(r => totalsByDiff[r.diff] = r.c);
  const lv = levelFor(xp);
  const streak = streakValue();
  const todayCount = (db.prepare("SELECT count FROM daily_log WHERE day=?").get(today()) || {}).count || 0;
  const goal = parseInt(getStat("daily_goal", "3"), 10);
  return {
    total, solved, xp, level: lv.level, levelInto: lv.into, levelNeed: lv.need,
    streak, todayCount, goal, byDiff, totalsByDiff,
  };
}

function checkBadges() {
  const s = computeStats();
  const earned = new Set(db.prepare("SELECT code FROM badges").all().map(r => r.code));
  const newly = [];
  const grant = (code) => { if (!earned.has(code)) { db.prepare("INSERT OR IGNORE INTO badges(code,earned_at) VALUES(?,?)").run(code, new Date().toISOString()); newly.push(code); } };
  if (s.solved >= 1) grant("first_blood");
  if (s.streak >= 3) grant("streak_3");
  if (s.streak >= 7) grant("streak_7");
  if (s.streak >= 30) grant("streak_30");
  if (s.solved >= 10) grant("ten_club");
  if (s.solved >= 50) grant("fifty_club");
  if (s.solved >= 100) grant("hundred_club");
  if (s.byDiff.hard >= 5) grant("hard_slayer");
  if (s.level >= 5) grant("level_5");
  if (s.todayCount >= s.goal && s.goal > 0) grant("goal_hit");
  if (s.solved >= s.total && s.total > 0) grant("finisher");
  // any full week?
  const weekClear = db.prepare(`
    SELECT p.week, COUNT(*) tot, SUM(CASE WHEN a.solved=1 THEN 1 ELSE 0 END) sol
    FROM problems p LEFT JOIN attempts a ON a.problem_id=p.id
    GROUP BY p.week`).all();
  if (weekClear.some(w => w.tot > 0 && w.tot === w.sol)) grant("week_clear");
  return newly;
}

// ---------- Quote engine (local, progress-aware) ----------
function generateQuote(s, justSolved) {
  const pct = s.total ? Math.round(s.solved / s.total * 100) : 0;
  const pools = {
    fresh: [
      "Every expert was once a beginner. Day one is still a day. Let's go, Sourav.",
      "The first problem is the hardest to start. You're already here — that's the win.",
      "Small steps, every night. Three months from now you'll thank tonight's you.",
    ],
    grinding: [
      `${s.solved} solved and climbing. Consistency beats intensity — keep showing up.`,
      `Level ${s.level} and rising. The patterns are starting to click, aren't they?`,
      "You don't have to be great to start, but you have to start to be great. Next problem.",
    ],
    streaking: [
      `🔥 ${s.streak}-day streak. Don't break the chain tonight — future you is watching.`,
      `${s.streak} days straight. This is how fluency is built: one stubborn night at a time.`,
      "Momentum is a superpower. You've got it — now spend it on one more problem.",
    ],
    closing: [
      `${pct}% through the whole A2Z sheet. The summit is in sight, Sourav.`,
      "You're in the final stretch. The version of you that quits here doesn't exist anymore.",
      `${s.solved}/${s.total}. Finish what you started — you've earned the right to be proud.`,
    ],
    celebrate: [
      "🎉 Goal smashed for today. Rest is part of training — you earned it.",
      "Daily goal hit. This is exactly what discipline looks like up close.",
    ],
  };
  let key = "grinding";
  if (justSolved && s.todayCount >= s.goal && s.goal > 0) key = "celebrate";
  else if (pct >= 70) key = "closing";
  else if (s.streak >= 3) key = "streaking";
  else if (s.solved < 3) key = "fresh";
  const pool = pools[key];
  return pool[Math.floor(Math.random() * pool.length)];
}

// ---------- API ----------
app.get("/api/plan", (req, res) => {
  const rows = db.prepare(`
    SELECT p.*, COALESCE(a.solved,0) solved, a.note
    FROM problems p LEFT JOIN attempts a ON a.problem_id=p.id
    ORDER BY p.week,p.day,p.idx`).all();
  const weeks = WEEKS.map((wk, wi) => ({
    t: wk.t, topic: wk.topic,
    days: wk.days.map((day, di) => ({
      d: day.d, n: day.n || "",
      q: rows.filter(r => r.week === wi && r.day === di).map(r => ({
        id: r.id, title: r.title, slug: r.slug, diff: r.diff, pattern: r.pattern,
        hints: JSON.parse(r.hints), solved: !!r.solved, note: r.note || "",
      })),
    })),
  }));
  res.json({ weeks });
});

app.get("/api/stats", (req, res) => {
  res.json({ stats: computeStats(), badges: BADGE_DEFS, earned: db.prepare("SELECT code,earned_at FROM badges").all() });
});

app.post("/api/toggle", (req, res) => {
  const { id } = req.body;
  const cur = db.prepare("SELECT * FROM attempts WHERE problem_id=?").get(id);
  const t = today();
  let justSolved = false;
  if (cur && cur.solved) {
    db.prepare("UPDATE attempts SET solved=0, solved_at=NULL WHERE problem_id=?").run(id);
    db.prepare("UPDATE daily_log SET count=MAX(0,count-1) WHERE day=?").run(t);
  } else {
    if (cur) db.prepare("UPDATE attempts SET solved=1, solved_at=? WHERE problem_id=?").run(new Date().toISOString(), id);
    else db.prepare("INSERT INTO attempts(problem_id,solved,solved_at) VALUES(?,1,?)").run(id, new Date().toISOString());
    db.prepare("INSERT INTO daily_log(day,count) VALUES(?,1) ON CONFLICT(day) DO UPDATE SET count=count+1").run(t);
    justSolved = true;
  }
  const newBadges = checkBadges();
  const stats = computeStats();
  res.json({ stats, newBadges, quote: justSolved ? generateQuote(stats, true) : null });
});

app.post("/api/note", (req, res) => {
  const { id, note } = req.body;
  const cur = db.prepare("SELECT * FROM attempts WHERE problem_id=?").get(id);
  if (cur) db.prepare("UPDATE attempts SET note=? WHERE problem_id=?").run(note, id);
  else db.prepare("INSERT INTO attempts(problem_id,solved,note) VALUES(?,0,?)").run(id, note);
  res.json({ ok: true });
});

app.post("/api/goal", (req, res) => {
  setStat("daily_goal", parseInt(req.body.goal, 10) || 3);
  res.json({ stats: computeStats() });
});

app.get("/api/quote", (req, res) => {
  res.json({ quote: generateQuote(computeStats(), false) });
});

// history for charts: last 30 days
app.get("/api/history", (req, res) => {
  const rows = db.prepare("SELECT day,count FROM daily_log ORDER BY day").all();
  res.json({ history: rows });
});

// revise: all solved problems with metadata for spaced repetition
app.get("/api/revise", (req, res) => {
  const rows = db.prepare(`
    SELECT p.id, p.title, p.slug, p.diff, p.pattern, p.week_topic, p.day_label,
           a.note, a.solved_at
    FROM attempts a JOIN problems p ON p.id=a.problem_id
    WHERE a.solved=1
    ORDER BY a.solved_at ASC
  `).all();
  res.json({ items: rows });
});

const PORT = process.env.PORT || 5173;
app.listen(PORT, () => console.log(`\n✅ DSA Trainer running:  http://localhost:${PORT}\n   DB: ${DB_PATH}\n`));
