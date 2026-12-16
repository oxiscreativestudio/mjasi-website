import { Metadata } from "next"
import { AuthorsList } from "@/components/public/authors-list"
import { HeroSection } from "@/components/shared"
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Journal Authors", "Discover researchers and scholars who have published in the Malawi Journal of Applied Sciences and Innovation at MUBAS.", "/authors")

export default function AuthorsPage() {
    return (
        <main className="bg-white">
            <HeroSection
                badge="Community"
                title="Our Authors"
                description="Meet the researchers and scholars who contribute to the Malawi Journal of Applied Sciences and Innovation. Our authors represent diverse perspectives from institutions around the world."
            />

            {/* Authors List */}
            <section className="py-16">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <AuthorsList />
                </div>
            </section>
        </main>
    )
}
