'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { cn } from '@/lib/utils'
import { NotificationsMenu } from "@/components/dashboard/notifications-menu"
import {
    BookOpen,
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
    UserPlus,
    Menu,
} from '@/components/ui/icons'
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet"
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
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import { RoleSwitcher } from '@/components/dashboard/role-switcher'
import { normalizeRoleName, roleDisplayName } from '@/lib/role-utils'
import { SITE_CONFIG } from '@/lib/constants'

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
        label: 'Overview',
        icon: LayoutDashboard,
        roles: ['author', 'super-admin', 'reviewer', 'editor', 'chief_editor', 'associate_editor', 'managing_editor'],
        description: 'System Overview',
        priority: 1
    },

    // Author-specific items
    {
        href: '/dashboard/author/manuscripts',
        label: 'My Manuscripts',
        icon: FileText,
        roles: ['author'],
        description: 'View & manage submissions',
        priority: 2
    },
    {
        href: '/dashboard/author/reviews',
        label: 'Review Status',
        icon: MessageSquare,
        roles: ['author'],
        description: 'Track review progress',
        priority: 4
    },
    {
        href: '/dashboard/author/user-guide',
        label: 'User Guide',
        icon: BookOpen,
        roles: ['author'],
        description: 'How to use the system',
        priority: 5
    },

    // Reviewer-specific items
    {
        href: '/dashboard/reviewer/reviews',
        label: 'Assigned Reviews',
        icon: FileCheck,
        roles: ['reviewer'],
        description: 'Pending reviews',
        priority: 2
    },
    {
        href: '/dashboard/reviewer/user-guide',
        label: 'User Guide',
        icon: BookOpen,
        roles: ['reviewer'],
        description: 'Reviewer Excellence Guide',
        priority: 5
    },

    // Chief Editor-specific items
    {
        href: '/dashboard/chief-editor/manuscripts',
        label: 'All Manuscripts',
        icon: FileText,
        roles: ['chief_editor'],
        description: 'Manage all submissions',
        priority: 2
    },
    {
        href: '/dashboard/chief-editor/reviews',
        label: 'Reviews',
        icon: Users,
        roles: ['chief_editor'],
        description: 'Manage reviews',
        priority: 2.5
    },
    {
        href: '/dashboard/chief-editor/users',
        label: 'Users & Roles',
        icon: Users,
        roles: ['chief_editor'],
        description: 'Manage editors',
        priority: 3
    },
    {
        href: '/dashboard/chief-editor/issues',
        label: 'Journal Issues',
        icon: BookMarked,
        roles: ['chief_editor'],
        description: 'Create & manage issues',
        priority: 3.5
    },
    {
        href: '/dashboard/chief-editor/articles',
        label: 'Articles',
        icon: FileText,
        roles: ['chief_editor'],
        description: 'Manage all articles',
        priority: 4.5
    },

    {
        href: '/dashboard/chief-editor/user-guide',
        label: 'User Guide',
        icon: BookOpen,
        roles: ['chief_editor'],
        description: 'Editorial guidelines',
        priority: 5
    },

    // Associate Editor-specific items
    {
        href: '/dashboard/associate-editor/manuscripts',
        label: 'My Assignments',
        icon: FileText,
        roles: ['associate_editor'],
        description: 'Manuscripts assigned to you',
        priority: 2
    },
    {
        href: '/dashboard/associate-editor/reviews',
        label: 'Reviews',
        icon: Users,
        roles: ['associate_editor'],
        description: 'Monitor reviewer progress',
        priority: 2.5
    },
    {
        href: '/dashboard/associate-editor/decisions',
        label: 'Make Decisions',
        icon: Award,
        roles: ['associate_editor'],
        description: 'Submit editorial decisions',
        priority: 3
    },

    {
        href: '/dashboard/associate-editor/user-guide',
        label: 'User Guide',
        icon: BookOpen,
        roles: ['associate_editor'],
        description: 'How to use the system',
        priority: 4
    },

    // Managing Editor-specific items
    {
        href: '/dashboard/managing-editor/issues',
        label: 'Journal Issues',
        icon: BookMarked,
        roles: ['managing_editor'],
        description: 'Create & manage issues',
        priority: 2
    },
    {
        href: '/dashboard/managing-editor/articles',
        label: 'Articles',
        icon: FileText,
        roles: ['managing_editor'],
        description: 'Published articles',
        priority: 3
    },
    {
        href: '/dashboard/managing-editor/manuscripts',
        label: 'Accepted Manuscripts',
        icon: FileCheck,
        roles: ['managing_editor'],
        description: 'Ready for publication',
        priority: 4
    },
    {
        href: '/dashboard/managing-editor/user-guide',
        label: 'User Guide',
        icon: BookOpen,
        roles: ['managing_editor'],
        description: 'Editorial Operations Guide',
        priority: 5
    },

    // Super-admin-specific items
    {
        href: '/dashboard/super-admin/issues',
        label: 'Journal Issues',
        icon: BookMarked,
        roles: ['super-admin'],
        description: 'Create & manage issues',
        priority: 3
    },
    {
        href: '/dashboard/super-admin/articles',
        label: 'Articles',
        icon: FileText,
        roles: ['super-admin'],
        description: 'Manage all articles',
        priority: 3.5
    },
    {
        href: '/dashboard/super-admin/manuscripts',
        label: 'Manuscripts',
        icon: FileText,
        roles: ['super-admin'],
        description: 'Manage submissions',
        priority: 4
    },
    {
        href: '/dashboard/super-admin/reviewer-applications',
        label: 'Reviewer Apps',
        icon: UserPlus,
        roles: ['super-admin', 'chief_editor'],
        description: 'Manage Applications',
        priority: 4.5
    },
    {
        href: '/dashboard/super-admin/reviews',
        label: 'Review',
        icon: Users,
        roles: ['super-admin'],
        description: 'Assign & monitor reviews',
        priority: 5
    },
    {
        href: '/dashboard/super-admin/users',
        label: 'Users',
        icon: Users,
        roles: ['super-admin'],
        description: 'Manage all users',
        priority: 6
    },
    {
        href: '/dashboard/super-admin/stats',
        label: 'Stats & Analytics',
        icon: BarChart,
        roles: ['super-admin'],
        description: 'Review performance',
        priority: 7
    },
    {
        href: '/dashboard/super-admin/settings',
        label: 'System Settings',
        icon: Settings,
        roles: ['super-admin'],
        description: 'Configure platform',
        priority: 8
    },
    {
        href: '/dashboard/super-admin/user-guide',
        label: 'User Guide',
        icon: BookOpen,
        roles: ['super-admin'],
        description: 'System Administration Guide',
        priority: 9
    },
]

