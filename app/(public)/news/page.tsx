import { NewsList } from "@/components/public/news-list"
import { HeroSection } from "@/components/shared"

export const metadata = {
    title: "News & Announcements - MJASI",
    description: "Stay updated with the latest news, announcements, and research highlights from MJASI.",
    alternates: { canonical: "/news" },
}

export default function NewsPage() {
    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Journal Updates"
                title={<>News & <span className="text-mubas-gold">Announcements</span></>}
                description="The latest insights, research breakthroughs, and official announcements from the Malawi Journal of Applied Sciences and Innovation – MUBAS."
            />

            {/* List Section */}
            <section className="py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <NewsList />
                </div>
            </section>
        </div>
    )
}
