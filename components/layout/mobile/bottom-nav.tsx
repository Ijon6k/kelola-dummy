"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: string;
}

interface MobileBottomNavProps {
  plusHref?: string;
  portalRole?: "vendor" | "pabrik" | "office";
}

export const MobileBottomNav = ({
  plusHref = "#",
  portalRole = "pabrik",
}: MobileBottomNavProps) => {
  const pathname = usePathname();

  const navItems: NavItem[] = [
    { label: "Home", href: `/${portalRole}/home`, icon: "fi-rr-home" },
    {
      label: "History",
      href: `/${portalRole}/history`,
      icon: "fi-rr-truck-side",
    },
    { label: "Inbox", href: `/${portalRole}/inbox`, icon: "fi-rr-envelope" },
    { label: "Profile", href: `/${portalRole}/profile`, icon: "fi-rr-user" },
  ];

  const filteredNavItems = navItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[var(--neutral-5)] px-6 py-2 pb-safe z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
      <div className="flex items-center justify-between">
        {filteredNavItems.slice(0, 2).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex-1 flex flex-col items-center gap-1 p-2",
              pathname === item.href ? "text-black" : "text-[var(--neutral-7)]",
            )}
          >
            <i
              className={cn("fi", item.icon, "text-2xl flex items-center")}
            ></i>
            <span className="text-[10px] font-bold">{item.label}</span>
          </Link>
        ))}

        {/* Center Action Button */}
        <div className="flex-1 flex flex-col items-center justify-center p-2">
          <Link
            href={plusHref}
            className="w-12 h-12 p-5 bg-secondary-50 text-blue-600 rounded-md flex items-center justify-center active:scale-95 transition-transform "
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="fi fi-rr-add text-2xl font-bold flex items-center"></i>
            </div>
          </Link>
        </div>

        {filteredNavItems.slice(2).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex-1 flex flex-col items-center gap-1 p-2",
              pathname === item.href ? "text-black" : "text-[var(--neutral-7)]",
            )}
          >
            <i
              className={cn("fi", item.icon, "text-2xl flex items-center")}
            ></i>
            <span className="text-[10px] font-bold">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};
