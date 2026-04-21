import type { IconName } from "@/components/icons";

export type NavItem = {
  href: string;
  label: string;
  icon: IconName;
};

export const navigation: NavItem[] = [
  { href: "/dashboard", label: "لوحة التحكم", icon: "dashboard" },
  { href: "/audit-logs", label: "Audit Logs", icon: "history" },
  { href: "/analytics", label: "Analytics", icon: "bar-chart-3" },
  { href: "/ai-training", label: "AI Training", icon: "sparkles" },
  { href: "/tickets", label: "Tickets", icon: "ticket" },
  { href: "/tickets/new", label: "Create Ticket", icon: "plus-circle" }
];

export const auditStats = [
  { label: "Total Logs", value: "1,429", delta: "+12% this week", tone: "green" },
  { label: "Security Score", value: "99.8%", delta: "Stable and monitored", tone: "blue" }
];

export const auditLogs = [
  {
    timestamp: "Oct 24, 14:32",
    relative: "2 mins ago",
    actor: "Ahmed Abdullah",
    action: "Updated Booking #12345",
    entity: "TRV-908821",
    status: "Success"
  },
  {
    timestamp: "Oct 24, 13:15",
    relative: "1 hr ago",
    actor: "Sara Al-Farsi",
    action: "Deleted a lead entry",
    entity: "LD-0021-X",
    status: "Critical"
  },
  {
    timestamp: "Oct 24, 12:45",
    relative: "2 hrs ago",
    actor: "System Automated",
    action: "Sent WhatsApp reminder",
    entity: "MSG-REM-88",
    status: "Neutral"
  },
  {
    timestamp: "Oct 24, 11:00",
    relative: "4 hrs ago",
    actor: "Marcus Chen",
    action: "Changed concierge status",
    entity: "CON-552",
    status: "Success"
  }
];

export const analyticsMetrics = [
  { label: "Conversion Rate", value: "24.8%", delta: "+12.5%" },
  { label: "Avg. Response Time", value: "18.4s", delta: "-4.2s" },
  { label: "Active Concierges", value: "1,204", delta: "+8.1%" },
  { label: "Current Efficiency", value: "94%", delta: "Peak routing performance" }
];

export const serviceDistribution = [
  { label: "Luxury Fleet", value: 42, tone: "#1456cc" },
  { label: "Yacht Concierge", value: 28, tone: "#0f9f61" },
  { label: "Private Jet", value: 18, tone: "#c05a12" },
  { label: "Other", value: 12, tone: "#93a4b8" }
];

export const serviceMetrics = [
  {
    name: "Milan Airport Transfer",
    id: "FLE-9901",
    status: "Active",
    efficiency: "98.2%",
    response: "12s",
    revenue: "$42,500.00"
  },
  {
    name: "Amalfi Coast Charter",
    id: "YCT-4420",
    status: "Active",
    efficiency: "85.4%",
    response: "24s",
    revenue: "$118,200.00"
  },
  {
    name: "Paris Weekend Shuttle",
    id: "JET-0012",
    status: "Maintenance",
    efficiency: "12.0%",
    response: "--",
    revenue: "$0.00"
  }
];

export const tickets = [
  {
    id: "#AN-8291",
    subject: "Flight Cancellation - CX882",
    customer: "Arjun Mehta",
    tier: "Platinum Member",
    priority: "Urgent",
    status: "Open",
    assignee: "Support Engineer",
    updated: "2 mins ago"
  },
  {
    id: "#AN-8288",
    subject: "Hotel Upgrade Request",
    customer: "Elena Rossi",
    tier: "Gold Member",
    priority: "Normal",
    status: "Pending",
    assignee: "Sarah Jenkins",
    updated: "15 mins ago"
  },
  {
    id: "#AN-8275",
    subject: "Visa Documentation Help",
    customer: "James Kim",
    tier: "Silver Member",
    priority: "High",
    status: "Closed",
    assignee: "Unassigned",
    updated: "1 hour ago"
  },
  {
    id: "#AN-8260",
    subject: "Refund Status - Invoice 992",
    customer: "Marcus Thorne",
    tier: "Regular Member",
    priority: "Normal",
    status: "Open",
    assignee: "Support Specialist",
    updated: "3 hours ago"
  }
];
