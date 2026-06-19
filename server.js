const express = require("express");
const path = require("path");
const os = require("os");
const fs = require("fs");
const { WEEKS } = require("./data");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const USE_PG = !!process.env.DATABASE_URL;

// ---------- DB abstraction (Postgres or SQLite) ----------
let q, q1;

if (USE_PG) {
  const { Pool } = require("pg");
  const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } });
  q  = async (sql, p=[]) => { const { rows } = await pool.query(sql, p); return rows; };
  q1 = async (sql, p=[]) => { const { rows } = await pool.query(sql, p); return rows[0] || null; };
  console.log("🐘 Using Neon Postgres");
} else {
  const Database = require("better-sqlite3");
  const dir = path.join(os.homedir(), ".dsa-trainer");
  try { fs.mkdirSync(dir, { recursive: true }); } catch {}
  const dbPath = path.join(dir, "dsa.db");
  const db = new Database(dbPath);
  db.pragma("journal_mode = DELETE");
  db.pragma("synchronous = NORMAL");
  // Translate $1,$2 placeholders → ? for SQLite, multi-statement → exec
  const toSqlite = (sql) => sql.replace(/\$\d+/g, "?");
  q  = async (sql, p=[]) => {
    if (p.length === 0 && sql.trim().split(";").filter(s=>s.trim()).length > 1) { db.exec(sql); return []; }
    return db.prepare(toSqlite(sql)).all(...p);
  };
  q1 = async (sql, p=[]) => db.prepare(toSqlite(sql)).get(...p) || null;
  console.log(`🗄️  Using SQLite: ${dbPath}`);
}

// ---------- Schema ----------
async function initSchema() {
  const schema = USE_PG ? `
    CREATE TABLE IF NOT EXISTS problems (
      id TEXT PRIMARY KEY, week INTEGER, day INTEGER, idx INTEGER,
      title TEXT, slug TEXT, diff TEXT, pattern TEXT,
      hints TEXT, day_label TEXT, day_note TEXT, week_topic TEXT
    );
    CREATE TABLE IF NOT EXISTS attempts (
      problem_id TEXT PRIMARY KEY, solved INTEGER DEFAULT 0,
      note TEXT, solved_at TIMESTAMPTZ
    );
    CREATE TABLE IF NOT EXISTS daily_log (day TEXT PRIMARY KEY, count INTEGER DEFAULT 0);
    CREATE TABLE IF NOT EXISTS user_stats (k TEXT PRIMARY KEY, v TEXT);
    CREATE TABLE IF NOT EXISTS badges (code TEXT PRIMARY KEY, earned_at TIMESTAMPTZ);
  ` : `
    CREATE TABLE IF NOT EXISTS problems (
      id TEXT PRIMARY KEY, week INTEGER, day INTEGER, idx INTEGER,
      title TEXT, slug TEXT, diff TEXT, pattern TEXT,
      hints TEXT, day_label TEXT, day_note TEXT, week_topic TEXT
    );
    CREATE TABLE IF NOT EXISTS attempts (
      problem_id TEXT PRIMARY KEY, solved INTEGER DEFAULT 0,
      note TEXT, solved_at TEXT
    );
    CREATE TABLE IF NOT EXISTS daily_log (day TEXT PRIMARY KEY, count INTEGER DEFAULT 0);
    CREATE TABLE IF NOT EXISTS user_stats (k TEXT PRIMARY KEY, v TEXT);
    CREATE TABLE IF NOT EXISTS badges (code TEXT PRIMARY KEY, earned_at TEXT);
  `;
  await q(schema);
}

// ---------- Seed problems (idempotent) ----------
async function seed() {
  const existing = await q1("SELECT COUNT(*) c FROM problems");
  if (parseInt(existing.c) > 0) return;
  for (const [wi, wk] of WEEKS.entries()) {
    for (const [di, day] of wk.days.entries()) {
      for (const [qi, qp] of day.q.entries()) {
        await q(
          `INSERT INTO problems (id,week,day,idx,title,slug,diff,pattern,hints,day_label,day_note,week_topic)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) ON CONFLICT DO NOTHING`,
          [`${wi}-${di}-${qi}`, wi, di, qi, qp.title, qp.slug, qp.diff, qp.pattern,
           JSON.stringify(qp.hints), day.d, day.n || "", `${wk.t} — ${wk.topic}`]
        );
      }
    }
  }
}

