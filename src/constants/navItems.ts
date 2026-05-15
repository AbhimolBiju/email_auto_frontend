import {
  LayoutGrid,
  Users,
  UserCog,
  ListPlus,
  MessageSquare,
  Mail,
  Search,
  FileText,
  FileSignature,
  Coins,
  ShieldCheck,
  ClipboardCheck,
  Workflow,
  AlertCircle,
  Headset,
  Lock,
  BarChart3,
  TrendingUp,
  Heart,
} from "lucide-react";

interface NavSubItem {
  title: string;
  href: string;
  icon?: React.ElementType;
}

export interface NavItem {
  title: string;
  icon: React.ElementType;
  href?: string;
  items?: NavSubItem[];
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { title: "Dashboard", icon: LayoutGrid, href: "/" },
  {
    title: "User Management",
    icon: UserCog,
    items: [
      { title: "Users", href: "/list-users", icon: Users },
      { title: "Create list", href: "/user-management", icon: ListPlus },
    ],
  },
  {
    title: "Lead Management",
    icon: Users,
    items: [
      { title: "Leads", href: "/leads", icon: Users },
      { title: "Deals", href: "/deals", icon: Heart },
      { title: "Renewal", href: "#", icon: Workflow },
      { title: "Sales Report", href: "#", icon: BarChart3 },
      { title: "Calendar", href: "#", icon: ClipboardCheck },
    ],
  },
  { title: "Chatbot Interface", icon: MessageSquare, href: "#" },
  { title: "Email", icon: Mail, href: "#" },
  { title: "Document Review", icon: Search, href: "/document-review" },
  { title: "Quotations", icon: FileSignature, href: "/quotations" },
  { title: "Policy Issuance", icon: FileText, href: "/policy" },
  { title: "Billing & Reconciliation", icon: Coins, href: "/billing" },
  { title: "Claims Management", icon: ShieldCheck, href: "#" },
  { title: "Workflow Tasks", icon: Workflow, href: "/workflow" },
  { title: "Document Expiry", icon: AlertCircle, href: "#" },
  { title: "Service Requests", icon: Headset, href: "#" },
  { title: "Compliance & Security", icon: Lock, href: "#" },
  { title: "KPI's & SLA's", icon: BarChart3, href: "#" },
  { title: "Analytics & Performance", icon: TrendingUp, href: "#" },
];
