import { useState, useEffect } from "react";

// ── FONTS ──────────────────────────────────────────────
const injectStyles = () => {
  if (document.getElementById("gg-styles")) return;
  const s = document.createElement("style");
  s.id = "gg-styles";
  s.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Barlow+Condensed:wght@600;700;800&display=swap');
    *{box-sizing:border-box;margin:0;padding:0;}
    body{background:#0D0D0D;font-family:'Nunito',sans-serif;}
    ::-webkit-scrollbar{width:3px;}
    ::-webkit-scrollbar-thumb{background:#333;border-radius:2px;}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
    @keyframes glow{0%,100%{box-shadow:0 0 10px #FF6B0066}50%{box-shadow:0 0 28px #FF6B00AA,0 0 60px #FF6B0033}}
    @keyframes godGlow{0%,100%{box-shadow:0 0 16px #FFD70066,0 0 32px #FF6B0044}50%{box-shadow:0 0 40px #FFD700CC,0 0 80px #FF6B0066}}
    @keyframes slideUp{from{transform:translateY(24px);opacity:0}to{transform:translateY(0);opacity:1}}
    @keyframes ticker{from{transform:translateX(100%)}to{transform:translateX(-100%)}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
    @keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
    @keyframes rankPop{0%{transform:scale(.8);opacity:0}60%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}
    .btn-hover:hover{opacity:.88;transform:scale(.98);}
    .card-hover:hover{border-color:#FF6B00!important;transform:translateY(-2px);}
    .row-hover:hover{background:rgba(255,107,0,.06)!important;cursor:pointer;}
  `;
  document.head.appendChild(s);
};

// ── THEME ──────────────────────────────────────────────
const C = {
  bg:       "#0D0D0D",
  bgCard:   "#141414",
  bgRaised: "#1C1C1C",
  border:   "#2A2A2A",
  orange:   "#FF6B00",
  orangeL:  "#FF8C38",
  red:      "#FF2D2D",
  gold:     "#FFD700",
  white:    "#F5F5F5",
  muted:    "#888",
  dim:      "#444",
  green:    "#2ECC71",
};

// ── LEVEL CONFIG ────────────────────────────────────────
const LEVELS = [
  { name:"BRONZE",   min:0,     max:2499,  color:"#CD7F32", emoji:"🥉", glow:false },
  { name:"SILVER",   min:2500,  max:7499,  color:"#C0C0C0", emoji:"🥈", glow:false },
  { name:"GOLD",     min:7500,  max:19999, color:"#FFD700", emoji:"🥇", glow:false },
  { name:"PLATINUM", min:20000, max:49999, color:"#E5E4E2", emoji:"💠", glow:false },
  { name:"DIAMOND",  min:50000, max:99999, color:"#00D4FF", emoji:"💎", glow:true  },
  { name:"LEGEND",   min:100000,max:249999,color:"#FF6B00", emoji:"⚡", glow:true  },
  { name:"G.O.D",    min:250000,max:Infinity,color:"#FFD700",emoji:"👑", glow:true  },
];

const getLevel = (xp) => LEVELS.find(l => xp >= l.min && xp <= l.max) || LEVELS[0];
const nextLevel = (xp) => {
  const idx = LEVELS.findIndex(l => xp >= l.min && xp <= l.max);
  return idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
};

// ── MOCK DATA ───────────────────────────────────────────
const LEADERBOARD = [
  { id:1,  name:"Yuki Tanaka",   country:"🇯🇵", xp:287400, streak:312, avatar:"YT", color:"#FF6B00" },
  { id:2,  name:"Carlos Medina", country:"🇧🇷", xp:198700, streak:278, avatar:"CM", color:"#2ECC71" },
  { id:3,  name:"Priya Sharma",  country:"🇮🇳", xp:156200, streak:241, avatar:"PS", color:"#9B59B6" },
  { id:4,  name:"Lars Eriksen",  country:"🇸🇪", xp:112300, streak:198, avatar:"LE", color:"#3498DB" },
  { id:5,  name:"Amara Diallo",  country:"🇸🇳", xp:98800,  streak:184, avatar:"AD", color:"#E74C3C" },
  { id:6,  name:"James Okafor",  country:"🇳🇬", xp:87200,  streak:167, avatar:"JO", color:"#F39C12" },
  { id:7,  name:"Sofia Kowalski",country:"🇵🇱", xp:79400,  streak:155, avatar:"SK", color:"#1ABC9C" },
  { id:8,  name:"Aryan Mehta",   country:"🇮🇳", xp:72800,  streak:143, avatar:"AM", color:"#FF6B00", isUser:true },
];

const WORKOUTS = [
  { icon:"🏃", name:"Running",   xp:120, dur:"45 min", cal:480 },
  { icon:"🏋️", name:"Strength",  xp:95,  dur:"60 min", cal:320 },
  { icon:"🧘", name:"Yoga",      xp:60,  dur:"30 min", cal:180 },
  { icon:"🚴", name:"Cycling",   xp:110, dur:"50 min", cal:420 },
  { icon:"🏊", name:"Swimming",  xp:130, dur:"40 min", cal:500 },
  { icon:"⚡", name:"HIIT",      xp:140, dur:"25 min", cal:380 },
  { icon:"🥊", name:"Boxing",    xp:135, dur:"45 min", cal:450 },
  { icon:"⛹️", name:"Basketball",xp:100, dur:"60 min", cal:360 },
];

const TEAMS = [
  { name:"Iron Squad",     members:1240, xp:2840000, flag:"🇮🇳", rank:1 },
  { name:"Tokyo Beasts",   members:980,  xp:2210000, flag:"🇯🇵", rank:2 },
  { name:"Rio Warriors",   members:870,  xp:1980000, flag:"🇧🇷", rank:3 },
  { name:"Nordic Wolves",  members:640,  xp:1540000, flag:"🇸🇪", rank:4 },
];

const CHAT_MSGS = [
  { user:"Yuki T.", avatar:"YT", color:"#FF6B00", msg:"Just hit 287K XP! G.O.D tier soon 🔥", time:"2m" },
  { user:"Carlos M.", avatar:"CM", color:"#2ECC71", msg:"Bro your streak is insane! 312 days?? 💪", time:"5m" },
  { user:"Priya S.", avatar:"PS", color:"#9B59B6", msg:"Anyone doing the 10K challenge today?", time:"8m" },
  { user:"Lars E.", avatar:"LE", color:"#3498DB", msg:"Iron Squad looking for members! DM me", time:"12m" },
  { user:"Amara D.", avatar:"AD", color:"#E74C3C", msg:"First LEGEND tier reached! LETS GOOO ⚡", time:"15m" },
];

const CHALLENGES = [
  { icon:"🌍", title:"Global 10K Week",   desc:"Run 10,000m this week",      prog:68, reward:"2x XP + Legend Badge", people:"2.4M", pro:false },
  { icon:"🔥", title:"Streak Royale",     desc:"Maintain 7-day streak",       prog:85, reward:"Gold Frame + 500 XP",  people:"1.1M", pro:false },
  { icon:"👑", title:"G.O.D Trial",       desc:"Earn 5,000 XP in 3 days",     prog:40, reward:"G.O.D Emblem (Rare)", people:"89K",  pro:true  },
  { icon:"⚡", title:"Legend Rush",       desc:"Complete 10 HIIT sessions",   prog:30, reward:"Legend Title",         people:"210K", pro:true  },
];

export default function App() {
  const [tab, setTab]         = useState("home");
  const [userXP, setUserXP]   = useState(72800);
  const [streak, setStreak]   = useState(143);
  const [logged, setLogged]   = useState(null);
  const [notif, setNotif]     = useState(null);
  const [subOpen, setSubOpen] = useState(false);
  const [isPro, setIsPro]     = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [msgs, setMsgs]       = useState(CHAT_MSGS);
  const [time, setTime]       = useState(new Date());

  useEffect(() => { injectStyles(); }, []);
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);

  const showNotif = (msg, color = C.orange) => {
    setNotif({ msg, color });
    setTimeout(() => setNotif(null), 3000);
  };

  const logWorkout = (w) => {
    setLogged(w);
    setUserXP(x => x + w.xp);
    showNotif(`+${w.xp} XP earned! Keep climbing! 🔥`, C.orange);
  };

  const sendMsg = () => {
    if (!chatMsg.trim()) return;
    setMsgs(m => [{ user:"Aryan M.", avatar:"AM", color:C.orange, msg:chatMsg, time:"now" }, ...m]);
    setChatMsg("");
  };

  const lv = getLevel(userXP);
  const nxt = nextLevel(userXP);
  const progPct = nxt ? Math.round(((userXP - lv.min) / (nxt.min - lv.min)) * 100) : 100;

  const TABS = [
    { id:"home",       icon:"🏠", label:"Home"      },
    { id:"workouts",   icon:"💪", label:"Workout"   },
    { id:"leaderboard",icon:"🏆", label:"Ranks"     },
    { id:"social",     icon:"💬", label:"Social"    },
    { id:"profile",    icon:"👤", label:"Profile"   },
  ];

  return (
    <div style={{ display:"flex", justifyContent:"center", background:"#000", minHeight:"100vh", alignItems:"flex-start" }}>
      <div style={{ width:390, minHeight:844, background:C.bg, position:"relative", display:"flex", flexDirection:"column", fontFamily:"'Nunito',sans-serif", overflow:"hidden" }}>

        {/* STATUS BAR */}
        <div style={{ display:"flex", justifyContent:"space-between", padding:"12px 18px 6px", fontSize:11, color:C.muted }}>
          <span style={{ fontWeight:700 }}>{time.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</span>
          <div style={{ textAlign:"center" }}>
            <span style={{ fontWeight:900, fontSize:13, color:C.orange, letterSpacing:1 }}>GLOBALGRIND</span>
            <div style={{ fontSize:8, color:C.dim, letterSpacing:2, marginTop:-1 }}>by lexenuve</div>
          </div>
          <span>5G ▮▮▮▮</span>
        </div>

        {/* LIVE TICKER */}
        <div style={{ height:26, background:`linear-gradient(90deg,${C.bgCard},${C.bgRaised})`, borderBottom:`1px solid ${C.border}`, overflow:"hidden", display:"flex", alignItems:"center" }}>
          <div style={{ whiteSpace:"nowrap", animation:"ticker 22s linear infinite", fontSize:10, color:C.orange, fontWeight:700, letterSpacing:.5 }}>
            &nbsp;&nbsp;&nbsp;🔴 LIVE · Yuki Tanaka just hit G.O.D tier 👑&nbsp;&nbsp;&nbsp;⚡ Carlos logged Boxing +135 XP&nbsp;&nbsp;&nbsp;🌍 3.2M athletes live NOW&nbsp;&nbsp;&nbsp;🔥 Amara: 184-day streak!&nbsp;&nbsp;&nbsp;💎 New LEGEND: Sofia K. 🇵🇱&nbsp;&nbsp;&nbsp;
          </div>
        </div>

        {/* NOTIFICATION */}
        {notif && (
          <div style={{ position:"fixed", top:64, left:"50%", transform:"translateX(-50%)", zIndex:999, background:C.bgRaised, border:`1px solid ${notif.color}`, borderRadius:14, padding:"12px 22px", fontSize:13, fontWeight:700, color:notif.color, animation:"slideUp .3s ease", boxShadow:`0 8px 32px #0008`, maxWidth:340, textAlign:"center", whiteSpace:"nowrap" }}>
            {notif.msg}
          </div>
        )}

        {/* SUBSCRIPTION MODAL */}
        {subOpen && <SubModal isPro={isPro} onClose={() => setSubOpen(false)} onUpgrade={() => { setIsPro(true); setSubOpen(false); showNotif("🎉 Welcome to PRO! Unlock everything!", C.gold); }} />}

        {/* CONTENT */}
        <div style={{ flex:1, overflowY:"auto", paddingBottom:80 }}>
          {tab === "home"        && <HomeScreen userXP={userXP} streak={streak} logged={logged} lv={lv} nxt={nxt} progPct={progPct} isPro={isPro} onSub={() => setSubOpen(true)} />}
          {tab === "workouts"    && <WorkoutsScreen onLog={logWorkout} logged={logged} isPro={isPro} onSub={() => setSubOpen(true)} />}
          {tab === "leaderboard" && <LeaderboardScreen userXP={userXP} />}
          {tab === "social"      && <SocialScreen msgs={msgs} chatMsg={chatMsg} setChatMsg={setChatMsg} onSend={sendMsg} isPro={isPro} onSub={() => setSubOpen(true)} />}
          {tab === "profile"     && <ProfileScreen userXP={userXP} streak={streak} lv={lv} nxt={nxt} progPct={progPct} isPro={isPro} onSub={() => setSubOpen(true)} />}
        </div>

        {/* NAVBAR */}
        <div style={{ position:"fixed", bottom:0, width:390, background:C.bgCard, borderTop:`1px solid ${C.border}`, display:"flex", height:76, zIndex:100 }}>
          {TABS.map(t => {
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:3, background:"none", border:"none", cursor:"pointer", color: active ? C.orange : C.dim, transition:"all .2s", position:"relative", padding:"8px 0" }}>
                {active && <div style={{ position:"absolute", top:0, left:"50%", transform:"translateX(-50%)", width:36, height:3, background:C.orange, borderRadius:"0 0 4px 4px" }} />}
                <span style={{ fontSize:20 }}>{t.icon}</span>
                <span style={{ fontSize:10, fontWeight:700, letterSpacing:.5 }}>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ── HOME ─────────────────────────────────────────────────
function HomeScreen({ userXP, streak, logged, lv, nxt, progPct, isPro, onSub }) {
  const rank = 8;
  const isGod = lv.name === "G.O.D";

  return (
    <div style={{ padding:"14px 14px 0" }}>
      {/* HERO CARD */}
      <div style={{ background:`linear-gradient(135deg,#1a0a00,#0f0f0f)`, borderRadius:20, border:`1px solid ${lv.color}44`, padding:"22px 18px 18px", marginBottom:12, position:"relative", overflow:"hidden", animation: isGod ? "godGlow 3s ease-in-out infinite" : lv.glow ? "glow 3s ease-in-out infinite" : "none" }}>
        <div style={{ position:"absolute", top:0, right:0, width:160, height:160, background:`radial-gradient(circle at top right, ${lv.color}18, transparent)`, pointerEvents:"none" }} />

        {/* Top row */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
          <div>
            <div style={{ fontSize:11, color:C.muted, fontWeight:700, letterSpacing:2, marginBottom:3 }}>GLOBAL RANK</div>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:56, fontWeight:800, color:C.white, lineHeight:1, animation:"rankPop .5s ease" }}>#{rank}</div>
            <div style={{ fontSize:11, color:C.muted, marginTop:3 }}>of 3,247,891 athletes</div>
          </div>
          <div style={{ textAlign:"center", background:`${lv.color}18`, border:`1px solid ${lv.color}55`, borderRadius:14, padding:"12px 16px" }}>
            <div style={{ fontSize:28, marginBottom:2, animation:"float 3s ease-in-out infinite" }}>{lv.emoji}</div>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:14, fontWeight:800, color:lv.color, letterSpacing:2 }}>{lv.name}</div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:14 }}>
          {[
            { label:"STREAK",   val:`${streak}d`, color:C.gold,   icon:"🔥" },
            { label:"TOTAL XP", val:userXP.toLocaleString(), color:C.orange, icon:"⚡" },
            { label:"TOP",      val:"0.2%",        color:C.green,  icon:"📈" },
          ].map(s => (
            <div key={s.label} style={{ background:"#ffffff08", borderRadius:12, padding:"10px 8px", border:`1px solid ${C.border}`, textAlign:"center" }}>
              <div style={{ fontSize:16, marginBottom:4 }}>{s.icon}</div>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:18, fontWeight:800, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:9, color:C.muted, fontWeight:700, letterSpacing:1.5, marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Level progress */}
        {nxt && (
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <span style={{ fontSize:11, color:C.muted, fontWeight:600 }}>Next: <span style={{ color:nxt.color }}>{nxt.emoji} {nxt.name}</span></span>
              <span style={{ fontSize:11, color:C.orange, fontWeight:700 }}>{progPct}%</span>
            </div>
            <div style={{ height:8, background:C.border, borderRadius:4, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${progPct}%`, background:`linear-gradient(90deg,${C.orange},${C.gold})`, borderRadius:4, transition:"width 1s ease" }} />
            </div>
            <div style={{ fontSize:10, color:C.dim, marginTop:4 }}>{(nxt.min - userXP).toLocaleString()} XP to {nxt.name}</div>
          </div>
        )}
      </div>

      {/* Level Roadmap */}
      <SectionLabel title="LEVEL ROADMAP" />
      <div style={{ display:"flex", gap:6, marginBottom:12, overflowX:"auto", paddingBottom:4 }}>
        {LEVELS.map((l, i) => {
          const current = l.name === getLevel(userXP).name;
          const done = userXP > l.max;
          return (
            <div key={i} style={{ minWidth:64, background: current ? `${l.color}22` : done ? "#ffffff08" : C.bgCard, border:`1px solid ${current ? l.color : done ? l.color+"44" : C.border}`, borderRadius:12, padding:"10px 8px", textAlign:"center", flexShrink:0 }}>
              <div style={{ fontSize:18, marginBottom:2 }}>{l.emoji}</div>
              <div style={{ fontSize:8, fontWeight:800, color: current ? l.color : done ? l.color+"88" : C.dim, letterSpacing:1 }}>{l.name}</div>
              {done && <div style={{ fontSize:8, color:C.green, marginTop:2 }}>✓</div>}
            </div>
          );
        })}
      </div>

      {/* Today's workout */}
      <SectionLabel title="TODAY'S WORKOUT" />
      {logged ? (
        <div style={{ background:C.bgCard, borderRadius:14, border:`1px solid ${C.border}`, padding:"14px 16px", marginBottom:12, display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:28 }}>{logged.icon}</span>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:800, fontSize:15 }}>{logged.name}</div>
            <div style={{ fontSize:11, color:C.muted }}>{logged.dur} · {logged.cal} kcal</div>
          </div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:22, fontWeight:800, color:C.orange }}>+{logged.xp} XP</div>
        </div>
      ) : (
        <div style={{ background:C.bgCard, borderRadius:14, border:`1px dashed ${C.border}`, padding:18, marginBottom:12, textAlign:"center" }}>
          <div style={{ fontSize:24, marginBottom:6 }}>🏁</div>
          <div style={{ fontSize:13, color:C.muted, fontWeight:600 }}>No workout yet today — log one to keep your streak!</div>
        </div>
      )}

      {/* PRO Banner */}
      {!isPro && (
        <div onClick={onSub} style={{ background:`linear-gradient(135deg,${C.orange},${C.gold})`, borderRadius:16, padding:"16px 18px", marginBottom:12, cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center" }} className="btn-hover">
          <div>
            <div style={{ fontWeight:900, fontSize:15, color:"#000" }}>⚡ Unlock PRO</div>
            <div style={{ fontSize:11, color:"#0008", fontWeight:600 }}>G.O.D tier challenges, social chat & more</div>
          </div>
          <div style={{ background:"#000", borderRadius:10, padding:"8px 14px" }}>
            <div style={{ fontWeight:900, fontSize:13, color:C.gold }}>$4.99/mo</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── WORKOUTS ──────────────────────────────────────────────
function WorkoutsScreen({ onLog, logged, isPro, onSub }) {
  const [sel, setSel] = useState(null);

  return (
    <div style={{ padding:"16px 14px" }}>
      <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:32, fontWeight:800, marginBottom:2 }}>Log Workout</div>
      <div style={{ fontSize:12, color:C.muted, fontWeight:600, marginBottom:16 }}>Choose your exercise to earn XP and climb ranks</div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
        {WORKOUTS.map((w, i) => (
          <div key={i} className="card-hover" onClick={() => setSel(w)}
            style={{ background: sel?.name === w.name ? `${C.orange}18` : C.bgCard, border:`1px solid ${sel?.name === w.name ? C.orange : C.border}`, borderRadius:14, padding:"14px 12px", cursor:"pointer", transition:"all .2s", position:"relative" }}>
            {sel?.name === w.name && <div style={{ position:"absolute", top:8, right:10, fontSize:14, color:C.orange }}>✓</div>}
            <div style={{ fontSize:26, marginBottom:8 }}>{w.icon}</div>
            <div style={{ fontWeight:800, fontSize:14, marginBottom:4 }}>{w.name}</div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ fontSize:10, color:C.muted, fontWeight:600 }}>{w.dur}</span>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, color:C.orange, fontSize:15 }}>+{w.xp} XP</span>
            </div>
            <div style={{ marginTop:8, height:3, background:C.border, borderRadius:2, overflow:"hidden" }}>
              <div style={{ height:"100%", width:`${(w.xp/140)*100}%`, background:`linear-gradient(90deg,${C.orange},${C.gold})` }} />
            </div>
          </div>
        ))}
      </div>

      {sel && (
        <div style={{ background:`linear-gradient(135deg,${C.bgCard},${C.bgRaised})`, borderRadius:16, border:`1px solid ${C.orange}44`, padding:18, marginBottom:12 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <div>
              <div style={{ fontWeight:800, fontSize:18 }}>{sel.icon} {sel.name}</div>
              <div style={{ fontSize:11, color:C.muted }}>{sel.dur} · {sel.cal} kcal burn</div>
            </div>
            <div style={{ textAlign:"right" }}>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:28, fontWeight:800, color:C.orange }}>+{sel.xp}</div>
              <div style={{ fontSize:10, color:C.muted }}>XP</div>
            </div>
          </div>
          <button onClick={() => { onLog(sel); setSel(null); }} className="btn-hover"
            style={{ width:"100%", padding:"15px", background:`linear-gradient(90deg,${C.orange},${C.gold})`, border:"none", borderRadius:12, color:"#000", fontFamily:"'Nunito',sans-serif", fontWeight:900, fontSize:15, cursor:"pointer", letterSpacing:.5, transition:"all .2s" }}>
            💪 LOG WORKOUT — CLIMB THE RANKS
          </button>
        </div>
      )}

      {/* PRO Challenges */}
      <SectionLabel title="CHALLENGES" right={!isPro ? <span onClick={onSub} style={{ fontSize:10, color:C.gold, fontWeight:700, cursor:"pointer" }}>👑 PRO ONLY →</span> : null} />
      {CHALLENGES.map((c, i) => (
        <div key={i} style={{ background:C.bgCard, borderRadius:14, border:`1px solid ${c.pro && !isPro ? C.border+"88" : C.border}`, padding:"14px 16px", marginBottom:8, opacity: c.pro && !isPro ? .55 : 1 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <span style={{ fontSize:22 }}>{c.icon}</span>
              <div>
                <div style={{ fontWeight:800, fontSize:13 }}>{c.title} {c.pro && <span style={{ fontSize:9, background:C.gold, color:"#000", borderRadius:4, padding:"1px 5px", fontWeight:900 }}>PRO</span>}</div>
                <div style={{ fontSize:10, color:C.muted }}>{c.desc}</div>
              </div>
            </div>
            <span style={{ fontSize:11, fontWeight:800, color:C.orange }}>{c.prog}%</span>
          </div>
          <div style={{ height:5, background:C.border, borderRadius:3, marginBottom:8, overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${c.prog}%`, background:`linear-gradient(90deg,${C.orange},${C.gold})`, borderRadius:3 }} />
          </div>
          <div style={{ display:"flex", justifyContent:"space-between" }}>
            <span style={{ fontSize:10, color:C.muted }}>👥 {c.people}</span>
            <span style={{ fontSize:10, color:C.gold, fontWeight:700 }}>🏆 {c.reward}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── LEADERBOARD ───────────────────────────────────────────
function LeaderboardScreen({ userXP }) {
  const [filter, setFilter] = useState("global");

  return (
    <div style={{ padding:"16px 14px" }}>
      <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:32, fontWeight:800, marginBottom:2 }}>Global Rankings</div>
      <div style={{ fontSize:11, color:C.muted, fontWeight:600, marginBottom:14 }}>LIVE · 3,247,891 ATHLETES WORLDWIDE</div>

      {/* Filter */}
      <div style={{ display:"flex", gap:8, marginBottom:16 }}>
        {["global","country","teams"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding:"8px 16px", borderRadius:20, border:`1px solid ${filter===f ? C.orange : C.border}`, background: filter===f ? `${C.orange}22` : "transparent", color: filter===f ? C.orange : C.muted, fontSize:11, fontWeight:700, cursor:"pointer", letterSpacing:.5, fontFamily:"'Nunito',sans-serif" }}>
            {f.toUpperCase()}
          </button>
        ))}
      </div>

      {filter !== "teams" ? (
        <>
          {/* Podium */}
          <div style={{ display:"flex", alignItems:"flex-end", gap:8, marginBottom:20, justifyContent:"center" }}>
            {[LEADERBOARD[1], LEADERBOARD[0], LEADERBOARD[2]].map((u, i) => {
              const ulv = getLevel(u.xp);
              const heights = [88, 112, 76];
              const medals = ["🥈","🥇","🥉"];
              const colors = [C.muted, C.gold, "#CD7F32"];
              return (
                <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                  <div style={{ width:40, height:40, borderRadius:"50%", background:u.color, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:14, color:"#fff" }}>{u.avatar}</div>
                  <div style={{ fontSize:10, fontWeight:800, color:C.white, textAlign:"center" }}>{u.name.split(" ")[0]}</div>
                  <div style={{ fontSize:9, color:ulv.color, fontWeight:700 }}>{ulv.emoji} {ulv.name}</div>
                  <div style={{ width:"100%", height:heights[i], background:`${colors[i]}22`, border:`1px solid ${colors[i]}66`, borderRadius:"8px 8px 0 0", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{medals[i]}</div>
                </div>
              );
            })}
          </div>

          {/* List */}
          <div style={{ background:C.bgCard, borderRadius:16, border:`1px solid ${C.border}`, overflow:"hidden" }}>
            {LEADERBOARD.map((u, i) => {
              const ulv = getLevel(u.xp);
              return (
                <div key={i} className="row-hover" style={{ display:"flex", alignItems:"center", gap:10, padding:"13px 14px", borderBottom: i < LEADERBOARD.length-1 ? `1px solid ${C.border}` : "none", background: u.isUser ? `${C.orange}0A` : "transparent", transition:"background .15s" }}>
                  <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:16, fontWeight:800, color: i<3 ? [C.gold,C.muted,"#CD7F32"][i] : C.dim, width:28, textAlign:"center" }}>
                    {i < 3 ? ["🥇","🥈","🥉"][i] : `#${i+1}`}
                  </div>
                  <div style={{ width:36, height:36, borderRadius:"50%", background:u.color, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:13, color:"#fff", flexShrink:0 }}>{u.avatar}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:800, fontSize:13, color: u.isUser ? C.orange : C.white }}>{u.name} {u.isUser ? "← YOU" : ""}</div>
                    <div style={{ fontSize:10, color:ulv.color, fontWeight:700 }}>{ulv.emoji} {ulv.name} · 🔥 {u.streak}d</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:14 }}>{u.xp.toLocaleString()}</div>
                    <div style={{ fontSize:9, color:C.muted }}>XP</div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div>
          {TEAMS.map((t, i) => (
            <div key={i} style={{ background:C.bgCard, borderRadius:14, border:`1px solid ${C.border}`, padding:"14px 16px", marginBottom:10, display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:20, fontWeight:800, color:i===0?C.gold:C.dim, width:28 }}>#{t.rank}</div>
              <div style={{ fontSize:28 }}>{t.flag}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:800, fontSize:14 }}>{t.name}</div>
                <div style={{ fontSize:11, color:C.muted }}>👥 {t.members.toLocaleString()} members</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:15, color:C.orange }}>{(t.xp/1000000).toFixed(1)}M XP</div>
              </div>
            </div>
          ))}
          <button style={{ width:"100%", padding:"14px", background:`linear-gradient(90deg,${C.orange},${C.gold})`, border:"none", borderRadius:12, fontFamily:"'Nunito',sans-serif", fontWeight:900, fontSize:14, color:"#000", cursor:"pointer", marginTop:4 }}>
            ➕ Create / Join a Team
          </button>
        </div>
      )}
    </div>
  );
}

