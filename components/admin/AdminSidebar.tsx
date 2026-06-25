"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Calendar,
  ChevronLeft,
  ChevronRight,
  FileText,
  Film,
  HelpCircle,
  Home,
  Image,
  Images,
  Layout,
  LayoutDashboard,
  Map,
  Menu,
  MessageSquare,
  Mic,
  Newspaper,
  Palette,
  Phone,
  Quote,
  Settings,
  Shield,
  Star,
  Trophy,
  Users,
  Video,
  Database,
  Heart,
  Target,
  Construction,
  Megaphone,
  Download,
  MapPinned,
  ImageIcon,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

const menuGroups = [
  {
    label: "Overview",
    items: [
      { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/admin/hero", label: "Hero", icon: Home },
      { href: "/admin/about", label: "About", icon: FileText },
      { href: "/admin/timeline", label: "Timeline", icon: Calendar },
      { href: "/admin/journey", label: "Journey", icon: Map },
      { href: "/admin/achievements", label: "Achievements", icon: Trophy },
      { href: "/admin/development-works", label: "Development Works", icon: Construction },
      { href: "/admin/vision", label: "Vision", icon: Target },
      { href: "/admin/covid", label: "COVID Activities", icon: Heart },
      { href: "/admin/sports-complex", label: "Sports Complex", icon: Trophy },
    ],
  },
  {
    label: "Media",
    items: [
      { href: "/admin/gallery", label: "Gallery", icon: Images },
      { href: "/admin/albums", label: "Albums", icon: Image },
      { href: "/admin/videos", label: "Videos", icon: Video },
      { href: "/admin/speeches", label: "Speeches", icon: Mic },
      { href: "/admin/media", label: "Media Library", icon: Film },
    ],
  },
  {
    label: "News",
    items: [
      { href: "/admin/news", label: "News", icon: Newspaper },
      { href: "/admin/press", label: "Press", icon: FileText },
    ],
  },
  {
    label: "Engagement",
    items: [
      { href: "/admin/events", label: "Community Events", icon: Star },
      { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
      { href: "/admin/banners", label: "Homepage Banners", icon: ImageIcon },
      { href: "/admin/popups", label: "Popup Notices", icon: Megaphone },
      { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquare },
      { href: "/admin/quotes", label: "Quotes", icon: Quote },
      { href: "/admin/faq", label: "FAQ", icon: HelpCircle },
    ],
  },
  {
    label: "Site",
    items: [
      { href: "/admin/navigation", label: "Navigation", icon: Menu },
      { href: "/admin/footer", label: "Footer", icon: Layout },
      { href: "/admin/contact", label: "Contact", icon: Phone },
      { href: "/admin/offices", label: "Office Locations", icon: MapPinned },
      { href: "/admin/downloads", label: "Downloads", icon: Download },
      { href: "/admin/seo", label: "SEO", icon: Shield },
    ],
  },
  {
    label: "System",
    items: [
      { href: "/admin/settings", label: "Settings", icon: Settings },
      { href: "/admin/appearance", label: "Appearance", icon: Palette },
      { href: "/admin/backup", label: "Backup", icon: Database },
      { href: "/admin/users", label: "Users", icon: Users },
    ],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "flex h-screen flex-col bg-[#1A365D] text-white transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        {!collapsed && (
          <Link href="/admin/dashboard" className="text-lg font-bold tracking-tight">
            CMS Admin
          </Link>
        )}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-md p-1.5 hover:bg-white/10"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
        </button>
      </div>

      <ScrollArea className="flex-1 py-4">
        <nav className="space-y-6 px-2">
          {menuGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-white/50">
                  {group.label}
                </p>
              )}
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-white/15 text-white"
                            : "text-white/70 hover:bg-white/10 hover:text-white"
                        )}
                        title={collapsed ? item.label : undefined}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        {!collapsed && <span>{item.label}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </ScrollArea>
    </aside>
  );
}
