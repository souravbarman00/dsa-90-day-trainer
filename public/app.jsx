const { useState, useEffect, useRef, useCallback } = React;

/* ============================================================
   STYLES (injected) — keeps everything single-file & themable
   ============================================================ */
const CSS = `
.app{max-width:1180px;margin:0 auto;padding:0 22px 90px}
.head{position:sticky;top:0;z-index:20;background:rgba(11,15,23,.92);backdrop-filter:blur(8px);
  border-bottom:1px solid var(--border);padding:16px 22px;margin:0 -22px 8px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.head h1{font-size:19px;margin:0}
.head .sub{color:var(--muted);font-size:12.5px}
.lvlchip{display:flex;align-items:center;gap:10px;margin-left:auto}
.lvlbadge{background:linear-gradient(135deg,var(--accent),#7c5cff);color:#fff;font-weight:700;
  width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-size:15px;box-shadow:0 4px 14px rgba(91,140,255,.4)}
.xpbar{width:150px}
.xptrack{background:var(--panel2);height:8px;border-radius:6px;overflow:hidden;margin-top:4px}
.xpfill{height:100%;background:linear-gradient(90deg,var(--accent2),var(--accent));transition:width .5s}
.quote{background:linear-gradient(100deg,rgba(91,140,255,.16),rgba(52,211,153,.10));
  border:1px solid var(--border);border-left:3px solid var(--accent);border-radius:12px;padding:13px 16px;margin:12px 0;font-size:14px;line-height:1.5}
.quote .q{font-style:italic}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:14px 0}
.card{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:14px 16px}
.card .n{font-size:24px;font-weight:800}
.card .l{color:var(--muted);font-size:11.5px;text-transform:uppercase;letter-spacing:.5px;margin-top:2px}
.goalrow{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--muted)}
.goalrow input{width:54px;background:var(--panel2);border:1px solid var(--border);color:var(--text);border-radius:7px;padding:4px 6px}
.tabs{display:flex;gap:6px;margin:16px 0 6px;flex-wrap:wrap}
.tab{background:var(--panel2);border:1px solid var(--border);color:var(--muted);border-radius:9px;padding:8px 14px;cursor:pointer;font-size:13px}
.tab.on{background:var(--accent);border-color:var(--accent);color:#fff}
.btn{background:var(--panel2);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:7px 12px;cursor:pointer;font-size:13px}
.btn:hover{border-color:var(--accent)}
.week{background:var(--panel);border:1px solid var(--border);border-radius:14px;margin:12px 0;overflow:hidden}
.wkhead{display:flex;align-items:center;gap:12px;padding:14px 18px;cursor:pointer}
.wkhead:hover{background:var(--panel2)}
.wkhead .t{font-weight:700}
.wkhead .topic{color:var(--muted);font-size:12.5px;font-weight:400}
.wkhead .prog{margin-left:auto;color:var(--muted);font-size:12px;white-space:nowrap}
.cur{background:rgba(52,211,153,.16);color:var(--easy);font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px}
.day{border-top:1px solid var(--border);padding:12px 18px}
.dayhead{font-weight:600;font-size:13px;color:var(--accent);margin-bottom:8px}
.dnote{color:var(--muted);font-weight:400;font-size:12px}
.q{display:flex;align-items:center;gap:11px;padding:7px 0;border-bottom:1px solid rgba(39,50,74,.5)}
.q:last-child{border-bottom:none}
.q input[type=checkbox]{width:18px;height:18px;accent-color:var(--accent2);cursor:pointer;flex:none}
.q .title{font-size:13.5px;flex:1}
.q.done .title{color:var(--muted);text-decoration:line-through}
.tag{font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px;flex:none}
.t-easy{background:rgba(52,211,153,.15);color:var(--easy)}
.t-med{background:rgba(251,191,36,.15);color:var(--med)}
.t-hard{background:rgba(248,113,113,.15);color:var(--hard)}
.lc{font-size:11.5px;color:var(--accent);text-decoration:none;flex:none}
.lc:hover{text-decoration:underline}
.hintbtn{font-size:11.5px;background:none;border:1px solid var(--border);color:var(--muted);border-radius:7px;padding:3px 9px;cursor:pointer;flex:none}
.hintbtn:hover{border-color:var(--accent);color:var(--accent)}
.panel{background:var(--panel2);border:1px solid var(--border);border-radius:10px;margin:8px 0 4px;padding:12px 14px}
.hintstep{font-size:13px;margin:6px 0;padding-left:8px;border-left:2px solid var(--accent)}
.hintstep b{color:var(--accent)}
.hintreveal{margin-top:8px}
.badges{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.badge{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:16px;text-align:center;opacity:.4;filter:grayscale(1);transition:.3s}
.badge.got{opacity:1;filter:none;border-color:var(--gold);box-shadow:0 0 0 1px rgba(250,204,21,.3)}
.badge .e{font-size:34px}
.badge .nm{font-weight:700;font-size:13.5px;margin-top:6px}
.badge .ds{color:var(--muted);font-size:11.5px;margin-top:2px}
.chartwrap{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:18px;margin:12px 0}
.chartwrap h3{margin:0 0 12px;font-size:14px}
.note{width:100%;background:var(--bg);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:7px;font-size:12.5px;margin-top:8px;resize:vertical}
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--panel);
  border:1px solid var(--gold);border-radius:12px;padding:12px 18px;display:flex;align-items:center;gap:12px;
  box-shadow:0 8px 30px rgba(0,0,0,.5);z-index:60;animation:pop .4s}
@keyframes pop{from{transform:translateX(-50%) translateY(20px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}
.anim{width:100%;height:200px;display:block;background:var(--bg);border-radius:10px;margin-top:6px}
.animlabel{font-size:11.5px;color:var(--muted);margin-top:6px}
.banner{background:linear-gradient(100deg,rgba(91,140,255,.18),rgba(52,211,153,.10));
  border:1px solid var(--accent);border-radius:12px;padding:13px 16px;margin:8px 0;font-size:13.5px}
.banner b{color:var(--accent)}
.muted{color:var(--muted)}
canvas.confetti{position:fixed;inset:0;pointer-events:none;z-index:55}
.rv-toolbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0}
.rv-toolbar select{background:var(--panel2);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:7px 11px;font-size:13px;cursor:pointer}
.rv-toolbar select:focus{outline:none;border-color:var(--accent)}
.rv-search{flex:1;min-width:180px;background:var(--panel2);border:1px solid var(--border);color:var(--text);border-radius:8px;padding:7px 11px;font-size:13px}
.rv-search:focus{outline:none;border-color:var(--accent)}
.rv-seg{background:var(--panel2);border:1px solid var(--border);color:var(--muted);border-radius:8px;padding:7px 12px;cursor:pointer;font-size:13px;white-space:nowrap}
.rv-seg.on{background:var(--accent);border-color:var(--accent);color:#fff}
.rv-count{color:var(--muted);font-size:12px;white-space:nowrap;margin-left:auto}
.rv-grid{display:grid;gap:14px}
.rv-card{background:var(--panel);border:1px solid var(--border);border-radius:14px;overflow:hidden;transition:border-color .2s}
.rv-card:hover{border-color:var(--accent)}
.rv-top{display:flex;align-items:center;gap:10px;padding:16px 18px;cursor:pointer;flex-wrap:wrap}
.rv-title{font-weight:700;font-size:15px;flex:1;min-width:120px}
.rv-meta{color:var(--muted);font-size:11.5px;white-space:nowrap}
.rv-ago{font-size:11px;color:var(--muted);background:var(--panel2);border:1px solid var(--border);border-radius:20px;padding:2px 9px;white-space:nowrap}
.rv-chevron{color:var(--muted);font-size:12px;flex:none}
.rv-body{border-top:1px solid var(--border);padding:16px 18px;display:flex;flex-direction:column;gap:14px}
.rv-recall{background:var(--panel2);border:2px dashed var(--border);border-radius:10px;padding:22px;text-align:center;color:var(--muted);cursor:pointer;font-size:13.5px;transition:border-color .2s,color .2s}
.rv-recall:hover{border-color:var(--accent);color:var(--accent)}
.rv-section-label{font-size:10.5px;text-transform:uppercase;letter-spacing:.7px;color:var(--muted);margin-bottom:6px;display:flex;align-items:center;gap:8px}
.rv-note-view{background:var(--bg);border:1px solid var(--border);border-radius:8px;padding:10px 13px;font-size:13px;white-space:pre-wrap;line-height:1.6;color:var(--text)}
.rv-note-view.empty{color:var(--muted);font-style:italic}
.rv-note-edit{width:100%;background:var(--bg);border:1px solid var(--accent);color:var(--text);border-radius:8px;padding:10px 13px;font-size:13px;resize:vertical;line-height:1.6}
.rv-note-edit:focus{outline:none}
.rv-code-wrap{position:relative}
pre.rv-code{background:#0a0e15;border:1px solid var(--border);border-radius:8px;padding:14px 16px;overflow:auto;margin:0;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.6;color:#cdd9e5;white-space:pre;max-height:340px}
.rv-copy{position:absolute;top:8px;right:8px;font-size:11px;background:var(--panel2);border:1px solid var(--border);color:var(--muted);border-radius:6px;padding:3px 10px;cursor:pointer}
.rv-copy:hover{border-color:var(--accent);color:var(--accent)}
.rv-empty{text-align:center;color:var(--muted);padding:60px 20px;font-size:14px}
.rv-empty b{color:var(--text)}
.rv-lc{font-size:12px;color:var(--accent);text-decoration:none;padding:3px 8px;border:1px solid var(--border);border-radius:6px}
.rv-lc:hover{border-color:var(--accent)}
`;