// ── SOCIAL ────────────────────────────────────────────────
function SocialScreen({ msgs, chatMsg, setChatMsg, onSend, isPro, onSub }) {
  return (
    <div style={{ padding:"16px 14px", display:"flex", flexDirection:"column", height:"100%" }}>
      <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:32, fontWeight:800, marginBottom:2 }}>Community</div>
      <div style={{ fontSize:11, color:C.muted, fontWeight:600, marginBottom:14 }}>Connect with athletes worldwide</div>

      {!isPro && (
        <div onClick={onSub} style={{ background:`${C.orange}18`, border:`1px solid ${C.orange}44`, borderRadius:14, padding:"12px 16px", marginBottom:14, cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center" }} className="btn-hover">
          <div>
            <div style={{ fontWeight:800, fontSize:13, color:C.orange }}>🔒 Chat is a PRO feature</div>
            <div style={{ fontSize:11, color:C.muted }}>Upgrade to connect with the world</div>
          </div>
          <div style={{ background:C.orange, borderRadius:8, padding:"6px 12px", fontWeight:900, fontSize:11, color:"#000" }}>$4.99/mo</div>
        </div>
      )}

      {/* Chat feed */}
      <div style={{ flex:1, overflowY:"auto", display:"flex", flexDirection:"column", gap:10, marginBottom:12 }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display:"flex", gap:10, alignItems:"flex-start", animation:"slideUp .3s ease" }}>
            <div style={{ width:38, height:38, borderRadius:"50%", background:m.color, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:13, color:"#fff", flexShrink:0 }}>{m.avatar}</div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:3 }}>
                <span style={{ fontWeight:800, fontSize:12, color:m.color }}>{m.user}</span>
                <span style={{ fontSize:10, color:C.dim }}>{m.time} ago</span>
              </div>
              <div style={{ background:C.bgCard, borderRadius:"4px 14px 14px 14px", border:`1px solid ${C.border}`, padding:"10px 14px", fontSize:13, fontWeight:600, color:C.white, lineHeight:1.4 }}>{m.msg}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Chat input */}
      <div style={{ display:"flex", gap:8 }}>
        <input value={chatMsg} onChange={e => setChatMsg(e.target.value)} onKeyDown={e => e.key==="Enter" && isPro && onSend()} placeholder={isPro ? "Say something to the world..." : "Upgrade to PRO to chat..."} disabled={!isPro}
          style={{ flex:1, background:C.bgCard, border:`1px solid ${isPro ? C.border : C.dim}`, borderRadius:12, padding:"12px 14px", color:C.white, fontSize:13, fontFamily:"'Nunito',sans-serif", outline:"none", opacity: isPro ? 1 : .5 }} />
        <button onClick={() => isPro && onSend()} disabled={!isPro}
          style={{ background: isPro ? C.orange : C.dim, border:"none", borderRadius:12, padding:"0 18px", cursor: isPro ? "pointer" : "not-allowed", fontSize:18 }}>
          ➤
        </button>
      </div>
    </div>
  );
}

