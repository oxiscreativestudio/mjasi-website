"use client"

import Link from "next/link"
import { ArrowLeft, FileText } from "@/components/ui/icons"

import { RequireRole } from "@/components/require-role"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { ManuscriptSubmitForm } from "@/components/forms/manuscript-submit-form"

export default function NewManuscriptPage() {
  return (
    <RequireRole roles={["author", "editor", "super-admin"]}>
      <div className="space-y-6">
        <Link
          href="/dashboard/author/manuscripts"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Manuscripts
        </Link>

        <Card className="w-full">
          <CardHeader className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 flex items-center justify-center bg-primary/10">
                <FileText className="h-7 w-7 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl font-bold">Submit New Manuscript</CardTitle>
                <CardDescription>
                  Provide your manuscript details and upload the main file for peer review.
                </CardDescription>
              </div>
            </div>

            <div className="mt-2 text-xs text-muted-foreground space-y-1">
              <p>
                <span className="font-semibold">Required fields:</span> Title and manuscript file.
              </p>
              <p>
                <span className="font-semibold">File requirements:</span> PDF, DOC, or DOCX, up to 20&nbsp;MB.
              </p>
              <p>
                <span className="font-semibold">Optional fields:</span> Abstract, keywords, and authors.
              </p>
            </div>
          </CardHeader>

          <CardContent>
            <ManuscriptSubmitForm />
          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
