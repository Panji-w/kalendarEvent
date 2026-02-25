"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar, TrendingUp, Users, MapPin, ChevronRight,
  Sparkles, BarChart3, ArrowRight,
} from "lucide-react";
import { getEvents, MONTH_NAMES, getEventsForMonth } from "@/lib/events";
import { CalendarEvent, CATEGORY_CONFIG } from "@/types";

export default function HomePage() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  useEffect(() => {
    setEvents(getEvents());
  }, []);

  const year = 2025;
  const totalEvents = events.length;
  const totalLocations = new Set(events.map((e) => e.location).filter(Boolean)).size;
  const totalCapacity = events.reduce((s, e) => s + (e.capacity ?? 0), 0);

  const categoryCount = Object.keys(CATEGORY_CONFIG).map((cat) => ({
    cat,
    count: events.filter((e) => e.category === cat).length,
    ...CATEGORY_CONFIG[cat as keyof typeof CATEGORY_CONFIG],
  })).filter((c) => c.count > 0);

  const monthlyData = MONTH_NAMES.map((name, i) => ({
    name,
    short: name.slice(0, 3),
    events: getEventsForMonth(events, year, i),
    count: getEventsForMonth(events, year, i).length,
  }));

  const upcomingEvents = [...events]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 6);

  return (
    <div className="overflow-x-hidden">

      {/* ── HERO ── */}
      <section
        className="relative min-h-[85vh] flex items-center overflow-hidden"
        style={{
          backgroundImage: `url('/DISKOMINFO-FOTO-2-1-scaled.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#050f1a]/85" />

        {/* Color orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-900 rounded-full blur-[140px] opacity-40 translate-x-1/3 -translate-y-1/4" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-800 rounded-full blur-[120px] opacity-30 -translate-x-1/4 translate-y-1/4" />
        </div>

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 animate-fade-in">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-xs font-medium text-white/90">
                Platform Event Terlengkap 2025
              </span>
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 animate-fade-up"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Kelola &amp; Temukan{" "}
              <span className="text-brand-300">Event</span>{" "}
              Terbaik Indonesia
            </h1>

            <p
              className="text-lg text-white/65 leading-relaxed mb-8 max-w-xl animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              Jadwalkan, kelola, dan jelajahi ratusan event profesional di seluruh Indonesia
              — dari konferensi internasional hingga meetup lokal.
            </p>

            <div
              className="flex flex-wrap gap-3 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              <Link
                href="/calendar"
                className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white font-medium px-6 py-3 rounded-xl transition-all hover:shadow-lg active:scale-95"
              >
                <Calendar className="w-4 h-4" />
                Lihat Kalender
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-medium px-6 py-3 rounded-xl transition-all backdrop-blur-sm active:scale-95"
              >
                Tambah Event
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quick stats strip */}
            <div
              className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10 animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              {[
                { label: "Total Event", value: totalEvents, icon: Calendar },
                { label: "Lokasi Unik", value: totalLocations, icon: MapPin },
                { label: "Total Kapasitas", value: `${(totalCapacity / 1000).toFixed(0)}K+`, icon: Users },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-4 h-4 text-brand-300" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white">{value}</p>
                    <p className="text-xs text-white/50">{label}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── ANNUAL STATS ── */}
      <section className="bg-white border-y border-[#e5e3de] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <BarChart3 className="w-5 h-5 text-brand-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                  Statistik Tahunan
                </span>
              </div>
              <h2
                className="text-3xl font-bold text-[#1a1814]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Rekap Event {year}
              </h2>
            </div>
          </div>

          {/* Category breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
            {categoryCount.map(({ cat, count, label, light }) => (
              <div
                key={cat}
                className="bg-[#f8f7f4] rounded-2xl p-4 text-center border border-[#e5e3de] hover:border-brand-200 transition-colors"
              >
                <p className="text-3xl font-bold text-[#1a1814] mb-1">{count}</p>
                <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${light}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Monthly bar chart */}
          <div>
            <h3 className="text-sm font-semibold text-[#6b6860] uppercase tracking-wider mb-4">
              Distribusi Per Bulan
            </h3>
            <div className="grid grid-cols-12 gap-1.5 items-end h-32">
              {monthlyData.map(({ short, count }) => {
                const maxCount = Math.max(...monthlyData.map((m) => m.count), 1);
                const pct = (count / maxCount) * 100;
                return (
                  <div key={short} className="flex flex-col items-center gap-1">
                    <span className="text-xs font-medium text-[#1a1814]">
                      {count > 0 ? count : ""}
                    </span>
                    <div className="w-full bg-[#f0ede8] rounded-t-lg overflow-hidden" style={{ height: "80px" }}>
                      <div
                        className="w-full bg-brand-500 rounded-t-lg transition-all duration-700 hover:bg-brand-600"
                        style={{ height: `${pct}%`, marginTop: `${100 - pct}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-[#6b6860]">{short}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── MONTHLY BREAKDOWN ── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-5 h-5 text-accent" />
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  Per Bulan
                </span>
              </div>
              <h2
                className="text-3xl font-bold text-[#1a1814]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Rekap Bulanan
              </h2>
            </div>
            <Link
              href="/calendar"
              className="hidden sm:flex items-center gap-1 text-sm text-brand-600 font-medium hover:text-brand-700"
            >
              Lihat semua <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {monthlyData.map(({ name, events: monthEvents, count }) => (
              <div
                key={name}
                className="bg-white border border-[#e5e3de] rounded-2xl p-5 hover:border-brand-300 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-[#1a1814]">{name}</h3>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded-full ${
                      count > 0 ? "bg-brand-100 text-brand-700" : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    {count} event
                  </span>
                </div>

                {count === 0 ? (
                  <p className="text-xs text-[#6b6860]">Belum ada event</p>
                ) : (
                  <ul className="space-y-1.5">
                    {monthEvents.slice(0, 3).map((e) => {
                      const cfg = CATEGORY_CONFIG[e.category];
                      return (
                        <li key={e.id} className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${cfg.bg}`} />
                          <span className="text-xs text-[#6b6860] truncate">{e.title}</span>
                        </li>
                      );
                    })}
                    {count > 3 && (
                      <li className="text-xs text-brand-600 font-medium">
                        +{count - 3} lainnya
                      </li>
                    )}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING EVENTS ── */}
      <section className="bg-white border-t border-[#e5e3de] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-5 h-5 text-brand-600" />
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                  Mendatang
                </span>
              </div>
              <h2
                className="text-3xl font-bold text-[#1a1814]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Event Terdekat
              </h2>
            </div>
            <Link
              href="/calendar"
              className="hidden sm:flex items-center gap-1 text-sm text-brand-600 font-medium hover:text-brand-700"
            >
              Lihat kalender <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {upcomingEvents.map((e) => {
              const cfg = CATEGORY_CONFIG[e.category];
              const d = new Date(e.date);
              return (
                <div
                  key={e.id}
                  className="border border-[#e5e3de] rounded-2xl p-5 hover:border-brand-300 hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${cfg.light}`}>
                      {cfg.label}
                    </span>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-[#1a1814]">{d.getDate()}</p>
                      <p className="text-xs text-[#6b6860]">{MONTH_NAMES[d.getMonth()].slice(0, 3)}</p>
                    </div>
                  </div>
                  <h4 className="font-semibold text-[#1a1814] mb-1 line-clamp-1">{e.title}</h4>
                  {e.location && (
                    <p className="flex items-center gap-1 text-xs text-[#6b6860]">
                      <MapPin className="w-3 h-3" />
                      {e.location}
                    </p>
                  )}
                  {e.description && (
                    <p className="text-xs text-[#6b6860] mt-2 line-clamp-2">{e.description}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}