"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { cn } from "@/lib/utils"
import { BookOpen, FileText, Home, Users, ClipboardList, BookMarked, LayoutDashboard, UserPlus } from "@/components/ui/icons"
import { MjasiLogo } from "@/components/shared/mjasi-logo"
import { SITE_CONFIG } from "@/lib/constants"

interface NavItem {
  href: string
  label: string
  icon: React.ElementType
  roles: string[]
}

const navItems: NavItem[] = [
  // Author items
  { href: "/dashboard/author", label: "Overview", icon: Home, roles: ["author"] },
  { href: "/dashboard/author/manuscripts", label: "My Manuscripts", icon: FileText, roles: ["author"] },
  { href: "/dashboard/author/manuscripts/new", label: "Submit Manuscript", icon: ClipboardList, roles: ["author"] },
  { href: "/dashboard/author/user-guide", label: "User Guide", icon: BookOpen, roles: ["author"] },

  // Reviewer items
  { href: "/dashboard/reviewer", label: "Overview", icon: Home, roles: ["reviewer"] },
  { href: "/dashboard/reviewer/reviews", label: "Assigned Reviews", icon: ClipboardList, roles: ["reviewer"] },
  { href: "/dashboard/reviewer/user-guide", label: "User Guide", icon: BookOpen, roles: ["reviewer"] },

  // Chief Editor items
  { href: "/dashboard/editor", label: "Overview", icon: Home, roles: ["chief_editor"] },
  { href: "/dashboard/editor/manuscripts", label: "All Manuscripts", icon: FileText, roles: ["chief_editor"] },
  { href: "/dashboard/editor/issues", label: "Issues", icon: BookMarked, roles: ["chief_editor"] },
  { href: "/dashboard/chief-editor/user-guide", label: "User Guide", icon: BookOpen, roles: ["chief_editor"] },

  // Managing Editor items
  { href: "/dashboard/editor", label: "Overview", icon: Home, roles: ["managing_editor"] },
  { href: "/dashboard/editor/manuscripts", label: "Accepted Manuscripts", icon: FileText, roles: ["managing_editor"] },
  { href: "/dashboard/editor/issues", label: "Issues", icon: BookMarked, roles: ["managing_editor"] },
  { href: "/dashboard/managing-editor/user-guide", label: "User Guide", icon: BookOpen, roles: ["managing_editor"] },

  // Associate Editor items
  { href: "/dashboard/editor", label: "Overview", icon: Home, roles: ["associate_editor"] },
  { href: "/dashboard/editor/manuscripts", label: "Assignments", icon: FileText, roles: ["associate_editor"] },
  { href: "/dashboard/associate-editor/user-guide", label: "User Guide", icon: BookOpen, roles: ["associate_editor"] },

  // Generic editor fallback (also available to super-admins)
  { href: "/dashboard/editor", label: "Overview", icon: Home, roles: ["super-admin", "editor"] },
  { href: "/dashboard/editor/manuscripts", label: "Manuscripts", icon: FileText, roles: ["super-admin", "editor"] },
  { href: "/dashboard/editor/issues", label: "Issues", icon: BookMarked, roles: ["super-admin", "editor"] },

  // Super-admin items
  { href: "/dashboard/super-admin", label: "Super Admin Overview", icon: LayoutDashboard, roles: ["super-admin"] },
  { href: "/dashboard/super-admin/users", label: "User Management", icon: Users, roles: ["super-admin"] },
  { href: "/dashboard/super-admin/reviewer-applications", label: "Reviewer Applications", icon: UserPlus, roles: ["super-admin", "chief_editor"] },
  { href: "/dashboard/super-admin/user-guide", label: "User Guide", icon: BookOpen, roles: ["super-admin"] },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { user, hasRole } = useAuth()

  // Filter items based on user roles
  const filteredItems = navItems.filter((item) => hasRole(item.roles))

  // Group items by role prefix
  const groupedItems = filteredItems.reduce(
    (acc, item) => {
      const prefix = item.href.split("/")[2] // author, reviewer, editor, or super-admin
      if (!acc[prefix]) {
        acc[prefix] = []
      }
      acc[prefix].push(item)
      return acc
    },
    {} as Record<string, NavItem[]>,
  )

  const roleLabels: Record<string, string> = {
    author: "Author",
    reviewer: "Reviewer",
    editor: "Editor",
    "super-admin": "Super Admin",
  }

  return (
    <aside className="w-64 border-r hidden md:flex flex-col text-white bg-mubas-dark-blue">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-700">
        <Link href="/" className="flex items-center gap-2">
          <MjasiLogo type="horizontal" color="white" width={170} alt="MJASI home" />
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
        {Object.entries(groupedItems).map(([role, items]) => (
          <div key={role}>
            <h3 className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--mubas-gold)' }}>
              {roleLabels[role] || role}
            </h3>
            <ul className="space-y-1">
              {items.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                        isActive
                          ? "text-white"
                          : "text-gray-300 hover:text-mubas-gold hover:bg-gray-800",
                      )}
                      style={isActive ? { backgroundColor: 'var(--mubas-process-blue)', color: 'white' } : {}}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-700 space-y-2">
        <div className="px-3 py-2">
          <p className="text-sm font-medium text-white truncate">{user?.name}</p>
          <p className="text-xs text-gray-400 truncate">{user?.email}</p>
        </div>
        <p className="px-3 text-[10px] leading-relaxed text-gray-400">
          ISSN {SITE_CONFIG.ISSN_ONLINE} (Online) · {SITE_CONFIG.ISSN_PRINT} (Print)
        </p>
      </div>
    </aside>
  )
}
