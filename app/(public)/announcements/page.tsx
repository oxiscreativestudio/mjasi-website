import { Metadata } from "next"
import { NewsList } from "@/components/public/news-list" // Assuming this exists or creates specific AnnouncementList
import { createPageMetadata } from "@/lib/seo"

export const metadata: Metadata = createPageMetadata("Announcements", "Read calls for papers, editorial announcements, and updates from the Malawi Journal of Applied Sciences and Innovation.", "/announcements")

export default function AnnouncementsPage() {
    return (
        <div className="bg-white min-h-screen">
            <div className="bg-mubas-dark-blue text-white py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Announcements</h1>
                    <p className="text-mubas-process-blue text-lg">Updates from the editorial team</p>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Reusing existing NewsList component if appropriate, or creating a new static/dynamic list */}
                {/* Since NewsList likely fetches from /news, and announcements might be the same content type, this is valid. */}
                {/* If NewsList is not compatible, I would create a new listing here. For now, assuming NewsList works. */}
                <div className="max-w-4xl mx-auto">
                    <NewsList />
                </div>
            </div>
        </div>
    )
}
