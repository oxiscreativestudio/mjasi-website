'use client'

import { ContentSection } from "@/components/shared"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Clock, FileText, Award } from "@/components/ui/icons"
import { MUBAS_COLORS } from "@/lib/constants"
import { GRID_CLASSES } from "@/lib/styles"

/**
 * ApplyRequirementsSection - Display application requirements and process
 *
 * Outlines:
 * - General eligibility requirements
 * - Application process steps
 * - Required documents
 * - Timeline for decisions
 *
 * @component
 * @returns {JSX.Element} Requirements section with process cards
 */
export function ApplyRequirementsSection() {
    const requirements = [
        {
            icon: Award,
            title: "Eligibility Requirements",
            items: [
                "Advanced degree in a relevant applied-science discipline",
                "Minimum 3-5 years professional/academic experience",
                "Strong writing and communication skills",
                "Commitment to academic integrity",
                "Availability for regular contributions",
                "Willingness to undergo peer review process"
            ]
        },
        {
            icon: FileText,
            title: "Required Documents",
            items: [
                "Updated CV or resume",
                "Cover letter expressing interest",
                "List of recent publications (if applicable)",
                "Contact information for 2-3 references",
                "Academic or professional portfolio",
                "Statement of research interests"
            ]
        },
        {
            icon: Clock,
            title: "Application Timeline",
            items: [
                "Submit an expression of interest",
                "The editorial team reviews relevant experience",
                "Role expectations are discussed with applicants",
                "The journal contacts applicants about next steps"
            ]
        },
        {
            icon: CheckCircle2,
            title: "Evaluation Criteria",
            items: [
                "Academic credentials and experience",
                "Research quality and impact",
                "Communication and writing skills",
                "Cultural fit with journal values",
                "Potential for long-term partnership",
                "Commitment to diversity and inclusion"
            ]
        }
    ]

    return (
        <ContentSection
            paddingSize="large"
            id="requirements"
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        <span style={{ color: MUBAS_COLORS.primaryDark }}>Application</span>{" "}
                        <span style={{ color: MUBAS_COLORS.procesBlue }}>Requirements</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Learn about opportunities to contribute to MJASI&apos;s editorial and peer-review work.
                    </p>
                </div>

                {/* Requirements Grid */}
                <div className={GRID_CLASSES.cols2}>
                    {requirements.map((req, idx) => {
                        const IconComponent = req.icon
                        return (
                            <Card key={idx}>
                                <CardHeader>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div
                                            className="p-2 rounded-lg"
                                            style={{
                                                backgroundColor: `${MUBAS_COLORS.procesBlue}20`
                                            }}
                                        >
                                            <IconComponent
                                                className="w-5 h-5"
                                                style={{ color: MUBAS_COLORS.procesBlue }}
                                            />
                                        </div>
                                        <CardTitle className="text-lg">{req.title}</CardTitle>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2">
                                        {req.items.map((item, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <span
                                                    className="flex-shrink-0 mt-1"
                                                    style={{ color: MUBAS_COLORS.procesBlue }}
                                                >
                                                    ✓
                                                </span>
                                                <span className="text-sm text-gray-700">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>

                {/* Additional Info Section */}
                <div className="mt-12 p-6 rounded-lg" style={{ backgroundColor: `${MUBAS_COLORS.procesBlue}10` }}>
                    <h3 className="font-semibold mb-3" style={{ color: MUBAS_COLORS.primaryDark }}>
                        Need More Information?
                    </h3>
                    <p className="text-gray-700 mb-4">
                        If you have specific questions about a position or the application process, please don&apos;t hesitate to contact our team.
                    </p>
                    <a
                        href="mailto:mjasi@mubas.ac.mw"
                        className="inline-block px-4 py-2 rounded font-medium transition-colors"
                        style={{
                            backgroundColor: MUBAS_COLORS.procesBlue,
                            color: "white"
                        }}
                    >
                        Contact Us
                    </a>
                </div>
            </div>
        </ContentSection>
    )
}