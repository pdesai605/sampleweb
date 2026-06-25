"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronRight, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/store/auth-store";

const routeLabels: Record<string, string> = {
  dashboard: "Dashboard",
  hero: "Hero",
  about: "About",
  timeline: "Timeline",
  journey: "Journey",
  achievements: "Achievements",
  "development-works": "Development Works",
  vision: "Vision",
  covid: "COVID Activities",
  "sports-complex": "Sports Complex",
  announcements: "Announcements",
  popups: "Popup Notices",
  downloads: "Downloads",
  offices: "Office Locations",
  banners: "Homepage Banners",
  gallery: "Gallery",
  albums: "Albums",
  videos: "Videos",
  speeches: "Speeches",
  news: "News",
  press: "Press",
  media: "Media Library",
  events: "Events",
  testimonials: "Testimonials",
  quotes: "Quotes",
  faq: "FAQ",
  navigation: "Navigation",
  footer: "Footer",
  contact: "Contact",
  seo: "SEO",
  settings: "Settings",
  appearance: "Appearance",
  analytics: "Analytics",
  backup: "Backup",
  users: "Users",
  login: "Login",
};

export function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const segments = pathname.split("/").filter(Boolean);
  const adminSegments = segments.slice(1);

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <nav className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/admin/dashboard" className="hover:text-foreground">Admin</Link>
        {adminSegments.map((segment, i) => (
          <span key={i} className="flex items-center gap-1">
            <ChevronRight className="h-4 w-4" />
            <span className={i === adminSegments.length - 1 ? "font-medium text-foreground" : ""}>
              {routeLabels[segment] ?? segment}
            </span>
          </span>
        ))}
      </nav>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="gap-2">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">{user?.username ?? "User"}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuLabel>
            <div className="flex flex-col">
              <span>{user?.username}</span>
              <span className="text-xs text-muted-foreground capitalize">{user?.role}</span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/">View Site</Link>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleLogout} className="text-red-600">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