const normalizeRole = (role: string) => normalizeRoleName(role)

export function DashboardTopNav() {
    const pathname = usePathname()
    const { user, hasRole, logout } = useAuth()
    const router = useRouter()

    // Get user's primary role for display
    const userRoles = user?.roles || []
    const normalizedUserRoles = userRoles.map((role) => normalizeRole(role))
    const primaryRole = normalizedUserRoles[0] || 'author'
    const activeRoleSelection = React.useMemo(() => {
        if (typeof window === 'undefined') return primaryRole

        const saved = window.localStorage.getItem('activeRole')
        if (saved && normalizedUserRoles.includes(normalizeRole(saved))) {
            return saved
        }

        return primaryRole
    }, [normalizedUserRoles, primaryRole])

    // Filter items based on ALL user roles (not just primary)
    const accessibleItems = navItems.filter((item) =>
        item.roles.some((role) => normalizedUserRoles.includes(normalizeRole(role)))
    )

    // Sort by priority
    const sortedItems = [...accessibleItems].sort((a, b) => (a.priority || 99) - (b.priority || 99))

    // Group items by role category for dropdown
    const roleCategories = {
        author: accessibleItems.filter((item) =>
            item.roles.some((role) => normalizeRole(role) === 'author')
        ),
        reviewer: accessibleItems.filter((item) =>
            item.roles.some((role) => normalizeRole(role) === 'reviewer')
        ),
        editor: accessibleItems.filter((item) =>
            item.roles.some((role) => normalizeRole(role) === 'editor')
        ),
        'super-admin': accessibleItems.filter((item) =>
            item.roles.some((role) => normalizeRole(role) === 'super-admin')
        ),
        chief_editor: accessibleItems.filter((item) =>
            item.roles.some((role) => normalizeRole(role) === 'chief_editor')
        ),
    }

    // Get current active category based on pathname
    const getActiveCategory = () => {
        if (pathname.startsWith('/dashboard/super-admin')) return 'super-admin'
        if (pathname.startsWith('/dashboard/editor')) return 'editor'
        if (pathname.startsWith('/dashboard/chief-editor')) return 'chief_editor'
        if (pathname.startsWith('/dashboard/reviewer')) return 'reviewer'
        if (pathname.startsWith('/dashboard/author')) return 'author'
        return primaryRole
    }

    const activeCategory = getActiveCategory()

    // Items to display in main navigation (based on active category)
    const displayItems = roleCategories[activeCategory as keyof typeof roleCategories] || sortedItems

    // Other categories the user has access to (for dropdown)
    // const otherCategories = Object.entries(roleCategories).filter(
    //     ([category, items]) => category !== activeCategory && items.length > 0
    // )

    const handleLogout = async () => {
        await logout()
        router.push('/')
    }

    // Get display name for role
    const getRoleDisplayName = (role: string) => roleDisplayName(role)

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
            <div className="bg-mubas-process-blue text-white">
                <div className="xl:w-[95%] mx-auto flex items-center justify-between gap-4 px-4 py-1.5 lg:px-8">
                    <p className="text-[11px] font-normal text-white/95 truncate">
                        {SITE_CONFIG.PUBLISHER_STATEMENT}
                    </p>
                    <Link
                        href="/issues"
                        className="hidden sm:inline-flex shrink-0 text-[11px] font-medium text-white/90 hover:text-mubas-gold transition-colors"
                    >
                        Public Journal
                    </Link>
                </div>
            </div>
            <div className="xl:w-[95%] mx-auto px-4 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href={(function () {
                        const r = activeRoleSelection || primaryRole
                        const map: Record<string, string> = {
                            author: '/dashboard/author',
                            reviewer: '/dashboard/reviewer',
                            editor: '/dashboard/editor',
                            'super-admin': '/dashboard/super-admin',
                            chief_editor: '/dashboard/chief-editor',
                            associate_editor: '/dashboard/associate-editor',
                            managing_editor: '/dashboard/managing-editor',
                            editorial_board: '/dashboard/author'
                        }
                        return map[normalizeRole(r)] || '/dashboard'
                    })()} className="text-base font-semibold text-primary whitespace-nowrap">
                        <Logo
                            brandName="mjasi"
                            type="horizontal"
                            variant="main"
                            format="svg"
                            width={180}
                            height={40}
                            alt="MJASI logo"
                            className="flex w-[10em]"
                            priority
                        />
                    </Link>

                    {/* Mobile Navigation Trigger */}
                    <div className="flex md:hidden items-center gap-2">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-gray-700">
                                    <Menu className="h-6 w-6" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-[300px] sm:w-[350px] p-0 flex flex-col">
                                <SheetHeader className="p-6 border-b text-left">
                                    <SheetTitle className="flex items-center gap-2">
                                        <Logo
                                            brandName="mjasi"
                                            type="horizontal"
                                            variant="main"
                                            format="svg"
                                            width={140}
                                            height={30}
                                            alt="MJASI logo"
                                            className="flex"
                                        />
                                    </SheetTitle>
                                </SheetHeader>
                                <div className="flex-1 py-4 overflow-y-auto">
                                    <div className="px-4 mb-4">
                                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Navigation</p>
                                        <nav className="space-y-1">
                                            {displayItems.map((item) => {
                                                const isActive = pathname === item.href || (pathname.startsWith(item.href + '/') && item.href !== '/dashboard')
                                                const Icon = item.icon
                                                return (
                                                    <Link
                                                        key={item.href}
                                                        href={item.href}
                                                        className={cn(
                                                            'flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-md transition-all',
                                                            isActive
                                                                ? 'bg-mubas-process-blue/10 text-mubas-process-blue'
                                                                : 'text-gray-700 hover:bg-gray-100'
                                                        )}
                                                    >
                                                        <Icon className="h-5 w-5" />
                                                        {item.label}
                                                    </Link>
                                                )
                                            })}
                                        </nav>
                                    </div>

                                    <div className="px-4 mt-8 pt-8 border-t border-gray-100">
                                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-2">Account</p>
                                        <div className="space-y-1">
                                            <Link
                                                href="/dashboard/profile"
                                                className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-all"
                                            >
                                                <User className="h-5 w-5" />
                                                Profile Settings
                                            </Link>
                                            <Button
                                                variant="ghost"
                                                onClick={handleLogout}
                                                className="w-full justify-start gap-3 px-3 py-3 text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 rounded-md h-auto"
                                            >
                                                <LogOut className="h-5 w-5" />
                                                Logout
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6 bg-gray-50 border-t space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-mubas-process-blue flex items-center justify-center text-white font-bold">
                                            {user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-gray-900 truncate">{user?.name}</p>
                                            <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                                        </div>
                                    </div>
                                    <p className="border-t border-gray-200 pt-3 text-[11px] leading-relaxed text-gray-500">
                                        {SITE_CONFIG.PUBLISHER_STATEMENT}
                                    </p>
                                </div>
                            </SheetContent>
                        </Sheet>
                        <NotificationsMenu />
                    </div>

                    {/* Main Navigation */}
                    <nav className="hidden md:flex items-center gap-1 justify-center flex-1 mx-auto flex w-fit">
                        {displayItems.slice(0, 4).map((item) => {
                            const isDashboardHome = item.href === '/dashboard'

                            const isActive = isDashboardHome
                                ? pathname === '/dashboard'
                                : (pathname === item.href || (pathname.startsWith(item.href + '/') && item.href !== '/dashboard')) &&
                                // Prevent "My Manuscripts" from being active on "Submit New"
                                !(item.href === '/dashboard/author/manuscripts' && pathname.includes('/new'))

                            const Icon = item.icon

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={cn(
                                        'flex items-center gap-2 px-3 py-2 text-sm border transition-all',
                                        isActive
                                            ? 'text-mubas-process-blue font-semibold border-transparent'
                                            : 'text-gray-700 border-transparent hover:border-gray-50 hover:bg-gray-50'
                                    )}
                                >
                                    <Icon className="h-4 w-4 my-auto" />
                                    <span className='my-auto flex h-fit leading-[100%]'>{item.label}</span>
                                </Link>
                            )
                        })}

                        {/* More dropdown if more than 5 items */}
                        {displayItems.length > 4 && (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="gap-2 border-none hover:bg-white/0 text-gray-700 hover:text-mubas-process-blue outline-none focu:outline-none focus:border-none"
                                    >
                                        More
                                        <ChevronDown className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-64 bg-mubas-process-blue">
                                    <DropdownMenuLabel className='text-white font-bold'>More Options</DropdownMenuLabel>
                                    <DropdownMenuSeparator className='bg-white/30' />
                                    {displayItems.slice(4).map((item) => {
                                        const Icon = item.icon
                                        return (
                                            <DropdownMenuItem key={item.href} asChild className='hover:bg-mubas-dark-blue'>
                                                <Link
                                                    href={item.href}
                                                    className="flex items-center gap-2 cursor-pointer text-white hover:bg-mubas-dark-blue"
                                                >
                                                    <Icon className="h-4 w-4 text-white" />
                                                    <div>
                                                        <div className="font-medium">{item.label}</div>
                                                        <div className="text-xs">{item.description}</div>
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
                        <div className="hidden sm:block">
                            <RoleSwitcher />
                        </div>
                        {/* Notifications Menu (Desktop) */}
                        <div className="hidden md:flex">
                            <NotificationsMenu />
                        </div>

                        {/* View Site Button */}
                        <Button
                            variant="outline"
                            size="sm"
                            asChild
                            className="hidden sm:flex gap-2 hover:text-white rounded-full px-3 border-gray-300 hover:bg-mubas-process-blue hover:border-mubas-process-blue"
                        >
                            <Link href="/" className='flex flex-row'>
                                <Globe className="h-4 w-4 flex my-auto" />
                            </Link>
                        </Button>

                        {/* User Menu */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="gap-2 border-gray-300 px-4 rounded-full hover:border-gray-400"
                                >
                                    <User className="h-4 w-4" />
                                    <span className="text-sm hidden sm:inline font-medium">
                                        {user?.name?.split(' ')[1] || 'User'}
                                    </span>
                                    <ChevronDown className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-72 mt-1 bg-white">
                                <DropdownMenuLabel>
                                    <div className="space-y-1">
                                        <p className="font-semibold text-sm" style={{ color: "#25215d" }}>{user?.name}</p>
                                        <p className="text-xs text-gray-500">{user?.email}</p>
                                        <div className="flex flex-wrap gap-1 mt-2">
                                            {userRoles.map((role) => (
                                                <span
                                                    key={role}
                                                    className="text-[9px] font-bold px-2 py-0.5 border rounded-full uppercase tracking-widest"
                                                    style={{
                                                        backgroundColor: role === 'super-admin' ? "#25215d" :
                                                            role === 'chief_editor' ? "#1782c5" :
                                                                role === 'reviewer' ? "#edd899" : "#1782c5",
                                                        color: role === 'reviewer' ? "#25215d" : "white",
                                                        borderColor: role === 'super-admin' ? "#25215d" :
                                                            role === 'chief_editor' ? "#1782c5" :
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
                                    <Link href={(function () {
                                        const r = activeRoleSelection || primaryRole
                                        const map: Record<string, string> = {
                                            author: '/dashboard/author',
                                            reviewer: '/dashboard/reviewer',
                                            editor: '/dashboard/editor',
                                            'super-admin': '/dashboard/super-admin',
                                            chief_editor: '/dashboard/chief-editor',
                                            associate_editor: '/dashboard/associate-editor',
                                            managing_editor: '/dashboard/managing-editor'
                                        }
                                        return map[normalizeRole(r)] || '/dashboard'
                                    })()} className="cursor-pointer">
                                        <Home className="h-4 w-4 mr-2" />
                                        Overview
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

                                {hasRole(['super-admin']) && (
                                    <DropdownMenuItem asChild>
                                        <Link href="/dashboard/super-admin/settings" className="cursor-pointer">
                                            <Settings className="h-4 w-4 mr-2" />
                                            System Settings
                                        </Link>
                                    </DropdownMenuItem>
                                )}

                                <DropdownMenuItem asChild>
                                    <Link href="/dashboard/profile" className="cursor-pointer">
                                        <User className="h-4 w-4 mr-2" />
                                        Profile Settings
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