/* ============================================================
   ANIMATION ENGINE — one canvas visualizer per algorithm pattern
   Each draws a looping, self-explanatory animation.
   ============================================================ */
const PATTERN_LABEL = {
  binarySearch:"Binary Search — halving the search space",
  twoPointer:"Two Pointers — converging from both ends",
  slidingWindow:"Sliding Window — expand & contract",
  sorting:"Sorting — comparisons & swaps",
  array:"Array scan — single pass",
  hashing:"Hashing — map lookups in O(1)",
  linkedList:"Linked List — pointer manipulation",
  recursion:"Recursion — call stack unwinding",
  backtracking:"Backtracking — choose / explore / undo",
  stack:"Stack — LIFO push & pop",
  tree:"Tree traversal — depth-first descent",
  bst:"BST — ordered navigation",
  heap:"Heap — bubble up the priority",
  graph:"Graph — BFS frontier expanding",
  dp:"DP — filling the table from subproblems",
  greedy:"Greedy — best local choice each step",
  math:"Math — number transformation",
};

function Anim({ pattern }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const ctx = cv.getContext("2d");
    const DPR = window.devicePixelRatio || 1;
    function size(){ cv.width = cv.clientWidth*DPR; cv.height = cv.clientHeight*DPR; ctx.setTransform(DPR,0,0,DPR,0,0); }
    size();
    const W = () => cv.clientWidth, H = () => cv.clientHeight;
    const c = getComputedStyle(document.documentElement);
    const col = {
      accent:c.getPropertyValue("--accent").trim()||"#5b8cff",
      acc2:c.getPropertyValue("--accent2").trim()||"#34d399",
      panel:c.getPropertyValue("--panel2").trim()||"#1b2435",
      border:c.getPropertyValue("--border").trim()||"#27324a",
      text:c.getPropertyValue("--text").trim()||"#e8eef6",
      muted:c.getPropertyValue("--muted").trim()||"#93a1b5",
      hard:c.getPropertyValue("--hard").trim()||"#f87171",
      gold:c.getPropertyValue("--gold").trim()||"#facc15",
    };
    let t = 0, raf;
    const draw = DRAWERS[pattern] || DRAWERS._default;
    function loop(){ ctx.clearRect(0,0,W(),H()); draw(ctx,W(),H(),t,col); t+=0.016; raf=requestAnimationFrame(loop); }
    loop();
    const ro = new ResizeObserver(size); ro.observe(cv);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [pattern]);
  return (<div><canvas ref={ref} className="anim"></canvas>
    <div className="animlabel">▶ {PATTERN_LABEL[pattern] || "Algorithm visualization"}</div></div>);
}

// helpers
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);
  ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function cell(ctx,x,y,s,fill,stroke,txt,tcol,col){
  ctx.fillStyle=fill;roundRect(ctx,x,y,s,s,6);ctx.fill();
  if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}
  if(txt!=null){ctx.fillStyle=tcol||col.text;ctx.font="600 13px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(txt,x+s/2,y+s/2);}
}

