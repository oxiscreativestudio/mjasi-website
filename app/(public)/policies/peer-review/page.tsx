import { Search, UserCheck, Send, FileSignature, CheckCircle, Info, Clock, ShieldAlert } from "lucide-react"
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
            icon: <Send className="h-6 w-6" />
        },
        {
            title: "Editorial Assessment",
            desc: "Internal check for composition and alignment with Author Guidelines.",
            icon: <FileSignature className="h-6 w-6" />
        },
        {
            title: "Editorial Assessment",
            desc: "The editorial team assesses relevance to the journal's aims and scope.",
            icon: <Search className="h-6 w-6" />
        },
        {
            title: "Inviting Reviewers",
            desc: "The editorial team invites reviewers with relevant subject expertise.",
            icon: <UserCheck className="h-6 w-6" />
        },
        {
            title: "Review Conducted",
            desc: "Rigorous assessment and formal recommendations by peer experts.",
            icon: <CheckCircle className="h-6 w-6" />
        },
        {
            title: "Final Decision",
            desc: "Editor synthesizes reviews to make a final publication decision.",
            icon: <ShieldAlert className="h-6 w-6" />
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
                                <div className="bg-mubas-neutral p-8 border-l-4 border-mubas-gold">
                                    <h3 className="text-xs font-bold text-mubas-dark-blue uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                                        <Info className="h-4 w-4" />
                                        Review Summary
                                    </h3>
                                    <div className="space-y-6">
                                        <div className="bg-white p-4 border border-gray-100">
                                            <p className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest mb-2">Review Type</p>
                                            <p className="text-sm text-gray-600 font-serif italic text-lg">Peer Review</p>
                                        </div>
                                        <p className="text-xs text-gray-500 leading-relaxed">
                                            Submissions are assessed for relevance, quality, importance, originality, clarity, and alignment with the journal&apos;s aims and scope.
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-mubas-dark-blue p-8 border border-mubas-dark-blue shadow-xl">
                                    <div className="flex items-center gap-3 mb-6">
                                        <Clock className="h-5 w-5 text-mubas-gold" />
                                        <h4 className="font-bold text-mubas-white uppercase tracking-wider text-xs">Review Timeline</h4>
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
                                <h3 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter mb-4">The Review Workflow</h3>
                                <p className="text-gray-600">Our systematic approach to ensuring scholarly quality and academic integrity.</p>
                            </div>

                            <div className="relative border-l border-gray-100 ml-3 pl-10 space-y-12 pb-8">
                                {steps.map((step, idx) => (
                                    <div key={idx} className="relative">
                                        <div className="absolute -left-[53px] top-0 w-6 h-6 bg-white border-2 border-mubas-gold rounded-full z-10" />
                                        <div className="bg-white border border-gray-50 p-8 hover:border-mubas-gold transition-all duration-300 group">
                                            <div className="flex items-start gap-6">
                                                <div className="w-14 h-14 bg-mubas-neutral flex items-center justify-center shrink-0 group-hover:bg-mubas-dark-blue group-hover:text-white transition-colors">
                                                    {step.icon}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <span className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">Step 0{idx + 1}</span>
                                                        <h4 className="text-lg font-bold text-mubas-dark-blue uppercase tracking-tight m-0">{step.title}</h4>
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
