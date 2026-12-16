"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { HeroSection } from "@/components/shared"
import { ReviewerApplicationForm } from "@/components/forms/reviewer-application-form"
import {
    Award,
    Network,
    UserCheck,
    Brain,
    CheckCircle2,
    FileText,
    ClipboardCheck,
    AlertCircle,
    ArrowLeft,
    Shield
} from "@/components/ui/icons"

export default function VolunteerPage() {
    const [showApplicationForm, setShowApplicationForm] = useState(false)

    if (showApplicationForm) {
        return (
            <div className="bg-white min-h-screen py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-5xl mx-auto">
                        <Button
                            variant="ghost"
                            onClick={() => setShowApplicationForm(false)}
                            className="mb-6 rounded-none hover:bg-gray-100"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Information
                        </Button>
                        <div className="mb-12">
                            <h1 className="text-3xl md:text-4xl font-bold text-mubas-dark-blue mb-3 uppercase tracking-tight">
                                Reviewer Application
                            </h1>
                            <div className="h-1.5 w-20 bg-mubas-gold mb-6"></div>
                            <p className="text-gray-600 text-lg">Please complete all required fields to join our network of experts.</p>
                        </div>
                        <div className="bg-gray-50 p-8 border border-gray-100">
                            <ReviewerApplicationForm onSuccess={() => setShowApplicationForm(false)} />
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Reviewer Program"
                title={<>Contribute to <span className="text-mubas-gold">Academic</span> Excellence</>}
                description="The Malawi Journal of Applied Sciences and Innovation invites qualified academics and professionals to support the integrity of scholarly research."
            />

            {/* 🔹 Why Become a Reviewer? */}
            <section className="py-24 bg-white relative z-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
                        <div className="max-w-xl">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-mubas-dark-blue uppercase leading-none tracking-tighter">
                                WHY JOIN US AS A REVIEWER?
                            </h2>

                        </div>
                        <p className="text-gray-500 font-medium md:text-right max-w-sm">
                            Contributing as a reviewer offers significant professional and academic benefits within your field.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-gray-200">
                        <BenefitCard
                            icon={<Award className="h-10 w-10" />}
                            title="Academic Excellence"
                            description="Help maintain the rigorous standards and credibility of published international research."
                            index={1}
                        />
                        <BenefitCard
                            icon={<Network className="h-10 w-10" />}
                            title="Global Network"
                            description="Engage with a world-class network of researchers, editors, and industry experts."
                            index={2}
                        />
                        <BenefitCard
                            icon={<UserCheck className="h-10 w-10" />}
                            title="Expert Profile"
                            description="Enhance your academic standing and gain formal recognition as a subject matter expert."
                            index={3}
                        />
                        <BenefitCard
                            icon={<Brain className="h-10 w-10" />}
                            title="Stay Current"
                            description="Access the latest breakthrough research and emerging trends before they reach the public."
                            index={4}
                        />
                    </div>
                </div>
            </section>

            {/* 🔹 Eligibility and Responsibilities */}
            <section className="py-24 bg-gray-50 border-y border-gray-100 relative">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                        {/* Eligibility */}
                        <div>
                            <div className="mb-6">
                                <span className="text-mubas-process-blue font-bold text-sm uppercase tracking-widest block mb-2">Requirement 01</span>
                                <h2 className="text-3xl font-bold text-mubas-dark-blue uppercase tracking-tight">Eligibility Criteria</h2>
                                <div className="h-1 w-12 bg-mubas-gold mt-4"></div>
                            </div>

                            <div className="space-y-10">
                                <EligibilityItem
                                    title="Academic Qualification"
                                    items={[
                                        "Master's degree in a relevant field (PhD highly preferred).",
                                        "Hold an active academic or professional position."
                                    ]}
                                />
                                <EligibilityItem
                                    title="Subject Expertise"
                                    items={[
                                        "Proven expertise aligned with the Journal's specific scope.",
                                        "Evidence of ongoing research or professional engagement."
                                    ]}
                                />
                                <EligibilityItem
                                    title="Publication Record"
                                    items={[
                                        "Documented history of peer-reviewed publications.",
                                        "Active contribution to academic conferences or journals."
                                    ]}
                                    note="ORCID or Google Scholar profiles are strongly recommended for verification."
                                />
                            </div>
                        </div>

                        {/* Responsibilities */}
                        <div className="bg-mubas-dark-blue p-8 lg:p-12 text-white relative">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-mubas-gold/10 -m-4 blur-2xl rounded-full" />

                            <div className="mb-6 relative z-10">
                                <span className="text-mubas-gold font-bold text-sm uppercase tracking-widest block mb-2">Requirement 02</span>
                                <h2 className="text-3xl font-bold text-white uppercase tracking-tight">Core Responsibilities</h2>
                                <div className="h-1 w-12 bg-mubas-process-blue mt-4"></div>
                            </div>

                            <div className="space-y-3 relative z-10">
                                <ResponsibilityItem text="Provide rigorous, objective, and confidential peer review reports." />
                                <ResponsibilityItem text="Adhere to strict editorial timelines for manuscript evaluations." />
                                <ResponsibilityItem text="Submit clear recommendations for acceptance, revision, or rejection." />
                                <ResponsibilityItem text="Maintain ethical standards and disclose any potential conflicts of interest." />
                                <ResponsibilityItem text="Provide constructive feedback to help authors improve their work." />
                            </div>

                            <div className="mt-6 pt-8 border-t border-white/10 text-white/50 text-xs font-bold uppercase tracking-widest relative z-10">
                                Professionalism • Integrity • Neutrality
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 🔹 Reviewer Application Process */}
            <section className="py-24 bg-mubas-process-blue/[0.035] overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16">
                        <span className="inline-flex items-center rounded-full bg-mubas-gold/25 px-4 py-2 text-xs font-bold tracking-wide text-mubas-dark-blue">
                            What to expect
                        </span>
                        <h2 className="text-3xl md:text-5xl font-bold text-mubas-dark-blue mt-5 mb-4 tracking-tight leading-tight">
                            Our <span className="text-mubas-process-blue">Approval</span> Process
                        </h2>
                        <p className="text-gray-600 font-medium">A clear, four-step journey to joining our reviewer board.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                        <ProcessStep number="01" icon={<FileText className="h-6 w-6" />} title="Form Completion" desc="Fill out the comprehensive application form with your details." />
                        <ProcessStep number="02" icon={<ClipboardCheck className="h-6 w-6" />} title="CV Submission" desc="Upload your latest academic CV or professional portfolio." />
                        <ProcessStep number="03" icon={<Shield className="h-6 w-6" />} title="Editorial Review" desc="The Chief Editor evaluates your alignment with the Journal's scope." />
                        <ProcessStep number="04" icon={<CheckCircle2 className="h-6 w-6" />} title="Final Decision" desc="Receive formal confirmation and onboarding details via email." />
                    </div>

                    <div className="max-w-4xl mx-auto mt-12 md:mt-14">
                        <div className="bg-mubas-dark-blue/[0.06] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-5 items-center">
                            <div className="h-14 w-14 rounded-2xl bg-mubas-gold/50 flex items-center justify-center shrink-0">
                                <AlertCircle className="h-8 w-8 text-mubas-dark-blue" />
                            </div>
                            <div className="text-center md:text-left">
                                <h4 className="text-mubas-dark-blue font-bold text-base mb-2">A note on approval</h4>
                                <p className="text-gray-700 text-sm leading-relaxed">
                                    Reviewer access is privileged and granted only after formal multi-stage verification by the Editorial Board. Adherence to COPE ethical guidelines is mandatory for all approved members.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-mubas-dark-blue py-16 md:py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-7 tracking-tight">
                        Ready to become a reviewer?
                    </h2>
                    <Button
                        size="lg"
                        className="rounded-lg bg-mubas-gold px-10 py-4 font-bold text-mubas-dark-blue transition-colors hover:bg-white"
                        onClick={() => setShowApplicationForm(true)}
                    >
                        Start your application
                    </Button>
                </div>
            </section>
        </div>
    )
}

