"use client";

import { CalendarEvent } from "@/types";

const STORAGE_KEY = "event_calendar_data";

// Seed data
export const SEED_EVENTS: CalendarEvent[] = [
  {
    id: "1",
    title: "Tech Summit Indonesia 2025",
    date: "2025-01-15",
    time: "09:00",
    location: "Jakarta Convention Center",
    description: "Konferensi teknologi terbesar di Indonesia yang menghadirkan 200+ pembicara dari 30 negara. Topik meliputi AI, Web3, dan masa depan digital.",
    category: "conference",
    organizer: "IDTech Community",
    capacity: 5000,
    registrationUrl: "https://example.com",
  },
  {
    id: "2",
    title: "UI/UX Design Workshop",
    date: "2025-01-28",
    time: "13:00",
    location: "Gedung Dikti, Bandung",
    description: "Workshop intensif 1 hari tentang prinsip desain modern, prototyping dengan Figma, dan riset pengguna.",
    category: "workshop",
    organizer: "DesignLab ID",
    capacity: 50,
  },
  {
    id: "3",
    title: "Webinar AI for Business",
    date: "2025-02-05",
    time: "10:00",
    location: "Online (Zoom)",
    description: "Pelajari bagaimana AI mengubah lanskap bisnis modern. Studi kasus nyata dari perusahaan Fortune 500.",
    category: "webinar",
    organizer: "Future Business Institute",
    capacity: 1000,
    registrationUrl: "https://example.com",
  },
  {
    id: "4",
    title: "Jakarta Developer Meetup",
    date: "2025-02-20",
    time: "18:30",
    location: "Kopi Kenangan HQ, Jakarta Selatan",
    description: "Kumpul bareng developer se-Jakarta. Sesi networking, lightning talks, dan demo project.",
    category: "meetup",
    organizer: "JakartaJS",
    capacity: 120,
  },
  {
    id: "5",
    title: "Indonesia Digital Festival",
    date: "2025-03-08",
    endDate: "2025-03-10",
    time: "08:00",
    location: "Bali Nusa Dua Convention Center",
    description: "Festival digital 3 hari dengan pameran startup, konser musik, dan kompetisi hackathon berhadiah 1 miliar rupiah.",
    category: "festival",
    organizer: "Kemenkominfo",
    capacity: 15000,
  },
  {
    id: "6",
    title: "Annual Shareholders Meeting",
    date: "2025-03-25",
    time: "14:00",
    location: "Boardroom Tower 1, SCBD",
    description: "Rapat umum pemegang saham tahunan. Presentasi laporan keuangan 2024 dan rencana ekspansi 2025.",
    category: "corporate",
    organizer: "PT Maju Bersama Tbk",
  },
  {
    id: "7",
    title: "Cloud Native Conference",
    date: "2025-04-12",
    time: "09:00",
    location: "Hotel Mulia, Jakarta",
    description: "Konferensi khusus cloud native technologies: Kubernetes, Docker, microservices, dan DevSecOps.",
    category: "conference",
    organizer: "CNCF Indonesia",
    capacity: 800,
  },
  {
    id: "8",
    title: "Data Science Bootcamp",
    date: "2025-04-22",
    endDate: "2025-04-24",
    time: "09:00",
    location: "Universitas Indonesia, Depok",
    description: "Bootcamp 3 hari intensif: Python, Machine Learning, dan deployment model ke production.",
    category: "workshop",
    organizer: "DataSains Indonesia",
    capacity: 80,
  },
  {
    id: "9",
    title: "Startup Pitch Competition",
    date: "2025-05-15",
    time: "13:00",
    location: "Gedung Smesco, Jakarta Selatan",
    description: "Kompetisi pitch terbesar untuk startup early-stage. Total prize pool Rp 2 miliar.",
    category: "corporate",
    organizer: "Bekraf",
    capacity: 300,
    registrationUrl: "https://example.com",
  },
  {
    id: "10",
    title: "Surabaya Tech Meetup",
    date: "2025-05-29",
    time: "19:00",
    location: "Surabaya Co-working Space",
    description: "Pertemuan bulanan komunitas tech Surabaya. Tema bulan ini: Building for Scale.",
    category: "meetup",
    organizer: "SurabayaDev",
    capacity: 80,
  },
  {
    id: "11",
    title: "Webinar Cybersecurity 101",
    date: "2025-06-10",
    time: "10:00",
    location: "Online",
    description: "Dasar-dasar keamanan siber untuk profesional non-teknis. Panduan praktis mengamankan aset digital perusahaan.",
    category: "webinar",
    organizer: "BSSN",
    capacity: 5000,
  },
  {
    id: "12",
    title: "Mid-Year Tech Expo",
    date: "2025-06-25",
    endDate: "2025-06-27",
    time: "09:00",
    location: "ICE BSD, Tangerang",
    description: "Pameran teknologi setengah tahun dengan 500+ booth dari startup dan perusahaan teknologi.",
    category: "festival",
    organizer: "Reed Exhibitions",
    capacity: 50000,
  },
  {
    id: "13",
    title: "Mobile Dev Summit",
    date: "2025-07-08",
    time: "09:00",
    location: "Yogyakarta Marriott Hotel",
    description: "Summit khusus pengembang mobile: React Native, Flutter, Kotlin Multiplatform.",
    category: "conference",
    organizer: "GDG Yogyakarta",
    capacity: 400,
  },
  {
    id: "14",
    title: "Women in Tech Forum",
    date: "2025-07-22",
    time: "13:00",
    location: "Ritz Carlton Pacific Place, Jakarta",
    description: "Forum empowerment perempuan di industri teknologi. Networking, mentorship, dan panel diskusi.",
    category: "meetup",
    organizer: "INWT Indonesia",
    capacity: 200,
  },
  {
    id: "15",
    title: "National Digital Economy Forum",
    date: "2025-08-14",
    time: "08:00",
    location: "Istana Negara, Jakarta",
    description: "Forum nasional yang membahas roadmap ekonomi digital Indonesia 2025-2030.",
    category: "corporate",
    organizer: "Kemenko Perekonomian",
    capacity: 500,
  },
  {
    id: "16",
    title: "Fintech Innovation Workshop",
    date: "2025-08-28",
    time: "09:00",
    location: "OJK Tower, Jakarta Selatan",
    description: "Workshop regulasi dan inovasi fintech: open banking, QRIS, dan digital lending.",
    category: "workshop",
    organizer: "OJK & Fintech Indonesia",
    capacity: 100,
  },
  {
    id: "17",
    title: "Asia Pacific Developer Conference",
    date: "2025-09-10",
    endDate: "2025-09-12",
    time: "08:00",
    location: "Bali International Convention Centre",
    description: "Konferensi developer regional terbesar di Asia Pasifik. 300+ sesi, 50+ workshop.",
    category: "conference",
    organizer: "Google APAC",
    capacity: 10000,
    registrationUrl: "https://example.com",
  },
  {
    id: "18",
    title: "E-Commerce Masterclass",
    date: "2025-09-25",
    time: "10:00",
    location: "Online (YouTube Live)",
    description: "Masterclass gratis strategi e-commerce 2025: TikTok Shop, Shopee, dan marketplace baru.",
    category: "webinar",
    organizer: "IDCommerce Academy",
    capacity: 50000,
  },
  {
    id: "19",
    title: "Hackathon for Good 2025",
    date: "2025-10-04",
    endDate: "2025-10-05",
    time: "08:00",
    location: "Universitas Gadjah Mada, Yogyakarta",
    description: "Hackathon 48 jam untuk solusi masalah sosial dan lingkungan. Peserta dari 100+ universitas.",
    category: "workshop",
    organizer: "Yayasan Inovasi Sosial",
    capacity: 600,
  },
  {
    id: "20",
    title: "Indonesia Game Developer Festival",
    date: "2025-10-18",
    endDate: "2025-10-19",
    time: "10:00",
    location: "Trans Studio Mall, Bandung",
    description: "Festival game developer lokal dengan pameran, turnamen, dan sesi belajar game development.",
    category: "festival",
    organizer: "Asosiasi Game Indonesia",
    capacity: 8000,
  },
  {
    id: "21",
    title: "Corporate Strategy Summit",
    date: "2025-11-06",
    time: "09:00",
    location: "Grand Hyatt Jakarta",
    description: "Summit eksklusif C-suite untuk merumuskan strategi bisnis 2026.",
    category: "corporate",
    organizer: "McKinsey Indonesia",
    capacity: 150,
  },
  {
    id: "22",
    title: "Year-End Tech Conference",
    date: "2025-11-20",
    time: "09:00",
    location: "Jakarta International Expo",
    description: "Konferensi akhir tahun merangkum tren teknologi 2025 dan memprediksi 2026.",
    category: "conference",
    organizer: "Kompas Gramedia Digital",
    capacity: 2000,
  },
  {
    id: "23",
    title: "AI Art & Creative Workshop",
    date: "2025-12-03",
    time: "14:00",
    location: "Galeri Nasional Indonesia, Jakarta",
    description: "Workshop eksplorasi AI dalam seni: Midjourney, Stable Diffusion, dan AI music generation.",
    category: "workshop",
    organizer: "Komunitas Seni Digital",
    capacity: 60,
  },
  {
    id: "24",
    title: "Year-End Developer Meetup",
    date: "2025-12-18",
    time: "18:00",
    location: "Anomali Coffee, Kemang",
    description: "Kumpul akhir tahun komunitas developer Indonesia. Refleksi, perayaan, dan preview resolusi teknologi 2026.",
    category: "meetup",
    organizer: "Indonesia Developer Community",
    capacity: 200,
  },
];