const DRAWERS = {
  _default(ctx,W,H,t,col){
    const n=8,s=30,gap=8,total=n*(s+gap)-gap,x0=(W-total)/2,y=H/2-s/2;
    const active=Math.floor(t*2)%n;
    for(let i=0;i<n;i++){const x=x0+i*(s+gap);
      cell(ctx,x,y,s,i===active?col.accent:col.panel,col.border,i+1,i===active?"#fff":col.muted,col);}
  },
  binarySearch(ctx,W,H,t,col){
    const n=12,s=26,gap=6,total=n*(s+gap)-gap,x0=(W-total)/2,y=H/2-10;
    const target=9; let lo=0,hi=n-1; const step=Math.floor(t*1.2)%5;
    // recompute lo/hi up to "step" mids
    let mids=[];let L=0,Hh=n-1;
    for(let k=0;k<step;k++){const m=(L+Hh)>>1;mids.push(m);if(m<target)L=m+1;else if(m>target)Hh=m-1;else break;}
    lo=L;hi=Hh;const mid=(lo+hi)>>1;
    for(let i=0;i<n;i++){const x=x0+i*(s+gap);
      let f=col.panel,tc=col.muted;
      if(i<lo||i>hi){f="#11161f";tc="#3a4a63";}
      if(i>=lo&&i<=hi){f=col.border;tc=col.text;}
      if(i===mid){f=col.accent;tc="#fff";}
      if(i===target){ctx.fillStyle=col.acc2;roundRect(ctx,x-2,y-2,s+4,s+4,8);ctx.fill();}
      cell(ctx,x,y,s,f,null,i,tc,col);
    }
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.textAlign="center";
    ctx.fillText("lo",x0+lo*(s+gap)+s/2,y+s+16);
    ctx.fillText("hi",x0+hi*(s+gap)+s/2,y+s+16);
    ctx.fillStyle=col.accent;ctx.fillText("mid",x0+mid*(s+gap)+s/2,y-12);
  },
  twoPointer(ctx,W,H,t,col){
    const n=10,s=28,gap=7,total=n*(s+gap)-gap,x0=(W-total)/2,y=H/2-s/2;
    const phase=(t*0.6)%1; const l=Math.round(phase*(n/2-0.5)); const r=n-1-l;
    for(let i=0;i<n;i++){const x=x0+i*(s+gap);let f=col.panel,tc=col.muted;
      if(i<l||i>r){f="#11161f";}
      if(i===l||i===r){f=col.accent;tc="#fff";}
      cell(ctx,x,y,s,f,col.border,i,tc,col);}
    ctx.fillStyle=col.accent;ctx.font="600 12px system-ui";ctx.textAlign="center";
    ctx.fillText("◄ L",x0+l*(s+gap)+s/2,y-12);
    ctx.fillText("R ►",x0+r*(s+gap)+s/2,y+s+18);
  },
  slidingWindow(ctx,W,H,t,col){
    const n=11,s=26,gap=6,total=n*(s+gap)-gap,x0=(W-total)/2,y=H/2-s/2;
    const win=4; const start=Math.floor((t*1.5)%(n-win+1));
    for(let i=0;i<n;i++){const x=x0+i*(s+gap);const inWin=i>=start&&i<start+win;
      cell(ctx,x,y,s,inWin?col.accent:col.panel,col.border,i,inWin?"#fff":col.muted,col);}
    const wx=x0+start*(s+gap)-3,ww=win*(s+gap)-gap+6;
    ctx.strokeStyle=col.acc2;ctx.lineWidth=2.5;roundRect(ctx,wx,y-6,ww,s+12,9);ctx.stroke();
    ctx.fillStyle=col.acc2;ctx.font="600 12px system-ui";ctx.textAlign="center";
    ctx.fillText("window",wx+ww/2,y-14);
  },
  sorting(ctx,W,H,t,col){
    const n=14,gap=5; const bw=(W*0.8)/n; const x0=W*0.1; const base=H-24;
    // animate a bubble-sort-ish swap highlight over a fixed-ish set
    const heights=[40,90,55,120,70,150,30,100,80,60,135,45,110,75];
    const j=Math.floor(t*4)%(n-1);
    for(let i=0;i<n;i++){const x=x0+i*bw;const h=heights[i]*0.9;
      ctx.fillStyle=(i===j||i===j+1)?col.gold:col.accent;
      roundRect(ctx,x+2,base-h,bw-4,h,4);ctx.fill();}
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.textAlign="center";
    ctx.fillText("comparing adjacent bars",W/2,16);
  },
  array(ctx,W,H,t,col){
    const n=10,s=28,gap=7,total=n*(s+gap)-gap,x0=(W-total)/2,y=H/2-s/2;
    const p=Math.floor(t*3)%n;
    for(let i=0;i<n;i++){const x=x0+i*(s+gap);
      cell(ctx,x,y,s,i<=p?col.accent:col.panel,col.border,i,i<=p?"#fff":col.muted,col);}
    ctx.fillStyle=col.accent;ctx.font="600 12px system-ui";ctx.textAlign="center";
    ctx.fillText("i",x0+p*(s+gap)+s/2,y-12);
  },
  hashing(ctx,W,H,t,col){
    const keys=["a","b","c","d","e"],s=34,gap=10,total=keys.length*(s+gap)-gap,x0=(W-total)/2,y=H/2-s/2;
    const hit=Math.floor(t*2)%keys.length;
    keys.forEach((k,i)=>{const x=x0+i*(s+gap);
      cell(ctx,x,y,s,i===hit?col.acc2:col.panel,col.border,k,i===hit?"#04231a":col.muted,col);});
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.textAlign="center";
    ctx.fillText("key → bucket  (O(1) lookup)",W/2,y-20);
    ctx.fillStyle=col.acc2;ctx.fillText("lookup '"+keys[hit]+"' ✓",W/2,y+s+22);
  },
  linkedList(ctx,W,H,t,col){
    const n=5,s=34,gap=42,total=n*s+(n-1)*gap,x0=(W-total)/2,y=H/2-s/2;
    const active=Math.floor(t*1.5)%n;
    for(let i=0;i<n;i++){const x=x0+i*(s+gap);
      cell(ctx,x,y,s,i===active?col.accent:col.panel,col.border,i+1,i===active?"#fff":col.muted,col);
      if(i<n-1){ctx.strokeStyle=col.muted;ctx.lineWidth=2;ctx.beginPath();
        ctx.moveTo(x+s,y+s/2);ctx.lineTo(x+s+gap-6,y+s/2);ctx.stroke();
        ctx.beginPath();ctx.moveTo(x+s+gap-6,y+s/2);ctx.lineTo(x+s+gap-12,y+s/2-4);
        ctx.lineTo(x+s+gap-12,y+s/2+4);ctx.closePath();ctx.fillStyle=col.muted;ctx.fill();}}
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.textAlign="center";
    ctx.fillText("traversing next pointers → null",W/2,y+s+24);
  },
  recursion(ctx,W,H,t,col){
    const depth=5;const phase=(t*0.8)%2; const down=phase<1;
    const cur=down?Math.floor(phase*depth):Math.floor((2-phase)*depth);
    for(let i=0;i<depth;i++){const w=160-i*22;const x=(W-w)/2;const y=20+i*32;
      ctx.fillStyle=i===cur?col.accent:col.panel;roundRect(ctx,x,y,w,26,7);ctx.fill();
      ctx.strokeStyle=col.border;ctx.stroke();
      ctx.fillStyle=i===cur?"#fff":col.muted;ctx.font="11px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillText("f("+(depth-i)+")",x+w/2,y+13);}
    ctx.fillStyle=col.acc2;ctx.font="11px system-ui";ctx.fillText(down?"calling deeper ↓":"returning ↑",W/2,H-10);
  },
  backtracking(ctx,W,H,t,col){
    // small tree of choices, a token walks DFS and backtracks
    const nodes=[{x:.5,y:.15},{x:.28,y:.45},{x:.72,y:.45},{x:.16,y:.8},{x:.4,y:.8},{x:.6,y:.8},{x:.84,y:.8}];
    const edges=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];
    const order=[0,1,3,1,4,1,0,2,5,2,6,2,0];const cur=order[Math.floor(t*2.5)%order.length];
    ctx.strokeStyle=col.border;ctx.lineWidth=2;
    edges.forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(nodes[a].x*W,nodes[a].y*H);ctx.lineTo(nodes[b].x*W,nodes[b].y*H);ctx.stroke();});
    nodes.forEach((nd,i)=>{ctx.beginPath();ctx.arc(nd.x*W,nd.y*H,16,0,7);
      ctx.fillStyle=i===cur?col.accent:col.panel;ctx.fill();ctx.strokeStyle=col.border;ctx.stroke();});
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.textAlign="center";ctx.fillText("DFS: choose → explore → undo",W/2,H-6);
  },
  stack(ctx,W,H,t,col){
    const s=34,gap=6,maxN=5;const x=(W-90)/2;const baseY=H-30;
    const phase=(t*1.2)%(maxN*2);const cnt=phase<maxN?Math.floor(phase)+1:maxN-Math.floor(phase-maxN);
    for(let i=0;i<cnt;i++){const y=baseY-(i+1)*(s+gap);
      cell(ctx,x,y,90,col.accent,col.border,"item "+(i+1),"#fff",col);
      // wider cell:
    }
    // redraw as wide rectangles
    ctx.clearRect(0,0,W,H);
    for(let i=0;i<cnt;i++){const y=baseY-(i+1)*(s+gap);ctx.fillStyle=i===cnt-1?col.gold:col.accent;
      roundRect(ctx,x,y,90,s,7);ctx.fill();ctx.fillStyle=i===cnt-1?"#3a2c00":"#fff";
      ctx.font="600 12px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText("#"+(i+1),x+45,y+s/2);}
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.fillText(phase<maxN?"push ↑":"pop ↓",x+45,baseY+18);
  },
  tree(ctx,W,H,t,col){
    const nodes=[{x:.5,y:.15},{x:.27,y:.45},{x:.73,y:.45},{x:.15,y:.8},{x:.39,y:.8},{x:.61,y:.8},{x:.85,y:.8}];
    const edges=[[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]];
    const pre=[0,1,3,4,2,5,6];const cur=pre[Math.floor(t*2)%pre.length];
    ctx.strokeStyle=col.border;ctx.lineWidth=2;
    edges.forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(nodes[a].x*W,nodes[a].y*H);ctx.lineTo(nodes[b].x*W,nodes[b].y*H);ctx.stroke();});
    nodes.forEach((nd,i)=>{ctx.beginPath();ctx.arc(nd.x*W,nd.y*H,17,0,7);
      ctx.fillStyle=i===cur?col.acc2:col.panel;ctx.fill();ctx.strokeStyle=col.border;ctx.stroke();
      ctx.fillStyle=i===cur?"#04231a":col.muted;ctx.font="600 12px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(i,nd.x*W,nd.y*H);});
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.fillText("depth-first traversal",W/2,H-6);
  },
  bst(ctx,W,H,t,col){
    const nodes=[{x:.5,y:.15,v:8},{x:.27,y:.45,v:3},{x:.73,y:.45,v:12},{x:.15,y:.8,v:1},{x:.39,y:.8,v:6},{x:.85,y:.8,v:20}];
    const edges=[[0,1],[0,2],[1,3],[1,4],[2,5]];
    const path=[0,2,5];const cur=path[Math.floor(t*1.3)%path.length];
    ctx.strokeStyle=col.border;ctx.lineWidth=2;
    edges.forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(nodes[a].x*W,nodes[a].y*H);ctx.lineTo(nodes[b].x*W,nodes[b].y*H);ctx.stroke();});
    nodes.forEach((nd,i)=>{ctx.beginPath();ctx.arc(nd.x*W,nd.y*H,18,0,7);
      ctx.fillStyle=i===cur?col.accent:col.panel;ctx.fill();ctx.strokeStyle=col.border;ctx.stroke();
      ctx.fillStyle=i===cur?"#fff":col.muted;ctx.font="600 12px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(nd.v,nd.x*W,nd.y*H);});
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.fillText("search 20: go right when bigger",W/2,H-6);
  },
  heap(ctx,W,H,t,col){
    const nodes=[{x:.5,y:.2,v:1},{x:.3,y:.55,v:3},{x:.7,y:.55,v:5},{x:.18,y:.88,v:8},{x:.42,y:.88,v:6}];
    const edges=[[0,1],[0,2],[1,3],[1,4]];
    const bub=Math.floor(t*1.2)%4;
    ctx.strokeStyle=col.border;ctx.lineWidth=2;
    edges.forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(nodes[a].x*W,nodes[a].y*H);ctx.lineTo(nodes[b].x*W,nodes[b].y*H);ctx.stroke();});
    nodes.forEach((nd,i)=>{ctx.beginPath();ctx.arc(nd.x*W,nd.y*H,17,0,7);
      ctx.fillStyle=(i===0)?col.gold:(i===bub?col.accent:col.panel);ctx.fill();ctx.strokeStyle=col.border;ctx.stroke();
      ctx.fillStyle=i===0?"#3a2c00":(i===bub?"#fff":col.muted);ctx.font="600 12px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(nd.v,nd.x*W,nd.y*H);});
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.fillText("min at root — heap property",W/2,14);
  },
  graph(ctx,W,H,t,col){
    const nodes=[{x:.2,y:.3},{x:.5,y:.2},{x:.8,y:.35},{x:.3,y:.7},{x:.65,y:.75}];
    const edges=[[0,1],[1,2],[0,3],[1,4],[3,4]];
    const wave=Math.floor(t*1.2)%(nodes.length+1);
    ctx.strokeStyle=col.border;ctx.lineWidth=2;
    edges.forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(nodes[a].x*W,nodes[a].y*H);ctx.lineTo(nodes[b].x*W,nodes[b].y*H);ctx.stroke();});
    nodes.forEach((nd,i)=>{const visited=i<wave;ctx.beginPath();ctx.arc(nd.x*W,nd.y*H,17,0,7);
      ctx.fillStyle=visited?col.accent:col.panel;ctx.fill();ctx.strokeStyle=col.border;ctx.stroke();
      ctx.fillStyle=visited?"#fff":col.muted;ctx.font="600 12px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(i,nd.x*W,nd.y*H);});
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.fillText("BFS frontier expands outward",W/2,H-6);
  },
  dp(ctx,W,H,t,col){
    const rows=4,cols=6,s=28,gap=5;const total=cols*(s+gap)-gap;const x0=(W-total)/2;const y0=(H-(rows*(s+gap)-gap))/2;
    const filled=Math.floor(t*4)%(rows*cols+1);
    for(let r=0;r<rows;r++)for(let cI=0;cI<cols;cI++){const idx=r*cols+cI;const x=x0+cI*(s+gap),y=y0+r*(s+gap);
      cell(ctx,x,y,s,idx<filled?col.acc2:(idx===filled?col.gold:col.panel),col.border,
        idx<filled?(idx%9):"",idx<filled?"#04231a":col.muted,col);}
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.textAlign="center";ctx.fillText("filling dp[i][j] from subproblems",W/2,y0-8);
  },
  greedy(ctx,W,H,t,col){
    const n=8,gap=6;const bw=(W*0.78)/n;const x0=W*0.11;const base=H-26;
    const vals=[30,80,50,120,60,140,40,100];const picked=Math.floor(t*2)%n;
    for(let i=0;i<n;i++){const x=x0+i*bw;const h=vals[i]*0.9;
      ctx.fillStyle=i===picked?col.gold:col.panel;roundRect(ctx,x+2,base-h,bw-4,h,4);ctx.fill();
      ctx.strokeStyle=col.border;ctx.stroke();}
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.textAlign="center";ctx.fillText("pick best available each step",W/2,16);
  },
  math(ctx,W,H,t,col){
    const v=Math.floor(t*2)%6;const seq=["n","n/2","×3+1","...","cycle?","→1"];
    const s=46,gap=14,total=seq.length*(s+gap)-gap,x0=(W-total)/2,y=H/2-s/2;
    seq.forEach((k,i)=>{const x=x0+i*(s+gap);
      ctx.fillStyle=i===v?col.accent:col.panel;roundRect(ctx,x,y,s,s,8);ctx.fill();ctx.strokeStyle=col.border;ctx.stroke();
      ctx.fillStyle=i===v?"#fff":col.muted;ctx.font="600 11px system-ui";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(k,x+s/2,y+s/2);
      if(i<seq.length-1){ctx.fillStyle=col.muted;ctx.fillText("→",x+s+gap/2,y+s/2);}});
    ctx.fillStyle=col.muted;ctx.font="11px system-ui";ctx.fillText("number transformation sequence",W/2,y-18);
  },
};

