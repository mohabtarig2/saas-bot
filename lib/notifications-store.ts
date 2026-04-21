const KEY = "admin_notifications";

export type NotifType = "maintenance" | "feature" | "alert" | "custom";
export type NotifTarget = "all" | string[]; // "all" or array of agency names

export type AdminNotif = {
  id: string;
  type: NotifType;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  target: NotifTarget;          // "all" | ["وكالة النخبة", ...]
  scheduledAt: string | null;   // ISO or null = send immediately
  sentAt: string | null;        // ISO when actually published
  status: "sent" | "scheduled" | "draft";
  /* maintenance extras */
  maintStart?: string;
  maintEnd?: string;
  maintImpact?: "minor" | "major" | "critical";
};

export function getNotifications(): AdminNotif[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

export function saveNotifications(list: AdminNotif[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function addNotification(n: AdminNotif) {
  const all = getNotifications();
  saveNotifications([n, ...all]);
}
