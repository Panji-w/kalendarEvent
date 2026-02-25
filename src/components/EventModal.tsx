"use client";

import { CalendarEvent, CATEGORY_CONFIG } from "@/types";
import { X, MapPin, Clock, Users, Link as LinkIcon, User, Calendar } from "lucide-react";
import { MONTH_NAMES } from "@/lib/events";

interface Props {
  events: CalendarEvent[];
  dateStr: string;
  onClose: () => void;
  onViewDetail?: (event: CalendarEvent) => void;
}

export default function EventModal({ events, dateStr, onClose, onViewDetail }: Props) {
  if (!events.length) return null;

  const d = new Date(dateStr);
  const dateLabel = `${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#e5e3de] px-5 py-4 flex items-center justify-between rounded-t-2xl z-10">
          <div>
            <p className="text-xs text-[#6b6860] font-medium">
              {events.length} Event pada
            </p>
            <h3
              className="text-lg font-bold text-[#1a1814]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {dateLabel}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#f0ede8] hover:bg-[#e5e3de] flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-[#6b6860]" />
          </button>
        </div>

        {/* Events list */}
        <div className="p-5 space-y-4">
          {events.map((event) => {
            const cfg = CATEGORY_CONFIG[event.category];
            return (
              <div key={event.id} className="border border-[#e5e3de] rounded-xl overflow-hidden">
                {/* Color bar */}
                <div className={`h-1.5 ${cfg.bg}`} />

                <div className="p-4">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1">
                      <span className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full mb-2 ${cfg.light}`}>
                        {cfg.label}
                      </span>
                      <h4 className="font-semibold text-[#1a1814] leading-snug">
                        {event.title}
                      </h4>
                    </div>
                  </div>

                  {event.description && (
                    <p className="text-sm text-[#6b6860] leading-relaxed mb-3 line-clamp-2">
                      {event.description}
                    </p>
                  )}

                  <div className="space-y-1.5">
                    {event.time && (
                      <div className="flex items-center gap-2 text-xs text-[#6b6860]">
                        <Clock className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{event.time} WIB</span>
                      </div>
                    )}
                    {event.location && (
                      <div className="flex items-center gap-2 text-xs text-[#6b6860]">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{event.location}</span>
                      </div>
                    )}
                    {event.organizer && (
                      <div className="flex items-center gap-2 text-xs text-[#6b6860]">
                        <User className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{event.organizer}</span>
                      </div>
                    )}
                    {event.capacity && (
                      <div className="flex items-center gap-2 text-xs text-[#6b6860]">
                        <Users className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{event.capacity.toLocaleString("id")} peserta</span>
                      </div>
                    )}
                    {event.endDate && event.endDate !== event.date && (
                      <div className="flex items-center gap-2 text-xs text-[#6b6860]">
                        <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>
                          Multi-day s/d{" "}
                          {new Date(event.endDate).toLocaleDateString("id-ID", {
                            day: "numeric", month: "long",
                          })}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 mt-3 pt-3 border-t border-[#f0ede8]">
                    {event.registrationUrl && (
                      <a
                        href={event.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium bg-brand-600 hover:bg-brand-700 text-white py-2 rounded-lg transition-colors"
                      >
                        <LinkIcon className="w-3 h-3" />
                        Daftar Sekarang
                      </a>
                    )}
                    {onViewDetail && (
                      <button
                        onClick={() => onViewDetail(event)}
                        className="flex-1 text-xs font-medium bg-[#f0ede8] hover:bg-[#e5e3de] text-[#1a1814] py-2 rounded-lg transition-colors"
                      >
                        Lihat Detail
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}