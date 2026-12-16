import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata("Publisher Responsibilities", "Learn how the Malawi Journal of Applied Sciences and Innovation supports authors, reviewers, and ethical publishing.", "/apply/publisher-responsibilities")

export default function PublisherResponsibilitiesPage() {
    return (
        <main>
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h1 className="text-4xl font-bold mb-6">Publisher Responsibilities</h1>
                    <div className="prose prose-lg max-w-none">
                        <p className="text-lg text-gray-600 mb-8">
                            Our commitment to excellence in academic publishing and support for our authors and reviewers.
                        </p>
                        <section className="mb-12">
                            <h2 className="text-2xl font-bold mb-4">Editorial Standards</h2>
                            <p className="text-gray-700 leading-relaxed">
                                We maintain the highest standards of academic integrity and editorial excellence.
                            </p>
                        </section>
                    </div>
                </div>
            </section>
        </main>
    )
}
