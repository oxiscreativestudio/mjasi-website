"use client"

import { useState } from "react"
import Link from "next/link"
import { useReviewerApplications } from "@/hooks/use-api"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import {
    ChevronRight,
    MoreHorizontal,
    Search,
    Filter,
    UserCheck,
    UserX,
    Clock,
    Eye,
    FileText
} from "@/components/ui/icons"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

export default function ReviewerApplicationsPage() {
    const [page, setPage] = useState(1)
    const [status, setStatus] = useState<string | undefined>(undefined)
    const [search, setSearch] = useState("")

    const { data, isLoading, error } = useReviewerApplications({
        page,
        status,
        q: search
    })

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "approved":
                return <Badge className="bg-green-100 text-green-700 border-green-200">Approved</Badge>
            case "declined":
                return <Badge className="bg-red-100 text-red-700 border-red-200">Declined</Badge>
            case "pending":
            default:
                return <Badge className="bg-amber-100 text-amber-700 border-amber-200">Pending</Badge>
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-mubas-dark-blue">Reviewer Applications</h1>
                    <p className="text-gray-500">Manage and review applications for peer reviewers.</p>
                </div>
            </div>

            <Card>
                <CardHeader className="pb-3">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search by name, email, or affiliation..."
                                className="pl-9"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="flex items-center gap-2">
                                        <Filter className="h-4 w-4" />
                                        Status: {status || "All"}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48">
                                    <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={() => setStatus(undefined)}>All</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setStatus("pending")}>Pending</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setStatus("approved")}>Approved</DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => setStatus("declined")}>Declined</DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="flex justify-center py-20">
                            <LoadingSpinner />
                        </div>
                    ) : error ? (
                        <div className="text-center py-20 text-red-500">
                            <p>Failed to load applications. Please try again later.</p>
                        </div>
                    ) : !data?.data || data.data.length === 0 ? (
                        <div className="text-center py-20 bg-gray-50 rounded-lg border border-dashed">
                            <UserCheck className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <h3 className="text-lg font-medium text-gray-900">No applications found</h3>
                            <p className="text-gray-500">No reviewer applications match your current filters.</p>
                        </div>
                    ) : (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Applicant</TableHead>
                                        <TableHead>Institution</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead>Submitted</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {data.data.map((app) => (
                                        <TableRow key={app.id}>
                                            <TableCell>
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-gray-900">{app.full_name}</span>
                                                    <span className="text-xs text-gray-500">{app.institutional_email}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-col max-w-[200px]">
                                                    <span className="truncate" title={app.institution}>{app.institution}</span>
                                                    <span className="text-xs text-gray-500 truncate" title={app.position}>{app.position}</span>
                                                </div>
                                            </TableCell>
                                            <TableCell>{getStatusBadge(app.status)}</TableCell>
                                            <TableCell className="text-sm text-gray-500">
                                                {app.created_at ? format(new Date(app.created_at), "MMM d, yyyy") : "N/A"}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button asChild variant="ghost" size="sm" className="h-8 w-8 p-0">
                                                    <Link href={`/dashboard/super-admin/reviewer-applications/${app.id}`}>
                                                        <Eye className="h-4 w-4" />
                                                        <span className="sr-only">View</span>
                                                    </Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    )}

                    {data?.meta && data.meta.last_page > 1 && (
                        <div className="flex items-center justify-between py-4">
                            <p className="text-sm text-gray-500">
                                Showing {data.data.length} of {data.meta.total} applications
                            </p>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={page === 1}
                                    onClick={() => setPage(p => p - 1)}
                                >
                                    Previous
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={page === data.meta.last_page}
                                    onClick={() => setPage(p => p + 1)}
                                >
                                    Next
                                </Button>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
