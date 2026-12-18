"use client"

import Link from "next/link"
import { RequireRole } from "@/components/require-role"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, BookOpen } from "@/components/ui/icons"
import { IssueForm } from "@/components/forms/issue-form"
import { SITE_CONFIG } from "@/lib/constants"

export default function NewIssuePage() {
  return (
    <RequireRole roles={["super-admin", "chief_editor", "managing_editor"]}>
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <Link
            href="/dashboard/managing-editor/issues"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all issues
          </Link>
          <span className="text-xs uppercase tracking-wide text-muted-foreground">
            New Journal Issue
          </span>
        </div>

        {/* Main Container */}
        <Card className="border rounded-none bg-white">
          <CardHeader className="border-b rounded-none" style={{ borderColor: "#edd899" }}>
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 flex items-center justify-center"
                style={{ backgroundColor: "#1782c5" }}
              >
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl" style={{ color: "#25215d" }}>
                  Create Journal Issue
                </CardTitle>
                <CardDescription className="text-sm">
                  Volume details, metadata, scheduling and files
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-8">
            <IssueForm mode="create" redirectTo="/dashboard/managing-editor/issues" />
          </CardContent>
        </Card>

        {/* Structure Preview */}
        <Card className="border rounded-none">
          <CardHeader className="border-b rounded-none" style={{ borderColor: "#edd899" }}>
            <CardTitle className="text-xl" style={{ color: "#25215d" }}>
              Issue Structure Overview
            </CardTitle>
            <CardDescription className="text-sm">
              Core identifiers that define each journal issue
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Volume", desc: "Numeric ID" },
              { label: "Number", desc: "Issue sequence" },
              { label: "ISSN", desc: `${SITE_CONFIG.ISSN_PRINT} (Print) · ${SITE_CONFIG.ISSN_ONLINE} (Online)` },
              { label: "Status", desc: "Lifecycle state" },
            ].map((item) => (
              <div
                key={item.label}
                className="p-4 border text-center"
              >
                <div className="text-lg font-semibold" style={{ color: "#1782c5" }}>
                  {item.label}
                </div>
                <div className="text-xs text-muted-foreground">{item.desc}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
