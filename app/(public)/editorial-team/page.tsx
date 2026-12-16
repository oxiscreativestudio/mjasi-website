"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, Mail } from "@/components/ui/icons"
import { useBoardMembers } from "@/hooks/use-api"
import { Skeleton } from "@/components/ui/skeleton"
import { MemberCard } from "@/components/ui/member-card"
import { boardMemberRoleLabel } from "@/lib/role-utils"
import { HeroSection } from "@/components/shared"
import { Search } from "@/components/ui/icons"
import { useState } from "react"

export default function EditorialTeamPage() {
    const { data: boardMembers, isLoading, error } = useBoardMembers()
    const [searchQuery, setSearchQuery] = useState("")

    const orderedMembers = boardMembers
        ? [...boardMembers].sort((a, b) => {
            const sectionPriority = (section: string) => section === "editors" ? 0 : section === "editorial_board" ? 1 : 2
            return sectionPriority(a.section) - sectionPriority(b.section) || a.sort_order - b.sort_order
        })
        : []
    const normalizedQuery = searchQuery.trim().toLowerCase()
    const filteredMembers = normalizedQuery
        ? orderedMembers.filter((member) => [
            member.name,
            member.position || "",
            member.affiliation || "",
            ...(member.emails || []),
        ].some((value) => value.toLowerCase().includes(normalizedQuery)))
        : orderedMembers

    return (
        <main className="min-h-screen bg-white text-mubas-dark-blue">
            <HeroSection
                title="Editorial Team"
                description="Meet the editors and board members guiding MJASI's applied-science research and publication."
                imageSrc="/mjasi-images/hero-5.jpg"
                imageAlt="A group of professionals gathered outside a university building"
            >
                <label className="relative block w-full max-w-lg">
                    <span className="sr-only">Search editorial team members</span>
                    <input
                        type="search"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        placeholder="Search by name, role, or institution"
                        className="h-11 w-full border border-gray-200 bg-white py-2 pl-4 pr-11 text-sm text-mubas-dark-blue outline-none placeholder:text-gray-500 focus:border-mubas-process-blue focus:ring-2 focus:ring-mubas-process-blue/20"
                    />
                    <Search className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-mubas-process-blue" aria-hidden="true" />
                </label>
            </HeroSection>

            <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
                <section aria-label="Editorial team" className="mt-10 sm:mt-12">
                    {isLoading ? (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {Array.from({ length: 8 }, (_, index) => (
                                <div key={index} className="flex items-center gap-3 border border-gray-100 p-3">
                                    <Skeleton className="size-14 shrink-0 rounded-full" />
                                    <div className="flex-1 space-y-2">
                                        <Skeleton className="h-4 w-2/3" />
                                        <Skeleton className="h-3 w-1/2" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : error ? (
                        <div role="alert" className="border border-gray-200 bg-gray-50 px-6 py-10 text-center text-sm text-gray-600">
                            Failed to load editorial board members. Please try again later.
                        </div>
                    ) : filteredMembers.length > 0 ? (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {filteredMembers.map((member) => (
                                <MemberCard
                                    key={member.id}
                                    name={member.name}
                                    role={boardMemberRoleLabel(member.position, member.section)}
                                    institution={member.affiliation || ""}
                                    email={member.emails}
                                    compact
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="border border-gray-200 bg-gray-50 px-6 py-10 text-center text-sm text-gray-600">
                            {normalizedQuery ? "No editorial team members match your search." : "No editorial board members found."}
                        </p>
                    )}
                </section>

                <section className="mt-16 grid gap-6 border-t border-gray-200 pt-8 md:grid-cols-[1fr_auto] md:items-center">
                    <div>
                        <h2 className="text-xl font-semibold uppercase tracking-tight sm:text-2xl">
                            Interested in contributing?
                        </h2>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-600">
                            We welcome qualified reviewers and editorial contributors with expertise in MJASI&apos;s focus areas.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Button className="rounded-full bg-mubas-dark-blue px-5 text-white hover:bg-mubas-process-blue" asChild>
                            <Link href="/reviewers/volunteer">
                                Become a reviewer <ArrowUpRight className="ml-1 size-4" />
                            </Link>
                        </Button>
                        <Button variant="outline" className="rounded-full border-mubas-dark-blue/30 bg-transparent px-5 text-mubas-dark-blue hover:bg-mubas-neutral" asChild>
                            <Link href="/contact">
                                Contact us <Mail className="ml-1 size-4" />
                            </Link>
                        </Button>
                    </div>
                </section>
            </div>
        </main>
    )
}
