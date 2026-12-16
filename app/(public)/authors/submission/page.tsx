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

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="mx-auto">

                    {/* Step Cards / Timeline */}
                    <div className="grid grid-cols-3 gap-8">
                        {steps.map((step, index) => (
                            <div key={index} className="group relative">
                                <div className="rounded-md flex flex-col gap-2 items-start bg-mubas-process-blue/5 p-8 transition-all duration-500">
                                    <div className="flex flex-row gap-3 items-center justify-center">
                                        {/* Step Number & Icon */}
                                        <div className="flex-shrink-0 rounded-sm flex items-center justify-center w-14 h-14 bg-white relative">
                                            
                                            <div className="text-mubas-dark-blue stroke-1">
                                                {step.icon}
                                            </div>
                                            
                                        </div>
                                        <div className={`flex flex-col`}>
                                            <div className={`text-mubas-process-blue flex text-xs tracking-wider font-extrabold`}>STEP 0{index + 1}</div>
                                            <h3 className="text-xl font-semibold text-mubas-dark-blue tracking-tight">
                                                {step.title}
                                            </h3>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-grow flex-col flex">
                                        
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
                    <div className="mt-20 bg-mubas-dark-blue p-16 text-left relative overflow-hidden rounded-lg">

                        <div className="relative z-10">
                            <h3 className="text-3xl font-semibold text-white mb-1 tracking-tight">After Submission</h3>
                            <p className="text-gray-300 mb-8 max-w-2xl font-normal leading-relaxed">
                                You will receive a confirmation email immediately. The Editorial Office will perform an initial screening before assigning reviewers. You can track your manuscript&apos;s real-time status through your author dashboard.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-left">
                                <Button className="bg-mubas-process-blue text-base rounded-md  hover:bg-mubas-process-blue/80 text-white font-medium px-6 py-4 border-none" asChild>
                                    <a href="/auth/register">Submit Manuscript</a>
                                </Button>
                                <Button variant="outline" className="border-white/20 text-base rounded-md text-white hover:bg-white font-medium px-6 py-4" asChild>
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
