'use client'

import type React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { cn } from '@/lib/utils'
import {
  FileText,
  Home,
  Users,
  ClipboardList,
  BookMarked,
  LayoutDashboard,
  ChevronDown,
  LogOut,
  User,
  Globe,
  Settings,
  BarChart,
  Shield,
  Award,
  FileCheck,
  MessageSquare,
  FolderOpen,
} from '@/components/ui/icons'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useRouter } from 'next/navigation'
import { MjasiLogo } from "@/components/shared/mjasi-logo"

interface NavItem {
  href: string
  label: string
  icon: React.ElementType
  roles: string[]
  description?: string
  priority?: number // Lower number = higher priority in display
}

const navItems: NavItem[] = [
  // Common items for all roles
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: Home,
    roles: ['Author', 'Reviewer', 'Editor', 'super-admin'],
    description: 'Overview',
    priority: 1
  },

  // Author-specific items
  {
    href: '/dashboard/author/manuscripts',
    label: 'My Manuscripts',
    icon: FileText,
    roles: ['Author'],
    description: 'View & manage submissions',
    priority: 2
  },
  {
    href: '/dashboard/author/manuscripts/new',
    label: 'Submit New',
    icon: ClipboardList,
    roles: ['Author'],
    description: 'Create new submission',
    priority: 3
  },
  {
    href: '/dashboard/author/reviews',
    label: 'Review Status',
    icon: MessageSquare,
    roles: ['Author'],
    description: 'Track review progress',
    priority: 4
  },

  // Reviewer-specific items
  {
    href: '/dashboard/reviewer/reviews',
    label: 'Assigned Reviews',
    icon: FileCheck,
    roles: ['Reviewer'],
    description: 'Pending reviews',
    priority: 2
  },
  {
    href: '/dashboard/reviewer/completed',
    label: 'Review History',
    icon: ClipboardList,
    roles: ['Reviewer'],
    description: 'Completed reviews',
    priority: 3
  },
  {
    href: '/dashboard/reviewer/settings',
    label: 'Review Preferences',
    icon: Settings,
    roles: ['Reviewer'],
    description: 'Set availability & expertise',
    priority: 4
  },

  // Editor-specific items
  {
    href: '/dashboard/editor/manuscripts',
    label: 'All Manuscripts',
    icon: FileText,
    roles: ['Editor', 'super-admin'],
    description: 'Manage submissions',
    priority: 2
  },
  {
    href: '/dashboard/editor/reviews',
    label: 'Review Management',
    icon: Users,
    roles: ['Editor', 'super-admin'],
    description: 'Assign & monitor reviews',
    priority: 3
  },
  {
    href: '/dashboard/editor/issues',
    label: 'Issue Management',
    icon: BookMarked,
    roles: ['Editor', 'super-admin'],
    description: 'Create & manage issues',
    priority: 4
  },
  {
    href: '/dashboard/editor/decisions',
    label: 'Editorial Decisions',
    icon: Award,
    roles: ['Editor', 'super-admin'],
    description: 'Make final decisions',
    priority: 5
  },

  // Super-admin-specific items
  {
    href: '/dashboard/super-admin',
    label: 'Super Admin Dashboard',
    icon: LayoutDashboard,
    roles: ['super-admin'],
    description: 'System overview',
    priority: 2
  },
  {
    href: '/dashboard/super-admin/users',
    label: 'User Management',
    icon: Users,
    roles: ['super-admin'],
    description: 'Manage all users',
    priority: 3
  },
  {
    href: '/dashboard/super-admin/manuscripts',
    label: 'All Manuscripts',
    icon: FileText,
    roles: ['super-admin'],
    description: 'System-wide view',
    priority: 4
  },
  {
    href: '/dashboard/super-admin/reviews',
    label: 'Review Analytics',
    icon: BarChart,
    roles: ['super-admin'],
    description: 'Review performance',
    priority: 5
  },
  {
    href: '/dashboard/super-admin/issues',
    label: 'Journal Issues',
    icon: FolderOpen,
    roles: ['super-admin'],
    description: 'Issue management',
    priority: 6
  },
  {
    href: '/dashboard/super-admin/settings',
    label: 'System Settings',
    icon: Settings,
    roles: ['super-admin'],
    description: 'Configure platform',
    priority: 7
  },
]

