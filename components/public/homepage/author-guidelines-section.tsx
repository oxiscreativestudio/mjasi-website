'use client'

/**
 * @file components/public/homepage/author-guidelines-section.tsx
 * @description Author guidelines section on homepage
 */

import Link from "next/link"
import { ContentSection } from "@/components/shared"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, CheckCircle2, Clock } from "@/components/ui/icons"
import { MUBAS_COLORS, PUBLIC_ROUTES } from "@/lib/constants"

export function AuthorGuidelinesSection() {
    return (
        <ContentSection paddingSize="large" bgClass="bg-white" id="author-guidelines">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl lg:text-3xl font-bold mb-4" style={{ color: MUBAS_COLORS.primaryDark }}>
                    Author Guidelines
                </h2>
                <p className="text-gray-600 mb-8">
                    Learn about our submission process, formatting requirements, and editorial standards.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    <Card className="border border-gray-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileText className="h-5 w-5" style={{ color: MUBAS_COLORS.procesBlue }} />
                                Submission Requirements
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm text-gray-600">
                            <p>• Original research and academic rigor</p>
                            <p>• Peer-reviewed quality</p>
                            <p>• Proper formatting and citations</p>
                            <p>• English language submissions</p>
                        </CardContent>
                    </Card>

                    <Card className="border border-gray-200">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Clock className="h-5 w-5" style={{ color: MUBAS_COLORS.primaryDark }} />
                                Review Process
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm text-gray-600">
                            <p>• Editorial assessment of scope and quality</p>
                            <p>• Peer review by subject experts</p>
                            <p>• Editorial decision communicated to authors</p>
                            <p>• Accepted work prepared for publication</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="mt-8 flex justify-center">
                    <Button asChild style={{ backgroundColor: MUBAS_COLORS.procesBlue }}>
                        <Link href={PUBLIC_ROUTES.AUTHOR_GUIDELINES} className="flex items-center gap-2">
                            View Full Guidelines
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </ContentSection>
    )
}