/* ============================================================
   CONFETTI
   ============================================================ */
function fireConfetti(){
  let cv=document.querySelector("canvas.confetti");
  if(!cv){cv=document.createElement("canvas");cv.className="confetti";document.body.appendChild(cv);}
  const ctx=cv.getContext("2d");cv.width=innerWidth;cv.height=innerHeight;
  const cols=["#5b8cff","#34d399","#facc15","#f87171","#a78bfa","#fb923c"];
  const P=Array.from({length:140},()=>({x:innerWidth/2,y:innerHeight/3,
    vx:(Math.random()-.5)*14,vy:Math.random()*-12-4,g:.4,
    s:Math.random()*7+4,c:cols[Math.floor(Math.random()*cols.length)],r:Math.random()*6,vr:(Math.random()-.5)*.4,life:0}));
  let raf,frames=0;
  (function loop(){ctx.clearRect(0,0,cv.width,cv.height);frames++;
    P.forEach(p=>{p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.fillStyle=p.c;ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s);ctx.restore();});
    if(frames<140)raf=requestAnimationFrame(loop);else{ctx.clearRect(0,0,cv.width,cv.height);cancelAnimationFrame(raf);}
  })();
}

/* ============================================================
   API helpers
   ============================================================ */
const api = {
  plan: () => fetch("/api/plan").then(r=>r.json()),
  stats: () => fetch("/api/stats").then(r=>r.json()),
  history: () => fetch("/api/history").then(r=>r.json()),
  quote: () => fetch("/api/quote").then(r=>r.json()),
  revise: () => fetch("/api/revise").then(r=>r.json()),
  toggle: (id) => fetch("/api/toggle",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id})}).then(r=>r.json()),
  note: (id,note) => fetch("/api/note",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,note})}).then(r=>r.json()),
  goal: (goal) => fetch("/api/goal",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({goal})}).then(r=>r.json()),
};

