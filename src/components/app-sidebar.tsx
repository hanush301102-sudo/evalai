
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  BarChart2,
  Settings,
  Users,
} from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { users as getUsers } from "@/lib/data";
import { useEffect, useState } from "react";
import { User } from "@/lib/types";

const navigation = [
  { name: "Submit", href: "/submit", icon: PlusCircle },
  { name: "Proposals", href: "/proposals", icon: FileText },
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Analytics", href: "/analytics", icon: BarChart2 },
];

const bottomNav = [
    { name: "Settings", href: "/settings", icon: Settings },
    { name: "Admin", href: "/admin", icon: Users },
];

export function AppSidebar({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<User | undefined>(undefined);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setCurrentUser(getUsers()[0]);
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null;
  }

  const sidebarContent = (
    <div className={cn("flex h-full flex-col", isMobile ? "" : "border-r bg-sidebar text-sidebar-foreground")}>
      <div className="flex flex-col gap-2 flex-1">
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/dashboard">
            <Logo />
          </Link>
        </div>
        <nav className="flex-1 grid items-start px-4 text-sm font-medium">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:text-glow",
                  isActive && "bg-muted text-primary"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="mt-auto p-4 border-t">
        <nav className="grid gap-1">
          {bottomNav.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                  isActive && "bg-muted text-primary"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        {currentUser && (
          <div className="flex items-center gap-3 mt-4">
            <Image
              src={currentUser.avatarUrl}
              width={40}
              height={40}
              alt="User Avatar"
              className="rounded-full"
              data-ai-hint={PlaceHolderImages.find(i => i.imageUrl === currentUser.avatarUrl)?.imageHint}
            />
            <div className="flex flex-col">
              <span className="font-semibold text-sm">{currentUser.name}</span>
              <span className="text-xs text-muted-foreground">{currentUser.email}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return sidebarContent;
}