function BenefitCard({ icon, title, description, index }: { icon: React.ReactNode, title: string, description: string, index: number }) {
    return (
        <div className="p-10 border-r border-b lg:border-b-0 border-gray-200 group hover:bg-mubas-dark-blue transition-all duration-500">
            <div className="mb-4 w-20 h-20 bg-mubas-process-blue/20 flex items-center justify-center text-mubas-dark-blue group-hover:bg-mubas-gold group-hover:text-mubas-dark-blue transition-colors duration-500">
                {icon}
            </div>
            <div className="text-gray-300 font-bold text-6xl mb-4 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                0{index}
            </div>
            <h3 className="text-xl font-bold text-mubas-dark-blue mb-4 uppercase tracking-tight group-hover:text-white transition-colors duration-500 leading-tight">{title}</h3>
            <p className="text-gray-500 group-hover:text-gray-300 transition-colors duration-500 text-sm leading-relaxed">{description}</p>
        </div>
    )
}

function EligibilityItem({ title, items, note }: { title: string, items: string[], note?: string }) {
    return (
        <div className="group">
            <h3 className="text-xl text-mubas-dark-blue mb-3 flex items-center gap-4">
                <span className="uppercase font-bold tracking-tight">{title}</span>
            </h3>
            <ul className="space-y-2">
                {items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4 text-gray-700 font-medium">
                        <CheckCircle2 className="h-5 w-5 text-mubas-process-blue shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                    </li>
                ))}
            </ul>
            {note && (
                <div className="mt-8 py-4 px-6 bg-mubas-process-blue/10 border-l-4 border-mubas-process-blue">
                    <p className="text-sm text-gray-600 leading-relaxed">
                        <span className="font-bold text-mubas-dark-blue uppercase tracking-widest text-[10px] block mb-1">Recommended:</span>
                        {note}
                    </p>
                </div>
            )}
        </div>
    )
}

function ResponsibilityItem({ text }: { text: string }) {
    return (
        <div className="flex items-start gap-5 p-5 border border-white/5 hover:bg-white/5 transition-all group">
            <div className="h-4 w-4 border border-mubas-gold/50 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-mubas-gold transition-colors my-auto">
                <div className="w-2 h-2 bg-mubas-gold opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="text-gray-300 font-medium leading-tight">{text}</p>
        </div>
    )
}

function ProcessStep({ number, icon, title, desc }: { number: string, icon: React.ReactNode, title: string, desc: string }) {
    return (
        <article className="group h-full rounded-2xl bg-white/80 p-6 md:p-7 transition-colors duration-300 hover:bg-white">
            <div className="flex items-center justify-between mb-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mubas-process-blue/10 text-mubas-process-blue transition-colors duration-300 group-hover:bg-mubas-process-blue/15">
                    {icon}
                </div>
                <span className="rounded-full bg-mubas-gold/30 px-3 py-1.5 text-xs font-bold tracking-wide text-mubas-dark-blue">
                    Step {number}
                </span>
            </div>
            <h3 className="font-bold text-mubas-dark-blue tracking-tight mb-3 text-lg">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
        </article>
    )
}

