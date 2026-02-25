import CalendarGrid from "@/components/CalendarGrid";
import { Calendar } from "lucide-react";

export const metadata = {
  title: "Kalender Event — EventPro",
};

export default function CalendarPage() {
  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Calendar className="w-5 h-5 text-brand-600" />
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
            Kalender
          </span>
        </div>
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#1a1814]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Kalender Event 2025
        </h1>
        <p className="text-[#6b6860] mt-2">
          Klik tanggal yang memiliki event untuk melihat detail. Gunakan filter kategori di atas untuk menyaring tampilan.
        </p>
      </div>

      <CalendarGrid />
    </div>
  );
}