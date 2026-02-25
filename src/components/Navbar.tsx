"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, LayoutDashboard, Home, Menu, X } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

const links = [
    { href: "/", label: "Beranda", icon: Home },
    { href: "/calendar", label: "Kalender", icon: Calendar },
    { href: "/admin", label: "Admin", icon: LayoutDashboard },
];

export default function Navbar() {
    const path = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#e5e3de]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-14 h-14 rounded-lg flex items-center justify-center group-hover:bg-brand-700" style={{
                            backgroundImage: `url('/site-logo-1686395812.png')`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            backgroundRepeat: "no-repeat",
                        }}>
                        </div>
                        <div>

                        </div>
                        <div className="flex flex-col -space-y-1">
                            <span
                            className="text-[#1a1814] font-semibold text-lg tracking-tight"
                            style={{ fontFamily: "var(--font-display)" }}
                        >
                            DISKOMINFO
                        </span>
                        <span className="text-brand-600" style={{ fontFamily: "var(--font-display)" }}>BOGORKAB</span>
                        </div>
                        
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {links.map(({ href, label, icon: Icon }) => (
                            <Link
                                key={href}
                                href={href}
                                className={clsx(
                                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                    path === href
                                        ? "bg-brand-50 text-brand-700"
                                        : "text-[#6b6860] hover:text-[#1a1814] hover:bg-[#f0ede8]"
                                )}
                            >
                                <Icon className="w-4 h-4" />
                                {label}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA */}
                    <div className="hidden md:flex items-center gap-3">
                        <Link
                            href="/admin"
                            className="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
                        >
                            + Tambah Event
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden p-2 rounded-lg text-[#6b6860] hover:bg-[#f0ede8]"
                        onClick={() => setOpen(!open)}
                    >
                        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="md:hidden border-t border-[#e5e3de] bg-white">
                    <div className="px-4 py-3 space-y-1">
                        {links.map(({ href, label, icon: Icon }) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setOpen(false)}
                                className={clsx(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                                    path === href
                                        ? "bg-brand-50 text-brand-700"
                                        : "text-[#6b6860]"
                                )}
                            >
                                <Icon className="w-4 h-4" />
                                {label}
                            </Link>
                        ))}
                        <Link
                            href="/admin"
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-center gap-2 bg-brand-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg mt-2"
                        >
                            + Tambah Event
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}