// ── PROFILE ───────────────────────────────────────────────
function ProfileScreen({ userXP, streak, lv, nxt, progPct, isPro, onSub }) {
  const [picColor, setPicColor] = useState(C.orange);
  const colors = [C.orange, "#2ECC71", "#9B59B6", "#3498DB", "#E74C3C", "#F39C12", "#1ABC9C"];

  return (
    <div style={{ padding:"16px 14px" }}>
      {/* Profile card */}
      <div style={{ background:`linear-gradient(135deg,#1a0a00,#0f0f0f)`, borderRadius:20, border:`1px solid ${lv.color}44`, padding:"22px 18px", marginBottom:12, position:"relative", overflow:"hidden", animation: lv.glow ? "glow 3s ease-in-out infinite" : "none" }}>
        {/* Avatar */}
        <div style={{ display:"flex", gap:14, alignItems:"center", marginBottom:18 }}>
          <div style={{ position:"relative" }}>
            <div style={{ width:68, height:68, borderRadius:"50%", background:picColor, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:24, color:"#fff", border:`3px solid ${lv.color}`, animation:"float 3s ease-in-out infinite" }}>AM</div>
            <div style={{ position:"absolute", bottom:0, right:0, background:C.bgCard, border:`1px solid ${C.border}`, borderRadius:"50%", width:22, height:22, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, cursor:"pointer" }}>📷</div>
          </div>
          <div>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:24, fontWeight:800 }}>Aryan Mehta</div>
            <div style={{ fontSize:12, color:C.muted, marginBottom:4 }}>🇮🇳 Mumbai, India</div>
            <div style={{ display:"flex", gap:6, alignItems:"center" }}>
              <span style={{ background:`${lv.color}22`, border:`1px solid ${lv.color}55`, borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:800, color:lv.color }}>{lv.emoji} {lv.name}</span>
              {isPro && <span style={{ background:`${C.gold}22`, border:`1px solid ${C.gold}55`, borderRadius:6, padding:"3px 10px", fontSize:11, fontWeight:800, color:C.gold }}>⚡ PRO</span>}
            </div>
          </div>
        </div>

        {/* Pick avatar color */}
        <div style={{ marginBottom:16 }}>
          <div style={{ fontSize:10, color:C.muted, fontWeight:700, letterSpacing:1.5, marginBottom:8 }}>AVATAR COLOR</div>
          <div style={{ display:"flex", gap:8 }}>
            {colors.map((col, i) => (
              <div key={i} onClick={() => setPicColor(col)} style={{ width:28, height:28, borderRadius:"50%", background:col, cursor:"pointer", border: picColor===col ? `2px solid ${C.white}` : "2px solid transparent", transition:"border .15s" }} />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
          {[
            { label:"TOTAL XP",  val:userXP.toLocaleString(), color:C.orange },
            { label:"STREAK",    val:`${streak}d`,            color:C.gold   },
            { label:"GLOBAL #",  val:"#8",                    color:C.green  },
          ].map(s => (
            <div key={s.label} style={{ background:"#ffffff08", borderRadius:10, padding:10, textAlign:"center", border:`1px solid ${C.border}` }}>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:18, color:s.color }}>{s.val}</div>
              <div style={{ fontSize:9, color:C.muted, fontWeight:700, letterSpacing:1, marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Level Tiers */}
      <SectionLabel title="ALL TIERS" />
      <div style={{ background:C.bgCard, borderRadius:16, border:`1px solid ${C.border}`, overflow:"hidden", marginBottom:12 }}>
        {LEVELS.map((l, i) => {
          const current = l.name === lv.name;
          const done = userXP > l.max;
          return (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px", borderBottom: i < LEVELS.length-1 ? `1px solid ${C.border}` : "none", background: current ? `${l.color}0F` : "transparent" }}>
              <div style={{ fontSize:22 }}>{l.emoji}</div>
              <div style={{ flex:1 }}>
                <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontWeight:800, fontSize:15, color: current ? l.color : done ? l.color+"88" : C.dim }}>{l.name}</div>
                <div style={{ fontSize:10, color:C.dim }}>{l.min.toLocaleString()}+ XP {l.name === "G.O.D" ? "· GODLIKE" : ""}</div>
              </div>
              {done && <div style={{ color:C.green, fontWeight:900, fontSize:12 }}>✓ Done</div>}
              {current && <div style={{ background:`${l.color}22`, border:`1px solid ${l.color}`, borderRadius:6, padding:"3px 8px", fontSize:10, fontWeight:800, color:l.color }}>YOU</div>}
              {!done && !current && <div style={{ fontSize:10, color:C.dim, fontWeight:600 }}>Locked</div>}
            </div>
          );
        })}
      </div>

      {/* PRO upsell or management */}
      {!isPro ? (
        <div onClick={onSub} style={{ background:`linear-gradient(135deg,${C.orange},${C.gold})`, borderRadius:16, padding:"16px 18px", cursor:"pointer", textAlign:"center" }} className="btn-hover">
          <div style={{ fontWeight:900, fontSize:16, color:"#000", marginBottom:3 }}>⚡ Upgrade to PRO — $4.99/mo</div>
          <div style={{ fontSize:11, color:"#0008" }}>G.O.D challenges · Social chat · Legend levels · Team features</div>
        </div>
      ) : (
        <div style={{ background:C.bgCard, borderRadius:16, border:`1px solid ${C.gold}44`, padding:"16px 18px", textAlign:"center" }}>
          <div style={{ fontWeight:900, fontSize:14, color:C.gold }}>⚡ PRO ACTIVE</div>
          <div style={{ fontSize:11, color:C.muted, marginTop:2 }}>All features unlocked · Renews monthly</div>
        </div>
      )}

      {/* Branding footer */}
      <div style={{ textAlign:"center", marginTop:20, marginBottom:4 }}>
        <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:16, fontWeight:800, color:C.orange, letterSpacing:2 }}>GLOBALGRIND</div>
        <div style={{ fontSize:10, color:C.dim, letterSpacing:2 }}>by lexenuve</div>
      </div>
    </div>
  );
}

