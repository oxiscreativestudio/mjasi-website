'use client'

/**
 * @file components/public/about/mission-vision-section.tsx
 * @description Mission and vision section for about page
 */

import { ContentSection, JournalIdentity } from "@/components/shared"
import { Eye, Target } from "@/components/ui/icons"

export function MissionVisionSection() {
    return (
        <ContentSection paddingSize="large" bgClass="bg-white" borderBottom={false} id="mission-vision">
            <div className="container mx-auto">
                <div className="mb-16 grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h2 className="mb-2 text-3xl font-semibold leading-[110%] tracking-tight text-mubas-dark-blue lg:text-4xl">
                            The Malawi Journal of Applied Sciences and Innovation 
                        </h2>
                        <p className="mb-6 text-lg leading-relaxed text-gray-600">
                            is an international, peer-reviewed, open-access journal of MUBAS that publishes original research and review articles across applied sciences.
                        </p>
                        <JournalIdentity variant="light" showPublisher />
                    </div>
                    <div className="relative bg-mubas-gold/5">
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-mubas-gold/5 rounded-full blur-3xl" />
                        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-mubas-process-blue/5 rounded-full blur-3xl" />
                        <div className="border border-gray-100 p-8 bg-mubas-neutral relative z-10">
                            <p className="text-lg font-medium leading-relaxed tracking-tight text-mubas-dark-blue">
                                &ldquo;MJASI disseminates well-written, high-quality findings from applied scientific research and supports scholarship with relevance in Malawi, Africa, and the wider world.&rdquo;
                            </p>
                            <div className="mt-6 flex items-center gap-3">
                                <div className="h-0.5 w-8 bg-mubas-process-blue" />
                                <span className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest">Editorial Board</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    <article aria-labelledby="about-mission-title" className="bg-mubas-process-blue/5 p-8 sm:p-10 lg:p-12">
                        <h3 id="about-mission-title" className="mb-2 text-xl font-bold leading-tight text-mubas-process-blue lg:text-2xl">
                            Our Mission
                        </h3>
                        <p className="max-w-3xl text-base leading-relaxed text-[#53627b]">
                            To publish rigorous, peer-reviewed research in applied sciences and innovation that advances knowledge, strengthens African scholarship, and supports equitable access.
                        </p>
                    </article>

                    <article aria-labelledby="about-vision-title" className="bg-mubas-dark-blue/5 p-8 sm:p-10 lg:p-12">
    
                        <h3 id="about-vision-title" className="mb-2 text-xl font-bold leading-tight text-mubas-dark-blue lg:text-2xl">
                            Our Vision
                        </h3>
                        <p className="max-w-3xl text-base leading-relaxed text-[#53627b]">
                            To become a trusted journal connecting scholars across Malawi, Africa, and the world, and advancing innovative research with lasting impact.
                        </p>
                    </article>
                </div>
            </div>
        </ContentSection>
    )
}
