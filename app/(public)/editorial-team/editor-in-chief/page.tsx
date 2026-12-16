"use client"

import { useBoardMembers } from "@/hooks/use-api"
import { Skeleton } from "@/components/ui/skeleton"
import { Mail, BookOpen, Award, MapPin, User, Globe } from "@/components/ui/icons"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { HeroSection } from "@/components/shared"
import { rolesIncludeRole } from "@/lib/role-utils"
import { API_BASE_URL } from "@/lib/api"

/**
 * @file app/(public)/editorial-team/editor-in-chief/page.tsx
 * @description Standardized and simplified leadership profile for the Editor-in-Chief.
 */
export default function EditorInChiefPage() {
    const { data: boardMembers, isLoading, error } = useBoardMembers()

    // Find the chief editor from dynamic board members list
    const chiefEditor = boardMembers?.find((m) => rolesIncludeRole(m.roles, "chief_editor"))

    if (isLoading) {
        return (
            <div className="bg-white min-h-screen">
                <HeroSection
                    badge="Leadership Profile"
                    title="Editor-in-Chief"
                />
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
                        <div className="lg:col-span-4">
                            <Skeleton className="aspect-[4/5] w-full rounded-none" />
                        </div>
                        <div className="lg:col-span-8 space-y-8">
                            <Skeleton className="h-12 w-3/4" />
                            <Skeleton className="h-6 w-1/2" />
                            <div className="space-y-4">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (error || !chiefEditor) {
        return (
            <div className="min-h-screen flex items-center justify-center p-8 text-center bg-gray-50 uppercase tracking-tighter">
                <div className="max-w-md bg-white p-12 shadow-sm border border-gray-100">
                    <h2 className="text-2xl font-bold text-mubas-dark-blue mb-4 leading-none">Profile Not Found</h2>
                    <p className="text-gray-500 mb-8 font-medium normal-case tracking-normal">
                        The Editor-in-Chief profile is currently being updated or is temporarily unavailable.
                    </p>
                    <Button asChild className="bg-mubas-dark-blue hover:bg-mubas-process-blue rounded-none px-10 h-14 uppercase tracking-widest text-xs font-bold">
                        <Link href="/editorial-team">Back to Editorial Team</Link>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white min-h-screen">
            {/* 🔹 Standard Hero Section */}
            <HeroSection
                badge="Leadership Profile"
                title="Editor-in-Chief"
                description={`Profile and editorial statement of ${chiefEditor.name}.`}
                paddingSize="large"
            />

            {/* 🔹 Simplified Academic Layout */}
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

                    {/* Left: Professional Identity */}
                    <aside className="lg:col-span-4">
                        <div className="relative aspect-[4/5] overflow-hidden bg-gray-50 border border-gray-200">
                            {chiefEditor.profile_photo_path ? (
                                <Image
                                    src={`${API_BASE_URL.replace(/\/api\/?$/, "")}/storage/${chiefEditor.profile_photo_path}`}
                                    alt={chiefEditor.name}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center bg-gray-100 p-12 text-center">
                                    <User className="h-16 w-16 text-gray-300 mb-4" />
                                    <span className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Image Unavailable</span>
                                </div>
                            )}
                        </div>

                        <div className="mt-8 space-y-4">
                            <div className="p-8 bg-gray-50 border border-gray-100 rounded-none">
                                <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Institutional Contact</h4>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 group">
                                        <Mail className="h-4 w-4 text-mubas-process-blue" />
                                        <a href={`mailto:${chiefEditor.email}`} className="text-sm font-bold text-mubas-dark-blue hover:text-mubas-process-blue transition-colors break-words">
                                            {chiefEditor.email}
                                        </a>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <MapPin className="h-4 w-4 text-mubas-process-blue" />
                                        <span className="text-sm font-bold text-gray-600 uppercase tracking-tight">Blantyre, Malawi</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Right: Academic Profile & Biography */}
                    <div className="lg:col-span-8 space-y-12">
                        <section>
                            <h2 className="text-3xl md:text-4xl font-bold text-mubas-dark-blue tracking-tight uppercase mb-2 max-w-lg">
                                {chiefEditor.name}
                            </h2>
                            <p className="text-lg font-bold text-mubas-process-blue uppercase tracking-tight mb-3">
                                {rolesIncludeRole(chiefEditor.roles, "super-admin") ? "Professor & Editor-in-Chief" : "Editor-in-Chief"}
                            </p>
                            <div className="flex items-center gap-2 text-gray-500 font-bold uppercase tracking-widest text-[11px]">
                                <Globe className="h-3.5 w-3.5" />
                                {chiefEditor.affiliation}
                            </div>
                        </section>

                        <div className="h-px w-full bg-gray-100" />

                        <section className="space-y-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 rounded-none bg-mubas-gold flex items-center justify-center">
                                    <BookOpen className="h-4 w-4 text-mubas-dark-blue" />
                                </div>
                                <h3 className="text-xl font-bold text-mubas-dark-blue uppercase tracking-tight">
                                    Editorial Statement
                                </h3>
                            </div>
                            <div className="prose prose-gray max-w-none text-gray-600 font-medium leading-[1.8]">
                                <p>
                                    {chiefEditor.bio || `As the Editor-in-Chief of the Malawi Journal of Applied Sciences and Innovation (MJASI), ${chiefEditor.name} provides strategic leadership and oversight for the publication's editorial vision, ensuring the highest standards of academic excellence and scholarly contribution to the fields of applied sciences and innovation in Southern Africa.`}
                                </p>
                                <p>
                                    With extensive experience in academic leadership and a commitment to fostering a platform for rigorous peer-reviewed research, the Editor-in-Chief works closely with the international board and editorial team to bridge the gap between local scholarship and global recognition.
                                </p>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="w-8 h-8 rounded-none bg-mubas-process-blue flex items-center justify-center">
                                    <Award className="h-4 w-4 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-mubas-dark-blue uppercase tracking-tight">
                                    Research Expertise
                                </h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {chiefEditor.categories && chiefEditor.categories.length > 0 ? (
                                    chiefEditor.categories.map((cat, i) => (
                                        <span key={i} className="px-5 py-2.5 bg-gray-50 border border-gray-100 text-[10px] font-bold text-gray-600 uppercase tracking-widest hover:border-mubas-process-blue transition-all cursor-default">
                                            {cat.name}
                                        </span>
                                    ))
                                ) : (
                                    <p className="text-gray-400 italic text-sm normal-case tracking-normal">Specialized expertise details are currently being updated.</p>
                                )}
                            </div>
                        </section>

                        <div className="p-10 bg-mubas-process-blue flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="max-w-md">
                                <h4 className="text-xl font-bold text-white uppercase tracking-tight mb-2">Editorial Inquiries</h4>
                                <p className="text-gray-100 text-sm font-medium leading-normal">For inquiries regarding editorial policies, special issues, or leadership matters, please contact the office directly.</p>
                            </div>
                            <Button asChild className="bg-mubas-dark-blue hover:bg-mubas-process-blue text-white rounded-none h-14 px-10 font-bold uppercase tracking-widest text-sm transition-all">
                                <a href={`mailto:${chiefEditor.email}`}>Contact Office</a>
                            </Button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
