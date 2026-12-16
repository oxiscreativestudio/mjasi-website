'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "@/components/ui/icons"
import { useBoardMembers } from "@/hooks/use-api"
import { MemberCard } from "@/components/ui/member-card"
import { boardMemberRoleLabel } from "@/lib/role-utils"

export function HomepageEditorialBoard() {
    const { data: boardMembers, isLoading } = useBoardMembers()

    const editors = boardMembers
        ?.filter((member) => member.section === "editors")
        .sort((a, b) => a.sort_order - b.sort_order)
        .slice(0, 3) || []

    return (
        <section className="bg-mubas-dark-blue py-20 text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mb-8">
                    <span className="text-mubas-gold text-xs font-bold uppercase tracking-[0.6em] mb-2 block">
                        EDITORIAL BOARD
                    </span>
                    <h2 className="text-2xl md:text-4xl uppercase font-bold leading-[110%] mb-6">
                        Our Team of Experienced Scholars And Practitioners
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    {isLoading ? (
                        [1, 2, 3].map((i) => (
                            <div key={i} className="bg-white/5 border-t-4 border-mubas-gold p-6 h-32 animate-pulse" />
                        ))
                    ) : editors.length > 0 ? (
                        editors.map((editor) => (
                            <MemberCard
                                key={editor.id}
                                name={editor.name}
                                role={boardMemberRoleLabel(editor.position, editor.section)}
                                institution={editor.affiliation || ""}
                                email={editor.emails}
                            />
                        ))
                    ) : (
                        <div className="col-span-3 text-center py-12 text-white/50">
                            No board members found.
                        </div>
                    )}
                </div>

                <div>
                    <Button variant="outline" className="border-white/30 text-white hover:bg-white hover:text-mubas-dark-blue rounded-none px-6" asChild>
                        <Link href="/editorial-team">
                            View All Editors <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    )
}
