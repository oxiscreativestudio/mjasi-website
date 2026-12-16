"use client"

import { RequireRole } from "@/components/require-role"
import { NewsForm } from "@/components/dashboard/news/news-form"
import { ArrowLeft, PlusCircle } from "@/components/ui/icons"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CreateNewsPage() {
    return (
        <RequireRole roles={["managing_editor", "managing_director", "super-admin"]}>
            <div className="space-y-8">
                {/* Header */}
                <div className="border-b border-gray-200 pb-6">
                    <Button asChild variant="link" className="mb-4 pl-0 text-gray-500">
                        <Link href="/dashboard/managing-editor/news">
                            <ArrowLeft className="h-4 w-4 mr-1" />
                            Back to News
                        </Link>
                    </Button>
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 flex items-center justify-center bg-mubas-process-blue">
                            <PlusCircle className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-mubas-dark-blue">Create News Item</h1>
                            <p className="text-gray-600">Write a new news article or announcement</p>
                        </div>
                    </div>
                </div>

                <NewsForm />
            </div>
        </RequireRole>
    )
}