const DIFF_TAG = { easy:["t-easy","Easy"], med:["t-med","Med"], hard:["t-hard","Hard"] };

/* ============================================================
   COMPONENTS
   ============================================================ */
function Problem({ q, onToggle, onNote }) {
  const [open,setOpen]=useState(false);
  const [revealed,setRevealed]=useState(0);
  const [note,setNote]=useState(q.note||"");
  const [tag,label]=DIFF_TAG[q.diff]||DIFF_TAG.med;
  const lcUrl = q.slug ? `https://leetcode.com/problems/${q.slug}/`
    : `https://leetcode.com/problemset/?search=${encodeURIComponent(q.title)}`;
  return (
    <div>
      <div className={"q"+(q.solved?" done":"")}>
        <input type="checkbox" checked={q.solved} onChange={()=>onToggle(q.id)} />
        <span className={"tag "+tag}>{label}</span>
        <span className="title">{q.title}</span>
        <button className="hintbtn" onClick={()=>setOpen(o=>!o)}>{open?"Hide":"Hints + Animation"}</button>
        <a className="lc" href={lcUrl} target="_blank" rel="noopener">LeetCode ↗</a>
      </div>
      {open && (
        <div className="panel">
          <Anim pattern={q.pattern} />
          <div className="hintreveal">
            {q.hints.slice(0,revealed).map((h,i)=>(
              <div className="hintstep" key={i}>
                <b>{["Pattern","Approach","Pseudo-code"][i]||"Hint"}:</b> {i===2?<code>{h}</code>:h}
              </div>
            ))}
            {revealed<q.hints.length
              ? <button className="btn" onClick={()=>setRevealed(r=>r+1)}>
                  💡 Reveal {revealed===0?"pattern hint":revealed===1?"approach":"pseudo-code"}
                </button>
              : <span className="muted" style={{fontSize:12}}>All hints shown — now try it yourself.</span>}
          </div>
          <textarea className="note" placeholder="Your note: pattern learned, gotchas, time complexity…"
            value={note} onChange={e=>setNote(e.target.value)}
            onBlur={()=>onNote(q.id,note)} />
        </div>
      )}
    </div>
  );
}

function Week({ wk, wi, isCurrent, defaultOpen, onToggle, onNote }) {
  const [open,setOpen]=useState(defaultOpen);
  let tot=0,sol=0; wk.days.forEach(d=>d.q.forEach(q=>{tot++;if(q.solved)sol++;}));
  return (
    <div className="week">
      <div className="wkhead" onClick={()=>setOpen(o=>!o)}>
        <span className="t">{wk.t}</span>
        {isCurrent && <span className="cur">CURRENT</span>}
        <span className="topic">{wk.topic}</span>
        <span className="prog">{sol}/{tot} {open?"▴":"▾"}</span>
      </div>
      {open && wk.days.map((day,di)=>(
        <div className="day" key={di}>
          <div className="dayhead">{day.d} {day.n && <span className="dnote">· {day.n}</span>}</div>
          {day.q.map(q=><Problem key={q.id} q={q} onToggle={onToggle} onNote={onNote} />)}
        </div>
      ))}
    </div>
  );
}

function Badges({ defs, earned }) {
  const got=new Set(earned.map(e=>e.code));
  return (
    <div className="badges">
      {defs.map(b=>(
        <div className={"badge"+(got.has(b.code)?" got":"")} key={b.code}>
          <div className="e">{b.emoji}</div>
          <div className="nm">{b.name}</div>
          <div className="ds">{b.desc}</div>
        </div>
      ))}
    </div>
  );
}

function Charts({ stats, history }) {
  const lineRef=useRef(null), donutRef=useRef(null);
  const lineChart=useRef(null), donutChart=useRef(null);
  useEffect(()=>{
    if(!window.Chart) return;
    // cumulative line
    const days=history.map(h=>h.day);
    let cum=0; const data=history.map(h=>(cum+=h.count));
    if(lineChart.current)lineChart.current.destroy();
    lineChart.current=new Chart(lineRef.current,{type:"line",
      data:{labels:days.length?days:["start"],datasets:[{label:"Problems solved (cumulative)",
        data:data.length?data:[0],borderColor:"#5b8cff",backgroundColor:"rgba(91,140,255,.15)",
        fill:true,tension:.3,pointRadius:3}]},
      options:{plugins:{legend:{labels:{color:"#93a1b5"}}},
        scales:{x:{ticks:{color:"#93a1b5"},grid:{color:"#27324a"}},y:{ticks:{color:"#93a1b5"},grid:{color:"#27324a"},beginAtZero:true}}}});
    return ()=>lineChart.current&&lineChart.current.destroy();
  },[history]);
  useEffect(()=>{
    if(!window.Chart) return;
    const d=stats.byDiff,td=stats.totalsByDiff;
    if(donutChart.current)donutChart.current.destroy();
    donutChart.current=new Chart(donutRef.current,{type:"doughnut",
      data:{labels:[`Easy ${d.easy}/${td.easy}`,`Medium ${d.med}/${td.med}`,`Hard ${d.hard}/${td.hard}`],
        datasets:[{data:[d.easy,d.med,d.hard],backgroundColor:["#34d399","#fbbf24","#f87171"],borderColor:"#141a26",borderWidth:3}]},
      options:{plugins:{legend:{position:"bottom",labels:{color:"#93a1b5",padding:14}}},cutout:"62%"}});
    return ()=>donutChart.current&&donutChart.current.destroy();
  },[stats]);
  return (
    <div>
      <div className="chartwrap"><h3>📈 Progress over time</h3><canvas ref={lineRef} height="110"></canvas></div>
      <div className="chartwrap"><h3>🍩 Difficulty mix solved</h3><canvas ref={donutRef} height="150"></canvas></div>
    </div>
  );
}

/* ============================================================
   REVISE TAB
   ============================================================ */
function timeAgo(iso) {
  if (!iso) return "";
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  const w = Math.floor(days / 7);
  if (w < 5) return `${w}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

function copyText(txt, btn) {
  const flash = () => { if (btn) { const o = btn.textContent; btn.textContent = "✓ Copied"; setTimeout(() => btn.textContent = o, 1500); } };
  if (navigator.clipboard) navigator.clipboard.writeText(txt).then(flash, flash);
  else { const ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch(e) {} document.body.removeChild(ta); flash(); }
}

function highlightCode(code) {
  const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  return esc(code).split("\n").map(line => {
    const t = line.trim();
    if (t.startsWith("//")) return `<span style="color:#6b7a8d">${line}</span>`;
    return line.replace(/(\/\/.*)$/, '<span style="color:#6b7a8d">$1</span>');
  }).join("\n");
}

// Reference solutions keyed by LeetCode slug
const SOLUTIONS = {
  "fizz-buzz": `// O(n) time, O(1) space
function fizzBuzz(n) {
  const res = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) res.push("FizzBuzz");
    else if (i % 3 === 0) res.push("Fizz");
    else if (i % 5 === 0) res.push("Buzz");
    else res.push(String(i));
  }
  return res;
}`,
  "count-primes": `// Sieve of Eratosthenes — O(n log log n)
