import Link from "next/link"
import { FileQuestion, ExternalLink } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"

export default function GlobalNotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gray-50">
            <div className="bg-white p-12 rounded-3xl shadow-xl shadow-gray-200/50 max-w-lg w-full">
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-mubas-dark-blue text-white mb-6">
                    <FileQuestion className="w-12 h-12" />
                </div>

                <h1 className="text-7xl font-bold text-mubas-dark-blue mb-2 tracking-tighter">404</h1>
                <h2 className="text-2xl font-bold text-mubas-dark-blue mb-4">Something's Missing</h2>
                <p className="text-gray-500 mb-10">
                    The page you're trying to reach doesn't exist. Let's get you back on track.
                </p>

                <div className="grid grid-cols-1 gap-3">
                    <Button asChild className="bg-mubas-dark-blue hover:bg-mubas-dark-blue/90 text-white rounded-xl h-12">
                        <Link href="/">
                            Return to Journal Homepage
                        </Link>
                    </Button>
                    <Button asChild variant="ghost" className="text-mubas-process-blue hover:bg-mubas-process-blue/5 rounded-xl">
                        <Link href="/contact" className="flex items-center justify-center">
                            Report an Issue
                            <ExternalLink className="ml-2 h-3 w-3" />
                        </Link>
                    </Button>
                </div>
            </div>

            <div className="mt-8">
                <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
                    Malawi Journal of Applied Sciences and Innovation — MUBAS
                </p>
            </div>
        </div>
    )
}
