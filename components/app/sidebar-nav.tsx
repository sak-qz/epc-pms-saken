"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  ClipboardCheck,
  GitMerge,
  Mail,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const NAV: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: ClipboardCheck },
  { label: "FIDIC Email", href: "/fidic-email", icon: Mail },
  { label: "Gate Reviews", href: "/gate-reviews", icon: ClipboardCheck },
  { label: "Risks", href: "/risks", icon: AlertTriangle },
  { label: "Interfaces", href: "/interfaces", icon: GitMerge },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <ScrollArea className="h-full">
      <nav className="space-y-1 p-2">
        {NAV.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </ScrollArea>
  );
}

