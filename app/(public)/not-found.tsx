import Link from "next/link"
import { FileQuestion, Home, Search } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-mubas-gold/20 blur-3xl rounded-full scale-150" />
                <FileQuestion className="relative w-24 h-24 text-mubas-dark-blue mx-auto mb-4 animate-bounce" />
                <h1 className="relative text-8xl font-bold text-mubas-dark-blue tracking-tighter">404</h1>
            </div>

            <h2 className="text-3xl font-bold text-mubas-dark-blue mb-4">Page Not Found</h2>
            <p className="max-w-md text-gray-600 mb-10 leading-relaxed">
                We couldn't find the page you're looking for. It might have been moved, deleted, or never existed in the first place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-mubas-dark-blue hover:bg-mubas-dark-blue/90 text-white px-8 h-12 rounded-full transition-all hover:scale-105">
                    <Link href="/">
                        <Home className="mr-2 h-4 w-4" />
                        Back to Home
                    </Link>
                </Button>
                <Button asChild variant="outline" className="border-mubas-process-blue text-mubas-process-blue hover:bg-mubas-process-blue/10 px-8 h-12 rounded-full transition-all">
                    <Link href="/search/articles">
                        <Search className="mr-2 h-4 w-4" />
                        Search Articles
                    </Link>
                </Button>
            </div>

            <div className="mt-16 pt-8 border-t border-gray-100 w-full max-w-lg">
                <p className="text-sm text-gray-400">
                    Malawi Journal of Applied Sciences and Innovation — MUBAS
                </p>
            </div>
        </div>
    )
}