function countPrimes(n) {
  const isP = new Array(n).fill(true);
  isP[0] = isP[1] = false;
  for (let i = 2; i * i < n; i++)
    if (isP[i]) for (let j = i * i; j < n; j += i) isP[j] = false;
  return isP.filter(Boolean).length;
}`,
  "power-of-two": `// O(1) — single set-bit check
function isPowerOfTwo(n) {
  return n > 0 && (n & (n - 1)) === 0;
}`,
  "happy-number": `// O(log n) — cycle detection via Set
function isHappy(n) {
  const seen = new Set();
  while (n !== 1) {
    if (seen.has(n)) return false;
    seen.add(n);
    n = String(n).split("").reduce((s,d) => s + d*d, 0);
  }
  return true;
}`,
  "fibonacci-number": `// O(n) time, O(1) space — iterative
function fib(n) {
  if (n < 2) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}`,
  "powx-n": `// O(log n) — fast exponentiation
function myPow(x, n) {
  if (n < 0) { x = 1 / x; n = -n; }
  let res = 1;
  while (n > 0) {
    if (n & 1) res *= x;
    x *= x; n >>= 1;
  }
  return res;
}`,
  "reverse-string": `// O(n) — two pointers in-place
function reverseString(s) {
  let l = 0, r = s.length - 1;
  while (l < r) { [s[l], s[r]] = [s[r], s[l]]; l++; r--; }
}`,
  "palindrome-number": `// O(log n) — reverse half the digits
function isPalindrome(x) {
  if (x < 0 || (x % 10 === 0 && x !== 0)) return false;
  let rev = 0;
  while (x > rev) { rev = rev * 10 + x % 10; x = Math.floor(x / 10); }
  return x === rev || x === Math.floor(rev / 10);
}`,
  "two-sum": `// O(n) — hash map complement lookup
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (map.has(comp)) return [map.get(comp), i];
    map.set(nums[i], i);
  }
}`,
  "best-time-to-buy-and-sell-stock": `// O(n) — track running min, update max profit
function maxProfit(prices) {
  let minP = Infinity, maxP = 0;
  for (const p of prices) {
    minP = Math.min(minP, p);
    maxP = Math.max(maxP, p - minP);
  }
  return maxP;
}`,
  "contains-duplicate": `// O(n) — Set membership
function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}`,
  "product-of-array-except-self": `// O(n), O(1) extra — prefix × suffix pass
function productExceptSelf(nums) {
  const n = nums.length, res = new Array(n).fill(1);
  let prefix = 1;
  for (let i = 0; i < n; i++) { res[i] = prefix; prefix *= nums[i]; }
  let suffix = 1;
  for (let i = n - 1; i >= 0; i--) { res[i] *= suffix; suffix *= nums[i]; }
  return res;
}`,
  "maximum-subarray": `// O(n) — Kadane's algorithm
function maxSubArray(nums) {
  let cur = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}`,
  "maximum-product-subarray": `// O(n) — track min & max running products
function maxProduct(nums) {
  let maxP = nums[0], minP = nums[0], res = nums[0];
  for (let i = 1; i < nums.length; i++) {
    [maxP, minP] = [Math.max(nums[i], maxP*nums[i], minP*nums[i]),
                   Math.min(nums[i], maxP*nums[i], minP*nums[i])];
    res = Math.max(res, maxP);
  }
  return res;
}`,
  "find-minimum-in-rotated-sorted-array": `// O(log n) — binary search pivot
function findMin(nums) {
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
  }
  return nums[lo];
}`,
  "search-in-rotated-sorted-array": `// O(log n) — identify sorted half, narrow range
function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) {
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}`,
  "3sum": `// O(n²) — sort + two-pointer
function threeSum(nums) {
  nums.sort((a,b)=>a-b); const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i-1]) continue;
    let l = i+1, r = nums.length-1;
    while (l < r) {
      const s = nums[i]+nums[l]+nums[r];
      if (s === 0) { res.push([nums[i],nums[l],nums[r]]); while(nums[l]===nums[l+1])l++; while(nums[r]===nums[r-1])r--; l++;r--; }
      else if (s < 0) l++; else r--;
    }
  }
  return res;
}`,
  "container-with-most-water": `// O(n) — two pointers, move shorter side
function maxArea(height) {
  let l = 0, r = height.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++; else r--;
  }
  return best;
}`,
  "valid-anagram": `// O(n) — frequency count
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) { cnt[s.charCodeAt(i)-97]++; cnt[t.charCodeAt(i)-97]--; }
  return cnt.every(c => c === 0);
}`,
  "group-anagrams": `// O(n·k log k) — sort chars as key
function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = [...s].sort().join("");
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(s);
  }
  return [...map.values()];
}`,
  "longest-substring-without-repeating-characters": `// O(n) — sliding window + Set
function lengthOfLongestSubstring(s) {
  const seen = new Map(); let max = 0, l = 0;
  for (let r = 0; r < s.length; r++) {
    if (seen.has(s[r]) && seen.get(s[r]) >= l) l = seen.get(s[r]) + 1;
    seen.set(s[r], r);
    max = Math.max(max, r - l + 1);
  }
  return max;
}`,
  "valid-parentheses": `// O(n) — stack
function isValid(s) {
  const stack = [], map = {')':'(',']':'[','}':'{'};
  for (const c of s) {
    if ('([{'.includes(c)) stack.push(c);
    else if (stack.pop() !== map[c]) return false;
  }
  return stack.length === 0;
}`,
  "merge-two-sorted-lists": `// O(n+m) — iterative merge
function mergeTwoLists(l1, l2) {
  const dummy = {next:null}; let cur = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) { cur.next = l1; l1 = l1.next; }
    else { cur.next = l2; l2 = l2.next; }
    cur = cur.next;
  }
  cur.next = l1 || l2;
  return dummy.next;
}`,
  "reverse-linked-list": `// O(n) — iterative pointer reversal
function reverseList(head) {
  let prev = null, cur = head;
  while (cur) { const nxt = cur.next; cur.next = prev; prev = cur; cur = nxt; }
  return prev;
}`,
  "linked-list-cycle": `// O(n) — Floyd's tortoise & hare
function hasCycle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next; fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,
  "merge-k-sorted-lists": `// O(n log k) — min-heap simulation
function mergeKLists(lists) {
  // Using sorted array as priority queue for clarity
  let nodes = [];
  lists.forEach(l => { while(l){nodes.push(l.val);l=l.next;} });
  nodes.sort((a,b)=>a-b);
  const dummy={next:null}; let cur=dummy;
  nodes.forEach(v=>{cur.next={val:v,next:null};cur=cur.next;});
  return dummy.next;
}`,
  "climbing-stairs": `// O(n) — dp = fibonacci
function climbStairs(n) {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) [a, b] = [b, a + b];
  return b;
}`,
  "coin-change": `// O(amount × coins) — bottom-up DP
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= amount; i++)
    for (const c of coins)
      if (c <= i) dp[i] = Math.min(dp[i], dp[i-c] + 1);
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
  "longest-increasing-subsequence": `// O(n log n) — patience sorting (binary search)
function lengthOfLIS(nums) {
  const tails = [];
  for (const n of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) { const mid=(lo+hi)>>1; if(tails[mid]<n)lo=mid+1;else hi=mid; }
    tails[lo] = n;
  }
  return tails.length;
}`,
  "word-break": `// O(n² · m) — DP + set lookup