async function getStat(k, def) {
  const r = await q1("SELECT v FROM user_stats WHERE k=$1", [k]);
  return r ? r.v : def;
}
async function setStat(k, v) {
  await q("INSERT INTO user_stats(k,v) VALUES($1,$2) ON CONFLICT(k) DO UPDATE SET v=EXCLUDED.v", [k, String(v)]);
}
function today() { return new Date().toISOString().slice(0, 10); }

const XP = { easy: 10, med: 25, hard: 50 };
function levelFor(xp) {
  let lvl = 1, need = 100, acc = 0;
  while (xp >= acc + need) { acc += need; lvl++; need = Math.round(need * 1.35); }
  return { level: lvl, into: xp - acc, need };
}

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

async function streakValue() {
  let s = 0; const d = new Date();
  for (;;) {
    const ds = d.toISOString().slice(0, 10);
    const r = await q1("SELECT count FROM daily_log WHERE day=$1", [ds]);
    if (r && r.count > 0) { s++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return s;
}

async function computeStats() {
  const totalRow = await q1("SELECT COUNT(*) c FROM problems");
  const total = parseInt(totalRow.c);
  const solvedRows = await q(`SELECT p.diff FROM attempts a JOIN problems p ON p.id=a.problem_id WHERE a.solved=1`);
  const solved = solvedRows.length;
  let xp = 0;
  const byDiff = { easy: 0, med: 0, hard: 0 };
  solvedRows.forEach(r => { xp += XP[r.diff] || 0; byDiff[r.diff]++; });
  const totalsByDiff = { easy: 0, med: 0, hard: 0 };
  const diffRows = await q("SELECT diff, COUNT(*) c FROM problems GROUP BY diff");
  diffRows.forEach(r => totalsByDiff[r.diff] = parseInt(r.c));
  const lv = levelFor(xp);
  const streak = await streakValue();
  const todayRow = await q1("SELECT count FROM daily_log WHERE day=$1", [today()]);
  const todayCount = todayRow ? parseInt(todayRow.count) : 0;
  const goal = parseInt(await getStat("daily_goal", "3"), 10);
  return { total, solved, xp, level: lv.level, levelInto: lv.into, levelNeed: lv.need, streak, todayCount, goal, byDiff, totalsByDiff };
}

async function checkBadges(s) {
  const earnedRows = await q("SELECT code FROM badges");
  const earned = new Set(earnedRows.map(r => r.code));
  const newly = [];
  const grant = async (code) => {
    if (!earned.has(code)) {
      await q("INSERT INTO badges(code,earned_at) VALUES($1,$2) ON CONFLICT DO NOTHING", [code, new Date().toISOString()]);
      newly.push(code);
    }
  };
  if (s.solved >= 1) await grant("first_blood");
  if (s.streak >= 3) await grant("streak_3");
  if (s.streak >= 7) await grant("streak_7");
  if (s.streak >= 30) await grant("streak_30");
  if (s.solved >= 10) await grant("ten_club");
  if (s.solved >= 50) await grant("fifty_club");
  if (s.solved >= 100) await grant("hundred_club");
  if (s.byDiff.hard >= 5) await grant("hard_slayer");
  if (s.level >= 5) await grant("level_5");
  if (s.todayCount >= s.goal && s.goal > 0) await grant("goal_hit");
  if (s.solved >= s.total && s.total > 0) await grant("finisher");
  const weekClear = await q(`
    SELECT p.week, COUNT(*) tot, SUM(CASE WHEN a.solved=1 THEN 1 ELSE 0 END) sol
    FROM problems p LEFT JOIN attempts a ON a.problem_id=p.id GROUP BY p.week`);
  if (weekClear.some(w => parseInt(w.tot) > 0 && w.tot === w.sol)) await grant("week_clear");
  return newly;
}

function generateQuote(s, justSolved) {
  const pct = s.total ? Math.round(s.solved / s.total * 100) : 0;
  const pools = {
    fresh: ["Every expert was once a beginner. Day one is still a day. Let's go, Sourav.",
      "The first problem is the hardest to start. You're already here — that's the win.",
      "Small steps, every night. Three months from now you'll thank tonight's you."],
    grinding: [`${s.solved} solved and climbing. Consistency beats intensity — keep showing up.`,
      `Level ${s.level} and rising. The patterns are starting to click, aren't they?`,
      "You don't have to be great to start, but you have to start to be great. Next problem."],
    streaking: [`🔥 ${s.streak}-day streak. Don't break the chain tonight — future you is watching.`,
      `${s.streak} days straight. This is how fluency is built: one stubborn night at a time.`,
      "Momentum is a superpower. You've got it — now spend it on one more problem."],
    closing: [`${pct}% through the whole A2Z sheet. The summit is in sight, Sourav.`,
      "You're in the final stretch. The version of you that quits here doesn't exist anymore.",
      `${s.solved}/${s.total}. Finish what you started — you've earned the right to be proud.`],
    celebrate: ["🎉 Goal smashed for today. Rest is part of training — you earned it.",
      "Daily goal hit. This is exactly what discipline looks like up close."],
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
app.get("/api/plan", async (req, res) => {
  try {
    const rows = await q(`SELECT p.*, COALESCE(a.solved,0) solved, a.note
      FROM problems p LEFT JOIN attempts a ON a.problem_id=p.id ORDER BY p.week,p.day,p.idx`);
    const weeks = WEEKS.map((wk, wi) => ({
      t: wk.t, topic: wk.topic,
      days: wk.days.map((day, di) => ({
        d: day.d, n: day.n || "",
        q: rows.filter(r => parseInt(r.week) === wi && parseInt(r.day) === di).map(r => ({
          id: r.id, title: r.title, slug: r.slug, diff: r.diff, pattern: r.pattern,
          hints: JSON.parse(r.hints), solved: !!parseInt(r.solved), note: r.note || "",
        })),
      })),
    }));
    res.json({ weeks });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/api/stats", async (req, res) => {
  try {
    const stats = await computeStats();
    const earned = await q("SELECT code,earned_at FROM badges");
    res.json({ stats, badges: BADGE_DEFS, earned });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post("/api/toggle", async (req, res) => {
  try {
    const { id } = req.body;
    const cur = await q1("SELECT * FROM attempts WHERE problem_id=$1", [id]);
    const t = today();
    let justSolved = false;
    if (cur && parseInt(cur.solved)) {
      await q("UPDATE attempts SET solved=0, solved_at=NULL WHERE problem_id=$1", [id]);
      await q("UPDATE daily_log SET count=GREATEST(0,count-1) WHERE day=$1", [t]);
    } else {
      const now = new Date().toISOString();
      if (cur) await q("UPDATE attempts SET solved=1, solved_at=$1 WHERE problem_id=$2", [now, id]);
      else await q("INSERT INTO attempts(problem_id,solved,solved_at) VALUES($1,1,$2)", [id, now]);
      await q("INSERT INTO daily_log(day,count) VALUES($1,1) ON CONFLICT(day) DO UPDATE SET count=daily_log.count+1", [t]);
      justSolved = true;
    }
    const stats = await computeStats();
    const newBadges = await checkBadges(stats);
    res.json({ stats, newBadges, quote: justSolved ? generateQuote(stats, true) : null });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post("/api/note", async (req, res) => {
  try {
    const { id, note } = req.body;
    const cur = await q1("SELECT problem_id FROM attempts WHERE problem_id=$1", [id]);
    if (cur) await q("UPDATE attempts SET note=$1 WHERE problem_id=$2", [note, id]);
    else await q("INSERT INTO attempts(problem_id,solved,note) VALUES($1,0,$2)", [id, note]);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post("/api/goal", async (req, res) => {
  try {
    await setStat("daily_goal", parseInt(req.body.goal, 10) || 3);
    res.json({ stats: await computeStats() });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/api/quote", async (req, res) => {
  try { res.json({ quote: generateQuote(await computeStats(), false) }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/api/history", async (req, res) => {
  try {
    const rows = await q("SELECT day,count FROM daily_log ORDER BY day");
    res.json({ history: rows });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get("/api/revise", async (req, res) => {
  try {
    const rows = await q(`
      SELECT p.id, p.title, p.slug, p.diff, p.pattern, p.week_topic, p.day_label,
             a.note, a.solved_at
      FROM attempts a JOIN problems p ON p.id=a.problem_id
      WHERE a.solved=1 ORDER BY a.solved_at ASC`);
    res.json({ items: rows });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ---------- Boot ----------
const PORT = process.env.PORT || 5173;
(async () => {
  await initSchema();
  await seed();
  app.listen(PORT, () => console.log(`\n✅ DSA Trainer running: http://localhost:${PORT}\n   DB: Neon Postgres\n`));
})();
