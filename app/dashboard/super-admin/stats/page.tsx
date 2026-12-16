"use client"

import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAdminStats } from "@/hooks/use-api"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Users, FileText, BookOpen, BookMarked, TrendingUp, BarChart, Calendar, Clock, CheckCircle, AlertCircle, Download, RefreshCw, Globe, Shield, Award } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AdminStatsPage() {
    const { data: stats, isLoading, mutate } = useAdminStats()
    const [timeRange, setTimeRange] = useState("all")
    const [chartType, setChartType] = useState("bar")

    const timeOptions = [
        { value: "7d", label: "Last 7 days" },
        { value: "30d", label: "Last 30 days" },
        { value: "90d", label: "Last 90 days" },
        { value: "ytd", label: "Year to date" },
        { value: "all", label: "All time" },
    ]

    // Icon mapping for string icon names from backend
    const iconMap: Record<string, any> = {
        Users,
        FileText,
        BookOpen,
        BookMarked,
        TrendingUp,
        Clock,
        CheckCircle,
        AlertCircle,
    }

    // Use backend formatted data if available, otherwise fallback to manual construction
    const mainStats = stats?.main_stats?.map(stat => ({
        ...stat,
        icon: iconMap[stat.icon] || Users
    })) || []

    const userRoles = stats?.user_roles_formatted || []

    const manuscriptStatuses = stats?.manuscript_statuses_formatted || []

    const reviewPerformance = stats?.review_performance?.map(metric => ({
        ...metric,
        icon: iconMap[metric.icon] || Clock
    })) || []

    // Calculate total manuscripts for percentage display
    const totalManuscripts = stats?.total_manuscripts || 0


    return (
        <RequireRole roles={["super-admin"]}>
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 flex items-center justify-center border" style={{ borderColor: "#25215d" }}>
                                <BarChart className="h-6 w-6" style={{ color: "#25215d" }} />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold" style={{ color: "#25215d" }}>System Analytics</h1>
                                <p className="text-gray-600 mt-1">Comprehensive statistics and performance metrics</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button
                                variant="outline"
                                size="sm"
                                className="border-gray-200 hover:bg-gray-50"
                                onClick={() => mutate()}
                            >
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Refresh Data
                            </Button>
                            <Button variant="outline" size="sm" className="border-gray-200 hover:bg-gray-50">
                                <Download className="h-4 w-4 mr-2" />
                                Export Report
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Time Range Controls */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold" style={{ color: "#25215d" }}>System Overview</h2>
                        <p className="text-sm text-gray-600">Key performance indicators and metrics</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <Select value={timeRange} onValueChange={setTimeRange}>
                            <SelectTrigger className="w-48 border border-gray-300">
                                <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                                <SelectValue placeholder="Select time range" />
                            </SelectTrigger>
                            <SelectContent>
                                {timeOptions.map((option) => (
                                    <SelectItem key={option.value} value={option.value}>
                                        {option.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {/* Main Statistics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mainStats.map((stat, index) => {
                        const Icon = stat.icon
                        return (
                            <Card key={index} className="border border-gray-200 hover:border-gray-300 transition-colors">
                                <CardContent className="">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <div className="flex items-center gap-2 mb-2">
                                                <div
                                                    className="w-10 h-10 flex items-center justify-center"
                                                    style={{ backgroundColor: stat.color, color: stat.color === "#edd899" ? "#25215d" : "white" }}
                                                >
                                                    <Icon className="h-5 w-5" />
                                                </div>
                                                <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                                                    {stat.label}
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <div className="text-3xl font-bold" style={{ color: "#25215d" }}>{stat.value}</div>
                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className={`text-sm font-medium ${stat.trend === "up" ? "text-green-600" : "text-red-600"
                                                            }`}
                                                    >
                                                        {stat.change} {stat.trend === "up" ? "↗" : "↘"}
                                                    </span>
                                                    <span className="text-sm text-gray-500">vs previous period</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-4 border-t border-gray-100">
                                        <p className="text-sm text-gray-600">{stat.description}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>

                {/* Detailed Analytics */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* User Distribution */}
                    <Card className="border border-gray-200">
                        <CardHeader className="border-b border-gray-100">
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5" style={{ color: "#1782c5" }} />
                                <span className="text-lg font-bold" style={{ color: "#25215d" }}>User Distribution</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="space-y-4">
                                {userRoles.map((role, index) => (
                                    <div key={index} className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <span className="font-medium text-gray-900">{role.role}</span>
                                            <span className="font-bold" style={{ color: "#25215d" }}>{role.count}</span>
                                        </div>
                                        <div className="h-2 w-full bg-gray-100 overflow-hidden">
                                            <div
                                                className="h-full transition-all duration-500"
                                                style={{
                                                    width: role.percentage,
                                                    backgroundColor: role.color
                                                }}
                                            ></div>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600">{role.percentage} of total users</span>
                                            <span className="font-medium" >{role.percentage}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Manuscript Status */}
                    <Card className="border border-gray-200">
                        <CardHeader className="border-b border-gray-100">
                            <CardTitle className="flex items-center gap-2">
                                <FileText className="h-5 w-5" style={{ color: "#25215d" }} />
                                <span className="text-lg font-bold" style={{ color: "#25215d" }}>Manuscript Status</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="space-y-4">
                                {manuscriptStatuses.map((status, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 border border-gray-100 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-3 h-3"
                                                style={{ backgroundColor: status.color }}
                                            ></div>
                                            <span className="font-medium text-gray-900">{status.status}</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold" style={{ color: "#25215d" }}>{status.count}</span>
                                            <span className="text-sm text-gray-500">
                                                {status.percentage || `${totalManuscripts > 0 ? Math.round((status.count / totalManuscripts) * 100) : 0}%`}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                                <div className="mt-4 pt-4 border-t border-gray-100">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-gray-600">Total Manuscripts in System</span>
                                        <span className="font-bold" style={{ color: "#1782c5" }}>{totalManuscripts}</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Performance Metrics */}
                <Card className="border border-gray-200">
                    <CardHeader className="border-b border-gray-100">
                        <CardTitle className="flex items-center gap-2">
                            <BarChart className="h-5 w-5" style={{ color: "#edd899" }} />
                            <span className="text-lg font-bold" style={{ color: "#25215d" }}>Review Performance</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {reviewPerformance.map((metric, index) => {
                                const Icon = metric.icon
                                return (
                                    <div key={index} className="border border-gray-200 p-6">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="w-10 h-10 flex items-center justify-center bg-gray-100">
                                                <Icon className="h-5 w-5" style={{ color: "#1782c5" }} />
                                            </div>
                                            <div className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                                                {metric.metric}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex items-baseline gap-2">
                                                <div className="text-2xl font-bold" style={{ color: "#25215d" }}>{metric.value}</div>
                                                <div className="text-gray-600">{metric.unit}</div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <span
                                                    className={`text-sm font-medium ${metric.trend === "up" ? "text-green-600" : "text-red-600"
                                                        }`}
                                                >
                                                    {metric.change} {metric.trend === "up" ? "↗" : "↘"}
                                                </span>
                                                <span className="text-sm text-gray-500">from last period</span>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Platform Health */}
                <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
                    <Card className="border border-gray-200">
                        <CardHeader className="border-b border-gray-100">
                            <CardTitle className="flex items-center gap-2">
                                <Shield className="h-5 w-5" style={{ color: "#1782c5" }} />
                                <span className="text-lg font-bold" style={{ color: "#25215d" }}>Platform Health</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 border border-gray-100 bg-green-50">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 flex items-center justify-center bg-green-100">
                                            <CheckCircle className="h-5 w-5 text-green-600" />
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-900">System Status</div>
                                            <div className="text-sm text-gray-600">All services operational</div>
                                        </div>
                                    </div>
                                    <div className="text-sm text-green-600 font-medium">Online</div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="border border-gray-200 p-4">
                                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Uptime</div>
                                        <div className="text-2xl font-bold" style={{ color: "#25215d" }}>99.98%</div>
                                    </div>
                                    <div className="border border-gray-200 p-4">
                                        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Response Time</div>
                                        <div className="text-2xl font-bold" style={{ color: "#1782c5" }}>142ms</div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border border-gray-200 hidden">
                        <CardHeader className="border-b border-gray-100">
                            <CardTitle className="flex items-center gap-2">
                                <Globe className="h-5 w-5" style={{ color: "#edd899" }} />
                                <span className="text-lg font-bold" style={{ color: "#25215d" }}>Geographic Distribution</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="space-y-4">
                                {[
                                    { country: "Malawi", users: 45, percentage: "25%" },
                                    { country: "South Africa", users: 32, percentage: "18%" },
                                    { country: "United Kingdom", users: 28, percentage: "16%" },
                                    { country: "United States", users: 24, percentage: "13%" },
                                    { country: "Other", users: 51, percentage: "28%" },
                                ].map((item, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 border border-gray-100 hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 flex items-center justify-center bg-gray-100">
                                                <Globe className="h-4 w-4" style={{ color: "#1782c5" }} />
                                            </div>
                                            <span className="font-medium text-gray-900">{item.country}</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-bold" style={{ color: "#25215d" }}>{item.users} users</span>
                                            <span className="text-sm text-gray-500">{item.percentage}</span>
                                        </div>
                                    </div>
                                ))}
                                <div className="mt-4 pt-4 border-t border-gray-100 text-center">
                                    <p className="text-sm text-gray-600">Active users from 28 countries</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </RequireRole>
    )
}