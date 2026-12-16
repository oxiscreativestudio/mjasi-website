"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Mail, Phone } from "@/components/ui/icons"
import { HeroSection } from "@/components/shared"

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Support"
                title="Contact Us"
                description="Get in touch with the editorial office for any inquiries, support, or feedback."
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-12 gap-16 items-start">

                        {/* Left Side: Contact Info Cards */}
                        <div className="lg:col-span-5 space-y-8">
                            <div>
                                <p className="text-gray-600 mb-12 max-w-md">
                                    Our editorial office is available to assist you with submissions, technical issues, and general journal inquiries.
                                </p>
                            </div>

                            <div className="grid gap-6">
                                {/* Address Card */}
                                <div className="bg-white border border-gray-100 p-8 flex gap-6 items-start group hover:border-mubas-process-blue/50 transition-colors duration-300">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center shrink-0">
                                        <MapPin className="h-6 w-6 text-mubas-dark-blue" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-mubas-dark-blue uppercase tracking-wider text-sm mb-3">Physical Address</h3>
                                        <div className="text-gray-600 space-y-1 text-sm leading-relaxed">
                                            <p>Malawi University of Business and Applied Sciences (MUBAS)</p>
                                            <p>Private Bag 303, Chichiri</p>
                                            <p>Blantyre 3, Malawi</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Email Card */}
                                <div className="bg-white border border-gray-100 p-8 flex gap-6 items-start group hover:border-mubas-process-blue/50 transition-colors duration-300">
                                    <div className="w-12 h-12 bg-mubas-neutral flex items-center justify-center shrink-0">
                                        <Mail className="h-6 w-6 text-mubas-dark-blue" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-mubas-dark-blue uppercase tracking-wider text-sm mb-3">Electronic Mail</h3>
                                        <div className="space-y-3 text-sm">
                                            <div>
                                                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">General Enquiries</p>
                                                <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL_GENERAL || "mjasi@mubas.ac.mw"}`} className="text-mubas-process-blue font-bold hover:underline">
                                                    {process.env.NEXT_PUBLIC_CONTACT_EMAIL_GENERAL || "mjasi@mubas.ac.mw"}
                                                </a>
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Editorial Office</p>
                                                <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL_EDITORIAL || "mjasi@mubas.ac.mw"}`} className="text-mubas-process-blue font-bold hover:underline">
                                                    {process.env.NEXT_PUBLIC_CONTACT_EMAIL_EDITORIAL || "mjasi@mubas.ac.mw"}
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Hours & Tech Support */}
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="bg-mubas-process-blue border border-gray-100 p-6">
                                        <div className="flex items-center gap-3 mb-4">
                                            <Phone className="h-4 w-4 text-mubas-gold" />
                                            <h3 className="font-bold text-white uppercase tracking-wider text-xs">Telephone & Fax</h3>
                                        </div>
                                        <p className="text-xs text-white leading-relaxed">
                                            +265 1 870 411<br />
                                            Fax: +265 1 870 578
                                        </p>
                                    </div>
                                    <div className="bg-mubas-dark-blue border border-mubas-dark-blue p-6">
                                        <h3 className="font-bold text-mubas-white uppercase tracking-wider text-xs mb-2">Tech Support</h3>
                                        <p className="text-[10px] text-gray-300 mb-4 uppercase tracking-tight">Need system help?</p>
                                        <a
                                            href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL_SUPPORT || "mjasi@mubas.ac.mw"}`}
                                            className="text-xs text-mubas-gold font-bold hover:underline underline-offset-4"
                                        >
                                            Email Support →
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Contact Form */}
                        <div className="lg:col-span-7">
                            <div className="bg-white border border-gray-100 p-10 relative">
                                {/* Decorative elements */}
                                <div className="absolute top-0 right-0 w-24 h-24 bg-mubas-neutral -z-10 translate-x-4 -translate-y-4" />
                                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-mubas-gold -translate-x-2 translate-y-2" />

                                <div className="mb-10">
                                    <h2 className="text-3xl font-bold text-mubas-dark-blue mb-2 uppercase">Inquiry Form</h2>
                                    <div className="w-12 h-1 bg-mubas-gold mb-6" />
                                    <p className="text-sm text-gray-500">Please complete the form with your enquiry. You can also contact the editorial office directly at mjasi@mubas.ac.mw.</p>
                                </div>

                                {!submitted ? (
                                    <form onSubmit={handleSubmit} className="space-y-8">
                                        <div className="grid sm:grid-cols-2 gap-8">
                                            <div className="space-y-2">
                                                <label htmlFor="name" className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest">Full Name</label>
                                                <Input id="name" placeholder="Enter your full name" className="rounded-none border-gray-200 focus:border-mubas-gold focus:ring-0 h-12" required />
                                            </div>
                                            <div className="space-y-2">
                                                <label htmlFor="email" className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest">Email Address</label>
                                                <Input id="email" type="email" placeholder="example@mubas.ac.mw" className="rounded-none border-gray-200 focus:border-mubas-gold focus:ring-0 h-12" required />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="subject" className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest">Subject Of Inquiry</label>
                                            <Input id="subject" placeholder="Submission status, indexing, etc." className="rounded-none border-gray-200 focus:border-mubas-gold focus:ring-0 h-12" required />
                                        </div>

                                        <div className="space-y-2">
                                            <label htmlFor="message" className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest">Detailed Message</label>
                                            <Textarea id="message" placeholder="Describe your inquiry in detail..." className="mt-1 rounded-none border-gray-200 focus:border-mubas-gold focus:ring-0 min-h-[180px] resize-none" required />
                                        </div>

                                        <Button type="submit" className="rounded-none w-full bg-mubas-dark-blue hover:bg-bold transition-all h-14 uppercase tracking-[0.2em] font-bold text-xs">
                                            Forward Message to Office
                                        </Button>
                                    </form>
                                ) : (
                                    <div className="text-center py-20 bg-mubas-neutral px-8">
                                        <div className="w-20 h-20 bg-mubas-gold flex items-center justify-center mx-auto mb-6">
                                            <Mail className="h-10 w-10 text-mubas-dark-blue" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-mubas-dark-blue mb-4 uppercase tracking-tighter">Transmission Successful</h3>
                                        <p className="text-gray-600 mb-8 max-w-sm mx-auto">
                                            Your message has been logged and forwarded to the editorial office. A staff member will review and respond shortly.
                                        </p>
                                        <Button
                                            variant="outline"
                                            className="rounded-none border-mubas-dark-blue text-mubas-dark-blue hover:bg-mubas-dark-blue hover:text-white uppercase tracking-widest font-bold text-[10px]"
                                            onClick={() => setSubmitted(false)}
                                        >
                                            New Submission
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
