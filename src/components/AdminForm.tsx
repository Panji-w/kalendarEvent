"use client";

import { useState, useEffect } from "react";
import {
  Plus, Pencil, Trash2, Save, X, AlertTriangle,
  Calendar, ChevronDown,
} from "lucide-react";
import {
  getEvents, addEvent, updateEvent, deleteEvent,
  MONTH_NAMES,
} from "@/lib/events";
import { CalendarEvent, CATEGORY_CONFIG, EventCategory } from "@/types";
import clsx from "clsx";

const EMPTY: Omit<CalendarEvent, "id"> = {
  title: "",
  date: "",
  endDate: "",
  time: "",
  location: "",
  description: "",
  category: "conference",
  organizer: "",
  capacity: undefined,
  registrationUrl: "",
};

export default function AdminForm() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [form, setForm] = useState<Omit<CalendarEvent, "id">>(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [filterMonth, setFilterMonth] = useState<number | "all">("all");

  const refresh = () => setEvents(getEvents());

  useEffect(() => {
    refresh();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.date || !form.category) return;

    if (editing) {
      updateEvent({ ...form, id: editing });
      setSuccessMsg("Event berhasil diperbarui!");
    } else {
      addEvent(form);
      setSuccessMsg("Event berhasil ditambahkan!");
    }

    refresh();
    resetForm();
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleEdit = (ev: CalendarEvent) => {
    const { id, ...rest } = ev;
    setForm({ ...EMPTY, ...rest });
    setEditing(id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: string) => {
    deleteEvent(id);
    setDeleteConfirm(null);
    refresh();
    setSuccessMsg("Event berhasil dihapus.");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const resetForm = () => {
    setForm(EMPTY);
    setEditing(null);
    setShowForm(false);
  };

  const filteredEvents = filterMonth === "all"
    ? events
    : events.filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === filterMonth;
      });

  const grouped = MONTH_NAMES.reduce<Record<number, CalendarEvent[]>>((acc, _, i) => {
    const monthEvs = filteredEvents.filter((e) => new Date(e.date).getMonth() === i);
    if (monthEvs.length > 0) acc[i] = monthEvs;
    return acc;
  }, {});

  return (
    <div className="max-w-4xl mx-auto">
      {/* Success toast */}
      {successMsg && (
        <div className="fixed top-20 right-4 z-50 bg-emerald-600 text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg animate-scale-in flex items-center gap-2">
          <span>✓</span> {successMsg}
        </div>
      )}

      {/* Toggle Form Button */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-medium px-5 py-3 rounded-xl transition-colors mb-6"
        >
          <Plus className="w-4 h-4" />
          Tambah Event Baru
        </button>
      )}

      {/* Form Panel */}
      {showForm && (
        <div className="bg-white border border-[#e5e3de] rounded-2xl p-6 mb-8 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2
              className="text-xl font-bold text-[#1a1814]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {editing ? "Edit Event" : "Tambah Event Baru"}
            </h2>
            <button
              onClick={resetForm}
              className="w-8 h-8 rounded-lg bg-[#f0ede8] hover:bg-[#e5e3de] flex items-center justify-center"
            >
              <X className="w-4 h-4 text-[#6b6860]" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Title */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#1a1814] mb-1">
                  Judul Event <span className="text-rose-500">*</span>
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Contoh: Tech Summit Indonesia 2025"
                  className="w-full border border-[#e5e3de] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-[#1a1814] mb-1">
                  Tanggal Mulai <span className="text-rose-500">*</span>
                </label>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full border border-[#e5e3de] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>

              {/* End Date */}
              <div>
                <label className="block text-sm font-medium text-[#1a1814] mb-1">
                  Tanggal Selesai (opsional)
                </label>
                <input
                  type="date"
                  value={form.endDate ?? ""}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  className="w-full border border-[#e5e3de] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>

              {/* Time */}
              <div>
                <label className="block text-sm font-medium text-[#1a1814] mb-1">Jam</label>
                <input
                  type="time"
                  value={form.time ?? ""}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full border border-[#e5e3de] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-[#1a1814] mb-1">
                  Kategori <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <select
                    required
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as EventCategory })}
                    className="w-full border border-[#e5e3de] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all appearance-none"
                  >
                    {Object.entries(CATEGORY_CONFIG).map(([val, cfg]) => (
                      <option key={val} value={val}>{cfg.label}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b6860] pointer-events-none" />
                </div>
              </div>

              {/* Location */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#1a1814] mb-1">Lokasi</label>
                <input
                  value={form.location ?? ""}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Contoh: Jakarta Convention Center"
                  className="w-full border border-[#e5e3de] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>

              {/* Organizer */}
              <div>
                <label className="block text-sm font-medium text-[#1a1814] mb-1">Penyelenggara</label>
                <input
                  value={form.organizer ?? ""}
                  onChange={(e) => setForm({ ...form, organizer: e.target.value })}
                  placeholder="Nama organisasi/komunitas"
                  className="w-full border border-[#e5e3de] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>

              {/* Capacity */}
              <div>
                <label className="block text-sm font-medium text-[#1a1814] mb-1">Kapasitas</label>
                <input
                  type="number"
                  value={form.capacity ?? ""}
                  onChange={(e) =>
                    setForm({ ...form, capacity: e.target.value ? parseInt(e.target.value) : undefined })
                  }
                  placeholder="Jumlah peserta"
                  className="w-full border border-[#e5e3de] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>

              {/* Registration URL */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#1a1814] mb-1">Link Pendaftaran</label>
                <input
                  type="url"
                  value={form.registrationUrl ?? ""}
                  onChange={(e) => setForm({ ...form, registrationUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full border border-[#e5e3de] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all"
                />
              </div>

              {/* Description */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-[#1a1814] mb-1">Deskripsi</label>
                <textarea
                  rows={3}
                  value={form.description ?? ""}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Deskripsikan event secara singkat..."
                  className="w-full border border-[#e5e3de] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 transition-all resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-medium px-5 py-2.5 rounded-xl transition-colors"
              >
                <Save className="w-4 h-4" />
                {editing ? "Perbarui Event" : "Simpan Event"}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="flex items-center gap-2 bg-[#f0ede8] hover:bg-[#e5e3de] text-[#1a1814] font-medium px-5 py-2.5 rounded-xl transition-colors"
              >
                Batal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-5">
        <span className="text-sm font-medium text-[#6b6860]">Filter:</span>
        <button
          onClick={() => setFilterMonth("all")}
          className={clsx(
            "px-3 py-1 rounded-full text-xs font-medium transition-colors",
            filterMonth === "all" ? "bg-brand-600 text-white" : "bg-white border border-[#e5e3de] text-[#6b6860]"
          )}
        >
          Semua
        </button>
        {MONTH_NAMES.map((m, i) => (
          <button
            key={m}
            onClick={() => setFilterMonth(i)}
            className={clsx(
              "px-3 py-1 rounded-full text-xs font-medium transition-colors",
              filterMonth === i ? "bg-brand-600 text-white" : "bg-white border border-[#e5e3de] text-[#6b6860]"
            )}
          >
            {m.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* Event Table */}
      <div className="space-y-6">
        {Object.entries(grouped).map(([mi, monthEvs]) => (
          <div key={mi}>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-[#6b6860] uppercase tracking-wider mb-3">
              <Calendar className="w-4 h-4" />
              {MONTH_NAMES[Number(mi)]} 2025
              <span className="bg-brand-100 text-brand-700 text-xs font-bold px-2 py-0.5 rounded-full">
                {monthEvs.length}
              </span>
            </h3>
            <div className="space-y-2">
              {monthEvs.map((ev) => {
                const cfg = CATEGORY_CONFIG[ev.category];
                const d = new Date(ev.date);
                return (
                  <div
                    key={ev.id}
                    className="bg-white border border-[#e5e3de] rounded-xl px-4 py-3 flex items-center gap-4 hover:border-brand-200 transition-colors"
                  >
                    {/* Color indicator */}
                    <div className={`w-1 self-stretch rounded-full ${cfg.bg} flex-shrink-0`} />

                    {/* Date */}
                    <div className="text-center w-10 flex-shrink-0">
                      <p className="text-lg font-bold text-[#1a1814] leading-none">{d.getDate()}</p>
                      <p className="text-[10px] text-[#6b6860]">{MONTH_NAMES[d.getMonth()].slice(0, 3)}</p>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <h4 className="font-semibold text-[#1a1814] text-sm truncate">{ev.title}</h4>
                        <span className={`hidden sm:inline-block text-[10px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${cfg.light}`}>
                          {cfg.label}
                        </span>
                      </div>
                      {ev.location && (
                        <p className="text-xs text-[#6b6860] truncate">{ev.location}</p>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleEdit(ev)}
                        className="w-8 h-8 rounded-lg bg-[#f0ede8] hover:bg-brand-100 hover:text-brand-700 flex items-center justify-center transition-colors"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteConfirm(ev.id)}
                        className="w-8 h-8 rounded-lg bg-[#f0ede8] hover:bg-rose-100 hover:text-rose-600 flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {filteredEvents.length === 0 && (
          <div className="text-center py-16 text-[#6b6860]">
            <Calendar className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="font-medium">Belum ada event</p>
          </div>
        )}
      </div>

      {/* Delete Confirm Dialog */}
      {deleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setDeleteConfirm(null)}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)} />
          <div className="relative bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-scale-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1a1814]">Hapus Event?</h3>
                <p className="text-sm text-[#6b6860]">Tindakan ini tidak dapat dibatalkan.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-medium py-2.5 rounded-xl transition-colors"
              >
                Ya, Hapus
              </button>
              <button
                onClick={() => setDeleteConfirm(null)}
                className="flex-1 bg-[#f0ede8] text-[#1a1814] font-medium py-2.5 rounded-xl transition-colors"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}