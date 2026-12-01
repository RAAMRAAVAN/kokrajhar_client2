"use client";

import { useEffect, useMemo, useState } from "react";

const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/* ---------- helpers ---------- */
const pad = (n) => String(n).padStart(2, "0");
const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromKey = (k) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d); // local date, avoids timezone shifts
};
const toMin = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

function floorBadge(name) {
  const f = name.toLowerCase();
  if (f.includes("basement")) return "B";
  if (f.includes("ground") || f === "g") return "G";
  const m = f.match(/\d+/);
  if (m) return m[0];
  return name.charAt(0).toUpperCase();
}

function initials(name) {
  return name
    .replace(/^dr\.?\s*/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function slotStatus(slot, isToday, nowMin) {
  if (!isToday) return null;
  if (nowMin >= toMin(slot.end_time)) return "ended";
  if (nowMin >= toMin(slot.start_time)) return "live";
  return "upcoming";
}

/* ---------- small icons ---------- */
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const DoorIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17" />
    <path d="M3 21h18" />
    <circle cx="13" cy="12" r=".8" fill="currentColor" />
  </svg>
);
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

function StatusBadge({ status }) {
  if (status === "live") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
        </span>
        Available now
      </span>
    );
  }
  if (status === "upcoming") {
    return <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">Upcoming</span>;
  }
  if (status === "ended") {
    return <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">Ended</span>;
  }
  return null;
}

