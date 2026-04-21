import type { ComponentType } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  AreaChart,
  BadgeCheck,
  BarChart3,
  Bell,
  BookUser,
  BotMessageSquare,
  BrainCircuit,
  Building2,
  CalendarCheck2,
  CalendarRange,
  Check,
  CircleDollarSign,
  CircleHelp,
  CirclePlus,
  ClipboardList,
  Clock,
  Cpu,
  CreditCard,
  Download,
  FileCheck2,
  FilePlus2,
  FileText,
  FileUp,
  Filter,
  GitBranch,
  Globe,
  Handshake,
  Headset,
  Info,
  KeyRound,
  LayoutDashboard,
  LayoutGrid,
  LayoutTemplate,
  Layers,
  LogOut,
  Mail,
  MailCheck,
  Megaphone,
  Menu,
  MessageCircle,
  MessagesSquare,
  MessageSquareDot,
  Moon,
  MoreHorizontal,
  Package,
  PhoneIncoming,
  PlusCircle,
  Puzzle,
  Radio,
  Search,
  Send,
  Server,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Star,
  Sun,
  Tag,
  TicketCheck,
  Trash2,
  TrendingUp,
  Upload,
  UserRoundPlus,
  Users,
  UsersRound,
  Wallet,
  X,
  Zap,
} from "lucide-react";

export type IconName =
  | "activity"
  | "alert-triangle"
  | "area-chart"
  | "arrow-up-right"
  | "badge-check"
  | "bar-chart-3"
  | "bell"
  | "book-user"
  | "bot"
  | "brain-circuit"
  | "building"
  | "calendar"
  | "calendar-range"
  | "check"
  | "clipboard-list"
  | "clock"
  | "cpu"
  | "credit-card"
  | "dashboard"
  | "dollar"
  | "download"
  | "file-check"
  | "file-plus"
  | "file-text"
  | "file-up"
  | "filter"
  | "git-branch"
  | "globe"
  | "handshake"
  | "headset"
  | "help"
  | "history"
  | "inbox-msg"
  | "info"
  | "key"
  | "layers"
  | "layout-template"
  | "log-out"
  | "mail"
  | "mail-check"
  | "megaphone"
  | "menu"
  | "message-circle"
  | "message-square"
  | "messages"
  | "moon"
  | "more"
  | "phone-call"
  | "plus-circle"
  | "puzzle"
  | "radio"
  | "search"
  | "send"
  | "server"
  | "settings"
  | "shield"
  | "shopping-bag"
  | "sliders"
  | "smartphone"
  | "sparkles"
  | "star"
  | "sun"
  | "tag"
  | "ticket"
  | "trash"
  | "trending-up"
  | "upload"
  | "user-plus"
  | "users"
  | "users2"
  | "wallet"
  | "x"
  | "zap";

const iconMap = {
  "activity":        Activity,
  "alert-triangle":  AlertTriangle,
  "area-chart":      AreaChart,
  "arrow-up-right":  ArrowUpRight,
  "badge-check":     BadgeCheck,
  "bar-chart-3":     BarChart3,
  "bell":            Bell,
  "book-user":       BookUser,
  "bot":             BotMessageSquare,
  "brain-circuit":   BrainCircuit,
  "building":        Building2,
  "calendar":        CalendarCheck2,
  "calendar-range":  CalendarRange,
  "check":           Check,
  "clipboard-list":  ClipboardList,
  "clock":           Clock,
  "cpu":             Cpu,
  "credit-card":     CreditCard,
  "dashboard":       LayoutDashboard,
  "dollar":          CircleDollarSign,
  "download":        Download,
  "file-check":      FileCheck2,
  "file-plus":       FilePlus2,
  "file-text":       FileText,
  "file-up":         FileUp,
  "filter":          Filter,
  "git-branch":      GitBranch,
  "globe":           Globe,
  "handshake":       Handshake,
  "headset":         Headset,
  "help":            CircleHelp,
  "history":         Clock,
  "inbox-msg":       MessageSquareDot,
  "info":            Info,
  "key":             KeyRound,
  "layers":          Layers,
  "layout-template": LayoutTemplate,
  "log-out":         LogOut,
  "mail":            Mail,
  "mail-check":      MailCheck,
  "megaphone":       Megaphone,
  "menu":            Menu,
  "message-circle":  MessageCircle,
  "message-square":  MessageSquareDot,
  "messages":        MessagesSquare,
  "moon":            Moon,
  "more":            MoreHorizontal,
  "phone-call":      PhoneIncoming,
  "plus-circle":     PlusCircle,
  "puzzle":          Puzzle,
  "radio":           Radio,
  "search":          Search,
  "send":            Send,
  "server":          Server,
  "settings":        Settings2,
  "shield":          ShieldCheck,
  "shopping-bag":    Package,
  "sliders":         SlidersHorizontal,
  "smartphone":      Smartphone,
  "sparkles":        Sparkles,
  "star":            Star,
  "sun":             Sun,
  "tag":             Tag,
  "ticket":          TicketCheck,
  "trash":           Trash2,
  "trending-up":     TrendingUp,
  "upload":          Upload,
  "user-plus":       UserRoundPlus,
  "users":           Users,
  "users2":          UsersRound,
  "wallet":          Wallet,
  "x":               X,
  "zap":             Zap,
} satisfies Record<IconName, ComponentType<{ size?: number; className?: string; strokeWidth?: number }>>;

export function AppIcon({
  name,
  size = 18,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const Icon = iconMap[name];
  if (!Icon) return null;
  return <Icon className={className} size={size} strokeWidth={1.6} />;
}

export const QuickAddIcon = CirclePlus;
export const LayoutDashboardIcon = LayoutGrid;