// ── SUBSCRIPTION MODAL ────────────────────────────────────
function SubModal({ isPro, onClose, onUpgrade }) {
  const perks = [
    "👑 G.O.D & LEGEND tier exclusive challenges",
    "💬 Global social chat & connect with athletes",
    "⚡ 2x XP boosts on weekends",
    "🏆 PRO-only leaderboard category",
    "🛡️ Streak Shield (3 per month)",
    "👥 Create & manage your own team",
    "📊 Advanced performance analytics",
    "🎖️ Exclusive PRO badge on profile",
  ];

  return (
    <div style={{ position:"fixed", inset:0, background:"#000A", zIndex:998, display:"flex", alignItems:"flex-end", justifyContent:"center" }}>
      <div style={{ width:390, background:C.bgCard, borderRadius:"24px 24px 0 0", border:`1px solid ${C.border}`, padding:"24px 20px 36px", animation:"slideUp .4s ease" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <div>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:28, fontWeight:800 }}>⚡ GlobalGrind PRO</div>
            <div style={{ fontSize:11, color:C.muted }}>by lexenuve</div>
          </div>
          <button onClick={onClose} style={{ background:C.bgRaised, border:`1px solid ${C.border}`, borderRadius:10, width:36, height:36, color:C.muted, fontSize:18, cursor:"pointer" }}>✕</button>
        </div>

        {/* Price */}
        <div style={{ background:`linear-gradient(135deg,${C.orange}22,${C.gold}11)`, border:`1px solid ${C.orange}44`, borderRadius:16, padding:"16px 18px", marginBottom:18, textAlign:"center" }}>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:48, fontWeight:800, color:C.orange, lineHeight:1 }}>$4.99</div>
          <div style={{ fontSize:13, color:C.muted, fontWeight:600 }}>per month · cancel anytime</div>
          <div style={{ fontSize:11, color:C.green, marginTop:4, fontWeight:700 }}>✓ 7-day free trial included</div>
        </div>

        {/* Perks */}
        <div style={{ marginBottom:20 }}>
          {perks.map((p, i) => (
            <div key={i} style={{ display:"flex", gap:10, alignItems:"center", padding:"8px 0", borderBottom: i < perks.length-1 ? `1px solid ${C.border}` : "none" }}>
              <span style={{ fontSize:13, fontWeight:600, color:C.white }}>{p}</span>
            </div>
          ))}
        </div>

        <button onClick={onUpgrade} className="btn-hover"
          style={{ width:"100%", padding:"17px", background:`linear-gradient(90deg,${C.orange},${C.gold})`, border:"none", borderRadius:14, fontFamily:"'Nunito',sans-serif", fontWeight:900, fontSize:16, color:"#000", cursor:"pointer", transition:"all .2s", letterSpacing:.5 }}>
          START FREE TRIAL → UNLOCK PRO
        </button>
        <div style={{ textAlign:"center", marginTop:10, fontSize:10, color:C.dim }}>Secure payment · No commitment · Cancel anytime</div>
      </div>
    </div>
  );
}

// ── HELPERS ───────────────────────────────────────────────
function SectionLabel({ title, right }) {
  return (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
      <span style={{ fontSize:10, fontWeight:900, color:C.muted, letterSpacing:2 }}>{title}</span>
      {right}
    </div>
  );
}