export function DashboardTopNav() {
  const pathname = usePathname()
  const { user, hasRole, logout } = useAuth()
  const router = useRouter()

  // Get user's primary role for display
  const primaryRole = user?.roles?.[0] || 'author'
  const userRoles = user?.roles || []

  // Filter items based on ALL user roles (not just primary)
  const accessibleItems = navItems.filter((item) =>
    item.roles.some(role => hasRole([role]))
  )

  // Sort by priority
  const sortedItems = [...accessibleItems].sort((a, b) => (a.priority || 99) - (b.priority || 99))

  // Group items by role category for dropdown
  const roleCategories = {
    author: accessibleItems.filter(item => item.roles.includes('author')),
    reviewer: accessibleItems.filter(item => item.roles.includes('reviewer')),
    editor: accessibleItems.filter(item => item.roles.includes('editor')),
    'super-admin': accessibleItems.filter(item => item.roles.includes('super-admin')),
  }

  // Get current active category based on pathname
  const getActiveCategory = () => {
    if (pathname.includes('/dashboard/super-admin/')) return 'super-admin'
    if (pathname.includes('/dashboard/editor/')) return 'editor'
    if (pathname.includes('/dashboard/reviewer/')) return 'reviewer'
    if (pathname.includes('/dashboard/author/')) return 'author'
    return primaryRole
  }

  const activeCategory = getActiveCategory()

  // Items to display in main navigation (based on active category)
  const displayItems = roleCategories[activeCategory as keyof typeof roleCategories] || sortedItems

  // Other categories the user has access to (for dropdown)
  const otherCategories = Object.entries(roleCategories).filter(
    ([category, items]) => category !== activeCategory && items.length > 0
  )

  const handleLogout = async () => {
    await logout()
    router.push('/')
  }

  // Get display name for role
  const getRoleDisplayName = (role: string) => {
    const roleNames: Record<string, string> = {
      author: 'Author',
      reviewer: 'Reviewer',
      editor: 'Editor',
      'super-admin': 'Super Admin'
    }
    return roleNames[role] || role.charAt(0).toUpperCase() + role.slice(1)
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <MjasiLogo type="brandmark" color="primary" width={32} alt="MJASI home" className="sm:hidden" />
            <MjasiLogo type="horizontal" color="primary" width={140} alt="MJASI home" className="hidden sm:block" />
          </Link>

          {/* Main Navigation */}
          <nav className="hidden md:flex items-center gap-1 flex-1 ml-8">
            {displayItems.slice(0, 6).map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 text-sm font-medium border transition-all',
                    isActive
                      ? 'text-white border-transparent'
                      : 'text-gray-700 border-transparent hover:border-gray-300 hover:bg-gray-50'
                  )}
                  style={{
                    backgroundColor: isActive ? "#25215d" : undefined,
                    borderColor: isActive ? "#25215d" : undefined,
                  }}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}

            {/* More dropdown if more than 6 items */}
            {displayItems.length > 6 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2 border-gray-300 hover:border-gray-400"
                  >
                    More
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>More Options</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {displayItems.slice(6).map((item) => {
                    const Icon = item.icon
                    return (
                      <DropdownMenuItem key={item.href} asChild>
                        <Link
                          href={item.href}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <Icon className="h-4 w-4" />
                          <div>
                            <div className="font-medium">{item.label}</div>
                            <div className="text-xs text-gray-500">{item.description}</div>
                          </div>
                        </Link>
                      </DropdownMenuItem>
                    )
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3 ml-auto">
            {/* Role Switcher */}
            {otherCategories.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2 border-gray-300 hover:border-gray-400"
                  >
                    <Shield className="h-4 w-4" />
                    <span className="text-xs font-medium capitalize">{getRoleDisplayName(activeCategory)}</span>
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Switch Role</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    asChild
                    className={activeCategory === primaryRole ? "bg-gray-50" : ""}
                  >
                    <Link
                      href={`/dashboard/${primaryRole}`}
                      className="flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="capitalize font-medium">{getRoleDisplayName(primaryRole)}</span>
                      </div>
                      <span className="text-xs text-gray-500">Primary</span>
                    </Link>
                  </DropdownMenuItem>

                  {otherCategories.map(([category, items]) => (
                    <DropdownMenuItem key={category} asChild>
                      <Link
                        href={items[0]?.href || `/dashboard/${category}`}
                        className="flex items-center gap-2 cursor-pointer capitalize"
                      >
                        <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        <span>{getRoleDisplayName(category)}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {/* View Site Button */}
            <Button
              variant="outline"
              size="sm"
              asChild
              className="hidden sm:flex gap-2 border-gray-300 hover:border-gray-400"
            >
              <Link href="/">
                <Globe className="h-4 w-4" />
                <span className="text-xs">View Site</span>
              </Link>
            </Button>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 border-gray-300 hover:border-gray-400"
                >
                  <User className="h-4 w-4" />
                  <span className="text-xs hidden sm:inline font-medium">
                    {user?.name?.split(' ')[0] || 'User'}
                  </span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel>
                  <div className="space-y-1">
                    <p className="font-bold text-sm" style={{ color: "#25215d" }}>{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {userRoles.map((role) => (
                        <span
                          key={role}
                          className="text-xs px-2 py-1 border"
                          style={{
                            backgroundColor: role === 'super-admin' ? "#25215d" :
                              role === 'editor' ? "#1782c5" :
                                role === 'reviewer' ? "#edd899" : "#1782c5",
                            color: role === 'reviewer' ? "#25215d" : "white",
                            borderColor: role === 'super-admin' ? "#25215d" :
                              role === 'editor' ? "#1782c5" :
                                role === 'reviewer' ? "#edd899" : "#1782c5"
                          }}
                        >
                          {getRoleDisplayName(role)}
                        </span>
                      ))}
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />

                <DropdownMenuItem asChild>
                  <Link href="/dashboard" className="cursor-pointer">
                    <Home className="h-4 w-4 mr-2" />
                    Dashboard Home
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile" className="cursor-pointer">
                    <User className="h-4 w-4 mr-2" />
                    Profile Settings
                  </Link>
                </DropdownMenuItem>

                {hasRole(['author']) && (
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/author/manuscripts" className="cursor-pointer">
                      <FileText className="h-4 w-4 mr-2" />
                      My Submissions
                    </Link>
                  </DropdownMenuItem>
                )}

                {hasRole(['reviewer']) && (
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/reviewer/reviews" className="cursor-pointer">
                      <FileCheck className="h-4 w-4 mr-2" />
                      Assigned Reviews
                    </Link>
                  </DropdownMenuItem>
                )}

                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings" className="cursor-pointer">
                    <Settings className="h-4 w-4 mr-2" />
                    Account Settings
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-600 cursor-pointer"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}