import { Search, UserCheck, Send, FileSignature, CheckCircle, Info, Clock, ShieldAlert } from "@/components/ui/icons"
import { Metadata } from "next"
import { HeroSection } from "@/components/shared"

export const metadata: Metadata = {
    title: "Peer Review Policy - MJASI",
    description: "How MJASI reviews submissions against its published scholarly criteria.",
    alternates: { canonical: "/policies/peer-review" },
}

export default function PeerReviewPage() {
    const steps = [
        {
            title: "Submission",
            desc: "The corresponding author submits the paper through our electronic system.",
            icon: <Send className="h-8 w-8 my-auto stroke-1.5" />
        },
        {
            title: "Editorial Assessment",
            desc: "Internal check for composition and alignment with Author Guidelines.",
            icon: <FileSignature className="h-8 w-8 my-auto stroke-1.5" />
        },
        {
            title: "Editorial Assessment",
            desc: "The editorial team assesses relevance to the journal's aims and scope.",
            icon: <Search className="h-8 w-8 my-auto stroke-1.5" />
        },
        {
            title: "Inviting Reviewers",
            desc: "The editorial team invites reviewers with relevant subject expertise.",
            icon: <UserCheck className="h-8 w-8 my-auto stroke-1.5" />
        },
        {
            title: "Review Conducted",
            desc: "Rigorous assessment and formal recommendations by peer experts.",
            icon: <CheckCircle className="h-8 w-8 my-auto stroke-1.5" />
        },
        {
            title: "Final Decision",
            desc: "Editor synthesizes reviews to make a final publication decision.",
            icon: <ShieldAlert className="h-8 w-8 my-auto stroke-1.5" />
        }
    ]

    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Governance"
                title="Peer Review Policy"
                description="All submissions are peer reviewed against MJASI's scholarly criteria."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-12 gap-16">

                        {/* Left Side: Summary & Timeline */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-24 space-y-8">
                                <div className="bg-mubas-process-blue p-8">
                                    <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                                        Review Summary
                                    </h3>
                                    <div className="space-y-6">

                                        <p className="text-sm text-white/70 leading-relaxed">
                                            Submissions are assessed for relevance, quality, importance, originality, clarity, and alignment with the journal&apos;s aims and scope.
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-mubas-dark-blue p-8 border border-mubas-dark-blue shadow-xl">
                                    <div className="flex items-center gap-3 mb-6">
                                        <h4 className="font-semibold text-mubas-white text-lg">Review Timeline</h4>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-end">
                                            <span className="text-[10px] text-gray-400 uppercase tracking-widest">Typical duration</span>
                                            <span className="text-mubas-gold font-bold text-sm">Varies</span>
                                        </div>
                                        <div className="flex justify-between items-end pb-2 border-b border-white/10">
                                            <span className="text-[10px] text-gray-400 uppercase tracking-widest">Depends on</span>
                                            <span className="text-mubas-gold font-bold text-sm">Review process</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Process Timeline */}
                        <div className="lg:col-span-8">
                            <div className="mb-12">
                                <h3 className="text-2xl font-semibold text-mubas-dark-blue mb-4">The Review Workflow</h3>
                                <p className="text-gray-600">Our systematic approach to ensuring scholarly quality and academic integrity.</p>
                            </div>

                            <div className="grid lg:grid-cols-2">
                                {steps.map((step, idx) => (
                                    <div key={idx} className="relative">                                        
                                        <div className="bg-white border border-gray-50 p-8 hover:border-mubas-process-blue transition-all duration-300 group">
                                            <div className="flex items-start gap-6">
                                                <div>
                                                    <div className="flex flex-row gap-2 mb-2">
                                                        {step.icon}
                                                        <div className="flex flex-col">
                                                            <span className="text-[10px] font-semibold text-gray-300 uppercase tracking-[0.2em]">Step 0{idx + 1}</span>
                                                            <h4 className="text-lg font-semibold text-mubas-dark-blue">{step.title}</h4>
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-gray-600 leading-relaxed max-w-2xl">{step.desc}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
