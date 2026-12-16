"use client"

import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAdminStats, useAdminActivity } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Users, FileText, BookOpen, BookMarked, Settings, UserPlus, BarChart, AlertTriangle, CheckCircle, Clock, Shield, Database } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function SuperAdminDashboardPage() {
  const { data: stats, isLoading: statsLoading, error: statsError } = useAdminStats()
  const { data: activityData, isLoading: activityLoading, error: activityError } = useAdminActivity(5)

  // Map icon strings to Lucide components
  const iconMap: Record<string, any> = {
    "user-plus": UserPlus,
    "file-text": FileText,
    "check-circle": CheckCircle,
    "book-open": BookOpen,
    "shield": Shield,
    "clock": Clock,
    "alert-triangle": AlertTriangle,
    "users": Users,
  }


  // Define color schemes for stat cards using MUBAS colors
  const statCardConfigs = [
    {
      label: "Total Users",
      icon: Users,
      value: stats?.total_users || 0,
      change: "+12%",
      trend: "up",
      color: "#1782c5",
      hoverColor: "#1473b3"
    },
    {
      label: "Manuscripts",
      icon: FileText,
      value: stats?.total_manuscripts || 0,
      change: "+8%",
      trend: "up",
      color: "#25215d",
      hoverColor: "#1e1a4a"
    },
    {
      label: "Published Articles",
      icon: BookOpen,
      value: stats?.total_articles || 0,
      change: "+5%",
      trend: "up",
      color: "#edd899",
      hoverColor: "#e6ca80",
      textColor: "#25215d"
    },
    {
      label: "Journal Issues",
      icon: BookMarked,
      value: stats?.total_issues || 0,
      change: "+3",
      trend: "up",
      color: "#1782c5",
      hoverColor: "#1473b3"
    },
  ]

  const userRoles = [
    { role: "Super Admin", count: stats?.users_by_role?.admin ?? stats?.users_by_role?.["super-admin"] ?? stats?.users_by_role?.super_admin ?? 0, color: "#25215d", icon: Shield },
    { role: "Chief Editor", count: stats?.users_by_role?.chief_editor || 0, color: "#1782c5", icon: Settings },
    { role: "Managing Editor", count: stats?.users_by_role?.managing_editor || 0, color: "#edd899", icon: Settings },
    { role: "Associate Editor", count: stats?.users_by_role?.associate_editor || 0, color: "#25215d", icon: Settings },
    { role: "Reviewer", count: stats?.users_by_role?.reviewer || 0, color: "#1782c5", icon: Users },
    { role: "Author", count: stats?.users_by_role?.author || 0, color: "#edd899", icon: UserPlus },
  ]

  const quickActions = [
    { label: "Manage Users", icon: Users, href: "/dashboard/super-admin/users", color: "#1782c5" },
    { label: "All Manuscripts", icon: FileText, href: "/dashboard/super-admin/manuscripts", color: "#25215d" },
    { label: "Manage Issues", icon: BookMarked, href: "/dashboard/super-admin/issues", color: "#edd899" },
    { label: "System Settings", icon: Settings, href: "/dashboard/super-admin/settings", color: "#1782c5" },
    { label: "Analytics", icon: BarChart, href: "/dashboard/super-admin/analytics", color: "#25215d" },
    { label: "Database", icon: Database, href: "/dashboard/super-admin/database", color: "#1782c5" },
  ]

  const recentActivity = activityData || []

  return (
    <RequireRole roles={["super-admin"]}>
      {statsError && (
        <div className="mb-4 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          Failed to load super-admin stats. Check that you are logged in with a super-admin account.
        </div>
      )}

      <div className="space-y-8">
        {/* Header */}
        <div className="border-b border-gray-200 pb-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 flex items-center justify-center border bg-mubas-gold border-mubas-gold">
                  <Shield className="h-5 w-5 text-mubas-dark-blue" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-mubas-dark-blue">Super Admin Dashboard</h1>
                  <p className="text-gray-600">System overview and administrative controls</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 my-auto">
              <div className="text-right">
                <div className="text-sm text-gray-500">Last updated</div>
                <div className="text-sm font-medium" style={{ color: "#25215d" }}>Just now</div>
              </div>
              <div className="w-2 h-2 bg-green-500"></div>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold" style={{ color: "#25215d" }}>System Overview</h2>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500"></div>
                <span>All systems operational</span>
              </div>
            </div>
          </div>

          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {statCardConfigs.map((config) => {
              const Icon = config.icon
              return (
                <Card
                  key={config.label}
                  className="bg-white border gap-0 border-white hover:border-gray-200 transition-all group"
                >
                  <CardHeader className="">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-bold uppercase tracking-wide text-gray-500">
                        {config.label}
                      </CardTitle>
                      <div
                        className="w-14 h-14 flex rounded-[2em] items-center justify-center transition-colors group-hover:scale-105"
                        style={{ backgroundColor: config.color, color: config.textColor || "white" }}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="">
                    {statsLoading ? (
                      <div className="flex items-center gap-3">
                        <LoadingSpinner size="sm" />
                        <span className="text-gray-500">Loading...</span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="text-3xl font-bold" style={{ color: "#25215d" }}>{config.value}</div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-sm font-medium ${config.trend === "up" ? "text-green-600" : "text-red-600"
                              }`}
                          >
                            {config.change} {config.trend === "up" ? "↗" : "↘"}
                          </span>
                          <span className="text-sm text-gray-500">from last month</span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - User Roles */}
          <div className="lg:col-span-2 space-y-8">
            {/* User Roles Distribution */}
            <Card className="border border-gray-100 bg-white">
              <CardHeader className="border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>User Roles Distribution</CardTitle>
                    <CardDescription>Breakdown of user accounts by role</CardDescription>
                  </div>
                  <Link
                    href="/dashboard/super-admin/users"
                    className="text-sm font-medium hover:underline"
                    style={{ color: "#1782c5" }}
                  >
                    View all →
                  </Link>
                </div>
              </CardHeader>
              <CardContent className="pt-3">
                {statsLoading ? (
                  <div className="flex justify-center py-12">
                    <LoadingSpinner />
                  </div>
                ) : (
                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
                    {userRoles.map((item) => {
                      const Icon = item.icon
                      return (
                        <div
                          key={item.role}
                          className="border border-gray-200 p-5 hover:border-gray-300 transition-colors"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-10 h-10 flex items-center justify-center"
                                style={{ backgroundColor: item.color, color: item.role === "Reviewer" ? "#25215d" : "white" }}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <span className="font-bold" style={{ color: "#25215d" }}>
                                {item.role}
                              </span>
                            </div>
                            <div className="text-2xl font-bold" style={{ color: item.color }}>
                              {item.count}
                            </div>
                          </div>
                          <div className="h-2 w-full bg-gray-100 overflow-hidden">
                            <div
                              className="h-full transition-all duration-500"
                              style={{
                                width: `${(item.count / (stats?.total_users || 1)) * 100}%`,
                                backgroundColor: item.color
                              }}
                            ></div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border bg-white border-gray-100">
              <CardHeader className="border-b border-gray-100 pb-4">
                <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>Recent Activity</CardTitle>
                <CardDescription>Latest system events and user actions</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  {activityLoading && (
                    <div className="flex justify-center py-6">
                      <LoadingSpinner />
                    </div>
                  )}
                  {activityError && (
                    <div className="text-center py-6 text-red-500 text-sm">
                      Failed to load recent activity.
                    </div>
                  )}
                  {!activityLoading && !activityError && recentActivity.length === 0 && (
                    <div className="text-center py-6 text-gray-500 text-sm">
                      No recent activity found.
                    </div>
                  )}
                  {recentActivity.map((activity, index) => {
                    const Icon = iconMap[activity.icon] || Clock
                    return (
                      <div
                        key={activity.id || index}
                        className="flex items-center gap-4 p-4 border border-gray-100 hover:border-gray-200 transition-colors"
                      >
                        <div
                          className="w-10 h-10 flex items-center justify-center"
                          style={{
                            backgroundColor: activity.type === "warning" ? "#fef3c7" :
                              activity.type === "success" ? "#d1fae5" : "#e0f2fe",
                            color: activity.type === "warning" ? "#92400e" :
                              activity.type === "success" ? "#065f46" : "#0c4a6e"
                          }}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900">{activity.action}</div>
                          <div className="text-sm text-gray-500">by {activity.user}</div>
                        </div>
                        <div className="text-sm text-gray-400">{activity.time}</div>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Quick Actions & System Status */}
          <div className="space-y-8">
            {/* Quick Actions */}
            <Card className="border bg-white border-gray-100">
              <CardHeader className="border-b border-gray-100 pb-4">
                <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>Quick Actions</CardTitle>
                <CardDescription>Administrative tasks</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid gap-2">
                  {quickActions.map((action) => {
                    const Icon = action.icon
                    return (
                      <Link
                        key={action.label}
                        href={action.href}
                        className="flex items-center gap-3 p-4 border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all group"
                      >
                        <div
                          className="w-10 h-10 flex items-center justify-center group-hover:scale-110 transition-transform"
                          style={{ backgroundColor: action.color, color: "white" }}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-gray-900 group-hover:underline">{action.label}</div>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="w-6 h-6 border border-gray-300 flex items-center justify-center">
                            →
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card className="border bg-white border-gray-100">
              <CardHeader className="border-b border-gray-100 pb-4">
                <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>System Status</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 flex items-center justify-center bg-green-100">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Database</div>
                        <div className="text-sm text-gray-500">Connected and responsive</div>
                      </div>
                    </div>
                    <div className="text-sm text-green-600 font-medium">Online</div>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 flex items-center justify-center bg-green-100">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Email Service</div>
                        <div className="text-sm text-gray-500">SMTP operational</div>
                      </div>
                    </div>
                    <div className="text-sm text-green-600 font-medium">Online</div>
                  </div>

                  <div className="flex items-center justify-between p-4 border border-gray-100 bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 flex items-center justify-center bg-yellow-100">
                        <Clock className="h-5 w-5 text-yellow-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Backup System</div>
                        <div className="text-sm text-gray-500">Last backup: 2 hours ago</div>
                      </div>
                    </div>
                    <div className="text-sm text-yellow-600 font-medium">Pending</div>
                  </div>
                </div>

                <div className="mt-6 p-4 border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-sm font-medium text-gray-900">Storage Usage</div>
                    <div className="text-sm text-gray-500">65% used</div>
                  </div>
                  <div className="h-2 w-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full transition-all duration-500"
                      style={{
                        width: "65%",
                        backgroundColor: "#1782c5"
                      }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </RequireRole>
  )
}