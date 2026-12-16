import { Metadata } from "next"
import { FileText, CheckCircle, Download, FileCheck, BookOpen, ScrollText, Binary, Quote, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroSection } from "@/components/shared"

export const metadata: Metadata = {
    title: "Author Guidelines - MJASI",
    description: "Guidelines for preparing and submitting manuscripts",
    alternates: { canonical: "/authors/guidelines" },
}

export default function AuthorGuidelinesPage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="For Authors"
                title={<>Author <span className="text-mubas-gold">Guidelines</span></>}
                description="Everything you need to know about preparing and formatting your manuscript for submission to MJASI."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-12 gap-16">

                        {/* Left Side: Sticky Sidebar */}
                        <div className="lg:col-span-4">
                            <div className="sticky top-24 space-y-8">
                                <div className="bg-mubas-neutral p-8 border-l-4 border-mubas-gold">
                                    <h3 className="text-sm font-bold text-mubas-dark-blue uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                                        <Info className="h-4 w-4" />
                                        At a Glance
                                    </h3>
                                    <ul className="space-y-4">
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span><strong>File Format:</strong> Follow the current submission portal requirements</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span><strong>Referencing:</strong> Follow the current author instructions</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span><strong>Word Count:</strong> Confirm requirements for your article type</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-gold mt-1.5 shrink-0" />
                                            <span><strong>Anonymization:</strong> Follow the instructions for your submission</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="bg-gray-50 border border-gray-100 p-8">
                                    <h4 className="font-bold text-mubas-dark-blue mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
                                        <Download className="h-4 w-4" />
                                        Templates & Forms
                                    </h4>
                                    <div className="space-y-3">
                                        <Button variant="outline" className="w-full justify-start h-auto py-4 px-4 border-gray-200 hover:border-mubas-process-blue hover:bg-white text-gray-700 hover:text-mubas-process-blue group transition-all rounded-none">
                                            <FileText className="h-5 w-5 mr-3 text-gray-400 group-hover:text-mubas-process-blue" />
                                            <div className="text-left">
                                                <div className="text-sm font-bold">Manuscript Template</div>
                                                <div className="text-[10px] uppercase tracking-wider text-gray-400">Microsoft Word (.docx)</div>
                                            </div>
                                        </Button>
                                        <Button variant="outline" className="w-full justify-start h-auto py-4 px-4 border-gray-200 hover:border-mubas-process-blue hover:bg-white text-gray-700 hover:text-mubas-process-blue group transition-all rounded-none">
                                            <FileText className="h-5 w-5 mr-3 text-gray-400 group-hover:text-mubas-process-blue" />
                                            <div className="text-left">
                                                <div className="text-sm font-bold">Cover Letter Template</div>
                                                <div className="text-[10px] uppercase tracking-wider text-gray-400">Microsoft Word (.docx)</div>
                                            </div>
                                        </Button>
                                        <Button variant="outline" className="w-full justify-start h-auto py-4 px-4 border-gray-200 hover:border-mubas-process-blue hover:bg-white text-gray-700 hover:text-mubas-process-blue group transition-all rounded-none">
                                            <FileText className="h-5 w-5 mr-3 text-gray-400 group-hover:text-mubas-process-blue" />
                                            <div className="text-left">
                                                <div className="text-sm font-bold">Copyright Agreement</div>
                                                <div className="text-[10px] uppercase tracking-wider text-gray-400">Portable Document (.pdf)</div>
                                            </div>
                                        </Button>
                                    </div>
                                </div>

                                <div className="p-8 bg-mubas-dark-blue text-white">
                                    <h4 className="font-bold mb-4 uppercase tracking-wider text-sm text-mubas-gold">Ready to submit?</h4>
                                    <p className="text-sm text-gray-300 mb-6 leading-relaxed font-normal">
                                        Once your manuscript follows these guidelines, you can start the submission process.
                                    </p>
                                    <Button className="w-full bg-mubas-process-blue hover:bg-blue-600 text-white font-bold h-12 rounded-none" asChild>
                                        <a href="/auth/register">Submit Manuscript</a>
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Detailed Content */}
                        <div className="lg:col-span-8 space-y-16">
                            <section>
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 bg-mubas-neutral flex items-center justify-center">
                                        <BookOpen className="h-8 w-8 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter margin-0">Before You Begin</h2>
                                        <div className="h-1 w-12 bg-mubas-gold mt-2" />
                                    </div>
                                </div>

                                <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                                    <p>
                                        Please read these guidelines carefully. Manuscripts that do not adhere to these instructions may be returned to the authors without review. MJASI maintains a rigorous standard for academic excellence and ethical research.
                                    </p>
                                    <div className="bg-red-50 border-l-4 border-red-500 p-6 my-8">
                                        <div className="flex gap-4">
                                            <FileCheck className="h-6 w-6 text-red-500 shrink-0 mt-1" />
                                            <p className="text-sm text-red-900 m-0">
                                                <strong className="block mb-1">Peer Review</strong>
                                                MJASI submissions are peer reviewed against the journal&apos;s published criteria. Follow any anonymization instructions shown during submission.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 bg-mubas-neutral flex items-center justify-center">
                                        <ScrollText className="h-8 w-8 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter margin-0">Manuscript Structure</h2>
                                        <div className="h-1 w-12 bg-mubas-gold mt-2" />
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-6 mt-8">
                                    {[
                                        { title: "Title", desc: "Concise and informative, capturing the essence of the study." },
                                        { title: "Abstract", desc: "Provide a concise abstract appropriate to your article type." },
                                        { title: "Keywords", desc: "Include keywords that describe the subject of your research." },
                                        { title: "Main Text", desc: "Use a clear structure appropriate to the research and article type." },
                                        { title: "References", desc: "Provide complete and accurate references in a consistent style." }
                                    ].map((item, idx) => (
                                        <div key={idx} className="p-6 border border-gray-100 bg-white hover:shadow-xl transition-all duration-300">
                                            <CheckCircle className="h-5 w-5 text-mubas-gold mb-3" />
                                            <h4 className="font-bold text-mubas-dark-blue mb-1 uppercase tracking-tight text-sm">{item.title}</h4>
                                            <p className="text-sm text-gray-500 font-normal leading-relaxed">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 bg-mubas-neutral flex items-center justify-center">
                                        <Binary className="h-8 w-8 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter margin-0">Formatting Standards</h2>
                                        <div className="h-1 w-12 bg-mubas-gold mt-2" />
                                    </div>
                                </div>

                                <div className="bg-mubas-neutral p-10">
                                    <ul className="grid sm:grid-cols-2 gap-y-6 gap-x-12 list-none pl-0">
                                        <li className="flex gap-3 text-sm">
                                            <div className="w-2 h-2 bg-mubas-gold rounded-full mt-1.5 shrink-0" />
                                            <span className="text-gray-700 font-normal"><strong>Font:</strong> Times New Roman, 12pt size</span>
                                        </li>
                                        <li className="flex gap-3 text-sm">
                                            <div className="w-2 h-2 bg-mubas-gold rounded-full mt-1.5 shrink-0" />
                                            <span className="text-gray-700 font-normal"><strong>Spacing:</strong> Double-spaced throughout</span>
                                        </li>
                                        <li className="flex gap-3 text-sm">
                                            <div className="w-2 h-2 bg-mubas-gold rounded-full mt-1.5 shrink-0" />
                                            <span className="text-gray-700 font-normal"><strong>Margins:</strong> 1 inch (2.54 cm) on all sides</span>
                                        </li>
                                        <li className="flex gap-3 text-sm">
                                            <div className="w-2 h-2 bg-mubas-gold rounded-full mt-1.5 shrink-0" />
                                            <span className="text-gray-700 font-normal"><strong>Pagination:</strong> Bottom right corner</span>
                                        </li>
                                        <li className="flex gap-3 text-sm">
                                            <div className="w-2 h-2 bg-mubas-gold rounded-full mt-1.5 shrink-0" />
                                            <span className="text-gray-700 font-normal"><strong>Headings:</strong> Clear hierarchical structure</span>
                                        </li>
                                    </ul>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 bg-mubas-neutral flex items-center justify-center">
                                        <Quote className="h-8 w-8 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter margin-0">Reference Style</h2>
                                        <div className="h-1 w-12 bg-mubas-gold mt-2" />
                                    </div>
                                </div>

                                <div className="prose prose-lg max-w-none text-gray-600 mb-8 leading-relaxed">
                                    <p>
                                        Ensure citations and references are accurate and consistent. Contact the editorial office for any journal-specific formatting requirements.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div className="p-8 border-l-2 border-mubas-gold bg-mubas-neutral/30">
                                        <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-mubas-process-blue mb-4">Journal Article Example</div>
                                        <p className="text-base font-serif italic text-gray-700 leading-relaxed">
                                            Author, A. A., & Author, B. B. (Year). Title of article. <span className="not-italic font-bold">Title of Periodical, volume number</span>(issue number), pages.
                                        </p>
                                    </div>
                                    <div className="p-8 border-l-2 border-mubas-gold bg-mubas-neutral/30">
                                        <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-mubas-process-blue mb-4">Book Example</div>
                                        <p className="text-base font-serif italic text-gray-700 leading-relaxed">
                                            Author, A. A. (Year). <span className="not-italic font-bold">Title of work</span>. Publisher.
                                        </p>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
