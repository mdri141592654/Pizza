import { useState, useEffect, useCallback } from "react";

// ═══════════════════════════════════════════════════════════════════════════════
// STATIC GAME DATA
// ═══════════════════════════════════════════════════════════════════════════════

const DAY_NAMES  = ["Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag","Sonntag"];
const DAY_SHORT  = ["Mo","Di","Mi","Do","Fr","Sa","So"];

export const INGREDIENTS = {
  mehl:         { name:"Mehl",          unit:"kg",   price:0.80, icon:"🌾" },
  tomatensauce: { name:"Tomatensauce",  unit:"Dose", price:1.20, icon:"🍅" },
  mozzarella:   { name:"Mozzarella",    unit:"kg",   price:4.50, icon:"🧀" },
  schinken:     { name:"Schinken",      unit:"kg",   price:8.00, icon:"🥩" },
  pilze:        { name:"Pilze",         unit:"kg",   price:3.00, icon:"🍄" },
  salami:       { name:"Salami",        unit:"kg",   price:7.00, icon:"🍖" },
  basilikum:    { name:"Basilikum",     unit:"Bund", price:0.50, icon:"🌿" },
  olivenoel:    { name:"Olivenöl",      unit:"L",    price:5.00, icon:"🫙" },
  peperoni:     { name:"Peperoni",      unit:"kg",   price:5.00, icon:"🌶️" },
  rucola:       { name:"Rucola",        unit:"Bund", price:1.20, icon:"🥬" },
  thunfisch:    { name:"Thunfisch",     unit:"Dose", price:2.50, icon:"🐟" },
  knoblauch:    { name:"Knoblauch",     unit:"kg",   price:1.50, icon:"🧄" },
};

export const RECIPES = [
  { id:"margherita",  name:"Margherita",
    ingredients:{ mehl:0.3, tomatensauce:0.2, mozzarella:0.2, basilikum:0.05 },
    suggestedPrice:9.50,  cookMinutes:10, popularity:1.0 },
  { id:"prosciutto",  name:"Prosciutto",
    ingredients:{ mehl:0.3, tomatensauce:0.2, mozzarella:0.15, schinken:0.15 },
    suggestedPrice:12.50, cookMinutes:12, popularity:0.8 },
  { id:"funghi",      name:"Funghi",
    ingredients:{ mehl:0.3, tomatensauce:0.2, mozzarella:0.15, pilze:0.2 },
    suggestedPrice:11.00, cookMinutes:11, popularity:0.7 },
  { id:"salami",      name:"Salami",
    ingredients:{ mehl:0.3, tomatensauce:0.2, mozzarella:0.15, salami:0.15 },
    suggestedPrice:11.50, cookMinutes:11, popularity:0.9 },
  { id:"diavolo",     name:"Diavolo",
    ingredients:{ mehl:0.3, tomatensauce:0.2, mozzarella:0.15, salami:0.1, peperoni:0.1 },
    suggestedPrice:13.00, cookMinutes:12, popularity:0.6 },
  { id:"rucola",      name:"Rucola & Scamorza",
    ingredients:{ mehl:0.3, tomatensauce:0.2, mozzarella:0.1, rucola:0.1, olivenoel:0.03 },
    suggestedPrice:12.00, cookMinutes:11, popularity:0.65 },
  { id:"tonno",       name:"Tonno",
    ingredients:{ mehl:0.3, tomatensauce:0.2, mozzarella:0.15, thunfisch:0.5 },
    suggestedPrice:11.50, cookMinutes:11, popularity:0.7 },
  { id:"aglio",       name:"Aglio e Olio",
    ingredients:{ mehl:0.3, olivenoel:0.05, knoblauch:0.1, basilikum:0.05 },
    suggestedPrice:9.00,  cookMinutes:9,  popularity:0.5 },
];

export const STAFF_POOL = [
  { id:"s1", name:"Luigi Bianchi",  role:"Koch",      exp:5, salary:2200, speed:0.90, qual:0.85, trained:true,  avatar:"👨‍🍳" },
  { id:"s2", name:"Maria Rossi",    role:"Kellnerin", exp:3, salary:1800, speed:0.80, qual:0.75, trained:true,  avatar:"👩‍🍳" },
  { id:"s3", name:"Tobias Müller",  role:"Koch",      exp:0, salary:1400, speed:0.60, qual:0.50, trained:false, avatar:"🧑‍🍳" },
  { id:"s4", name:"Anna Schmidt",   role:"Kellnerin", exp:1, salary:1500, speed:0.70, qual:0.60, trained:false, avatar:"👩" },
  { id:"s5", name:"Giuseppe Conti", role:"Koch",      exp:8, salary:2800, speed:0.95, qual:0.95, trained:true,  avatar:"👨‍🍳" },
  { id:"s6", name:"Sarah Weber",    role:"Kellnerin", exp:2, salary:1600, speed:0.75, qual:0.65, trained:true,  avatar:"👩" },
  { id:"s7", name:"Emiliano Greco", role:"Koch",      exp:4, salary:2000, speed:0.82, qual:0.78, trained:true,  avatar:"👨‍🍳" },
  { id:"s8", name:"Klaus Hartmann", role:"Kassierer", exp:6, salary:1700, speed:0.85, qual:0.80, trained:true,  avatar:"🧑" },
];

