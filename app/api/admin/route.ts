import { NextResponse } from 'next/server'

// Mock data - this should be replaced with actual database calls
const mockQuickActions = [
    { label: "Manage Users", icon: "Users", href: "/dashboard/super-admin/users", color: "#1782c5" },
    { label: "All Manuscripts", icon: "FileText", href: "/dashboard/editor/manuscripts", color: "#25215d" },
    { label: "Manage Issues", icon: "BookMarked", href: "/dashboard/editor/issues", color: "#edd899" },
    { label: "System Settings", icon: "Settings", href: "/dashboard/super-admin/settings", color: "#1782c5" },
    { label: "Database", icon: "Database", href: "/dashboard/super-admin/database", color: "#1782c5" },
]

const mockRecentActivity = [
    { id: 1, action: "New user registration", user: "John Doe", time: new Date(Date.now() - 5 * 60 * 1000).toISOString(), type: "success", icon: "UserPlus" },
    { id: 2, action: "Manuscript submission", user: "Sarah Johnson", time: new Date(Date.now() - 15 * 60 * 1000).toISOString(), type: "info", icon: "FileText" },
    { id: 3, action: "Review completed", user: "Prof. Ahmed", time: new Date(Date.now() - 60 * 60 * 1000).toISOString(), type: "success", icon: "CheckCircle" },
    { id: 4, action: "Issue published", user: "Editor", time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), type: "info", icon: "BookOpen" },
    { id: 5, action: "System update", user: "Super Admin", time: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), type: "info", icon: "RefreshCw" },
]

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const path = searchParams.get('path')

        switch (path) {
            case 'quick-actions':
                return NextResponse.json(mockQuickActions)
            case 'recent-activity': {
                const limit = Number.parseInt(searchParams.get('limit') || '5', 10)
                return NextResponse.json(mockRecentActivity.slice(0, limit))
            }
            default:
                return NextResponse.json({ error: 'Invalid path' }, { status: 400 })
        }
    } catch (error) {
        console.error('Admin API error:', error)
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
