import React from "react";
import { useState, useEffect, useCallback, useRef } from "react";
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
:root{
  --bg:#080809;--surface:#101013;--card:#161619;--card2:#1c1c21;
  --border:#252530;--border2:#2e2e3a;
  --amber:#f5a32a;--amber-dim:rgba(245,163,42,.1);--amber-mid:rgba(245,163,42,.22);
  --green:#1fd485;--green-dim:rgba(31,212,133,.1);
  --red:#ff4d6a;--red-dim:rgba(255,77,106,.1);
  --blue:#4d8fff;--blue-dim:rgba(77,143,255,.1);
  --purple:#a855f7;--purple-dim:rgba(168,85,247,.1);
  --text:#eeeef2;--sub:#8888a0;--muted:#4a4a5a;
  --r:14px;--rs:10px;
}
body{background:var(--bg);font-family:'Syne',sans-serif;color:var(--text);overscroll-behavior:none}
.app{max-width:430px;margin:0 auto;min-height:100dvh;background:var(--bg);position:relative}
.page{height:100dvh;overflow-y:auto;padding-bottom:86px;scrollbar-width:none}
.page::-webkit-scrollbar{display:none}
.hdr{padding:52px 18px 10px;display:flex;align-items:center;gap:12px}
.hdr-avatar{width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0;cursor:pointer;border:1.5px solid var(--border2);transition:transform .15s}
.hdr-avatar:active{transform:scale(.93)}
.hdr-info{flex:1}
.hdr-title{font-size:20px;font-weight:800;letter-spacing:-.5px;line-height:1.1}
.hdr-sub{font-size:11px;color:var(--sub);margin-top:1px;font-family:'DM Mono',monospace}
.hdr-action{background:var(--card);border:1px solid var(--border);color:var(--sub);font-size:11px;font-weight:600;padding:6px 12px;border-radius:20px;cursor:pointer;font-family:'Syne',sans-serif;transition:all .15s;white-space:nowrap;display:flex;align-items:center;gap:5px}
.nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;background:rgba(16,16,19,.95);backdrop-filter:blur(24px);border-top:1px solid var(--border);display:flex;padding:8px 0 20px;z-index:100}
.nv{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:5px 0;background:none;border:none;font-family:'Syne',sans-serif;color:var(--muted);transition:color .2s}
.nv.on{color:var(--amber)}
.nv-lbl{font-size:9px;font-weight:700;letter-spacing:.5px;text-transform:uppercase}
.nv-pip{width:3px;height:3px;border-radius:50%;background:var(--amber);opacity:0;transition:.2s;margin-top:1px}
.nv.on .nv-pip{opacity:1}
.card{background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:16px;margin:0 14px 10px}
.card.flush{padding:0;overflow:hidden}
.hero{margin:6px 14px 10px;background:linear-gradient(140deg,#13131a 0%,#1a1a23 100%);border:1px solid var(--border2);border-radius:18px;padding:22px;position:relative;overflow:hidden}
.hero::after{content:'';position:absolute;top:-60px;right:-60px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(245,163,42,.07) 0%,transparent 70%);pointer-events:none}
.hero-lbl{font-size:10px;color:var(--sub);text-transform:uppercase;letter-spacing:1.2px;margin-bottom:4px;font-family:'DM Mono',monospace}
.hero-amt{font-size:38px;font-weight:800;font-family:'DM Mono',monospace;letter-spacing:-2px;line-height:1}
.hero-amt.pos{color:var(--green)}
.hero-amt.neg{color:var(--red)}
.hero-row{display:flex;gap:0;margin-top:14px;padding-top:14px;border-top:1px solid var(--border)}
.hero-cell{flex:1;display:flex;flex-direction:column;gap:2px;padding-right:12px}
.hero-cell+.hero-cell{padding-left:12px;padding-right:0;border-left:1px solid var(--border)}
.hero-cl{font-size:9px;color:var(--sub);text-transform:uppercase;letter-spacing:.8px;font-family:'DM Mono',monospace}
.hero-cv{font-size:16px;font-weight:700;font-family:'DM Mono',monospace}
.hero-cv.g{color:var(--green)}.hero-cv.r{color:var(--red)}.hero-cv.a{color:var(--amber)}
.stats{display:flex;gap:8px;margin:0 14px 10px}
.sc{flex:1;background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:14px}
.sc-ico{width:30px;height:30px;border-radius:8px;display:flex;align-items:center;justify-content:center;margin-bottom:8px}
.sc-n{font-size:17px;font-weight:700;font-family:'DM Mono',monospace;letter-spacing:-.5px}
.sc-d{font-size:10px;color:var(--sub);margin-top:1px}
.slbl{font-size:10px;text-transform:uppercase;letter-spacing:1.2px;color:var(--muted);font-weight:700;padding:0 18px;margin-bottom:8px;font-family:'DM Mono',monospace}
.li{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--border);transition:background .12s}
.li:last-child{border-bottom:none}
.li:active{background:rgba(255,255,255,.025)}
.li-ico{width:38px;height:38px;border-radius:11px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.li-inf{flex:1;min-width:0}
.li-t{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.li-s{font-size:11px;color:var(--sub);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.li-amt{font-family:'DM Mono',monospace;font-weight:600;font-size:14px;flex-shrink:0}
.li-amt.p{color:var(--green)}.li-amt.n{color:var(--red)}
.del-btn{background:none;border:none;color:var(--muted);cursor:pointer;padding:6px;border-radius:8px;transition:color .15s;flex-shrink:0}
.del-btn:hover,.del-btn:active{color:var(--red)}
.fabs{position:fixed;bottom:90px;right:calc(50% - 215px + 14px);display:flex;flex-direction:column;gap:8px;z-index:99;align-items:flex-end}
.fab{border:none;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .15s}
.fab:active{transform:scale(.93)}
.fab-main{width:52px;height:52px;border-radius:16px;background:var(--amber);color:#000;box-shadow:0 8px 28px rgba(245,163,42,.38)}
.fab-sec{width:44px;height:44px;border-radius:13px;background:var(--red);color:#fff;box-shadow:0 6px 20px rgba(255,77,106,.3)}
.ovl{position:fixed;inset:0;background:rgba(0,0,0,.75);backdrop-filter:blur(6px);z-index:200;display:flex;align-items:flex-end;justify-content:center}
.sht{background:var(--surface);border-radius:22px 22px 0 0;border:1px solid var(--border2);border-bottom:none;width:100%;max-width:430px;padding:10px 18px 36px;animation:up .28s cubic-bezier(.32,.72,0,1)}
@keyframes up{from{transform:translateY(100%)}to{transform:translateY(0)}}
.sht-hnd{width:32px;height:3px;background:var(--border2);border-radius:2px;margin:0 auto 18px}
.sht-title{font-size:16px;font-weight:800;margin-bottom:16px;letter-spacing:-.3px}
.sht-sub{font-size:12px;color:var(--sub);margin-bottom:16px;line-height:1.5}
.ig{margin-bottom:12px}
.il{font-size:10px;color:var(--sub);text-transform:uppercase;letter-spacing:.8px;margin-bottom:5px;display:block;font-family:'DM Mono',monospace}
.inp{width:100%;background:var(--card2);border:1.5px solid var(--border);border-radius:var(--rs);color:var(--text);font-size:15px;padding:11px 13px;font-family:'Syne',sans-serif;outline:none;transition:border-color .18s;-webkit-appearance:none}
.inp:focus{border-color:var(--amber)}
.inp::placeholder{color:var(--muted)}
.inp.sm{font-size:13px;padding:9px 11px}
select.inp{cursor:pointer}
.pills{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:12px}
.pil{padding:5px 12px;border-radius:20px;font-size:12px;font-weight:600;border:1.5px solid var(--border);background:var(--card2);color:var(--sub);cursor:pointer;transition:all .15s;font-family:'Syne',sans-serif}
.pil.on{background:var(--amber-dim);border-color:var(--amber);color:var(--amber)}
.btn{width:100%;padding:14px;border-radius:var(--rs);font-size:14px;font-weight:700;border:none;cursor:pointer;font-family:'Syne',sans-serif;transition:all .15s;letter-spacing:.2px}
.btn-a{background:var(--amber);color:#000}
.btn-r{background:var(--red);color:#fff}
.btn-ghost{background:var(--card2);color:var(--sub);border:1.5px solid var(--border)}
.btn-row{display:flex;gap:8px}
.btn-row .btn{flex:1}
.btn:active{opacity:.85}
.chart{margin:0 14px 10px;background:var(--card);border:1px solid var(--border);border-radius:var(--r);padding:16px}
.chart-hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.chart-ttl{font-size:10px;color:var(--sub);text-transform:uppercase;letter-spacing:1px;font-family:'DM Mono',monospace}
.chart-ttl span{color:var(--amber);font-weight:600}
.bars{display:flex;align-items:flex-end;gap:5px;height:72px}
.bw{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;height:100%;justify-content:flex-end}
.b{width:100%;border-radius:4px 4px 0 0;transition:height .5s cubic-bezier(.34,1.56,.64,1);min-height:3px}
.bl{font-size:9px;color:var(--muted);font-family:'DM Mono',monospace}
.df{display:flex;gap:6px;padding:0 14px;margin-bottom:10px;overflow-x:auto;scrollbar-width:none}
.df::-webkit-scrollbar{display:none}
.df-chip{padding:6px 12px;border-radius:20px;font-size:11px;font-weight:700;border:1.5px solid var(--border);background:transparent;color:var(--sub);cursor:pointer;white-space:nowrap;font-family:'Syne',sans-serif;transition:all .15s}
.df-chip.on{background:var(--amber-dim);border-color:var(--amber);color:var(--amber)}
.drange{display:flex;gap:8px;margin:0 14px 10px}
.toast{position:fixed;top:18px;left:50%;transform:translateX(-50%);background:var(--card2);border:1px solid var(--border2);color:var(--text);font-size:12px;font-weight:600;padding:10px 18px;border-radius:20px;z-index:999;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.5);animation:toastin .25s ease,toastout .25s ease 2s forwards;font-family:'Syne',sans-serif;pointer-events:none}
@keyframes toastin{from{opacity:0;top:0}to{opacity:1;top:18px}}
@keyframes toastout{from{opacity:1;top:18px}to{opacity:0;top:0}}
.spin{width:28px;height:28px;border:2.5px solid var(--border2);border-top-color:var(--amber);border-radius:50%;animation:spin .7s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.loading{display:flex;flex-direction:column;align-items:center;justify-content:center;height:100dvh;gap:12px;color:var(--sub)}
.drv-item{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border);cursor:pointer}
.drv-item:last-child{border-bottom:none}
.drv-item.cur .drv-name{color:var(--amber)}
.drv-name{font-size:14px;font-weight:700}
.drv-veh{font-size:11px;color:var(--sub);margin-top:2px}
.breakdown-row{margin-bottom:10px}
.br-top{display:flex;justify-content:space-between;margin-bottom:4px}
.br-lbl{font-size:12px;color:var(--sub)}
.br-val{font-size:12px;font-family:'DM Mono',monospace}
.br-bar{height:4px;background:var(--border);border-radius:2px}
.br-fill{height:100%;border-radius:2px;transition:width .5s ease}
.exp-opt{display:flex;align-items:center;gap:12px;padding:12px;border:1.5px solid var(--border);border-radius:var(--r);cursor:pointer;margin-bottom:8px;transition:border-color .15s}
.exp-opt:hover{border-color:var(--amber);background:var(--amber-dim)}
.exp-ico{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.exp-inf{flex:1}
.exp-t{font-size:13px;font-weight:700}
.exp-s{font-size:11px;color:var(--sub);margin-top:1px}
.empty{text-align:center;padding:40px 20px;color:var(--sub);font-size:13px}
.empty-ico{font-size:32px;margin-bottom:8px}
.tsw{display:flex;background:var(--card2);border:1px solid var(--border);border-radius:var(--rs);padding:3px;gap:3px;margin:0 14px 10px}
.tsw-b{flex:1;padding:7px;border:none;border-radius:7px;font-size:11px;font-weight:700;cursor:pointer;transition:all .2s;font-family:'Syne',sans-serif;color:var(--muted);background:transparent;letter-spacing:.3px}
.tsw-b.on-i{background:var(--green-dim);color:var(--green)}
.tsw-b.on-e{background:var(--red-dim);color:var(--red)}
.tsw-b.on-a{background:var(--amber-dim);color:var(--amber)}
.sum-row{display:flex;justify-content:space-between;margin-bottom:6px}
.sum-lbl{font-size:12px;color:var(--sub)}
.sum-val{font-size:13px;font-family:'DM Mono',monospace}
`;

// ── ICONS ──────────────────────────────────────────────────────────────────
const Ic = ({ d, size = 20, c = "currentColor", fill = "none", sw = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {(Array.isArray(d) ? d : [d]).map((p, i) => <path key={i} d={p} />)}
  </svg>
);

const I = {
  home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  income: ["M12 2v20", "M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"],
  expense: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
  hist: ["M12 8v4l3 3", "M3.05 11a9 9 0 10.5-3"],
  car: ["M5 17H3a2 2 0 01-2-2V9l2-5h14l2 5v6a2 2 0 01-2 2h-2", "M7 17h10", "M5 17a2 2 0 104 0 2 2 0 00-4 0", "M13 17a2 2 0 104 0 2 2 0 00-4 0"],
  fuel: ["M3 22V8l7-6 7 6v14", "M10 22V12h4v10"],
  wrench: "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
  plus: ["M12 5v14", "M5 12h14"],
  trash: ["M3 6h18", "M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6", "M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2"],
  check: "M20 6L9 17l-5-5",
  trend: ["M23 6l-9.5 9.5-5-5L1 18", "M17 6h6v6"],
  misc: ["M12 2a10 10 0 100 20A10 10 0 0012 2z", "M12 8v4", "M12 16h.01"],
  maint: ["M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"],
  download: ["M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4", "M7 10l5 5 5-5", "M12 15V3"],
  users: ["M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2", "M23 21v-2a4 4 0 00-3-3.87", "M16 3.13a4 4 0 010 7.75"],
  xls: ["M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z", "M14 2v6h6", "M8 13h2", "M8 17h8"],
  csv: ["M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z", "M14 2v6h6", "M8 13h8", "M8 17h5"],
  cal: ["M3 4h18v18H3z", "M16 2v4", "M8 2v4", "M3 10h18"],
};

// ── CONSTANTS ─────────────────────────────────────────────────────────────
const TRIP_TYPES = [
  { label: "Urbano",         icon: "car",   color: "#1fd485" },
  { label: "Express",        icon: "trend", color: "#4d8fff" },
  { label: "Aeropuerto",     icon: "car",   color: "#a855f7" },
  { label: "Renta/Hora",     icon: "cal",   color: "#f5a32a" },
  { label: "App Didi/Uber",  icon: "car",   color: "#06b6d4" },
  { label: "Corporativo",    icon: "users", color: "#ec4899" },
];

const EXP_CATS = [
  { label: "Combustible",  icon: "fuel",   color: "#f5a32a" },
  { label: "Reparación",   icon: "wrench", color: "#4d8fff" },
  { label: "Mantenimiento",icon: "maint",  color: "#a855f7" },
  { label: "Varios",       icon: "misc",   color: "#8888a0" },
];

const DRIVER_COLORS = ["#f5a32a","#1fd485","#4d8fff","#a855f7","#ff4d6a","#06b6d4"];
const DAYS = ["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"];

// ── HELPERS ───────────────────────────────────────────────────────────────
const fmtMXN = n => `$${Math.abs(n).toLocaleString("es-MX",{minimumFractionDigits:2,maximumFractionDigits:2})}`;
const todayStr  = () => new Date().toLocaleDateString("es-MX");
const nowTime   = () => new Date().toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"});
const dateLabel = () => new Date().toLocaleDateString("es-MX",{weekday:"long",day:"numeric",month:"long"});
const isoToday  = () => new Date().toISOString().slice(0,10);
const isoWeekAgo= () => { const d=new Date(); d.setDate(d.getDate()-7); return d.toISOString().slice(0,10); };
const isoMonthAgo=() => { const d=new Date(); d.setMonth(d.getMonth()-1); return d.toISOString().slice(0,10); };
const initials  = n => n.split(" ").slice(0,2).map(w=>w[0]).join("").toUpperCase();

// Convert local date string "dd/mm/yyyy" to ISO "yyyy-mm-dd"
const toISO = dateStr => {
  if (!dateStr) return "";
  // Already ISO?
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const parts = dateStr.split("/");
  if (parts.length === 3) return `${parts[2]}-${parts[1].padStart(2,"0")}-${parts[0].padStart(2,"0")}`;
  return dateStr;
};

// ── LOCAL STORAGE (simple fallback for StackBlitz / web) ──────────────────
const LS = {
  get: k => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
  set: (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// ── SEED DATA ─────────────────────────────────────────────────────────────
const seedRecords = driverId => {
  const recs = [];
  const now = new Date();
  for (let d = 13; d >= 0; d--) {
    const date = new Date(now);
    date.setDate(date.getDate() - d);
    const ds = date.toLocaleDateString("es-MX");
    const trips = 2 + Math.floor(Math.random() * 6);
    for (let t = 0; t < trips; t++) {
      recs.push({
        id: `${driverId}-i-${d}-${t}`, driverId, type: "income",
        amount: 80 + Math.floor(Math.random() * 280),
        category: TRIP_TYPES[Math.floor(Math.random() * TRIP_TYPES.length)].label,
        note: "", date: ds,
        time: `${8 + Math.floor(Math.random()*13)}:${String(Math.floor(Math.random()*59)).padStart(2,"0")}`,
        ts: date.getTime() - Math.floor(Math.random()*40000),
      });
    }
    if (Math.random() > 0.5) {
      const cat = EXP_CATS[Math.floor(Math.random()*EXP_CATS.length)];
      recs.push({
        id: `${driverId}-e-${d}`, driverId, type: "expense",
        amount: 100 + Math.floor(Math.random()*400),
        category: cat.label, note: "", date: ds, time: "07:30",
        ts: date.getTime(),
      });
    }
  }
  return recs.sort((a,b) => b.ts - a.ts);
};

// ── EXPORT: genera CSV ────────────────────────────────────────────────────
const exportCSV = (records, driver) => {
  const inc = records.filter(r => r.type === "income");
  const exp = records.filter(r => r.type === "expense");
  const totalI = inc.reduce((s,r) => s+r.amount, 0);
  const totalE = exp.reduce((s,r) => s+r.amount, 0);

  const rows = [
    [`REPORTE DE TAXI - ${driver?.name || ""}`],
    ["Conductor", driver?.name||"", "Vehículo", driver?.vehicle||""],
    ["Exportado", new Date().toLocaleDateString("es-MX"),"",""],
    [],
    ["RESUMEN"],
    ["Total Ingresos", totalI, "Total Viajes", inc.length],
    ["Total Egresos",  totalE, "Balance Neto", totalI - totalE],
    [],
    ["DETALLE DE INGRESOS"],
    ["Fecha","Hora","Tipo de Viaje","Monto","Nota"],
    ...inc.map(r => [r.date, r.time, r.category, r.amount, r.note]),
    [],
    ["DETALLE DE EGRESOS"],
    ["Fecha","Hora","Categoría","Monto","Nota"],
    ...exp.map(r => [r.date, r.time, r.category, r.amount, r.note]),
  ];

  const csv = rows.map(row =>
    row.map(c => `"${String(c ?? "").replace(/"/g,'""')}"`).join(",")
  ).join("\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `taxi-${(driver?.name||"reporte").replace(/\s/g,"_")}-${isoToday()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// ── EXPORT: genera HTML que Excel puede abrir como XLS ───────────────────
const exportXLS = (records, driver) => {
  const inc = records.filter(r => r.type === "income");
  const exp = records.filter(r => r.type === "expense");
  const totalI = inc.reduce((s,r) => s+r.amount, 0);
  const totalE = exp.reduce((s,r) => s+r.amount, 0);

  const style = `
    <style>
      body{font-family:Arial,sans-serif;font-size:12px}
      h2{background:#f5a32a;color:#000;padding:6px 10px;margin:0}
      h3{background:#1a1a23;color:#f5a32a;padding:4px 8px;margin:16px 0 4px}
      table{border-collapse:collapse;width:100%;margin-bottom:12px}
      th{background:#252530;color:#eee;padding:6px 10px;text-align:left;border:1px solid #333}
      td{padding:5px 10px;border:1px solid #ddd}
      tr:nth-child(even){background:#f9f9f9}
      .pos{color:green;font-weight:bold}
      .neg{color:red;font-weight:bold}
    </style>`;

  const rows = (data, cols) => data.map(r =>
    `<tr>${cols.map(c => `<td>${r[c] ?? ""}</td>`).join("")}</tr>`
  ).join("");

  const html = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
    <head>${style}</head>
    <body>
      <h2>Reporte de Taxi — ${driver?.name||""}</h2>
      <p>Vehículo: ${driver?.vehicle||""} &nbsp;|&nbsp; Exportado: ${new Date().toLocaleDateString("es-MX")}</p>

      <h3>Resumen</h3>
      <table>
        <tr><th>Concepto</th><th>Valor</th></tr>
        <tr><td>Total Ingresos</td><td class="pos">$${totalI.toFixed(2)}</td></tr>
        <tr><td>Total Egresos</td><td class="neg">$${totalE.toFixed(2)}</td></tr>
        <tr><td>Balance Neto</td><td class="${totalI-totalE>=0?"pos":"neg"}">$${(totalI-totalE).toFixed(2)}</td></tr>
        <tr><td>Total Viajes</td><td>${inc.length}</td></tr>
        <tr><td>Promedio por Viaje</td><td>$${inc.length ? (totalI/inc.length).toFixed(2) : "0.00"}</td></tr>
      </table>

      <h3>Ingresos por tipo de viaje</h3>
      <table>
        <tr><th>Tipo</th><th>Cantidad</th><th>Total</th></tr>
        ${TRIP_TYPES.map(t => {
          const filtered = inc.filter(r => r.category === t.label);
          return `<tr><td>${t.label}</td><td>${filtered.length}</td><td class="pos">$${filtered.reduce((s,r)=>s+r.amount,0).toFixed(2)}</td></tr>`;
        }).join("")}
      </table>

      <h3>Egresos por categoría</h3>
      <table>
        <tr><th>Categoría</th><th>Cantidad</th><th>Total</th></tr>
        ${EXP_CATS.map(c => {
          const filtered = exp.filter(r => r.category === c.label);
          return `<tr><td>${c.label}</td><td>${filtered.length}</td><td class="neg">$${filtered.reduce((s,r)=>s+r.amount,0).toFixed(2)}</td></tr>`;
        }).join("")}
      </table>

      <h3>Detalle de Ingresos</h3>
      <table>
        <tr><th>Fecha</th><th>Hora</th><th>Tipo</th><th>Monto</th><th>Nota</th></tr>
        ${inc.map(r=>`<tr><td>${r.date}</td><td>${r.time}</td><td>${r.category}</td><td class="pos">$${r.amount.toFixed(2)}</td><td>${r.note||""}</td></tr>`).join("")}
      </table>

      <h3>Detalle de Egresos</h3>
      <table>
        <tr><th>Fecha</th><th>Hora</th><th>Categoría</th><th>Monto</th><th>Nota</th></tr>
        ${exp.map(r=>`<tr><td>${r.date}</td><td>${r.time}</td><td>${r.category}</td><td class="neg">$${r.amount.toFixed(2)}</td><td>${r.note||""}</td></tr>`).join("")}
      </table>
    </body></html>`;

  const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `taxi-${(driver?.name||"reporte").replace(/\s/g,"_")}-${isoToday()}.xls`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// ═══════════════════════════════════════════════════════════════════════════
// APP COMPONENT
// ═══════════════════════════════════════════════════════════════════════════
export default function TaxiApp() {
  const [loaded,          setLoaded]          = useState(false);
  const [drivers,         setDrivers]         = useState([]);
  const [currentDriverId, setCurrentDriverId] = useState(null);
  const [records,         setRecords]         = useState([]);
  const [tab,             setTab]             = useState("dashboard");
  const [modal,           setModal]           = useState(null);
  const [filterMode,      setFilterMode]      = useState("today");
  const [customFrom,      setCustomFrom]      = useState(isoWeekAgo());
  const [customTo,        setCustomTo]        = useState(isoToday());
  const [histTab,         setHistTab]         = useState("all");
  const [toast,           setToast]           = useState(null);
  const [form,            setForm]            = useState({ amount:"", category:"", note:"", vehicle:"", name:"" });
  const toastRef = useRef(null);

  // ── LOAD ────────────────────────────────────────────────────────────────
  useEffect(() => {
    const dr  = LS.get("taxi-pro-drivers");
    const rec = LS.get("taxi-pro-records");
    const cur = LS.get("taxi-pro-current");

    if (dr && dr.length > 0) {
      setDrivers(dr);
      setCurrentDriverId(cur || dr[0].id);
      setRecords(rec || []);
    } else {
      const defaultDriver = { id:"driver-1", name:"Mi Perfil", vehicle:"Taxi Principal", color:DRIVER_COLORS[0] };
      const seeded = seedRecords("driver-1");
      setDrivers([defaultDriver]);
      setCurrentDriverId("driver-1");
      setRecords(seeded);
    }
    setLoaded(true);
  }, []);

  // ── SAVE ────────────────────────────────────────────────────────────────
  useEffect(() => { if (loaded) LS.set("taxi-pro-drivers", drivers); }, [drivers, loaded]);
  useEffect(() => { if (loaded) LS.set("taxi-pro-records", records); }, [records, loaded]);
  useEffect(() => { if (loaded && currentDriverId) LS.set("taxi-pro-current", currentDriverId); }, [currentDriverId, loaded]);

  // ── TOAST ───────────────────────────────────────────────────────────────
  const showToast = useCallback(msg => {
    setToast(msg);
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const currentDriver = drivers.find(d => d.id === currentDriverId);

  // ── FILTER ──────────────────────────────────────────────────────────────
  const inRange = useCallback(r => {
    const iso = toISO(r.date);
    if (filterMode === "today")  return r.date === todayStr();
    if (filterMode === "week")   return iso >= isoWeekAgo();
    if (filterMode === "month")  return iso >= isoMonthAgo();
    if (filterMode === "custom") return iso >= customFrom && iso <= customTo;
    return true;
  }, [filterMode, customFrom, customTo]);

  const filteredAll = records.filter(r => r.driverId === currentDriverId && inRange(r));
  const totalInc  = filteredAll.filter(r => r.type==="income") .reduce((s,r) => s+r.amount, 0);
  const totalExp  = filteredAll.filter(r => r.type==="expense").reduce((s,r) => s+r.amount, 0);
  const balance   = totalInc - totalExp;
  const tripCount = filteredAll.filter(r => r.type==="income").length;

  // ── CHART ───────────────────────────────────────────────────────────────
  const chartData = Array.from({ length: 7 }, (_,i) => {
    const d = new Date(); d.setDate(d.getDate() - (6-i));
    const ds = d.toLocaleDateString("es-MX");
    const inc = records.filter(r => r.driverId===currentDriverId && r.type==="income" && r.date===ds).reduce((s,r) => s+r.amount, 0);
    return { label: DAYS[d.getDay()], inc, isToday: i===6 };
  });
  const maxInc = Math.max(...chartData.map(d=>d.inc), 1);

  // ── ACTIONS ─────────────────────────────────────────────────────────────
  const addRecord = () => {
    const amt = Number(form.amount);
    if (!form.amount || isNaN(amt) || amt <= 0) return;
    const rec = {
      id: `r-${Date.now()}`, driverId: currentDriverId,
      type: modal === "income" ? "income" : "expense",
      amount: amt, category: form.category, note: form.note,
      date: todayStr(), time: nowTime(), ts: Date.now(),
    };
    setRecords(p => [rec, ...p]);
    setModal(null);
    showToast(modal==="income"
      ? `✅ Viaje de ${fmtMXN(amt)} registrado`
      : `🔴 Gasto de ${fmtMXN(amt)} registrado`);
  };

  const deleteRecord = id => {
    setRecords(p => p.filter(r => r.id !== id));
    showToast("🗑️ Registro eliminado");
  };

  const addDriver = () => {
    if (!form.name.trim()) return;
    const newId = `driver-${Date.now()}`;
    const nd = { id:newId, name:form.name.trim(), vehicle:form.vehicle.trim()||"Taxi", color:DRIVER_COLORS[drivers.length % DRIVER_COLORS.length] };
    setDrivers(p => [...p, nd]);
    setCurrentDriverId(newId);
    setModal(null);
    showToast(`👤 ${form.name} agregado`);
  };

  const deleteDriver = id => {
    if (drivers.length === 1) { showToast("⚠️ Necesitas al menos un conductor"); return; }
    setDrivers(p => p.filter(d => d.id !== id));
    setRecords(p => p.filter(r => r.driverId !== id));
    if (currentDriverId === id) setCurrentDriverId(drivers.find(d => d.id !== id)?.id);
    showToast("🗑️ Conductor eliminado");
  };

  const openModal = type => {
    setForm({ amount:"", category: type==="income" ? TRIP_TYPES[0].label : EXP_CATS[0].label, note:"", vehicle:"", name:"" });
    setModal(type);
  };

  const driverRecords = records.filter(r => r.driverId === currentDriverId);

  // ── LOADING SCREEN ──────────────────────────────────────────────────────
  if (!loaded) return (
    <>
      <style>{CSS}</style>
      <div className="app"><div className="loading"><div className="spin"/><span style={{fontFamily:"DM Mono",fontSize:12}}>Cargando…</span></div></div>
    </>
  );

  // ── HISTORIAL rows ──────────────────────────────────────────────────────
  const histRows = filteredAll.filter(r => histTab==="all" ? true : r.type===histTab);

  // ═══════════════════════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════════════════════
  return (
    <>
      <style>{CSS}</style>
      <div className="app">

        {/* TOAST */}
        {toast && <div className="toast">{toast}</div>}

        {/* ── DASHBOARD ─────────────────────────────────────────────────── */}
        {tab === "dashboard" && (<>
          <Hdr driver={currentDriver} sub={dateLabel()} onAvatar={() => setModal("drivers")} />
          <div className="page">
            <DateFilter mode={filterMode} onMode={setFilterMode} from={customFrom} to={customTo} setFrom={setCustomFrom} setTo={setCustomTo} />

            {/* Balance hero */}
            <div className="hero">
              <div className="hero-lbl">Balance Neto</div>
              <div className={`hero-amt ${balance >= 0 ? "pos" : "neg"}`}>{fmtMXN(balance)}</div>
              <div className="hero-row">
                <div className="hero-cell"><span className="hero-cl">Ingresos</span><span className="hero-cv g">{fmtMXN(totalInc)}</span></div>
                <div className="hero-cell"><span className="hero-cl">Egresos</span><span className="hero-cv r">{fmtMXN(totalExp)}</span></div>
                <div className="hero-cell"><span className="hero-cl">Viajes</span><span className="hero-cv a">{tripCount}</span></div>
              </div>
            </div>

            {/* Stats */}
            <div className="stats">
              <div className="sc">
                <div className="sc-ico" style={{background:"var(--green-dim)"}}><Ic d={I.trend} size={16} c="var(--green)"/></div>
                <div className="sc-n" style={{color:"var(--green)"}}>{tripCount>0 ? fmtMXN(totalInc/tripCount) : "$0"}</div>
                <div className="sc-d">Promedio / viaje</div>
              </div>
              <div className="sc">
                <div className="sc-ico" style={{background:"var(--amber-dim)"}}><Ic d={I.fuel} size={16} c="var(--amber)"/></div>
                <div className="sc-n" style={{color:"var(--amber)"}}>{totalInc>0 ? Math.round((totalExp/totalInc)*100) : 0}%</div>
                <div className="sc-d">Costo vs ingreso</div>
              </div>
              <div className="sc">
                <div className="sc-ico" style={{background:"var(--blue-dim)"}}><Ic d={I.users} size={16} c="var(--blue)"/></div>
                <div className="sc-n" style={{color:"var(--blue)"}}>{drivers.length}</div>
                <div className="sc-d">Conductores</div>
              </div>
            </div>

            {/* Chart */}
            <div className="chart">
              <div className="chart-hdr">
                <div className="chart-ttl">Ingresos — <span>7 días</span></div>
                <div style={{fontFamily:"DM Mono",fontSize:11,color:"var(--amber)"}}>{fmtMXN(chartData.reduce((s,d)=>s+d.inc,0))}</div>
              </div>
              <div className="bars">
                {chartData.map((d,i) => (
                  <div key={i} className="bw">
                    <div className="b" style={{height:`${(d.inc/maxInc)*100}%`, background: d.isToday ? "var(--amber)" : "var(--border2)"}}/>
                    <div className="bl">{d.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent */}
            <div className="slbl">Movimientos recientes</div>
            <div className="card flush">
              {filteredAll.length === 0
                ? <div className="empty"><div className="empty-ico">🚕</div>Sin registros en este período</div>
                : filteredAll.slice(0,8).map(r => <RRow key={r.id} r={r} onDel={deleteRecord}/>)}
            </div>
          </div>
        </>)}

        {/* ── INGRESOS ──────────────────────────────────────────────────── */}
        {tab === "income" && (<>
          <Hdr driver={currentDriver} title="Ingresos" sub="Registro de viajes" onAvatar={() => setModal("drivers")}>
            <span className="hdr-action" style={{color:"var(--green)",borderColor:"var(--green)",background:"var(--green-dim)"}}>{fmtMXN(totalInc)}</span>
          </Hdr>
          <div className="page">
            <DateFilter mode={filterMode} onMode={setFilterMode} from={customFrom} to={customTo} setFrom={setCustomFrom} setTo={setCustomTo} />
            <div className="card">
              <div className="slbl" style={{padding:0,marginBottom:12}}>Por tipo de viaje</div>
              {TRIP_TYPES.map(t => {
                const recs = filteredAll.filter(r => r.type==="income" && r.category===t.label);
                const sum  = recs.reduce((s,r)=>s+r.amount,0);
                const pct  = totalInc>0 ? (sum/totalInc)*100 : 0;
                return (
                  <div key={t.label} className="breakdown-row">
                    <div className="br-top">
                      <span className="br-lbl">{t.label} <span style={{color:"var(--muted)",fontSize:10}}>({recs.length})</span></span>
                      <span className="br-val" style={{color:t.color}}>{fmtMXN(sum)}</span>
                    </div>
                    <div className="br-bar"><div className="br-fill" style={{width:`${pct}%`,background:t.color}}/></div>
                  </div>
                );
              })}
            </div>
            <div className="slbl">{filteredAll.filter(r=>r.type==="income").length} viajes</div>
            <div className="card flush">
              {filteredAll.filter(r=>r.type==="income").length === 0
                ? <div className="empty"><div className="empty-ico">🛣️</div>Sin viajes en este período</div>
                : filteredAll.filter(r=>r.type==="income").map(r => <RRow key={r.id} r={r} onDel={deleteRecord}/>)}
            </div>
          </div>
        </>)}

        {/* ── EGRESOS ───────────────────────────────────────────────────── */}
        {tab === "expense" && (<>
          <Hdr driver={currentDriver} title="Egresos" sub="Gastos del vehículo" onAvatar={() => setModal("drivers")}>
            <span className="hdr-action" style={{color:"var(--red)",borderColor:"var(--red)",background:"var(--red-dim)"}}>{fmtMXN(totalExp)}</span>
          </Hdr>
          <div className="page">
            <DateFilter mode={filterMode} onMode={setFilterMode} from={customFrom} to={customTo} setFrom={setCustomFrom} setTo={setCustomTo} />
            <div className="stats" style={{flexWrap:"wrap"}}>
              {EXP_CATS.map(cat => {
                const sum = filteredAll.filter(r=>r.type==="expense"&&r.category===cat.label).reduce((s,r)=>s+r.amount,0);
                return (
                  <div key={cat.label} className="sc" style={{flex:"1 1 40%"}}>
                    <div className="sc-ico" style={{background:`${cat.color}18`}}><Ic d={I[cat.icon]} size={16} c={cat.color}/></div>
                    <div className="sc-n" style={{color:cat.color,fontSize:15}}>{fmtMXN(sum)}</div>
                    <div className="sc-d">{cat.label}</div>
                  </div>
                );
              })}
            </div>
            <div className="slbl">{filteredAll.filter(r=>r.type==="expense").length} gastos</div>
            <div className="card flush">
              {filteredAll.filter(r=>r.type==="expense").length === 0
                ? <div className="empty"><div className="empty-ico">⛽</div>Sin gastos en este período</div>
                : filteredAll.filter(r=>r.type==="expense").map(r => <RRow key={r.id} r={r} onDel={deleteRecord}/>)}
            </div>
          </div>
        </>)}

        {/* ── HISTORIAL ─────────────────────────────────────────────────── */}
        {tab === "history" && (<>
          <Hdr driver={currentDriver} title="Historial" sub="Todos los movimientos" onAvatar={() => setModal("drivers")}>
            <button className="hdr-action" onClick={() => setModal("export")}><Ic d={I.download} size={13}/> Exportar</button>
          </Hdr>
          <div className="page">
            <DateFilter mode={filterMode} onMode={setFilterMode} from={customFrom} to={customTo} setFrom={setCustomFrom} setTo={setCustomTo} />
            <div className="card" style={{padding:"14px 16px"}}>
              <div style={{display:"flex",justifyContent:"space-between",gap:8}}>
                <div><div className="slbl" style={{padding:0,marginBottom:4}}>Ingresos</div><div style={{fontFamily:"DM Mono",fontSize:17,color:"var(--green)",fontWeight:700}}>{fmtMXN(totalInc)}</div></div>
                <div style={{textAlign:"right"}}><div className="slbl" style={{padding:0,marginBottom:4}}>Egresos</div><div style={{fontFamily:"DM Mono",fontSize:17,color:"var(--red)",fontWeight:700}}>{fmtMXN(totalExp)}</div></div>
                <div style={{textAlign:"right"}}><div className="slbl" style={{padding:0,marginBottom:4}}>Balance</div><div style={{fontFamily:"DM Mono",fontSize:17,color:balance>=0?"var(--green)":"var(--red)",fontWeight:700}}>{fmtMXN(balance)}</div></div>
              </div>
            </div>
            <div className="tsw">
              <button className={`tsw-b ${histTab==="all"?"on-a":""}`}     onClick={()=>setHistTab("all")}>Todos ({filteredAll.length})</button>
              <button className={`tsw-b ${histTab==="income"?"on-i":""}`}  onClick={()=>setHistTab("income")}>Ingresos ({filteredAll.filter(r=>r.type==="income").length})</button>
              <button className={`tsw-b ${histTab==="expense"?"on-e":""}`} onClick={()=>setHistTab("expense")}>Egresos ({filteredAll.filter(r=>r.type==="expense").length})</button>
            </div>
            <div className="card flush">
              {histRows.length === 0
                ? <div className="empty"><div className="empty-ico">📋</div>Sin registros</div>
                : histRows.map(r => <RRow key={r.id} r={r} onDel={deleteRecord} showDate/>)}
            </div>
          </div>
        </>)}

        {/* ── FABs ──────────────────────────────────────────────────────── */}
        <div className="fabs">
          <button className="fab fab-sec" onClick={() => openModal("expense")} title="Agregar gasto">
            <Ic d={I.fuel} size={18} c="#fff"/>
          </button>
          <button className="fab fab-main" onClick={() => openModal("income")} title="Agregar viaje">
            <Ic d={I.plus} size={22} c="#000"/>
          </button>
        </div>

        {/* ── NAV ───────────────────────────────────────────────────────── */}
        <nav className="nav">
          {[
            {id:"dashboard", icon:I.home,    lbl:"Inicio"},
            {id:"income",    icon:I.income,  lbl:"Ingresos"},
            {id:"expense",   icon:I.expense, lbl:"Egresos"},
            {id:"history",   icon:I.hist,    lbl:"Historial"},
          ].map(n => (
            <button key={n.id} className={`nv ${tab===n.id?"on":""}`} onClick={() => setTab(n.id)}>
              <Ic d={n.icon} size={20}/>
              <span className="nv-lbl">{n.lbl}</span>
              <div className="nv-pip"/>
            </button>
          ))}
        </nav>

        {/* ══════════════════════════════════════════════════════════════
            MODALS
        ══════════════════════════════════════════════════════════════ */}

        {/* AGREGAR VIAJE */}
        {modal === "income" && (
          <Sht onClose={() => setModal(null)}>
            <div className="sht-title">🟢 Registrar Viaje</div>
            <div className="ig">
              <label className="il">Monto (MXN)</label>
              <input className="inp" type="number" placeholder="0.00" value={form.amount}
                onChange={e => setForm(f=>({...f, amount:e.target.value}))} autoFocus/>
            </div>
            <label className="il">Tipo de viaje</label>
            <div className="pills">
              {TRIP_TYPES.map(t => (
                <button key={t.label} className={`pil ${form.category===t.label?"on":""}`}
                  onClick={() => setForm(f=>({...f, category:t.label}))}
                  style={form.category===t.label ? {borderColor:t.color,color:t.color,background:`${t.color}18`} : {}}>
                  {t.label}
                </button>
              ))}
            </div>
            <div className="ig">
              <label className="il">Nota (opcional)</label>
              <input className="inp" placeholder="Ej. Zona norte, cliente regular…" value={form.note}
                onChange={e => setForm(f=>({...f, note:e.target.value}))}/>
            </div>
            <div className="btn-row" style={{marginTop:8}}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancelar</button>
              <button className="btn btn-a"     onClick={addRecord}>Guardar Viaje</button>
            </div>
          </Sht>
        )}

        {/* AGREGAR GASTO */}
        {modal === "expense" && (
          <Sht onClose={() => setModal(null)}>
            <div className="sht-title">🔴 Registrar Gasto</div>
            <div className="ig">
              <label className="il">Monto (MXN)</label>
              <input className="inp" type="number" placeholder="0.00" value={form.amount}
                onChange={e => setForm(f=>({...f, amount:e.target.value}))} autoFocus/>
            </div>
            <label className="il">Categoría</label>
            <div className="pills">
              {EXP_CATS.map(cat => (
                <button key={cat.label} className={`pil ${form.category===cat.label?"on":""}`}
                  onClick={() => setForm(f=>({...f, category:cat.label}))}
                  style={form.category===cat.label ? {borderColor:cat.color,color:cat.color,background:`${cat.color}18`} : {}}>
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="ig">
              <label className="il">Nota (opcional)</label>
              <input className="inp" placeholder="Ej. Gasolinera, taller…" value={form.note}
                onChange={e => setForm(f=>({...f, note:e.target.value}))}/>
            </div>
            <div className="btn-row" style={{marginTop:8}}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancelar</button>
              <button className="btn btn-r"     onClick={addRecord}>Guardar Gasto</button>
            </div>
          </Sht>
        )}

        {/* CONDUCTORES */}
        {modal === "drivers" && (
          <Sht onClose={() => setModal(null)}>
            <div className="sht-title">👤 Conductores</div>
            <div className="sht-sub">Toca un conductor para cambiarlo, o agrega uno nuevo.</div>
            {drivers.map(d => (
              <div key={d.id} className={`drv-item ${d.id===currentDriverId?"cur":""}`}>
                <div className="hdr-avatar"
                  style={{background:`${d.color}20`,color:d.color,borderColor:d.color,width:40,height:40,cursor:"pointer"}}
                  onClick={() => { setCurrentDriverId(d.id); setModal(null); showToast(`✅ Cambiado a ${d.name}`); }}>
                  {initials(d.name)}
                </div>
                <div style={{flex:1,cursor:"pointer"}}
                  onClick={() => { setCurrentDriverId(d.id); setModal(null); showToast(`✅ Cambiado a ${d.name}`); }}>
                  <div className="drv-name">{d.name}</div>
                  <div className="drv-veh">{d.vehicle}</div>
                </div>
                {d.id === currentDriverId && <Ic d={I.check} size={16} c="var(--amber)"/>}
                {drivers.length > 1 &&
                  <button className="del-btn" onClick={() => deleteDriver(d.id)}>
                    <Ic d={I.trash} size={15}/>
                  </button>}
              </div>
            ))}
            <button className="btn btn-a" style={{marginTop:16}}
              onClick={() => { setForm({name:"",vehicle:"",amount:"",category:"",note:""}); setModal("addDriver"); }}>
              + Agregar conductor
            </button>
          </Sht>
        )}

        {/* AGREGAR CONDUCTOR */}
        {modal === "addDriver" && (
          <Sht onClose={() => setModal("drivers")}>
            <div className="sht-title">➕ Nuevo Conductor</div>
            <div className="ig">
              <label className="il">Nombre</label>
              <input className="inp" placeholder="Ej. Juan Pérez" value={form.name}
                onChange={e => setForm(f=>({...f, name:e.target.value}))} autoFocus/>
            </div>
            <div className="ig">
              <label className="il">Vehículo / Placa</label>
              <input className="inp" placeholder="Ej. Nissan Versa · ABC-123" value={form.vehicle}
                onChange={e => setForm(f=>({...f, vehicle:e.target.value}))}/>
            </div>
            <div className="btn-row" style={{marginTop:8}}>
              <button className="btn btn-ghost" onClick={() => setModal("drivers")}>Atrás</button>
              <button className="btn btn-a"     onClick={addDriver}>Crear Conductor</button>
            </div>
          </Sht>
        )}

        {/* EXPORTAR */}
        {modal === "export" && (
          <Sht onClose={() => setModal(null)}>
            <div className="sht-title">📊 Exportar Reporte</div>
            <div className="sht-sub">Conductor: <strong>{currentDriver?.name}</strong> · Vehículo: <strong>{currentDriver?.vehicle}</strong></div>

            {/* Resumen rápido */}
            <div style={{marginBottom:14,padding:"12px 14px",background:"var(--card2)",borderRadius:"var(--rs)",border:"1px solid var(--border)"}}>
              <div className="sum-row"><span className="sum-lbl">Total ingresos:</span><span className="sum-val" style={{color:"var(--green)"}}>{fmtMXN(driverRecords.filter(r=>r.type==="income").reduce((s,r)=>s+r.amount,0))}</span></div>
              <div className="sum-row"><span className="sum-lbl">Total egresos:</span><span className="sum-val" style={{color:"var(--red)"}}>{fmtMXN(driverRecords.filter(r=>r.type==="expense").reduce((s,r)=>s+r.amount,0))}</span></div>
              <div className="sum-row" style={{marginBottom:0}}><span className="sum-lbl">Total registros:</span><span className="sum-val" style={{color:"var(--amber)"}}>{driverRecords.length}</span></div>
            </div>

            <label className="il">Elige formato</label>

            <div className="exp-opt" onClick={() => { exportXLS(driverRecords, currentDriver); setModal(null); showToast("📊 Reporte XLS descargado"); }}>
              <div className="exp-ico" style={{background:"rgba(31,196,0,.1)"}}><Ic d={I.xls} size={18} c="#1fc400"/></div>
              <div className="exp-inf"><div className="exp-t">Excel (.xls)</div><div className="exp-s">Tabla con resumen y detalle — ábrelo en Excel</div></div>
              <Ic d={I.download} size={16} c="var(--sub)"/>
            </div>

            <div className="exp-opt" onClick={() => { exportCSV(driverRecords, currentDriver); setModal(null); showToast("📄 Reporte CSV descargado"); }}>
              <div className="exp-ico" style={{background:"var(--blue-dim)"}}><Ic d={I.csv} size={18} c="var(--blue)"/></div>
              <div className="exp-inf"><div className="exp-t">CSV (.csv)</div><div className="exp-s">Compatible con Excel, Google Sheets y más</div></div>
              <Ic d={I.download} size={16} c="var(--sub)"/>
            </div>

            <button className="btn btn-ghost" style={{marginTop:8}} onClick={() => setModal(null)}>Cerrar</button>
          </Sht>
        )}

      </div>
    </>
  );
}

// ── SUB-COMPONENTS ────────────────────────────────────────────────────────
function Hdr({ driver, title, sub, onAvatar, children }) {
  return (
    <div className="hdr">
      <div className="hdr-avatar"
        style={{background:`${driver?.color||"#f5a32a"}20`,color:driver?.color||"#f5a32a",borderColor:driver?.color||"#f5a32a"}}
        onClick={onAvatar}>
        {initials(driver?.name || "?")}
      </div>
      <div className="hdr-info">
        <div className="hdr-title">{title || driver?.name || "Mi Taxi"}</div>
        <div className="hdr-sub">{sub}</div>
      </div>
      {children}
    </div>
  );
}

function DateFilter({ mode, onMode, from, to, setFrom, setTo }) {
  return (
    <>
      <div className="df">
        {[["today","Hoy"],["week","7 días"],["month","30 días"],["custom","Personalizado"]].map(([k,l]) => (
          <button key={k} className={`df-chip ${mode===k?"on":""}`} onClick={() => onMode(k)}>{l}</button>
        ))}
      </div>
      {mode === "custom" && (
        <div className="drange">
          <div style={{flex:1}}>
            <label className="il" style={{paddingLeft:0}}>Desde</label>
            <input className="inp sm" type="date" value={from} max={to} onChange={e => setFrom(e.target.value)}/>
          </div>
          <div style={{flex:1}}>
            <label className="il" style={{paddingLeft:0}}>Hasta</label>
            <input className="inp sm" type="date" value={to} min={from} max={isoToday()} onChange={e => setTo(e.target.value)}/>
          </div>
        </div>
      )}
    </>
  );
}

function RRow({ r, onDel, showDate }) {
  const isInc   = r.type === "income";
  const tripT   = TRIP_TYPES.find(t => t.label === r.category);
  const expC    = EXP_CATS.find(c => c.label === r.category);
  const color   = isInc ? (tripT?.color || "var(--green)") : (expC?.color || "var(--red)");
  const iconKey = isInc ? "car" : (expC?.icon || "misc");

  return (
    <div className="li">
      <div className="li-ico" style={{background:`${color}18`}}>
        <Ic d={I[iconKey]} size={17} c={color}/>
      </div>
      <div className="li-inf">
        <div className="li-t">{r.category}</div>
        <div className="li-s">{showDate ? `${r.date} · ` : ""}{r.time}{r.note ? ` · ${r.note}` : ""}</div>
      </div>
      <span className={`li-amt ${isInc?"p":"n"}`}>{isInc?"+":"-"}{fmtMXN(r.amount)}</span>
      <button className="del-btn" onClick={e => { e.stopPropagation(); onDel(r.id); }}>
        <Ic d={I.trash} size={14}/>
      </button>
    </div>
  );
}

function Sht({ onClose, children }) {
  return (
    <div className="ovl" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="sht">
        <div className="sht-hnd"/>
        {children}
      </div>
    </div>
  );
}