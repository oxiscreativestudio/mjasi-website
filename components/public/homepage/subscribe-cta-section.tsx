'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Bell, ArrowRight, Mail, ShieldCheck } from "@/components/ui/icons"

export function SubscribeCtaSection() {
    return (
        <section
            className="relative overflow-hidden py-12 lg:py-16"
            style={{
                backgroundImage: 'linear-gradient(90deg, rgba(4, 22, 42, 0.88) 0%, rgba(4, 22, 42, 0.8) 38%, rgba(4, 22, 42, 0.56) 100%), url("/mjasi-images/subscribeimage.jpg")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
            }}
        >
            <div className="absolute inset-0 bg-mubas-dark-blue/20" />
            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div className="text-left max-w-xl">
                        <div className="inline-flex items-center gap-2 text-mubas-gold text-xs font-bold uppercase tracking-[0.4em] mb-3">
                            <span className="">Newsletter</span>
                        </div>

                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-[1.1] uppercase">
                            Join our community of researchers and professionals.
                        </h2>

                        
                    </div>

                    <div className="hidden lg:flex items-center justify-start">
                        <div className="w-full max-w-md">
                            <p className="text-sm text-white/70 mb-3">
                                Receive updates on new issues, calls for papers, editorial notices, and developments in applied sciences and innovation.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 mb-5">
                                <Button className="bg-mubas-process-blue hover:bg-white hover:text-mubas-dark-blue text-white font-bold px-10 py-4 rounded-md uppercase tracking-widest text-xs" asChild>
                                    <Link href="/announcements/subscribe" className="flex items-center gap-3">
                                        Subscribe Now <Bell className="h-4 w-4" />
                                    </Link>
                                </Button>

                                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:border-white hover:text-white font-bold px-10 py-4 rounded-md transition-all uppercase tracking-widest text-xs" asChild>
                                    <Link href="/contact" className="flex items-center gap-3">
                                        Inquire Directly <Mail className="h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>

                            <div className="flex flex-wrap items-center gap-6 text-white/40 text-[10px] font-bold uppercase tracking-widest">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="h-4 w-4 text-mubas-gold" />
                                    Spam Protected
                                </div>
                                <div className="flex items-center gap-2">
                                    <ArrowRight className="h-4 w-4 text-mubas-process-blue" />
                                    Bi-Weekly Updates
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