export const LOCATIONS = [
  { id:"loc1", name:"Kleine Ecke",        desc:"Gemütliches Lokal im Altstadt-Kiez",     rent:800,  seats:15, takeaway:true,  dineIn:true,  icon:"🏡", unlockMoney:0     },
  { id:"loc2", name:"Stadtmitte",         desc:"Größerer Standort mit viel Laufkundschaft", rent:1500, seats:30, takeaway:true,  dineIn:true,  icon:"🏙️", unlockMoney:8000  },
  { id:"loc3", name:"Take-Away Kiosk",    desc:"Kleiner Kiosk, ideal für schnelle Mitnahme", rent:400,  seats:0,  takeaway:true,  dineIn:false, icon:"🏪", unlockMoney:3000  },
  { id:"loc4", name:"Premium-Restaurant", desc:"Exklusives Lokal in bester Toplage",       rent:3000, seats:50, takeaway:false, dineIn:true,  icon:"🏛️", unlockMoney:20000 },
];

// ═══════════════════════════════════════════════════════════════════════════════
// GAME LOGIC
// ═══════════════════════════════════════════════════════════════════════════════

function canMake(recipe, stock) {
  return Object.entries(recipe.ingredients).every(([k, v]) => (stock[k] || 0) >= v);
}

function getActiveMenu(menu, stock) {
  return menu.filter(p => p.active && canMake(p, stock));
}

function arrivalProbability(hour, reputation, seats, numCooks) {
  if (numCooks === 0) return 0;
  let base = 0;
  if      (hour >= 12 && hour < 14) base = 0.50;
  else if (hour >= 18 && hour < 21) base = 0.55;
  else if (hour >= 11 && hour < 22) base = 0.20;
  // Scale by reputation and location size
  return base * (reputation / 100) * Math.min(1.6, (seats + 8) / 15);
}

export function tick(s) {
  const g = JSON.parse(JSON.stringify(s)); // full deep clone each tick

  // ── 1. Advance game time (1 tick = 5 game minutes) ──────────────────────────
  g.minute += 5;
  if (g.minute >= 60) { g.minute -= 60; g.hour++; }
  let newDay = false;
  if (g.hour >= 24) {
    g.hour = 0;
    newDay = true;
    g.day = (g.day + 1) % 7;
    if (g.day === 0) g.week++;
  }

  // ── 2. Process active orders ─────────────────────────────────────────────────
  g.activeOrders = g.activeOrders.map(o => ({ ...o, remaining: o.remaining - 5 }));
  const done = g.activeOrders.filter(o => o.remaining <= 0);
  g.activeOrders = g.activeOrders.filter(o => o.remaining > 0);

  for (const o of done) {
    g.money         += o.price;
    g.todayRevenue  += o.price;
    g.todayCustomers++;
    g.totalRevenue  += o.price;
    g.totalCustomers++;
    g.reputation     = Math.min(100, g.reputation + 0.25);
  }

  // ── 3. Day rollover ──────────────────────────────────────────────────────────
  if (newDay) {
    g.yesterdayRevenue  = g.todayRevenue;
    g.yesterdayCustomers = g.todayCustomers;
    g.todayRevenue   = 0;
    g.todayCustomers = 0;

    // Weekly billing every Monday
    if (g.day === 0) {
      const salaries = g.staff.reduce((s, p) => s + p.salary / 4, 0);
      const rent     = g.location.rent / 4;
      const total    = salaries + rent;
      g.money       -= total;
      g.notifications.push({
        id: Date.now(), type: "expense",
        msg: `Wochenabrechnung: Gehälter ${salaries.toFixed(0)}€ + Miete ${rent.toFixed(0)}€ = −${total.toFixed(0)}€`,
        at:  `Mo W${g.week}`,
      });
      if (g.money < 0) g.gameOver = true;
    }
  }

  // ── 4. Update open/closed status ─────────────────────────────────────────────
  const oh = g.openingHours[g.day];
  g.isOpen = oh.isOpen && g.hour >= oh.open && g.hour < oh.close;

  // ── 5. Customer arrivals ─────────────────────────────────────────────────────
  if (g.isOpen && !g.gameOver) {
    const cooks   = g.staff.filter(p => p.role === "Koch");
    const active  = getActiveMenu(g.menu, g.ingredients);
    const maxQ    = Math.max(2, cooks.length * 4); // kitchen queue cap

    if (cooks.length > 0 && active.length > 0 && g.activeOrders.length < maxQ) {
      const chance = arrivalProbability(g.hour, g.reputation, g.location.seats, cooks.length);
      if (Math.random() < chance) {
        // Popularity-weighted pizza selection
        const totalPop = active.reduce((s, p) => s + p.popularity, 0);
        let r = Math.random() * totalPop, chosen = active[active.length - 1];
        for (const p of active) { r -= p.popularity; if (r <= 0) { chosen = p; break; } }

        if (canMake(chosen, g.ingredients)) {
          Object.entries(chosen.ingredients).forEach(([k, v]) => { g.ingredients[k] -= v; });

          const avgSpd = cooks.reduce((s, c, _, a) => s + c.speed / a.length, 0);
          const avgQul = cooks.reduce((s, c, _, a) => s + c.qual  / a.length, 0);
          // Better quality → slightly better price satisfaction; better speed → faster cook
          const cookT  = chosen.cookMinutes / (avgSpd * 0.5 + 0.5) * (0.85 + Math.random() * 0.3);
          // Quality bonus on price (trained cooks can justify higher tips)
          const priceWithQuality = chosen.price * (1 + (avgQul - 0.5) * 0.1);

          g.activeOrders.push({
            id: Date.now() + Math.random(),
            name: chosen.name, price: parseFloat(priceWithQuality.toFixed(2)),
            remaining: cookT, total: cookT,
          });

          // Low-stock warnings (once per ingredient, not spammy)
          const low = Object.entries(g.ingredients)
            .filter(([k, v]) => g.menu.some(m => m.active && m.ingredients[k]) && v < 1.5)
            .map(([k]) => INGREDIENTS[k]?.name || k);
          if (low.length > 0) {
            const already = g.notifications.some(n => n.type === "warn" && n.msg.includes(low[0]));
            if (!already) g.notifications.push({
              id: Date.now() + 1, type: "warn",
              msg: `⚠️ Nachbestellen! Fast leer: ${low.join(", ")}`,
              at:  `${g.hour}:${String(g.minute).padStart(2, "0")}`,
            });
          }
        } else {
          g.reputation = Math.max(0, g.reputation - 0.3);
          g.notifications.push({
            id: Date.now() + 2, type: "warn",
            msg: "😤 Gast musste abgewiesen werden – Zutaten fehlen!",
            at:  `${g.hour}:${String(g.minute).padStart(2, "0")}`,
          });
        }
      }
    }
  }

  // Keep notification list bounded
  if (g.notifications.length > 25) g.notifications = g.notifications.slice(-25);
  return g;
}

