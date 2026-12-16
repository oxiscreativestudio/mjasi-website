import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata("Copyright and Licensing", "Read copyright and licensing information for Malawi Journal of Applied Sciences and Innovation publications.", "/apply/copyright-and-licensing")

export default function CopyrightAndLicensingPage() {
    return (
        <main>
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 max-w-4xl">
                    <h1 className="text-4xl font-bold mb-6">Copyright and Licensing</h1>
                    <div className="prose prose-lg max-w-none">
                        <p className="text-lg text-gray-600 mb-8">
                            Information about copyright policies and licensing for the Malawi Journal of Applied Sciences and Innovation at MUBAS.
                        </p>
                        <section className="mb-12">
                            <h2 className="text-2xl font-bold mb-4">Publishing Rights</h2>
                            <p className="text-gray-700 leading-relaxed">
                                All manuscripts published in the journal maintain appropriate copyright protections while allowing for proper academic dissemination.
                            </p>
                        </section>
                    </div>
                </div>
            </section>
        </main>
    )
}
