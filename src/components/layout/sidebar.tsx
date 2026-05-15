"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  GraduationCap,
  LayoutDashboard,
  Mic,
  CalendarDays,
  FileText,
  UserCircle,
  Users,
  Settings,
  Building,
  LogOut,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

type Role = "student" | "teacher" | "parent" | "admin" | "principal";

interface SidebarProps {
  role: Role;
}

const roleLinks = {
  student: [
    { name: "Dashboard", href: "/student", icon: LayoutDashboard },
    { name: "Speaking Practice", href: "/student/speaking", icon: Mic },
    { name: "Tasks", href: "/student/tasks", icon: FileText },
    { name: "Attendance", href: "/student/attendance", icon: CalendarDays },
    { name: "Profile", href: "/student/profile", icon: UserCircle },
  ],
  teacher: [
    { name: "Dashboard", href: "/teacher", icon: LayoutDashboard },
    { name: "Students", href: "/teacher/students", icon: Users },
    { name: "Assignments", href: "/teacher/assignments", icon: FileText },
    { name: "Speaking Reports", href: "/teacher/reports", icon: Mic },
  ],
  parent: [
    { name: "Dashboard", href: "/parent", icon: LayoutDashboard },
    { name: "Child Progress", href: "/parent/progress", icon: FileText },
    { name: "Attendance", href: "/parent/attendance", icon: CalendarDays },
  ],
  admin: [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Student Management", href: "/admin/students", icon: Users },
    { name: "Fee Management", href: "/admin/fees", icon: FileText },
    { name: "Notices", href: "/admin/notices", icon: CalendarDays },
  ],
  principal: [
    { name: "Executive Dashboard", href: "/principal", icon: LayoutDashboard },
    { name: "School Analytics", href: "/principal/analytics", icon: Building },
    { name: "Teacher Overview", href: "/principal/teachers", icon: Users },
    { name: "Settings", href: "/principal/settings", icon: Settings },
  ],
};

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const links = roleLinks[role];

  return (
    <div className="flex h-full w-64 flex-col border-r border-border bg-sidebar text-sidebar-foreground">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border bg-sidebar-primary/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-xs">
            SHS
          </div>
          <span className="font-bold tracking-tight">Surya High</span>
        </div>
      </div>
      
      <ScrollArea className="flex-1 py-4">
        <nav className="flex flex-col gap-1 px-3">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <link.icon className="h-4 w-4" />
                {link.name}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="p-4 border-t border-sidebar-border">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Logout / Switch Role
        </Link>
      </div>
    </div>
  );
}