// ---------- CRUD helpers ----------

export function getEvents(): CalendarEvent[] {
  if (typeof window === "undefined") return SEED_EVENTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_EVENTS));
      return SEED_EVENTS;
    }
    return JSON.parse(raw) as CalendarEvent[];
  } catch {
    return SEED_EVENTS;
  }
}

export function saveEvents(events: CalendarEvent[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

export function addEvent(event: Omit<CalendarEvent, "id">): CalendarEvent {
  const events = getEvents();
  const newEvent: CalendarEvent = {
    ...event,
    id: Date.now().toString(),
  };
  saveEvents([...events, newEvent]);
  return newEvent;
}

export function updateEvent(updated: CalendarEvent): void {
  const events = getEvents();
  saveEvents(events.map((e) => (e.id === updated.id ? updated : e)));
}

export function deleteEvent(id: string): void {
  const events = getEvents();
  saveEvents(events.filter((e) => e.id !== id));
}

// ---------- Stat helpers ----------

export function getEventsForMonth(
  events: CalendarEvent[],
  year: number,
  month: number // 0-indexed
): CalendarEvent[] {
  return events.filter((e) => {
    const d = new Date(e.date);
    return d.getFullYear() === year && d.getMonth() === month;
  });
}

export function getEventsForDate(
  events: CalendarEvent[],
  dateStr: string
): CalendarEvent[] {
  return events.filter((e) => e.date === dateStr);
}

export const MONTH_NAMES = [
  "Januari","Februari","Maret","April","Mei","Juni",
  "Juli","Agustus","September","Oktober","November","Desember",
];