import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { Microscope, Cpu } from "@/components/ui/icons"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Aims and Scope", "Explore MJASI's aims and the applied-science disciplines it publishes.", "/about/aims-scope")

// Disciplinary scope data (edit topics here)
const SCOPE_GROUPS = [
    {
        title: "Applied & Natural Sciences",
        Icon: Microscope,
        bar: "bg-mubas-gold",
        number: "text-mubas-gold",
        areas: [
            ["Applied Biology", "Biochemistry", "Microbiology"],
            ["Applied Physics", "Mathematics", "Statistics"],
            ["Ecology", "Environment", "Entomology"],
            ["Food Technology", "Safety", "Nutrition"],
            ["Community Health", "Epidemiology", "Infectious Diseases"],
            ["Energy", "Water", "Sanitation"],
        ],
    },
    {
        title: "Technology & Innovation",
        Icon: Cpu,
        bar: "bg-mubas-process-blue",
        number: "text-mubas-process-blue",
        areas: [
            ["Artificial Intelligence", "Computer Science"],
            ["Information and Communication Technologies"],
            ["Information Systems", "E-Services", "Web Technology"],
            ["Grid Computing", "Robotics", "Nanotechnology"],
            ["Engineering", "The Built Environment"],
            ["Occupational Health and Safety"],
        ],
    },
]

export default function AimsScopePage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="About MJASI"
                title="Aims & Scope"
                description="Publishing high-quality applied scientific research across disciplines that address real-world challenges."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid md:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="md:col-span-2 space-y-8">

                        <section>
                            <h2 className="text-2xl font-semibold text-mubas-dark-blue mb-2 flex items-center gap-3">
                                Our Objective
                            </h2>
                            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                                <p>
                                    The <span className="font-medium text-mubas-dark-blue/70">Malawi Journal of Applied Sciences and Innovation (MJASI)</span> disseminates well-written, high-quality findings from applied scientific research through original research and review articles.
                                </p>
                                <p>
                                    MJASI welcomes research that advances knowledge and responds to scientific and societal needs in Malawi, Africa, and the wider world.
                                </p>
                            </div>
                        </section>

                        <section className="pt-8 border-t border-gray-200">
                            <h2 className="text-2xl font-semibold text-mubas-dark-blue mb-2 flex items-center gap-3">
                                Disciplinary Scope
                            </h2>
                            <p className="text-gray-600 mb-8">
                                The journal welcomes original research and review articles across a broad range of applied-science disciplines, including:
                            </p>

                            <div className="space-y-8">
                                {SCOPE_GROUPS.map(({ title, Icon, bar, number, areas }) => (
                                    <div
                                        key={title}
                                        className="bg-white border border-gray-100 overflow-hidden group hover:border-mubas-gold transition-colors duration-300"
                                    >
                                        {/* Accent bar */}
                                        <div className={`h-1 w-full ${bar}`} />

                                        {/* Card header */}
                                        <div className="bg-mubas-neutral px-6 py-5 flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-4">
                                                <Icon className="h-12 w-12 text-mubas-process-blue" />
                                                <h3 className="font-semibold text-2xl leading-5 sm:text-xl text-mubas-dark-blue">
                                                    {title}
                                                </h3>
                                            </div>
                                            <span className="hidden sm:block text-[10px] leading-0 py-2 px-4 rounded-full bg-mubas-dark-blue font-semibold text-white shrink-0">
                                                {areas.length} focus areas
                                            </span>
                                        </div>

                                        {/* Areas grid (1px divider lines via gap + bg) */}
                                        <div className="grid sm:grid-cols-2 gap-px bg-gray-100">
                                            {areas.map((topics, i) => (
                                                <div key={i} className="bg-white p-5 flex gap-4 items-start">
                                                    <span className={`text-sm font-bold tabular-nums leading-7 ${number}`}>
                                                        {String(i + 1).padStart(2, "0")}
                                                    </span>
                                                    <ul className="flex flex-wrap gap-2">
                                                        {topics.map((topic) => (
                                                            <li
                                                                key={topic}
                                                                className="bg-mubas-neutral border border-gray-100 px-3 py-1 text-xs font-medium text-mubas-dark-blue"
                                                            >
                                                                {topic}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>

                    {/* Sidebar / Quick Info */}
                    <div className="space-y-6">
                        <div className="bg-mubas-dark-blue text-white p-8 group">
                            <h3 className="font-semibold flex mb-1 items-center gap-2 text-lg">
                                Peer Review
                            </h3>
                            <p className="text-gray-300 text-base leading-5.5">
                                All submissions are peer reviewed against relevance, quality, importance, originality, clarity, and fit with the journal&apos;s aims and scope.
                            </p>
                        </div>

                        <div className="bg-mubas-process-blue text-white p-8 group">
                            <h3 className="font-semibold flex mb-1 items-center gap-2 text-lg">
                                Open Access
                            </h3>
                            <p className="text-gray-300 text-base leading-5.5">
                                This is an open access journal: all content is freely available to the global research community without charge.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}