"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";
import { CalendarEvent, CATEGORY_CONFIG } from "@/types";
import { getEvents, getEventsForDate, MONTH_NAMES } from "@/lib/events";
import EventModal from "./EventModal";

const DAY_HEADERS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

function formatDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export default function CalendarGrid() {
  const today = new Date();
  const [year, setYear] = useState(2025);
  const [month, setMonth] = useState(0); // 0-indexed
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selected, setSelected] = useState<{ dateStr: string; events: CalendarEvent[] } | null>(null);
  const [filterCat, setFilterCat] = useState<string>("all");

  useEffect(() => {
    setEvents(getEvents());
  }, []);

  // Listen for storage changes (admin edits)
  useEffect(() => {
    const handler = () => setEvents(getEvents());
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
  };

  // Build calendar grid
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

  const filteredEvents = filterCat === "all"
    ? events
    : events.filter((e) => e.category === filterCat);

  const handleCellClick = (day: number) => {
    const dateStr = formatDate(year, month, day);
    const dayEvents = getEventsForDate(filteredEvents, dateStr);
    if (dayEvents.length > 0) {
      setSelected({ dateStr, events: dayEvents });
    }
  };

  const isToday = (day: number) =>
    today.getFullYear() === year &&
    today.getMonth() === month &&
    today.getDate() === day;

  const categories = Object.entries(CATEGORY_CONFIG);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilterCat("all")}
          className={clsx(
            "px-3 py-1.5 rounded-full text-xs font-medium transition-all",
            filterCat === "all"
              ? "bg-brand-600 text-white"
              : "bg-white border border-[#e5e3de] text-[#6b6860] hover:border-brand-300"
          )}
        >
          Semua
        </button>
        {categories.map(([cat, cfg]) => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={clsx(
              "px-3 py-1.5 rounded-full text-xs font-medium transition-all",
              filterCat === cat
                ? `${cfg.bg} text-white`
                : "bg-white border border-[#e5e3de] text-[#6b6860] hover:border-gray-300"
            )}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      {/* Calendar card */}
      <div className="bg-white border border-[#e5e3de] rounded-3xl overflow-hidden shadow-sm">
        {/* Month navigation */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#e5e3de]">
          <button
            onClick={prevMonth}
            className="w-9 h-9 rounded-xl bg-[#f0ede8] hover:bg-[#e5e3de] flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-[#1a1814]" />
          </button>

          <div className="text-center">
            <h2
              className="text-2xl font-bold text-[#1a1814]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {MONTH_NAMES[month]}
            </h2>
            <p className="text-sm text-[#6b6860]">{year}</p>
          </div>

          <button
            onClick={nextMonth}
            className="w-9 h-9 rounded-xl bg-[#f0ede8] hover:bg-[#e5e3de] flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4 text-[#1a1814]" />
          </button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-[#e5e3de]">
          {DAY_HEADERS.map((d, i) => (
            <div
              key={d}
              className={clsx(
                "py-3 text-center text-xs font-semibold uppercase tracking-wider",
                i === 0 ? "text-rose-500" : i === 6 ? "text-brand-600" : "text-[#6b6860]"
              )}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Grid cells */}
        <div className="grid grid-cols-7">
          {Array.from({ length: totalCells }).map((_, idx) => {
            const day = idx - firstDay + 1;
            const isValid = day >= 1 && day <= daysInMonth;
            if (!isValid) {
              return (
                <div
                  key={idx}
                  className="h-24 sm:h-28 border-b border-r border-[#f0ede8] bg-[#fafaf8]"
                />
              );
            }

            const dateStr = formatDate(year, month, day);
            const dayEvents = getEventsForDate(filteredEvents, dateStr);
            const hasEvents = dayEvents.length > 0;
            const todayCell = isToday(day);

            return (
              <div
                key={idx}
                onClick={() => handleCellClick(day)}
                className={clsx(
                  "h-24 sm:h-28 border-b border-r border-[#f0ede8] p-2 relative cal-cell",
                  hasEvents ? "cursor-pointer" : "cursor-default",
                  hasEvents && "hover:bg-brand-50",
                  todayCell && "bg-amber-50"
                )}
              >
                {/* Day number */}
                <div className="flex items-start justify-between">
                  <span
                    className={clsx(
                      "w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium",
                      todayCell
                        ? "bg-amber-400 text-white font-bold"
                        : "text-[#1a1814]"
                    )}
                  >
                    {day}
                  </span>
                  {hasEvents && (
                    <span className="text-[10px] bg-brand-100 text-brand-700 font-bold px-1.5 py-0.5 rounded-full">
                      {dayEvents.length}
                    </span>
                  )}
                </div>

                {/* Event chips (max 2 visible) */}
                <div className="mt-1 space-y-0.5">
                  {dayEvents.slice(0, 2).map((ev) => {
                    const cfg = CATEGORY_CONFIG[ev.category];
                    return (
                      <div
                        key={ev.id}
                        className={`${cfg.bg} text-white text-[10px] font-medium px-1.5 py-0.5 rounded truncate leading-tight`}
                      >
                        {ev.title}
                      </div>
                    );
                  })}
                  {dayEvents.length > 2 && (
                    <p className="text-[10px] text-[#6b6860] pl-1">
                      +{dayEvents.length - 2} lagi
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-4 px-1">
        {categories.map(([cat, cfg]) => (
          <div key={cat} className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-sm ${cfg.bg}`} />
            <span className="text-xs text-[#6b6860]">{cfg.label}</span>
          </div>
        ))}
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-amber-400" />
          <span className="text-xs text-[#6b6860]">Hari ini</span>
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <EventModal
          events={selected.events}
          dateStr={selected.dateStr}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}