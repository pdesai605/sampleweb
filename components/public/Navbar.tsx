"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import {
  Menu, X, Search, Sun, Moon, Type, ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useScrollPosition } from "@/hooks/use-scroll";
import { useUIStore } from "@/store/ui-store";
import type { NavItem, Settings } from "@/types";

interface NavbarProps {
  navItems: NavItem[];
  settings: Settings;
}

export function Navbar({ navItems, settings }: NavbarProps) {
  const pathname = usePathname();
  const scrollY = useScrollPosition();
  const { theme, setTheme } = useTheme();
  const { largeFont, toggleLargeFont, toggleSearch } = useUIStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    document.documentElement.classList.toggle("large-font", largeFont);
  }, [largeFont]);

  const isScrolled = scrollY > 50;
  const visibleItems = navItems.filter((i) => i.visible).sort((a, b) => a.order - b.order);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled || settings.headerStyle === "solid"
          ? "bg-secondary/95 backdrop-blur-md shadow-lg py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform">
            RJ
          </div>
          <span className={cn("font-bold text-lg hidden sm:block", isScrolled ? "text-white" : "text-white")}>
            {settings.siteName}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {visibleItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 text-white/90 hover:text-white hover:bg-white/10",
                pathname === item.href && "text-primary bg-white/10"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggleSearch} className="text-white hover:bg-white/10">
            <Search className="h-5 w-5" />
          </Button>
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="text-white hover:bg-white/10"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          )}
          <Button variant="ghost" size="icon" onClick={toggleLargeFont} className="text-white hover:bg-white/10">
            <Type className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-secondary/98 backdrop-blur-md border-t border-white/10 animate-fade-in">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {visibleItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-4 py-3 text-white/90 hover:text-white hover:bg-white/10 rounded-md transition-colors flex items-center justify-between",
                  pathname === item.href && "text-primary bg-white/10"
                )}
              >
                {item.label}
                <ChevronDown className="h-4 w-4 -rotate-90" />
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
