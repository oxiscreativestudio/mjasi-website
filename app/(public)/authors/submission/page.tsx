import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { UserPlus, FileUp, Database, FileCheck, ArrowRight } from "@/components/ui/icons"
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
            color: "text-mubas-process-blue"
        },
        {
            title: "Start New Submission",
            desc: "Click 'Submit Manuscript' from your dashboard. Select the appropriate journal type (e.g., Research Article).",
            icon: <ArrowRight className="h-6 w-6" />,
            color: "text-mubas-dark-blue"
        },
        {
            title: "Upload Files",
            desc: "Upload your manuscript file (anonymized) and a separate Title Page containing author details and acknowledgments.",
            icon: <FileUp className="h-6 w-6" />,
            color: "text-mubas-process-blue"
        },
        {
            title: "Metadata Entry",
            desc: "Enter the title, abstract, and keywords. Add all contributing authors to the system metadata fields accurately.",
            icon: <Database className="h-6 w-6" />,
            color: "text-mubas-dark-blue"
        },
        {
            title: "Review & Submit",
            desc: "Review all entered information and uploaded files for accuracy. Click 'Finish Submission' to complete the process.",
            icon: <FileCheck className="h-6 w-6" />,
            color: "text-mubas-gold"
        }
    ]

    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Submission Path"
                title={<>Submission <span className="text-mubas-gold">Process</span></>}
                description="Follow these five structured steps to submit your research to the Malawi Journal of Applied Sciences and Innovation."
            />

            <div className="container mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
                <div className="mx-auto max-w-6xl">

                    {/* Step Cards / Timeline */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
                        {steps.map((step, index) => (
                            <div key={index} className="group relative">
                                <div className="flex h-full flex-col items-start gap-2 rounded-md bg-mubas-process-blue/5 p-5 transition-all duration-500 sm:p-8">
                                    <div className="flex flex-row items-center gap-3">
                                        {/* Step Number & Icon */}
                                        <div className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-sm bg-white sm:h-14 sm:w-14">
                                            <div className="text-mubas-dark-blue stroke-1">
                                                {step.icon}
                                            </div>
                                        </div>
                                        <div className="flex min-w-0 flex-col">
                                            <div className="flex text-xs font-extrabold tracking-wider text-mubas-process-blue">STEP 0{index + 1}</div>
                                            <h3 className="text-lg font-semibold tracking-tight text-mubas-dark-blue sm:text-xl">
                                                {step.title}
                                            </h3>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-grow flex-col flex">
                                        
                                        <p className="text-sm font-normal leading-relaxed text-gray-600 md:text-base">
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
                    <div className="relative mt-12 overflow-hidden rounded-lg bg-mubas-dark-blue p-5 text-left sm:mt-16 sm:p-8 lg:mt-20 lg:p-16">

                        <div className="relative z-10">
                            <h3 className="mb-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">After Submission</h3>
                            <p className="mb-8 max-w-2xl font-normal leading-relaxed text-gray-300">
                                You will receive a confirmation email immediately. The Editorial Office will perform an initial screening before assigning reviewers. You can track your manuscript&apos;s real-time status through your author dashboard.
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Button className="w-full border-none bg-mubas-process-blue px-6 py-4 text-base font-medium text-white hover:bg-mubas-process-blue/80 sm:w-auto" asChild>
                                    <a href="/auth/register">Submit Manuscript</a>
                                </Button>
                                <Button variant="outline" className="w-full rounded-md border-white/20 px-6 py-4 text-base font-medium text-white hover:bg-white sm:w-auto" asChild>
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
