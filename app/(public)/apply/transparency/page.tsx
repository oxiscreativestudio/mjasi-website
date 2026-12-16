import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata("Transparency and Accessibility", "Explore the Malawi Journal of Applied Sciences and Innovation's transparent and accessible publishing practices.", "/apply/transparency")

export default function TransparencyPage() {
    return (
        <main>
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h1 className="text-4xl font-bold mb-6">Transparency & Accessibility</h1>
                    <div className="prose prose-lg max-w-none">
                        <p className="text-lg text-gray-600 mb-8">
                            Our commitment to open communication and transparent publishing practices.
                        </p>
                        <section className="mb-12">
                            <h2 className="text-2xl font-bold mb-4">Open Access</h2>
                            <p className="text-gray-700 leading-relaxed">
                                We believe in making quality research accessible to the broader academic and professional community.
                            </p>
                        </section>
                    </div>
                </div>
            </section>
        </main>
    )
}
