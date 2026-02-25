import AdminForm from "@/components/AdminForm";
import { LayoutDashboard, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Admin Panel — EventPro",
};

export default function AdminPage() {
  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center gap-2 mb-1">
          <LayoutDashboard className="w-5 h-5 text-brand-600" />
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">
            Admin
          </span>
        </div>
        <h1
          className="text-3xl sm:text-4xl font-bold text-[#1a1814]"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Panel Manajemen Event
        </h1>
        <div className="flex items-start gap-2 mt-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 max-w-xl">
          <ShieldCheck className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-amber-700">
            Data disimpan di <strong>localStorage</strong> browser Anda. 
            Untuk produksi, sambungkan ke database seperti Supabase, PlanetScale, atau MongoDB.
          </p>
        </div>
      </div>

      <AdminForm />
    </div>
  );
}