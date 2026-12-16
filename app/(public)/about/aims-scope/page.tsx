import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { CheckCircle, Microscope, Cpu } from "lucide-react"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Aims and Scope", "Explore MJASI's aims and the applied-science disciplines it publishes.", "/about/aims-scope")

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
                    <div className="md:col-span-2 space-y-12">

                        <section>
                            <h2 className="text-2xl font-bold text-mubas-dark-blue mb-8 flex items-center gap-3">
                                <div className="h-8 w-1 bg-mubas-gold" />
                                Our Objective
                            </h2>
                            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                                <p>
                                    The <span className="font-bold text-mubas-dark-blue">Malawi Journal of Applied Sciences and Innovation (MJASI)</span> disseminates well-written, high-quality findings from applied scientific research through original research and review articles.
                                </p>
                                <p>
                                    MJASI welcomes research that advances knowledge and responds to scientific and societal needs in Malawi, Africa, and the wider world.
                                </p>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-mubas-dark-blue mb-8 flex items-center gap-3">
                                <div className="h-8 w-1 bg-mubas-process-blue" />
                                Disciplinary Scope
                            </h2>
                            <p className="text-gray-600 mb-8">
                                The journal welcomes original research and review articles across a broad range of applied-science disciplines, including:
                            </p>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="bg-mubas-neutral p-6 border border-gray-100 group hover:border-mubas-gold transition-colors">
                                    <div className="w-12 h-12 bg-white flex items-center justify-center mb-6 shadow-sm">
                                        <Microscope className="h-6 w-6 text-mubas-process-blue" />
                                    </div>
                                    <h3 className="font-bold text-mubas-dark-blue mb-4 uppercase tracking-wider">Applied & Natural Sciences</h3>
                                    <ul className="space-y-3 text-sm text-gray-600">
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-gold mt-0.5" /> Applied Biology, Biochemistry & Microbiology</li>
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-gold mt-0.5" /> Applied Physics, Mathematics & Statistics</li>
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-gold mt-0.5" /> Ecology, Environment & Entomology</li>
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-gold mt-0.5" /> Food Technology, Safety & Nutrition</li>
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-gold mt-0.5" /> Community Health, Epidemiology & Infectious Diseases</li>
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-gold mt-0.5" /> Energy, Water & Sanitation</li>
                                    </ul>
                                </div>
                                <div className="bg-mubas-neutral p-6 border border-gray-100 group hover:border-mubas-gold transition-colors">
                                    <div className="w-12 h-12 bg-white flex items-center justify-center mb-6 shadow-sm">
                                        <Cpu className="h-6 w-6 text-mubas-process-blue" />
                                    </div>
                                    <h3 className="font-bold text-mubas-dark-blue mb-4 uppercase tracking-wider">Technology & Innovation</h3>
                                    <ul className="space-y-3 text-sm text-gray-600">
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-process-blue mt-0.5" /> Artificial Intelligence & Computer Science</li>
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-process-blue mt-0.5" /> Information and Communication Technologies</li>
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-process-blue mt-0.5" /> Information Systems, E-Services & Web Technology</li>
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-process-blue mt-0.5" /> Grid Computing, Robotics & Nanotechnology</li>
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-process-blue mt-0.5" /> Engineering & the Built Environment</li>
                                        <li className="flex items-start gap-2"><CheckCircle className="h-4 w-4 text-mubas-process-blue mt-0.5" /> Occupational Health and Safety</li>
                                    </ul>
                                </div>
                            </div>
                        </section>

                    </div>

                    {/* Sidebar / Quick Info */}
                    <div className="space-y-6">
                        <div className="bg-mubas-dark-blue text-white p-8 group">
                            <h3 className="font-bold mb-4 uppercase tracking-widest flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-mubas-gold" />
                                Peer Review
                            </h3>
                            <p className="text-gray-300 text-sm leading-relaxed mb-6">
                                All submissions are peer reviewed against relevance, quality, importance, originality, clarity, and fit with the journal&apos;s aims and scope.
                            </p>
                        </div>

                        <div className="p-8 border border-gray-100 bg-mubas-neutral">
                            <h3 className="font-bold text-mubas-dark-blue mb-4 uppercase tracking-widest">Open Access</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">
                                This is an open access journal: all content is freely available to the global research community without charge.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
