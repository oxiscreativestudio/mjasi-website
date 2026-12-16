import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata("Author Guide", "Prepare and submit manuscripts to the Malawi Journal of Applied Sciences and Innovation at MUBAS.", "/apply/guide")

export default function AuthorGuidePage() {
    return (
        <main>
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h1 className="text-4xl font-bold mb-6">Author Guide</h1>
                    <div className="prose prose-lg max-w-none">
                        <p className="text-lg text-gray-600 mb-8">
                            Complete guide for authors preparing and submitting manuscripts to the Malawi Journal of Applied Sciences and Innovation at MUBAS.
                        </p>
                        <section className="mb-12">
                            <h2 className="text-2xl font-bold mb-4">Manuscript Preparation</h2>
                            <p className="text-gray-700 leading-relaxed">
                                Follow these guidelines when preparing your manuscript for submission.
                            </p>
                        </section>
                    </div>
                </div>
            </section>
        </main>
    )
}
