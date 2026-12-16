"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Bot, ChartLine, House, Timer, Users, Video } from "lucide-react";
import type { Role } from "@/lib/auth";

const links = [
  { href: "/panou", label: "Acasă", icon: House },
  { href: "/panou/ora-live", label: "Ora live", icon: Video },
  { href: "/panou/resurse", label: "Resurse", icon: BookOpen },
  { href: "/panou/teste", label: "Teste", icon: Timer },
  { href: "/panou/progres", label: "Progres", icon: ChartLine },
  { href: "/panou/asistent-ai", label: "Asistent AI", icon: Bot },
  { href: "/panou/elevi", label: "Elevi", icon: Users, onlyTeacher: true },
];

export function NavLinks({ role }: { role: Role }) {
  const pathname = usePathname();

  return (
    <nav className="flex gap-1 overflow-x-auto lg:flex-col">
      {links
        .filter((l) => !l.onlyTeacher || role === "profesor")
        .map(({ href, label, icon: Icon }) => {
          const active = href === "/panou" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active ? "bg-brand-600 text-white shadow-md shadow-brand-600/25" : "text-gray-600 hover:bg-brand-50 hover:text-brand-700"
              }`}
            >
              <Icon className="size-[18px]" />
              {label}
            </Link>
          );
        })}
    </nav>
  );
}
