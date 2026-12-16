'use client'

import { ContentSection } from "@/components/shared"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Briefcase, GraduationCap, Star } from "@/components/ui/icons"
import { MUBAS_COLORS } from "@/lib/constants"
import { GRID_CLASSES } from "@/lib/styles"

/**
 * ApplyOpportunitiesSection - Display available career opportunities
 * 
 * Showcases potential ways to contribute to MJASI:
 * - Editorial Board Members
 * - Peer Reviewers
 * - Research Contributors
 * - Student Interns
 *
 * @component
 * @returns {JSX.Element} Opportunities section with opportunity cards
 */
export function ApplyOpportunitiesSection() {
    const opportunities = [
        {
            icon: Users,
            title: "Editorial Board Member",
            description: "Join our prestigious editorial board",
            requirements: [
                "PhD or equivalent in relevant field",
                "5+ years academic research experience",
                "Published research in reputable journals",
                "Commitment to quarterly meetings"
            ],
            badge: "Full-time",
            badgeColor: "bg-blue-100 text-blue-800"
        },
        {
            icon: Briefcase,
            title: "Peer Reviewer",
            description: "Review and evaluate submitted manuscripts",
            requirements: [
                "Subject matter expertise",
                "Experience reviewing academic papers",
                "Ability to provide constructive feedback",
                "Flexible timeline (3-4 weeks per review)"
            ],
            badge: "Flexible",
            badgeColor: "bg-green-100 text-green-800"
        },
        {
            icon: GraduationCap,
            title: "Research Contributor",
            description: "Contribute original research and insights",
            requirements: [
                "Master's degree or higher",
                "Research experience in a relevant applied-science discipline",
                "Ability to meet publication deadlines",
                "Open to collaborative work"
            ],
            badge: "Part-time",
            badgeColor: "bg-purple-100 text-purple-800"
        },
        {
            icon: Star,
            title: "Student Intern",
            description: "Gain industry experience during your studies",
            requirements: [
                "Currently enrolled in relevant program",
                "GPA 3.5 or higher",
                "Available 15-20 hours per week",
                "Passion for academic publishing"
            ],
            badge: "Internship",
            badgeColor: "bg-orange-100 text-orange-800"
        }
    ]

    return (
        <ContentSection
            borderBottom
            paddingSize="large"
            id="opportunities"
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-bold mb-4">
                        <span style={{ color: MUBAS_COLORS.primaryDark }}>Career</span>{" "}
                        <span style={{ color: MUBAS_COLORS.procesBlue }}>Opportunities</span>
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Contribute to the peer review and dissemination of applied-science research with MJASI.
                    </p>
                </div>

                {/* Opportunities Grid */}
                <div className={GRID_CLASSES.cols2}>
                    {opportunities.map((opp, idx) => {
                        const IconComponent = opp.icon
                        return (
                            <Card key={idx} className="hover:shadow-lg transition-shadow">
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between mb-3">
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
                                        <Badge className={opp.badgeColor}>
                                            {opp.badge}
                                        </Badge>
                                    </div>
                                    <CardTitle className="text-lg">{opp.title}</CardTitle>
                                    <CardDescription>{opp.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <h4 className="font-semibold text-sm mb-2">Requirements:</h4>
                                        <ul className="space-y-1">
                                            {opp.requirements.map((req, i) => (
                                                <li key={i} className="text-sm text-gray-600 flex items-start">
                                                    <span
                                                        className="mr-2 mt-1"
                                                        style={{
                                                            color: MUBAS_COLORS.procesBlue
                                                        }}
                                                    >
                                                        •
                                                    </span>
                                                    {req}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <Button
                                        variant="outline"
                                        className="w-full"
                                        style={{
                                            borderColor: MUBAS_COLORS.procesBlue,
                                            color: MUBAS_COLORS.procesBlue
                                        }}
                                    >
                                        Learn More
                                    </Button>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>
            </div>
        </ContentSection>
    )
}
