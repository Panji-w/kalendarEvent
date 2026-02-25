import Link from "next/link";
import { Calendar, Github, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1a1814] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-white" />
              </div>
              <span
                className="font-semibold text-lg"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Event<span className="text-brand-400">Pro</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Platform manajemen dan eksplorasi event profesional terbaik di Indonesia. 
              Temukan, jadwalkan, dan kelola event Anda dengan mudah.
            </p>
            <div className="flex gap-3 mt-5">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-brand-600 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Beranda" },
                { href: "/calendar", label: "Kalender" },
                { href: "/admin", label: "Admin Panel" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Kategori Event
            </h4>
            <ul className="space-y-2">
              {["Conference","Workshop","Webinar","Meetup","Festival","Corporate"].map((cat) => (
                <li key={cat}>
                  <span className="text-sm text-gray-400">{cat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">
            © 2025 EventPro. Dibuat dengan ❤️ di Indonesia.
          </p>
          <p className="text-xs text-gray-500">
            Powered by Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}