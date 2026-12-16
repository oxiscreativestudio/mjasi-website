import { IssuesList } from "@/components/public/issues-list"

export const metadata = {
    title: "Browse Issues - MJASI",
    description: "Browse all published issues of the Malawi Journal of Applied Sciences and Innovation – MUBAS",
    alternates: { canonical: "/issues" },
}

export default function IssuesPage() {
    return (
        <IssuesList />
    )
}
