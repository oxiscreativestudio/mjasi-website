import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { UserPlus, FileUp, Database, FileCheck, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
    title: "Submission Process - MJASI",
    description: "Step-by-step submission guide for the Malawi Journal of Applied Sciences and Innovation",
    alternates: { canonical: "/authors/submission" },
}

export default function SubmissionProcessPage() {
    const steps = [
        {
            title: "Create an Account",
            desc: "Register on the MJASI submission portal. Fill in your profile details including your academic affiliation and ORCID.",
            icon: <UserPlus className="h-6 w-6" />,
            color: "bg-mubas-process-blue"
        },
        {
            title: "Start New Submission",
            desc: "Click 'Submit Manuscript' from your dashboard. Select the appropriate journal section (e.g., Research Article, Case Study).",
            icon: <ArrowRight className="h-6 w-6" />,
            color: "bg-mubas-dark-blue"
        },
        {
            title: "Upload Files",
            desc: "Upload your manuscript file (anonymized) and a separate Title Page containing author details and acknowledgments.",
            icon: <FileUp className="h-6 w-6" />,
            color: "bg-mubas-process-blue"
        },
        {
            title: "Metadata Entry",
            desc: "Enter the title, abstract, and keywords. Add all contributing authors to the system metadata fields accurately.",
            icon: <Database className="h-6 w-6" />,
            color: "bg-mubas-dark-blue"
        },
        {
            title: "Review & Submit",
            desc: "Review all entered information and uploaded files for accuracy. Click 'Finish Submission' to complete the process.",
            icon: <FileCheck className="h-6 w-6" />,
            color: "bg-mubas-gold"
        }
    ]

    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Submission Path"
                title={<>Submission <span className="text-mubas-gold">Process</span></>}
                description="Follow these five structured steps to submit your research to the Malawi Journal of Applied Sciences and Innovation."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-5xl mx-auto">

                    {/* Timeline Description */}
                    <div className="mb-16 text-center max-w-2xl mx-auto">
                        <h2 className="text-xs font-bold text-mubas-dark-blue uppercase tracking-[0.3em] mb-4">The Author Journey</h2>
                        <p className="text-gray-600 font-normal leading-relaxed">
                            Our submission system is designed to be intuitive and efficient. Ensure you have your anonymized manuscript and title page ready before starting.
                        </p>
                    </div>

                    {/* Step Cards / Timeline */}
                    <div className="grid gap-8">
                        {steps.map((step, index) => (
                            <div key={index} className="group relative">
                                <div className="flex flex-col md:flex-row gap-8 items-start bg-white border border-gray-100 p-8 hover:shadow-2xl transition-all duration-500">
                                    {/* Step Number & Icon */}
                                    <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 bg-mubas-neutral relative">
                                        <div className={`absolute -top-3 -left-3 w-8 h-8 ${step.color} text-white flex items-center justify-center text-[10px] font-bold`}>
                                            0{index + 1}
                                        </div>
                                        <div className="text-mubas-dark-blue stroke-1">
                                            {step.icon}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-grow">
                                        <h3 className="text-xl font-bold text-mubas-dark-blue mb-3 uppercase tracking-tight">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-600 font-normal leading-relaxed text-sm md:text-base">
                                            {step.desc}
                                        </p>
                                    </div>

                                    {/* Desktop Indicator - Only for non-last items */}
                                    {index !== steps.length - 1 && (
                                        <div className="hidden md:block absolute bottom-[-32px] left-[40px] w-[2px] h-8 bg-gray-100 group-hover:bg-mubas-gold transition-colors duration-500" />
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* CTA Section */}
                    <div className="mt-20 bg-mubas-dark-blue p-16 text-left relative overflow-hidden">

                        <div className="relative z-10">
                            <h3 className="text-4xl font-bold text-mubas-gold mb-4 tracking-tighter">After Submission</h3>
                            <p className="text-gray-300 mb-8 max-w-2xl font-normal leading-relaxed">
                                You will receive a confirmation email immediately. The Editorial Office will perform an initial screening before assigning reviewers. You can track your manuscript&apos;s real-time status through your author dashboard.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-left">
                                <Button className="bg-mubas-process-blue hover:bg-blue-600 text-white font-semibold px-8 py-4 rounded-none border-none" asChild>
                                    <a href="/auth/register">Start Your Submission</a>
                                </Button>
                                <Button variant="outline" className="border-white/20 text-white hover:bg-white font-semibold px-8 py-4 rounded-none" asChild>
                                    <a href="/authors/guidelines">Review Guidelines</a>
                                </Button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}