/* ---------- main component ---------- */
export default function OpdBoard({ data }) {
  const [now, setNow] = useState(null);
  const [dateKey, setDateKey] = useState(null);
  const [query, setQuery] = useState("");
  const [floorFilter, setFloorFilter] = useState("all");

  // set date on the client only (avoids server/browser timezone mismatch)
  useEffect(() => {
    const n = new Date();
    setNow(n);
    setDateKey(toKey(n));
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const todayKey = now ? toKey(now) : null;
  const selected = dateKey ? fromKey(dateKey) : null;
  const dow = selected ? selected.getDay() : null;
  const isToday = dateKey && dateKey === todayKey;
  const nowMin = now ? now.getHours() * 60 + now.getMinutes() : 0;

  const weekDays = useMemo(() => {
    if (!todayKey) return [];
    const base = fromKey(todayKey);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      return d;
    });
  }, [todayKey]);

  const { floorsView, unavailable, totalAvailable } = useMemo(() => {
    if (dow === null) return { floorsView: [], unavailable: [], totalAvailable: 0 };

    const q = query.toLowerCase().trim();
    const matches = (d) =>
      !q || `${d.name} ${d.department ?? ""} ${d.designation ?? ""}`.toLowerCase().includes(q);

    const floorsView = [];
    const unav = new Map();
    const availableIds = new Set();

    for (const f of data.floors) {
      if (floorFilter !== "all" && f.floor !== floorFilter) continue;
      const items = [];

      for (const d of f.doctors) {
        if (!matches(d)) continue;
        const slots = d.slots
          .filter((s) => s.day_numbers.includes(dow))
          .sort((a, b) => toMin(a.start_time) - toMin(b.start_time));

        if (slots.length) {
          items.push({ doctor: d, slots });
          availableIds.add(d.id);
        } else {
          const entry = unav.get(d.id) || { doctor: d, where: [] };
          d.slots.forEach((s) => entry.where.push({ floor: f.floor, ...s }));
          unav.set(d.id, entry);
        }
      }
      if (items.length) floorsView.push({ floor: f.floor, items });
    }

    const unavailable = [...unav.values()].filter((u) => !availableIds.has(u.doctor.id));
    return { floorsView, unavailable, totalAvailable: availableIds.size };
  }, [data.floors, dow, query, floorFilter]);

  if (!dateKey) {
    return (
      <main className="mx-auto max-w-6xl p-6">
        <div className="h-48 animate-pulse rounded-3xl bg-slate-200" />
      </main>
    );
  }

  const prettyDate = `${DAY_LONG[dow]}, ${selected.getDate()} ${MONTH_SHORT[selected.getMonth()]} ${selected.getFullYear()}`;

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* ---------- HERO ---------- */}
      <header className="bg-gradient-to-br from-red-600 via-red-700 to-slate-900 text-white">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-200">
            Outpatient Department
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Doctor OPD Schedule</h1>
          <p className="mt-2 max-w-xl text-sm text-red-100">
            Choose a date to see which doctors are available, the floor and room to go to, and the timings.
          </p>

          {/* date strip */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {weekDays.map((d, i) => {
              const key = toKey(d);
              const active = key === dateKey;
              return (
                <button
                  key={key}
                  onClick={() => setDateKey(key)}
                  className={`flex w-16 flex-col items-center rounded-2xl px-2 py-2.5 transition ${
                    active
                      ? "bg-white text-red-700 shadow-lg shadow-red-900/30"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <span className="text-[11px] font-medium uppercase tracking-wide opacity-80">
                    {i === 0 ? "Today" : DAY_SHORT[d.getDay()]}
                  </span>
                  <span className="text-xl font-bold leading-tight">{d.getDate()}</span>
                  <span className="text-[11px] opacity-70">{MONTH_SHORT[d.getMonth()]}</span>
                </button>
              );
            })}

            <label className="ml-1 flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2.5 text-sm hover:bg-white/20">
              <span className="text-red-100">Other date</span>
              <input
                type="date"
                value={dateKey}
                min={todayKey}
                onChange={(e) => e.target.value && setDateKey(e.target.value)}
                className="rounded-lg bg-white px-2 py-1 text-slate-800 outline-none"
              />
            </label>
          </div>
        </div>
      </header>

      <main className="mx-auto -mt-14 max-w-6xl px-4 sm:px-6">
        {/* ---------- CONTROLS ---------- */}
        <div className="rounded-2xl bg-white p-4 shadow-xl shadow-slate-900/5 ring-1 ring-slate-100">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg font-semibold text-slate-900">{prettyDate}</p>
              <p className="text-sm text-slate-500">
                <span className="font-semibold text-red-600">{totalAvailable}</span>{" "}
                doctor{totalAvailable === 1 ? "" : "s"} available
                {isToday && <span className="ml-2 rounded-full bg-red-50 px-2 py-0.5 text-xs text-red-600">Today</span>}
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <SearchIcon />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctor or department"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100"
              />
            </div>
          </div>

          {/* floor chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {["all", ...data.floors.map((f) => f.floor)].map((f) => (
              <button
                key={f}
                onClick={() => setFloorFilter(f)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  floorFilter === f
                    ? "bg-red-600 text-white shadow"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f === "all" ? "All floors" : f}
              </button>
            ))}
          </div>
        </div>

        {/* ---------- FLOORS ---------- */}
        {floorsView.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-lg font-semibold text-slate-700">No doctors available on {DAY_LONG[dow]}</p>
            <p className="mt-1 text-sm text-slate-500">Try another date or clear the search.</p>
          </div>
        )}

        {floorsView.map(({ floor, items }) => (
          <section key={floor} className="mt-10">
            <div className="mb-4 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-red-700 text-2xl font-bold text-white shadow-lg shadow-red-500/30">
                { floor }
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">{floor}</h2>
                <p className="text-sm text-slate-500">
                  {items.length} doctor{items.length > 1 ? "s" : ""} available
                </p>
              </div>
              <div className="ml-2 hidden h-px flex-1 bg-gradient-to-r from-slate-300 to-transparent sm:block" />
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map(({ doctor, slots }) => (
                <article
                  key={`${floor}-${doctor.id}`}
                  className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-slate-900/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-100 to-red-200 text-base font-bold text-red-700">
                      {initials(doctor.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-slate-900">{doctor.name}</h3>
                      <p className="truncate text-xs text-slate-500">
                        {[doctor.designation, doctor.department].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {slots.map((slot, i) => {
                      const status = slotStatus(slot, isToday, nowMin);
                      return (
                        <div
                          key={i}
                          className={`rounded-xl bg-slate-50 p-3 ring-1 ring-slate-100 ${
                            status === "ended" ? "opacity-60" : ""
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-1.5 font-semibold tabular-nums text-slate-800">
                              <span className="text-red-500"><ClockIcon /></span>
                              {slot.time_range}
                            </span>
                            <StatusBadge status={status} />
                          </div>

                          <div className="mt-2.5 flex items-center gap-2">
                            <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">
                              {floor}
                            </span>
                            <span className="flex items-center gap-1.5 rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white">
                              <DoorIcon />
                              Room {slot.room_number || "—"}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        {/* ---------- NOT AVAILABLE ---------- */}
        {unavailable.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-1 text-lg font-bold text-slate-800">Not available on {DAY_LONG[dow]}</h2>
            <p className="mb-4 text-sm text-slate-500">These doctors are not seeing OPD patients on this day.</p>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {unavailable.map(({ doctor, where }) => (
                <div key={doctor.id} className="rounded-xl bg-white p-4 ring-1 ring-slate-100">
                  <p className="font-medium text-slate-700">{doctor.name}</p>
                  <p className="mb-2 text-xs text-slate-400">{doctor.department}</p>
                  {where.slice(0, 2).map((w, i) => (
                    <p key={i} className="text-xs text-slate-500">
                      <span className="font-medium text-slate-600">{w.days.join(", ")}</span>
                      {" · "}{w.floor}{" · Room "}{w.room_number || "—"}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}