import { RequireRole } from "@/components/require-role"
import { NewsTable } from "@/components/dashboard/news/news-table"
import { Newspaper } from "@/components/ui/icons"

export default function ManagingEditorNewsPage() {
    return (
        <RequireRole roles={["managing_editor", "managing_director", "super-admin"]}>
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-gray-200 pb-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 flex items-center justify-center bg-mubas-process-blue">
                            <Newspaper className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-mubas-dark-blue">News & Announcements</h1>
                            <p className="text-gray-600">Create and manage news items and announcements</p>
                        </div>
                    </div>
                </div>

                <NewsTable basePath="/dashboard/managing-editor" />
            </div>
        </RequireRole>
    )
}
