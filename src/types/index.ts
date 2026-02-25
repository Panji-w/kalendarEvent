export type EventCategory =
  | "conference"
  | "workshop"
  | "webinar"
  | "meetup"
  | "festival"
  | "corporate"
  | "other";

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;           // ISO string: "2025-01-15"
  endDate?: string;       // optional end date for multi-day
  time?: string;          // "09:00"
  location?: string;
  description?: string;
  category: EventCategory;
  organizer?: string;
  capacity?: number;
  registrationUrl?: string;
}

export const CATEGORY_CONFIG: Record<
  EventCategory,
  { label: string; color: string; bg: string; light: string }
> = {
  conference: {
    label: "Conference",
    color: "text-blue-700",
    bg: "bg-blue-600",
    light: "bg-blue-100 text-blue-800",
  },
  workshop: {
    label: "Workshop",
    color: "text-emerald-700",
    bg: "bg-emerald-600",
    light: "bg-emerald-100 text-emerald-800",
  },
  webinar: {
    label: "Webinar",
    color: "text-violet-700",
    bg: "bg-violet-600",
    light: "bg-violet-100 text-violet-800",
  },
  meetup: {
    label: "Meetup",
    color: "text-amber-700",
    bg: "bg-amber-500",
    light: "bg-amber-100 text-amber-800",
  },
  festival: {
    label: "Festival",
    color: "text-rose-700",
    bg: "bg-rose-500",
    light: "bg-rose-100 text-rose-800",
  },
  corporate: {
    label: "Corporate",
    color: "text-slate-700",
    bg: "bg-slate-600",
    light: "bg-slate-100 text-slate-800",
  },
  other: {
    label: "Other",
    color: "text-orange-700",
    bg: "bg-orange-500",
    light: "bg-orange-100 text-orange-800",
  },
};