function wordBreak(s, wordDict) {
  const set = new Set(wordDict), n = s.length;
  const dp = new Array(n+1).fill(false); dp[0] = true;
  for (let i = 1; i <= n; i++)
    for (let j = 0; j < i; j++)
      if (dp[j] && set.has(s.slice(j,i))) { dp[i]=true; break; }
  return dp[n];
}`,
  "combination-sum": `// O(2^n) — backtracking
function combinationSum(candidates, target) {
  const res = [];
  function bt(start, cur, rem) {
    if (rem === 0) { res.push([...cur]); return; }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > rem) continue;
      cur.push(candidates[i]);
      bt(i, cur, rem - candidates[i]);
      cur.pop();
    }
  }
  bt(0, [], target);
  return res;
}`,
  "house-robber": `// O(n) — DP (skip adjacent)
function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const n of nums) { const cur = Math.max(prev1, prev2 + n); prev2=prev1; prev1=cur; }
  return prev1;
}`,
  "number-of-islands": `// O(m·n) — BFS flood fill
function numIslands(grid) {
  let count = 0;
  function bfs(r, c) {
    const q = [[r,c]]; grid[r][c]='0';
    while(q.length){const[row,col]=q.shift();for(const[dr,dc] of[[-1,0],[1,0],[0,-1],[0,1]]){const nr=row+dr,nc=col+dc;if(nr>=0&&nr<grid.length&&nc>=0&&nc<grid[0].length&&grid[nr][nc]==='1'){grid[nr][nc]='0';q.push([nr,nc]);}}}
  }
  for(let r=0;r<grid.length;r++)for(let c=0;c<grid[0].length;c++)if(grid[r][c]==='1'){bfs(r,c);count++;}
  return count;
}`,
  "binary-tree-inorder-traversal": `// O(n) — iterative (Morris-style)
function inorderTraversal(root) {
  const res = [], stack = []; let cur = root;
  while (cur || stack.length) {
    while (cur) { stack.push(cur); cur = cur.left; }
    cur = stack.pop(); res.push(cur.val); cur = cur.right;
  }
  return res;
}`,
  "maximum-depth-of-binary-tree": `// O(n) — recursive DFS
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
  "invert-binary-tree": `// O(n) — swap children at each node
function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}`,
  "validate-binary-search-tree": `// O(n) — pass valid range down
function isValidBST(root, min=-Infinity, max=Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max);
}`,
  "binary-search": `// O(log n) — classic binary search
function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    else if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}`,
};

