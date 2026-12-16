import { cn } from "@/lib/utils"
import type { ManuscriptStatus, IssueStatus, ReviewDecision } from "@/lib/types"

type StatusType = ManuscriptStatus | IssueStatus | ReviewDecision | "pending" | "submitted" | "invited" | "in_progress" | "overdue" | "declined" | "cancelled"

const statusStyles: Record<string, string> = {
  submitted: "bg-blue-100 text-mubas-dark-blue border-mubas-process-blue",
  under_review: "bg-yellow-100 text-mubas-dark-blue border-mubas-gold",
  revision_required: "bg-orange-100 text-mubas-dark-blue border-orange-400",
  accepted: "bg-emerald-100 text-emerald-800 border-emerald-400",
  rejected: "bg-red-100 text-red-800 border-red-400",
  published: "bg-indigo-100 text-indigo-800 border-indigo-400",
  draft: "bg-gray-100 text-gray-800 border-gray-300",
  pending: "bg-mubas-gold text-mubas-dark-blue border-mubas-gold",
  accept: "bg-emerald-100 text-emerald-800 border-emerald-400",
  minor_revision: "bg-sky-100 text-sky-800 border-sky-300",
  major_revision: "bg-orange-100 text-orange-800 border-orange-400",
  reject: "bg-red-100 text-red-800 border-red-400",
  invited: "bg-gray-100 text-gray-600 border-gray-200",
  in_progress: "bg-blue-600 text-white border-blue-700",
  overdue: "bg-red-600 text-white border-red-700",
  declined: "bg-red-50 text-red-600 border-red-200",
  cancelled: "bg-gray-100 text-gray-500 border-gray-200",
}

const statusLabels: Record<string, string> = {
  submitted: "Submitted",
  under_review: "Under Review",
  revision_required: "Revision Required",
  accepted: "Accepted",
  rejected: "Rejected",
  published: "Published",
  draft: "Draft",
  pending: "Pending",
  accept: "Accept",
  minor_revision: "Minor Revision",
  major_revision: "Major Revision",
  reject: "Reject",
  invited: "Invited",
  in_progress: "In Progress",
  overdue: "Overdue",
  declined: "Declined",
  cancelled: "Cancelled",
}

interface StatusBadgeProps {
  status: StatusType
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
        statusStyles[status] || "bg-gray-100 text-gray-800 border-gray-200",
        className,
      )}
    >
      {statusLabels[status] || status}
    </span>
  )
}
