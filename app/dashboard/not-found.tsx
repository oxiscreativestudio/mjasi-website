import Link from "next/link"
import { FileQuestion, LayoutDashboard, ArrowLeft } from "@/components/ui/icons"
import { Button } from "@/components/ui/button"

export default function DashboardNotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
            <div className="mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-mubas-dark-blue/5 text-mubas-dark-blue mb-4">
                    <FileQuestion className="w-10 h-10" />
                </div>
                <h1 className="text-6xl font-bold text-mubas-dark-blue tracking-tighter">404</h1>
            </div>

            <h2 className="text-2xl font-bold text-mubas-dark-blue mb-2">Module Not Found</h2>
            <p className="max-w-md text-gray-500 mb-8">
                The dashboard section you are looking for does not exist or you don't have permission to access it.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild className="bg-mubas-dark-blue hover:bg-mubas-dark-blue/90 text-white rounded-lg px-6">
                    <Link href="/dashboard">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Back to Dashboard
                    </Link>
                </Button>
                <Button asChild variant="outline" className="border-gray-200 text-gray-600 hover:bg-gray-50 rounded-lg px-6">
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Public Site
                    </Link>
                </Button>
            </div>
        </div>
    )
}