function ReviseCard({ item, flashcard, onNoteUpdate }) {
  const [open, setOpen] = useState(!flashcard);
  const [revealed, setRevealed] = useState(!flashcard);
  const [editing, setEditing] = useState(false);
  const [noteVal, setNoteVal] = useState(item.note || "");
  const [saved, setSaved] = useState(false);
  const codeRef = useRef(null);
  const [tag, label] = DIFF_TAG[item.diff] || DIFF_TAG.med;
  const code = SOLUTIONS[item.slug] || "// Reference solution not yet added for this problem.\n// After solving it, the pattern is more important than memorising code.\n// Write your own clean version here!";
  const lcUrl = item.slug ? `https://leetcode.com/problems/${item.slug}/` : `https://leetcode.com/problemset/?search=${encodeURIComponent(item.title)}`;

  const saveNote = async () => {
    await api.note(item.id, noteVal);
    onNoteUpdate(item.id, noteVal);
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 1500);
  };

  useEffect(() => { setOpen(!flashcard); setRevealed(!flashcard); }, [flashcard]);

  return (
    <div className="rv-card">
      <div className="rv-top" onClick={() => setOpen(o => !o)}>
        <span className={"tag " + tag}>{label}</span>
        <span className="rv-title">{item.title}</span>
        <a className="rv-lc" href={lcUrl} target="_blank" rel="noopener" onClick={e=>e.stopPropagation()}>LC ↗</a>
        <span className="rv-meta">{item.week_topic}</span>
        <span className="rv-ago">{timeAgo(item.solved_at)}</span>
        <span className="rv-chevron">{open ? "▴" : "▾"}</span>
      </div>

      {open && (
        <div className="rv-body">
          {!revealed ? (
            <div className="rv-recall" onClick={() => setRevealed(true)}>
              🧠 Try to recall the approach first — then click to reveal
            </div>
          ) : (
            <>
              <div>
                <div className="rv-section-label">
                  Your notes
                  {!editing && <button className="btn" style={{fontSize:11,padding:"2px 8px"}} onClick={() => setEditing(true)}>✏️ Edit</button>}
                  {saved && <span style={{color:"var(--accent2)",fontSize:11}}>✓ Saved</span>}
                </div>
                {editing ? (
                  <div>
                    <textarea className="rv-note-edit" rows={4} value={noteVal} onChange={e => setNoteVal(e.target.value)}
                      placeholder="Pattern learned, key insight, complexity, gotchas…" autoFocus />
                    <div style={{display:"flex",gap:8,marginTop:6}}>
                      <button className="btn" style={{fontSize:12}} onClick={saveNote}>Save</button>
                      <button className="btn" style={{fontSize:12}} onClick={() => { setEditing(false); setNoteVal(item.note||""); }}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className={"rv-note-view" + (noteVal ? "" : " empty")}>
                    {noteVal || "No notes yet — add your insight, pattern, and complexity after solving."}
                  </div>
                )}
              </div>

              <div>
                <div className="rv-section-label">
                  Reference solution (JavaScript)
                </div>
                <div className="rv-code-wrap">
                  <button className="rv-copy" onClick={e => copyText(code, e.target)}>Copy</button>
                  <pre className="rv-code" dangerouslySetInnerHTML={{__html: highlightCode(code)}} />
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

function Revise() {
  const [items, setItems] = useState(null);
  const [search, setSearch] = useState("");
  const [diff, setDiff] = useState("all");
  const [pattern, setPattern] = useState("all");
  const [order, setOrder] = useState("spaced");
  const [flashcard, setFlashcard] = useState(false);

  useEffect(() => {
    api.revise().then(d => setItems(d.items));
  }, []);

  const handleNoteUpdate = (id, note) => {
    setItems(prev => prev.map(it => it.id === id ? {...it, note} : it));
  };

  if (!items) return <div className="muted" style={{padding:40}}>Loading…</div>;

  const patterns = [...new Set(items.map(it => it.pattern).filter(Boolean))].sort();

  let filtered = items.filter(it => {
    if (diff !== "all" && it.diff !== diff) return false;
    if (pattern !== "all" && it.pattern !== pattern) return false;
    if (search && !it.title.toLowerCase().includes(search.toLowerCase()) &&
        !it.week_topic.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  if (order === "spaced") filtered = [...filtered].sort((a,b) => new Date(a.solved_at||0) - new Date(b.solved_at||0));
  else if (order === "recent") filtered = [...filtered].sort((a,b) => new Date(b.solved_at||0) - new Date(a.solved_at||0));
  else if (order === "diff") filtered = [...filtered].sort((a,b) => ["easy","med","hard"].indexOf(a.diff) - ["easy","med","hard"].indexOf(b.diff));

  const noNotes = filtered.filter(it => !it.note).length;

  return (
    <div>
      <div className="banner">
        🧠 <b>Revise</b> — {items.length} solved · oldest first (spaced repetition) · flashcard mode for active recall
        {noNotes > 0 && <span style={{color:"var(--med)"}}> · {noNotes} missing notes</span>}
      </div>

      <div className="rv-toolbar">
        <input className="rv-search" placeholder="Search problems or topics…" value={search} onChange={e => setSearch(e.target.value)} />
        <select value={diff} onChange={e => setDiff(e.target.value)}>
          <option value="all">All difficulty</option>
          <option value="easy">Easy</option>
          <option value="med">Medium</option>
          <option value="hard">Hard</option>
        </select>
        <select value={pattern} onChange={e => setPattern(e.target.value)}>
          <option value="all">All patterns</option>
          {patterns.map(p => <option key={p} value={p}>{PATTERN_LABEL[p]||p}</option>)}
        </select>
        <select value={order} onChange={e => setOrder(e.target.value)}>
          <option value="spaced">Oldest first (spaced rep)</option>
          <option value="recent">Most recent first</option>
          <option value="diff">By difficulty</option>
        </select>
        <span className={"rv-seg" + (flashcard ? " on" : "")} onClick={() => setFlashcard(f => !f)}>
          🃏 Flashcard {flashcard ? "ON" : "OFF"}
        </span>
        <span className="rv-count">{filtered.length} / {items.length}</span>
      </div>

      {filtered.length === 0 ? (
        <div className="rv-empty">
          {items.length === 0
            ? <><b>Nothing solved yet.</b><br/>Solve problems on the Plan tab — they'll appear here for revision.</>
            : <><b>No matches.</b><br/>Try clearing the filters.</>}
        </div>
      ) : (
        <div className="rv-grid">
          {filtered.map(it => (
            <ReviseCard key={it.id} item={it} flashcard={flashcard} onNoteUpdate={handleNoteUpdate} />
          ))}
        </div>
      )}
    </div>
  );
}

function TodayBanner({ weeks }) {
  // find current week = first not fully complete
  let cw=weeks.findIndex(wk=>wk.days.some(d=>d.q.some(q=>!q.solved)));
  if(cw<0)cw=weeks.length-1;
  const wk=weeks[cw];
  let dayLabel="",remaining=[];
  for(const day of wk.days){const rem=day.q.filter(q=>!q.solved);if(rem.length){dayLabel=day.d;remaining=rem;break;}}
  return (
    <div className="banner">
      <b>{wk.t}: {wk.topic}</b><br/>
      {remaining.length
        ? <span>Today → <b>{dayLabel}</b>: {remaining.map((q,i)=>(
            <span key={q.id}>{i>0&&" · "}<a href={q.slug?`https://leetcode.com/problems/${q.slug}/`:"#"} target="_blank" rel="noopener">{q.title}</a></span>))}</span>
        : <span>🎉 You've cleared everything available — legend.</span>}
    </div>
  );
}

function App(){
  const [weeks,setWeeks]=useState([]);
  const [stats,setStats]=useState(null);
  const [badgeDefs,setBadgeDefs]=useState([]);
  const [earned,setEarned]=useState([]);
  const [history,setHistory]=useState([]);
  const [quote,setQuote]=useState("");
  const [tab,setTab]=useState("plan");
  const [toast,setToast]=useState(null);

  const loadAll=useCallback(async()=>{
    const [p,s,h,qd]=await Promise.all([api.plan(),api.stats(),api.history(),api.quote()]);
    setWeeks(p.weeks);setStats(s.stats);setBadgeDefs(s.badges);setEarned(s.earned);
    setHistory(h.history);setQuote(qd.quote);
  },[]);
  useEffect(()=>{loadAll();},[loadAll]);

  const toggle=async(id)=>{
    const res=await api.toggle(id);
    setStats(res.stats);
    // update local weeks state
    setWeeks(ws=>ws.map(wk=>({...wk,days:wk.days.map(d=>({...d,q:d.q.map(q=>q.id===id?{...q,solved:!q.solved}:q)}))})));
    if(res.quote)setQuote(res.quote);
    const refreshed=await api.stats(); setEarned(refreshed.earned);
    const hist=await api.history(); setHistory(hist.history);
    if(res.newBadges&&res.newBadges.length){
      const def=refreshed.badges.find(b=>b.code===res.newBadges[0]);
      setToast({emoji:def.emoji,text:`Badge unlocked: ${def.name}!`});
      fireConfetti();setTimeout(()=>setToast(null),4000);
    } else if(res.stats.todayCount===res.stats.goal && res.stats.goal>0){
      setToast({emoji:"🎯",text:`Daily goal hit — ${res.stats.goal} done!`});
      fireConfetti();setTimeout(()=>setToast(null),4000);
    }
  };
  const note=(id,n)=>api.note(id,n);
  const setGoal=async(g)=>{const r=await api.goal(g);setStats(r.stats);};

  useEffect(()=>{const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);},[]);

  if(!stats) return <div className="app"><p className="muted" style={{padding:40}}>Loading your trainer…</p></div>;

  const pct=stats.total?Math.round(stats.solved/stats.total*100):0;
  const xpPct=Math.min(100,Math.round(stats.levelInto/stats.levelNeed*100));
  let cw=weeks.findIndex(wk=>wk.days.some(d=>d.q.some(q=>!q.solved)));if(cw<0)cw=weeks.length-1;

  return (
    <div className="app">
      <div className="head">
        <div>
          <h1>🚀 DSA in 90 Days</h1>
          <div className="sub">Striver A2Z · basics → advanced · JavaScript</div>
        </div>
        <div className="lvlchip">
          <div className="lvlbadge">L{stats.level}</div>
          <div className="xpbar">
            <div style={{fontSize:11,color:"var(--muted)"}}>{stats.xp} XP · {stats.levelInto}/{stats.levelNeed} to L{stats.level+1}</div>
            <div className="xptrack"><div className="xpfill" style={{width:xpPct+"%"}}></div></div>
          </div>
        </div>
      </div>

      <div className="quote">💬 <span className="q">{quote}</span></div>

      <div className="cards">
        <div className="card"><div className="n">{stats.solved}/{stats.total}</div><div className="l">Solved</div></div>
        <div className="card"><div className="n">{pct}%</div><div className="l">Complete</div>
          <div className="xptrack" style={{marginTop:8}}><div className="xpfill" style={{width:pct+"%"}}></div></div></div>
        <div className="card"><div className="n">{stats.streak} 🔥</div><div className="l">Day streak</div></div>
        <div className="card"><div className="n">{stats.todayCount}/{stats.goal}</div><div className="l">Today's goal</div>
          <div className="goalrow" style={{marginTop:6}}>goal:
            <input type="number" min="1" max="10" defaultValue={stats.goal}
              onBlur={e=>setGoal(e.target.value)} /></div></div>
      </div>

      <div className="tabs">
        <div className={"tab"+(tab==="plan"?" on":"")} onClick={()=>setTab("plan")}>📅 Plan</div>
        <div className={"tab"+(tab==="revise"?" on":"")} onClick={()=>setTab("revise")}>🧠 Revise ({stats.solved})</div>
        <div className={"tab"+(tab==="badges"?" on":"")} onClick={()=>setTab("badges")}>🏅 Badges ({earned.length}/{badgeDefs.length})</div>
        <div className={"tab"+(tab==="charts"?" on":"")} onClick={()=>setTab("charts")}>📊 Progress</div>
      </div>

      {tab==="plan" && (<>
        <TodayBanner weeks={weeks} />
        {weeks.map((wk,wi)=>(
          <Week key={wi} wk={wk} wi={wi} isCurrent={wi===cw} defaultOpen={wi===cw}
            onToggle={toggle} onNote={note} />
        ))}
      </>)}
      {tab==="revise" && <Revise />}
      {tab==="badges" && <Badges defs={badgeDefs} earned={earned} />}
      {tab==="charts" && <Charts stats={stats} history={history} />}

      {toast && <div className="toast"><span style={{fontSize:24}}>{toast.emoji}</span><b>{toast.text}</b></div>}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
