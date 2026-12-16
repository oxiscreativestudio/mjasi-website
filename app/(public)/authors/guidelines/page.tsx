import { Metadata } from "next"
import { FileText, CheckCircle, Download, FileCheck, BookOpen, ScrollText, Binary, Quote, Info } from "@/components/ui/icons"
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
                                <div className="bg-mubas-process-blue/5 p-8 border-l-4 border-mubas-process-blue">
                                    <h3 className="text-lg font-bold text-mubas-dark-blue  mb-4 flex items-center gap-2">
                                        
                                        At a Glance
                                    </h3>
                                    <ul className="space-y-2">
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-process-blue mt-1.5 shrink-0" />
                                            <span><strong>File Format:</strong> Follow the current submission portal requirements</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-process-blue mt-1.5 shrink-0" />
                                            <span><strong>Referencing:</strong> Follow the current author instructions</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-process-blue mt-1.5 shrink-0" />
                                            <span><strong>Word Count:</strong> Confirm requirements for your article type</span>
                                        </li>
                                        <li className="flex gap-3 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 rounded-full bg-mubas-process-blue mt-1.5 shrink-0" />
                                            <span><strong>Anonymization:</strong> Follow the instructions for your submission</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="bg-gray-50 p-8">
                                    <h4 className="font-semibold text-mubas-dark-blue mb-3 text-lg flex items-center gap-2">
                                        <Download className="h-4 w-4" />
                                        Templates & Forms
                                    </h4>
                                    <div className="space-y-3">
                                        <Button className="w-full justify-start h-auto py-4 px-4 bg-white hover:bg-mubas-process-blue/10 text-gray-700 hover:text-mubas-process-blue group transition-all rounded-none">
                                            <FileText className="h-5 w-5 mr-3 text-gray-400 group-hover:text-mubas-process-blue" />
                                            <div className="text-left">
                                                <div className="text-sm font-semibold">Manuscript Template</div>
                                                <div className="text-[10px] uppercase tracking-wider text-gray-400">Microsoft Word (.docx)</div>
                                            </div>
                                        </Button>
                                        <Button className="bg-white w-full justify-start h-auto py-4 px-4 hover:bg-mubas-process-blue/10 text-gray-700 hover:text-mubas-process-blue group transition-all rounded-none">
                                            <FileText className="h-5 w-5 mr-3 text-gray-400 group-hover:text-mubas-process-blue" />
                                            <div className="text-left">
                                                <div className="text-sm font-semibold">Cover Letter Template</div>
                                                <div className="text-[10px] uppercase tracking-wider text-gray-400">Microsoft Word (.docx)</div>
                                            </div>
                                        </Button>
                                        <Button className="bg-white w-full justify-start h-auto py-4 px-4 hover:bg-mubas-process-blue/10 text-gray-700 hover:text-mubas-process-blue group transition-all rounded-none">
                                            <FileText className="h-5 w-5 mr-3 text-gray-400 group-hover:text-mubas-process-blue" />
                                            <div className="text-left">
                                                <div className="text-sm font-semibold">Copyright Agreement</div>
                                                <div className="text-[10px] uppercase tracking-wider text-gray-400">Portable Document (.pdf)</div>
                                            </div>
                                        </Button>
                                    </div>
                                </div>

                                <div className="p-8 bg-mubas-dark-blue text-white rounded-md">
                                    <h4 className="font-semibold mb-2 text-lg text-mubas-gold">Ready to submit?</h4>
                                    <p className="text-sm text-gray-300 mb-6 leading-relaxed font-normal">
                                        Once your manuscript follows these guidelines, you can start the submission process.
                                    </p>
                                    <Button className="w-full bg-mubas-process-blue hover:bg-blue-600 text-white font-medium h-12 rounded-sm" asChild>
                                        <a href="/auth/register">Submit Manuscript</a>
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Detailed Content */}
                        <div className="lg:col-span-8 space-y-16">
                            <section>
                                <div className="flex items-center gap-4 mb-4">
                                    <div>
                                        <h2 className="text-2xl font-semibold text-mubas-dark-blue margin-0">Before You Begin</h2>
                                    </div>
                                </div>

                                <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
                                    <p>
                                        Please read these guidelines carefully. Manuscripts that do not adhere to these instructions may be returned to the authors without review. MJASI maintains a rigorous standard for academic excellence and ethical research.
                                    </p>
                                    <div className="bg-red-50 border-l-4 border-red-500 p-6 my-8">
                                        <div className="flex gap-4">
                                            <FileCheck className="h-13 w-13 text-red-500 shrink-0 my-auto stroke-1" />
                                            <p className="text-sm text-red-900 m-0">
                                                <strong className="block mb-1 text-base">Peer Review</strong>
                                                MJASI submissions are peer reviewed against the journal&apos;s published criteria. Follow any anonymization instructions shown during submission.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-4 mb-4">
                                    <div>
                                        <h2 className="text-2xl font-semibold text-mubas-dark-blue margin-0">Manuscript Structure</h2>
                                    </div>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-6 mt-4">
                                    {[
                                        { title: "Title", desc: "Concise and informative, capturing the essence of the study." },
                                        { title: "Abstract", desc: "Provide a concise abstract appropriate to your article type." },
                                        { title: "Keywords", desc: "Include keywords that describe the subject of your research." },
                                        { title: "Main Text", desc: "Use a clear structure appropriate to the research and article type." },
                                        { title: "References", desc: "Provide complete and accurate references in a consistent style." }
                                    ].map((item, idx) => (
                                        <div key={idx} className="transition-all duration-300">
                                            <div className="flex flex-row gap-2 mb-1">
                                                <CheckCircle className="h-4 w-4 my-auto text-mubas-process-blue stroke-1.5" />
                                                <h4 className="font-semibold text-mubas-dark-blue text-lg tracking-tight">{item.title}</h4>
                                            </div>
                                            <p className="text-base text-gray-500 font-normal leading-6">{item.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-4 mb-4">
                                    <div>
                                        <h2 className="text-2xl font-semibold text-mubas-dark-blue margin-0">Formatting Standards</h2>
                                    </div>
                                </div>

                                <div className="bg-mubas-gold/10 p-8">
                                    <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-12 list-none pl-0">
                                        <li className="flex gap-3 text-sm">
                                            <div className="w-2 h-2 bg-mubas-gold rounded-xs mt-1.5 shrink-0" />
                                            <span className="text-gray-700 font-normal"><strong>Font:</strong> Times New Roman, 12pt size</span>
                                        </li>
                                        <li className="flex gap-3 text-sm">
                                            <div className="w-2 h-2 bg-mubas-gold rounded-xs mt-1.5 shrink-0" />
                                            <span className="text-gray-700 font-normal"><strong>Spacing:</strong> Double-spaced throughout</span>
                                        </li>
                                        <li className="flex gap-3 text-sm">
                                            <div className="w-2 h-2 bg-mubas-gold rounded-xs mt-1.5 shrink-0" />
                                            <span className="text-gray-700 font-normal"><strong>Margins:</strong> 1 inch (2.54 cm) on all sides</span>
                                        </li>
                                        <li className="flex gap-3 text-sm">
                                            <div className="w-2 h-2 bg-mubas-gold rounded-xs mt-1.5 shrink-0" />
                                            <span className="text-gray-700 font-normal"><strong>Pagination:</strong> Bottom right corner</span>
                                        </li>
                                        <li className="flex gap-3 text-sm">
                                            <div className="w-2 h-2 bg-mubas-gold rounded-xs mt-1.5 shrink-0" />
                                            <span className="text-gray-700 font-normal"><strong>Headings:</strong> Clear hierarchical structure</span>
                                        </li>
                                    </ul>
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center gap-4 mb-4">

                                    <div>
                                        <h2 className="text-2xl font-semibold text-mubas-dark-blue margin-0">Reference Style</h2>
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