export function makeInitialState() {
  return {
    money: 5000, week: 1, day: 0, hour: 10, minute: 0,
    reputation: 35, isOpen: false,
    totalRevenue: 0, totalCustomers: 0,
    todayRevenue: 0, todayCustomers: 0,
    yesterdayRevenue: 0, yesterdayCustomers: 0,
    gameOver: false,
    location: LOCATIONS[0],
    staff: [{ ...STAFF_POOL[0], happiness: 80 }],
    ingredients: { mehl: 5, tomatensauce: 10, mozzarella: 3, basilikum: 2 },
    menu: [
      { ...RECIPES[0], price: 9.50,  active: true },
      { ...RECIPES[1], price: 12.50, active: true },
    ],
    openingHours: {
      0: { open:11, close:22, isOpen:true  },
      1: { open:11, close:22, isOpen:true  },
      2: { open:11, close:22, isOpen:true  },
      3: { open:11, close:22, isOpen:true  },
      4: { open:11, close:23, isOpen:true  },
      5: { open:11, close:23, isOpen:true  },
      6: { open:12, close:21, isOpen:false },
    },
    activeOrders: [],
    notifications: [
      { id:1, type:"info", msg:"🍕 Willkommen! Kaufe Zutaten & beobachte wie Kunden ab 11:00 Uhr kommen.", at:"Start" },
    ],
  };
}

// ═══════════════════════════════════════════════════════════════════════════════
// UI HELPERS
// ═══════════════════════════════════════════════════════════════════════════════

const fmt   = n => (typeof n === "number" ? n.toFixed(2) : "0.00").replace(".", ",") + " €";
const fmt0  = n => (typeof n === "number" ? Math.round(n) : 0).toLocaleString("de-DE") + " €";

function Bar({ v, max = 100, color = "bg-amber-500", thin = false }) {
  const pct = Math.min(100, Math.max(0, (v / max) * 100));
  return (
    <div className={`bg-stone-700 rounded-full overflow-hidden ${thin ? "h-1.5" : "h-2"}`}>
      <div className={`${color} h-full rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
    </div>
  );
}

function Toggle({ value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className={`relative w-11 h-6 rounded-full flex-shrink-0 transition-colors duration-200
        ${value ? "bg-green-600" : "bg-stone-600"}`}
    >
      <div
        className="absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-200"
        style={{ left: value ? "calc(100% - 20px)" : "4px" }}
      />
    </button>
  );
}

function Chip({ children, color = "stone" }) {
  const map = {
    stone:  "bg-stone-700  text-stone-300",
    green:  "bg-green-900  text-green-300",
    red:    "bg-red-900    text-red-300",
    yellow: "bg-yellow-900 text-yellow-300",
    amber:  "bg-amber-900  text-amber-300",
    blue:   "bg-blue-900   text-blue-300",
  };
  return (
    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${map[color] || map.stone}`}>
      {children}
    </span>
  );
}

// Section card wrapper
function Card({ children, className = "" }) {
  return (
    <div className={`bg-stone-900 border border-stone-800 rounded-2xl p-4 ${className}`}>
      {children}
    </div>
  );
}

