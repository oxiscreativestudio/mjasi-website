import { PublicNavbar } from "./public-navbar"
import { PublicFooter } from "./public-footer"

export function PublicLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="public-shell min-h-screen flex flex-col">
            <PublicNavbar />
            <main className="flex-1">
                {children}
            </main>
            <PublicFooter />
        </div>
    )
}