function SectionTitle({ children, color = "text-amber-400" }) {
  return <div className={`text-xs font-bold uppercase tracking-wider mb-3 ${color}`}>{children}</div>;
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: ÜBERSICHT (Dashboard)
// ═══════════════════════════════════════════════════════════════════════════════

function Dashboard({ g }) {
  const oh       = g.openingHours[g.day];
  const weeklyCost = (g.staff.reduce((s, p) => s + p.salary, 0) + g.location.rent) / 4;
  const weeklyProj = g.todayRevenue * 6; // rough projection
  const profit     = weeklyProj - weeklyCost;

  return (
    <div className="space-y-3">
      {/* Status hero */}
      <div className={`rounded-2xl p-4 border-2 ${
        g.isOpen
          ? "bg-green-950 border-green-700"
          : "bg-stone-900 border-stone-700"
      }`}>
        <div className="flex justify-between items-start">
          <div>
            <div className="text-lg font-bold leading-none mb-1">
              {g.isOpen ? "🟢 Geöffnet" : "🔴 Geschlossen"}
            </div>
            <div className="text-xs text-stone-400">
              {oh.isOpen
                ? `${DAY_NAMES[g.day]}: ${oh.open}:00 – ${oh.close}:00 Uhr`
                : "Heute Ruhetag"}
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-amber-400 leading-none">{fmt(g.todayRevenue)}</div>
            <div className="text-xs text-stone-500 mt-0.5">Umsatz heute</div>
            {g.yesterdayRevenue > 0 && (
              <div className="text-xs text-stone-600 mt-0.5">Gestern: {fmt(g.yesterdayRevenue)}</div>
            )}
          </div>
        </div>
      </div>

      {/* Active orders */}
      {g.activeOrders.length > 0 && (
        <Card>
          <SectionTitle color="text-orange-400">🔥 Küche ({g.activeOrders.length} Bestellungen)</SectionTitle>
          <div className="space-y-2.5">
            {g.activeOrders.map(o => (
              <div key={o.id} className="flex items-center gap-3">
                <div className="text-xs text-stone-300 w-28 truncate flex-shrink-0">{o.name}</div>
                <div className="flex-1"><Bar v={o.total - o.remaining} max={o.total} color="bg-orange-500" thin /></div>
                <div className="text-xs text-green-400 w-16 text-right flex-shrink-0">{fmt(o.price)}</div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Key KPIs */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { icon:"👥", label:"Heute Gäste",    val: g.todayCustomers,                      color:"text-white"     },
          { icon:"⭐", label:"Reputation",      val: `${g.reputation.toFixed(0)}/100`,      color:"text-amber-400" },
          { icon:"📈", label:"Gesamt Umsatz",  val: fmt0(g.totalRevenue),                  color:"text-green-400" },
          { icon:"🍕", label:"Gesamt Gäste",   val: g.totalCustomers,                      color:"text-blue-400"  },
        ].map(({ icon, label, val, color }) => (
          <Card key={label} className="flex items-center gap-3 !p-3">
            <span className="text-xl">{icon}</span>
            <div>
              <div className="text-[10px] text-stone-500 uppercase tracking-wide">{label}</div>
              <div className={`text-sm font-bold ${color}`}>{val}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Reputation */}
      <Card>
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-stone-500 uppercase tracking-wide font-semibold">Ruf der Pizzeria</span>
          <span className="text-amber-400 font-bold">{g.reputation.toFixed(0)}</span>
        </div>
        <Bar v={g.reputation} color="bg-amber-500" />
        <div className="flex justify-between text-[10px] text-stone-700 mt-1.5">
          <span>Unbekannt</span><span>Empfehlung</span><span>Legende</span>
        </div>
      </Card>

      {/* Weekly outlook */}
      <Card>
        <SectionTitle color="text-blue-400">💼 Wochenbilanz-Ausblick</SectionTitle>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-stone-400">Wochenkosten (Gehälter + Miete)</span>
            <span className="text-red-400 font-semibold">−{fmt0(weeklyCost)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-400">Hochrechnung Einnahmen</span>
            <span className="text-green-400 font-semibold">+{fmt0(weeklyProj)}</span>
          </div>
          <div className="h-px bg-stone-700 my-1" />
          <div className="flex justify-between font-bold">
            <span>Erwarteter Gewinn</span>
            <span className={profit >= 0 ? "text-green-400" : "text-red-400"}>
              {profit >= 0 ? "+" : ""}{fmt0(profit)}
            </span>
          </div>
        </div>
      </Card>

      {/* Notifications */}
      {g.notifications.length > 0 && (
        <Card>
          <SectionTitle color="text-blue-400">📋 Meldungen</SectionTitle>
          <div className="space-y-1.5 max-h-44 overflow-y-auto">
            {[...g.notifications].reverse().map((n, i) => (
              <div key={i} className={`text-xs p-2 rounded-xl flex gap-2 leading-snug ${
                n.type === "expense" ? "bg-red-950  text-red-300"    :
                n.type === "warn"    ? "bg-amber-950 text-amber-300" :
                "bg-stone-800 text-stone-300"
              }`}>
                <span className="text-stone-600 shrink-0 font-mono">{n.at}</span>
                <span>{n.msg}</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: PERSONAL (Staff)
// ═══════════════════════════════════════════════════════════════════════════════

function StaffTab({ g, onHire, onFire }) {
  const [showHire, setShowHire] = useState(false);
  const hired    = new Set(g.staff.map(s => s.id));
  const pool     = STAFF_POOL.filter(s => !hired.has(s.id));
  const wCost    = g.staff.reduce((s, p) => s + p.salary / 4, 0);
  const cooks    = g.staff.filter(s => s.role === "Koch").length;
  const waiters  = g.staff.filter(s => s.role !== "Koch").length;

  function StaffCard({ s, showHireBtn }) {
    return (
      <Card>
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{s.avatar}</span>
            <div>
              <div className="font-semibold text-sm leading-tight">{s.name}</div>
              <div className="flex flex-wrap gap-1 mt-1">
                <Chip color="blue">{s.role}</Chip>
                <Chip color={s.trained ? "green" : "yellow"}>{s.trained ? "Ausgebildet" : "Quereinsteiger"}</Chip>
                {s.exp > 0 && <Chip>{s.exp} J. Erfahrung</Chip>}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-amber-400 font-bold">{s.salary} €</div>
            <div className="text-[10px] text-stone-600">pro Monat</div>
            {showHireBtn
              ? <button onClick={() => { onHire(s); setShowHire(false); }}
                  className="mt-1.5 bg-green-800 hover:bg-green-700 text-white text-[10px] px-3 py-1 rounded-lg">
                  Einstellen
                </button>
              : <button onClick={() => onFire(s.id)}
                  className="mt-1.5 text-[10px] text-red-500 hover:text-red-400">
                  Kündigen
                </button>
            }
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-[10px] text-stone-500 mb-1.5 uppercase tracking-wide">Geschwindigkeit</div>
            <Bar v={s.speed * 100} color="bg-blue-500" />
          </div>
          <div>
            <div className="text-[10px] text-stone-500 mb-1.5 uppercase tracking-wide">Qualität</div>
            <Bar v={s.qual * 100} color="bg-green-500" />
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {/* Summary row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label:"Köche",     val: cooks,             icon:"👨‍🍳" },
          { label:"Service",   val: waiters,            icon:"👩‍🍳" },
          { label:"Woch.-Kosten", val: `${fmt0(wCost)}`, icon:"💸" },
        ].map(({ label, val, icon }) => (
          <Card key={label} className="!p-3 text-center">
            <div className="text-lg">{icon}</div>
            <div className="font-bold text-sm">{val}</div>
            <div className="text-[10px] text-stone-500">{label}</div>
          </Card>
        ))}
      </div>

      <div className="flex justify-between items-center px-1">
        <div className="text-sm font-semibold text-stone-300">{g.staff.length} Mitarbeiter</div>
        <button onClick={() => setShowHire(true)}
          className="bg-amber-700 hover:bg-amber-600 text-white text-xs px-4 py-2 rounded-xl font-semibold">
          + Einstellen
        </button>
      </div>

      {g.staff.length === 0
        ? <Card className="text-center py-10 text-stone-500">
            Kein Personal eingestellt.<br/>
            <span className="text-xs">Ohne Koch läuft nichts!</span>
          </Card>
        : g.staff.map(s => <StaffCard key={s.id} s={s} showHireBtn={false} />)
      }

      {/* Hire Modal (bottom sheet) */}
      {showHire && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-end justify-center">
          <div className="bg-stone-950 border border-stone-800 rounded-t-3xl w-full max-w-md max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center p-5 border-b border-stone-800">
              <div className="font-bold text-base">Bewerber ({pool.length})</div>
              <button onClick={() => setShowHire(false)} className="text-stone-400 text-xl w-8 h-8 flex items-center justify-center">✕</button>
            </div>
            <div className="overflow-y-auto p-4 space-y-3">
              {pool.length === 0
                ? <div className="text-stone-500 text-center py-12">Keine weiteren Bewerber verfügbar.</div>
                : pool.map(s => <StaffCard key={s.id} s={s} showHireBtn={true} />)
              }
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: ZUTATEN (Ingredients)
// ═══════════════════════════════════════════════════════════════════════════════

function IngredientsTab({ g, onBuy }) {
  const [qtys, setQtys] = useState(
    Object.fromEntries(Object.keys(INGREDIENTS).map(k => [k, 5]))
  );
  const adj = (k, d) => setQtys(q => ({ ...q, [k]: Math.max(1, Math.min(50, q[k] + d)) }));

  const neededForMenu = new Set(g.menu.flatMap(m => Object.keys(m.ingredients)));

  return (
    <div className="space-y-3">
      {/* Stock */}
      <Card>
        <SectionTitle color="text-amber-400">📦 Aktuelles Lager</SectionTitle>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
          {Object.entries(INGREDIENTS).map(([k, ing]) => {
            const qty     = g.ingredients[k] || 0;
            const needed  = neededForMenu.has(k);
            const status  = qty < 1 ? "text-red-400" : qty < 3 ? "text-amber-400" : "text-green-400";
            return (
              <div key={k} className="flex items-center gap-2">
                <span className="text-lg flex-shrink-0">{ing.icon}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-stone-400 truncate">{ing.name}</div>
                  <div className={`text-xs font-bold ${status}`}>
                    {qty.toFixed(1)} {ing.unit}
                    {needed && qty < 1 && " ⚠️"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Marketplace */}
      <Card>
        <SectionTitle color="text-blue-400">🛒 Einkaufen</SectionTitle>
        <div className="space-y-2">
          {Object.entries(INGREDIENTS).map(([k, ing]) => {
            const qty     = qtys[k];
            const cost    = qty * ing.price;
            const canAfford = g.money >= cost;
            return (
              <div key={k} className="flex items-center gap-2 py-1 border-b border-stone-800 last:border-0">
                <span className="text-base">{ing.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium leading-tight truncate">{ing.name}</div>
                  <div className="text-[10px] text-stone-600">{ing.price.toFixed(2)} €/{ing.unit}</div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button onClick={() => adj(k, -1)} className="w-7 h-7 bg-stone-800 hover:bg-stone-700 rounded-lg text-sm font-bold">−</button>
                  <span className="w-6 text-center text-sm font-semibold">{qty}</span>
                  <button onClick={() => adj(k,  1)} className="w-7 h-7 bg-stone-800 hover:bg-stone-700 rounded-lg text-sm font-bold">+</button>
                  <button
                    onClick={() => canAfford && onBuy(k, qty, cost)}
                    disabled={!canAfford}
                    className={`text-[11px] px-2.5 py-1.5 rounded-lg font-semibold transition-colors ml-1 ${
                      canAfford ? "bg-blue-800 hover:bg-blue-700 text-white" : "bg-stone-800 text-stone-600"
                    }`}
                  >
                    {cost.toFixed(2)} €
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: SPEISEKARTE (Menu)
// ═══════════════════════════════════════════════════════════════════════════════

function MenuTab({ g, onToggle, onAdd, onPrice }) {
  const inMenu  = new Set(g.menu.map(m => m.id));
  const addable = RECIPES.filter(r => !inMenu.has(r.id));

  return (
    <div className="space-y-3">
      <Card>
        <SectionTitle color="text-amber-400">🍕 Aktuelle Speisekarte</SectionTitle>
        {g.menu.map(pizza => {
          const ok = canMake(pizza, g.ingredients);
          return (
            <div key={pizza.id}
              className={`rounded-xl p-3 mb-2 border transition-all ${
                pizza.active
                  ? "bg-stone-800 border-stone-700"
                  : "bg-stone-900 border-stone-800 opacity-50"
              }`}
            >
              <div className="flex justify-between items-start gap-2">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm">{pizza.name}</div>
                  <div className="text-[10px] text-stone-500 mt-0.5 leading-relaxed">
                    {Object.entries(pizza.ingredients)
                      .map(([k, v]) => `${INGREDIENTS[k]?.icon || ""}${(INGREDIENTS[k]?.name || k)} ${v}${INGREDIENTS[k]?.unit || ""}`)
                      .join("  ·  ")}
                  </div>
                  {pizza.active && !ok && (
                    <div className="text-[10px] text-red-400 mt-1">⚠️ Zutaten nicht verfügbar!</div>
                  )}
                </div>
                <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                  <div className="flex items-center gap-1">
                    <input
                      type="number" value={pizza.price} step="0.5" min="1"
                      onChange={e => onPrice(pizza.id, parseFloat(e.target.value) || 0)}
                      className="bg-stone-700 text-white text-sm font-bold text-right w-14 px-2 py-1 rounded-lg border border-stone-600"
                    />
                    <span className="text-xs text-stone-500">€</span>
                  </div>
                  <button
                    onClick={() => onToggle(pizza.id)}
                    className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${
                      pizza.active ? "bg-green-900 text-green-300" : "bg-stone-700 text-stone-400"
                    }`}
                  >
                    {pizza.active ? "✓ Aktiv" : "Inaktiv"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </Card>

      {addable.length > 0 && (
        <Card>
          <SectionTitle color="text-blue-400">📖 Weitere Rezepte</SectionTitle>
          {addable.map(r => {
            const missing = Object.keys(r.ingredients).filter(k => !(g.ingredients[k] > 0));
            return (
              <div key={r.id} className="flex justify-between items-start py-2.5 border-b border-stone-800 last:border-0">
                <div className="flex-1 min-w-0 mr-3">
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="text-[10px] text-stone-500 mt-0.5">Empf. Preis: {r.suggestedPrice.toFixed(2)} €</div>
                  {missing.length > 0 && (
                    <div className="text-[10px] text-amber-500 mt-0.5">
                      Zuerst kaufen: {missing.map(k => INGREDIENTS[k]?.name).join(", ")}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => onAdd(r)}
                  className="bg-stone-700 hover:bg-amber-700 text-white text-[11px] px-3 py-1.5 rounded-xl font-semibold transition-colors flex-shrink-0"
                >
                  + Hinzufügen
                </button>
              </div>
            );
          })}
        </Card>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: ÖFFNUNGSZEITEN (Hours)
// ═══════════════════════════════════════════════════════════════════════════════

function HoursTab({ g, onUpdate }) {
  const weekHours = Object.values(g.openingHours)
    .filter(o => o.isOpen)
    .reduce((s, o) => s + Math.max(0, o.close - o.open), 0);

  return (
    <div className="space-y-3">
      <Card className="!p-3 flex justify-around text-center">
        <div>
          <div className="text-xl font-bold text-amber-400">
            {Object.values(g.openingHours).filter(o => o.isOpen).length}
          </div>
          <div className="text-[10px] text-stone-500">Öffnungstage</div>
        </div>
        <div>
          <div className="text-xl font-bold text-blue-400">{weekHours}</div>
          <div className="text-[10px] text-stone-500">Stunden/Woche</div>
        </div>
      </Card>

      <div className="space-y-2">
        {DAY_NAMES.map((name, d) => {
          const oh      = g.openingHours[d];
          const isToday = g.day === d;
          return (
            <Card key={d} className={`!p-3 ${isToday ? "border-amber-700" : ""}`}>
              <div className="flex items-center gap-3">
                <Toggle value={oh.isOpen} onChange={v => onUpdate(d, "isOpen", v)} />
                <div className="flex-1">
                  <div className="text-sm font-semibold flex items-center gap-2">
                    {DAY_SHORT[d]} <span className="text-stone-500 font-normal">{name}</span>
                    {isToday && <Chip color="amber">Heute</Chip>}
                  </div>
                </div>
                {oh.isOpen ? (
                  <div className="flex items-center gap-1.5">
                    <select
                      value={oh.open}
                      onChange={e => onUpdate(d, "open", +e.target.value)}
                      className="bg-stone-800 border border-stone-700 rounded-lg px-1.5 py-1 text-xs"
                    >
                      {Array.from({ length: 24 }, (_, i) => i).map(h => (
                        <option key={h} value={h}>{String(h).padStart(2, "0")}:00</option>
                      ))}
                    </select>
                    <span className="text-stone-600 text-xs">–</span>
                    <select
                      value={oh.close}
                      onChange={e => onUpdate(d, "close", +e.target.value)}
                      className="bg-stone-800 border border-stone-700 rounded-lg px-1.5 py-1 text-xs"
                    >
                      {Array.from({ length: 24 }, (_, i) => i).map(h => (
                        <option key={h} value={h}>{String(h).padStart(2, "0")}:00</option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <span className="text-xs text-stone-700">Ruhetag</span>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TAB: STANDORT (Location)
// ═══════════════════════════════════════════════════════════════════════════════

function LocationTab({ g, onMove }) {
  return (
    <div className="space-y-3">
      {/* Current */}
      <Card className="border-amber-800">
        <div className="text-[10px] text-amber-600 font-bold uppercase tracking-wider mb-3">Aktueller Standort</div>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-4xl">{g.location.icon}</span>
          <div>
            <div className="font-bold text-lg">{g.location.name}</div>
            <div className="text-xs text-stone-400">{g.location.desc}</div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            ["Miete",      `${g.location.rent} €/Monat`],
            ["Sitzplätze", g.location.seats > 0 ? `${g.location.seats} Plätze` : "Kein Sitzbereich"],
            ["Take-Away",  g.location.takeaway ? "✅ Verfügbar" : "❌ Nicht möglich"],
            ["Dine-In",    g.location.dineIn   ? "✅ Verfügbar" : "❌ Nicht möglich"],
          ].map(([l, v]) => (
            <div key={l} className="bg-stone-800 rounded-xl p-2.5">
              <div className="text-[10px] text-stone-500 uppercase tracking-wide">{l}</div>
              <div className="text-xs font-semibold mt-0.5">{v}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Other locations */}
      <div className="text-xs font-semibold text-stone-500 uppercase tracking-wide px-1">Andere Standorte</div>
      {LOCATIONS.filter(loc => loc.id !== g.location.id).map(loc => {
        const locked = g.money < loc.unlockMoney;
        return (
          <Card key={loc.id} className={locked ? "opacity-60" : ""}>
            <div className="flex items-start gap-3 mb-3">
              <span className="text-3xl">{loc.icon}</span>
              <div className="flex-1">
                <div className="font-semibold">{loc.name}</div>
                <div className="text-xs text-stone-400 mt-0.5">{loc.desc}</div>
                {locked && (
                  <div className="text-[10px] text-amber-600 mt-1">
                    🔒 Freischaltbar ab {fmt0(loc.unlockMoney)} Gesamtkapital
                  </div>
                )}
              </div>
              <button
                onClick={() => !locked && onMove(loc)}
                disabled={locked}
                className={`text-xs px-3 py-1.5 rounded-xl font-semibold flex-shrink-0 transition-colors ${
                  locked
                    ? "bg-stone-800 text-stone-600"
                    : "bg-stone-700 hover:bg-amber-700 text-white"
                }`}
              >
                Umziehen
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-stone-500">
              <span>🏠 Miete: <strong className="text-stone-300">{loc.rent} €</strong></span>
              <span>👥 Plätze: <strong className="text-stone-300">{loc.seats || "–"}</strong></span>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════

const TABS = [
  { id:"dashboard",    icon:"📊", label:"Übersicht"  },
  { id:"staff",        icon:"👨‍🍳", label:"Personal"   },
  { id:"ingredients",  icon:"🧺", label:"Zutaten"    },
  { id:"menu",         icon:"🍕", label:"Karte"      },
  { id:"hours",        icon:"🕐", label:"Zeiten"     },
  { id:"location",     icon:"📍", label:"Standort"   },
];

export default function PizzeriaTycoon() {
  const [g,     setG]     = useState(makeInitialState);
  const [tab,   setTab]   = useState("dashboard");
  const [speed, setSpeed] = useState(1); // 0=pause 1=normal 2=fast 3=turbo

  // Game loop
  useEffect(() => {
    if (speed === 0 || g.gameOver) return;
    const ms = speed === 3 ? 120 : speed === 2 ? 350 : 900;
    const id = setInterval(() => setG(prev => tick(prev)), ms);
    return () => clearInterval(id);
  }, [speed, g.gameOver]);

  // Action handlers (all wrapped in useCallback for stability)
  const onHire   = useCallback(s  => setG(p => ({ ...p, staff: [...p.staff, { ...s, happiness: 80 }] })), []);
  const onFire   = useCallback(id => setG(p => ({ ...p, staff: p.staff.filter(s => s.id !== id) })), []);
  const onBuy    = useCallback((k, q, c) => setG(p => ({
    ...p, money: p.money - c,
    ingredients: { ...p.ingredients, [k]: (p.ingredients[k] || 0) + q },
  })), []);
  const onToggle = useCallback(id    => setG(p => ({ ...p, menu: p.menu.map(m => m.id === id ? { ...m, active: !m.active } : m) })), []);
  const onAdd    = useCallback(r     => setG(p => ({ ...p, menu: [...p.menu, { ...r, price: r.suggestedPrice, active: true }] })), []);
  const onPrice  = useCallback((id, price) => setG(p => ({ ...p, menu: p.menu.map(m => m.id === id ? { ...m, price } : m) })), []);
  const onUpdate = useCallback((d, f, v)   => setG(p => ({
    ...p, openingHours: { ...p.openingHours, [d]: { ...p.openingHours[d], [f]: v } },
  })), []);
  const onMove   = useCallback(loc => setG(p => ({
    ...p, location: loc,
    notifications: [...p.notifications, { id: Date.now(), type: "info", msg: `📦 Umgezogen nach: ${loc.name}`, at: `W${p.week}` }],
  })), []);

  // ── Game Over Screen ────────────────────────────────────────────────────────
  if (g.gameOver) {
    return (
      <div className="bg-stone-950 text-white min-h-screen flex items-center justify-center p-6">
        <div className="text-center">
          <div className="text-7xl mb-5">😢</div>
          <div className="text-3xl font-bold mb-2">Bankrott!</div>
          <div className="text-stone-400 mb-1">Du konntest die Wochenkosten nicht mehr stemmen.</div>
          <div className="text-stone-500 text-sm mb-6">
            Gesamtumsatz: {fmt(g.totalRevenue)} · {g.totalCustomers} Gäste bedient
          </div>
          <div className="flex flex-col gap-2 items-center">
            <button
              onClick={() => { setG(makeInitialState()); setTab("dashboard"); }}
              className="bg-amber-700 hover:bg-amber-600 text-white px-8 py-3 rounded-2xl font-bold text-base"
            >
              🍕 Neu starten
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Day progress for header ring ────────────────────────────────────────────
  const dayProgress = ((g.hour * 60 + g.minute) / (24 * 60)) * 100;

  return (
    <div className="bg-stone-950 text-stone-100 min-h-screen flex flex-col max-w-md mx-auto relative">

      {/* ── HEADER ─────────────────────────────────────────────────────────────── */}
      <div className="bg-stone-950 border-b border-stone-800 px-4 pt-4 pb-3 sticky top-0 z-40">
        <div className="flex justify-between items-start mb-3">
          {/* Branding + Time */}
          <div>
            <div className="text-base font-bold text-amber-400 tracking-tight">🍕 La Bella Pizzeria</div>
            <div className="text-xs text-stone-500 mt-0.5">
              {DAY_NAMES[g.day]}, Woche {g.week}
              <span className="text-stone-700 mx-1.5">·</span>
              <span className="font-mono font-semibold text-stone-300">
                {String(g.hour).padStart(2, "0")}:{String(g.minute).padStart(2, "0")} Uhr
              </span>
            </div>
            {/* Day progress bar */}
            <div className="mt-1.5 w-32">
              <Bar v={dayProgress} color="bg-stone-700" thin />
            </div>
          </div>

          {/* Money + Speed */}
          <div className="text-right">
            <div className="text-xl font-bold text-green-400 leading-none">{fmt(g.money)}</div>
            <div className="text-[10px] text-stone-600 mb-1.5">Kontostand</div>
            <div className="flex gap-1 justify-end">
              {[[0,"⏸"],[1,"▶"],[2,"⏩"],[3,"⚡"]].map(([s, icon]) => (
                <button key={s} onClick={() => setSpeed(s)}
                  className={`w-7 h-6 rounded-lg text-xs font-bold transition-colors ${
                    speed === s ? "bg-amber-700 text-white" : "bg-stone-800 text-stone-400 hover:bg-stone-700"
                  }`}>
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className={`rounded-xl px-3 py-1.5 text-xs text-center font-medium ${
          g.isOpen
            ? "bg-green-950 text-green-400 border border-green-900"
            : "bg-stone-900 text-stone-600 border border-stone-800"
        }`}>
          {g.isOpen
            ? `🟢 Offen · ${g.todayCustomers} Gäste · ${fmt(g.todayRevenue)} Umsatz · ${g.activeOrders.length} Bestellungen`
            : `🔴 Geschlossen · ${g.openingHours[g.day].isOpen ? `Öffnet ${g.openingHours[g.day].open}:00 Uhr` : "Heute Ruhetag"}`
          }
        </div>
      </div>

      {/* ── TAB NAV ────────────────────────────────────────────────────────────── */}
      <div className="bg-stone-950 border-b border-stone-800 flex overflow-x-auto sticky top-[108px] z-30 flex-shrink-0">
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex-shrink-0 flex flex-col items-center px-3.5 py-2.5 text-[10px] border-b-2 gap-0.5 transition-colors ${
              tab === t.id
                ? "border-amber-500 text-amber-400"
                : "border-transparent text-stone-600 hover:text-stone-400"
            }`}>
            <span className="text-base leading-none">{t.icon}</span>
            <span className="font-semibold">{t.label}</span>
          </button>
        ))}
      </div>

      {/* ── CONTENT ────────────────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto p-4 pb-10">
        {tab === "dashboard"   && <Dashboard      g={g} />}
        {tab === "staff"       && <StaffTab       g={g} onHire={onHire} onFire={onFire} />}
        {tab === "ingredients" && <IngredientsTab  g={g} onBuy={onBuy} />}
        {tab === "menu"        && <MenuTab         g={g} onToggle={onToggle} onAdd={onAdd} onPrice={onPrice} />}
        {tab === "hours"       && <HoursTab        g={g} onUpdate={onUpdate} />}
        {tab === "location"    && <LocationTab     g={g} onMove={onMove} />}
      </div>
    </div>
  );
}
