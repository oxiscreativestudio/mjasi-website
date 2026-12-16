import Link from "next/link"
import { Metadata } from "next"
import { HeroSection } from "@/components/shared"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    FileText,
    Users,
    Shield,
    Clock,
    Mail,
    Phone,
    MapPin,
    ChevronRight,
    Search,
    AlertCircle,
    BookOpen,
    CheckCircle,
    HelpCircle,
    MonitorSmartphone,
    Scale
} from "@/components/ui/icons"

export const metadata: Metadata = {
    title: "Support – Malawi Journal of Applied Sciences and Innovation | MJASI",
    description:
        "Support & Help Centre for the Malawi Journal of Applied Sciences and Innovation (MUBAS). Find answers about submissions, reviews, accounts, and technical issues.",
    alternates: { canonical: "/support" },
}

export default function SupportPage() {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            <HeroSection
                badge="Help Desk"
                title={<>How can we <span className="text-mubas-gold">help</span> you?</>}
                description="Find answers to common questions about manuscript submissions, peer review, accounts, policies, and technical issues on the MJASI platform."
            />

            <section className="bg-white py-16 relative z-20">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Author Support Card */}
                        <Card className="border border-gray-100 hover:shadow-2xl transition-all duration-500 rounded-none group overflow-hidden">
                            <CardHeader className="pb-6 p-8 relative">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-mubas-process-blue/5 -mr-12 -mt-12 rotate-45 group-hover:bg-mubas-process-blue/10 transition-colors" />
                                <CardTitle className="flex items-center gap-4 relative z-10">
                                    <div className="w-14 h-14 flex items-center justify-center bg-mubas-process-blue">
                                        <FileText className="h-6 w-6 text-white stroke-1" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-mubas-dark-blue uppercase tracking-tight">Authors</h3>
                                        <p className="text-sm text-mubas-process-blue font-bold uppercase tracking-widest">Submissions & Guidelines</p>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 pt-0">
                                <ul className="space-y-3 text-sm text-gray-600 font-normal mb-8">
                                    <li className="flex items-center gap-3">
                                        <div className="w-1 h-1 bg-mubas-process-blue" />
                                        <span>Formatting requirements</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1 h-1 bg-mubas-process-blue" />
                                        <span>Submission process</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1 h-1 bg-mubas-process-blue" />
                                        <span>Tracking manuscripts</span>
                                    </li>
                                </ul>
                                <Link
                                    href="/authors/guidelines"
                                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-mubas-process-blue group/link"
                                >
                                    Learn more
                                    <ChevronRight className="h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </CardContent>
                        </Card>

                        {/* Reviewer Support Card */}
                        <Card className="border border-gray-100 hover:shadow-2xl transition-all duration-500 rounded-none group overflow-hidden">
                            <CardHeader className="pb-6 p-8 relative">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-mubas-dark-blue/5 -mr-12 -mt-12 rotate-45 group-hover:bg-mubas-dark-blue/10 transition-colors" />
                                <CardTitle className="flex items-center gap-4 relative z-10">
                                    <div className="w-14 h-14 flex items-center justify-center bg-mubas-dark-blue">
                                        <Users className="h-6 w-6 text-white stroke-1" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-mubas-dark-blue uppercase tracking-tight">Reviewers</h3>
                                        <p className="text-sm text-mubas-dark-blue/60 font-bold uppercase tracking-widest">Peer Review Process</p>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 pt-0">
                                <ul className="space-y-3 text-sm text-gray-600 font-normal mb-8">
                                    <li className="flex items-center gap-3">
                                        <div className="w-1 h-1 bg-mubas-dark-blue" />
                                        <span>Accepting invitations</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1 h-1 bg-mubas-dark-blue" />
                                        <span>Submitting reviews</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1 h-1 bg-mubas-dark-blue" />
                                        <span>Reviewer guidelines</span>
                                    </li>
                                </ul>
                                <Link
                                    href="/reviewer"
                                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-mubas-dark-blue group/link"
                                >
                                    Learn more
                                    <ChevronRight className="h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </CardContent>
                        </Card>

                        {/* General Support Card */}
                        <Card className="border border-gray-100 hover:shadow-2xl transition-all duration-500 rounded-none group overflow-hidden">
                            <CardHeader className="pb-6 p-8 relative">
                                <div className="absolute top-0 right-0 w-24 h-24 bg-mubas-gold/5 -mr-12 -mt-12 rotate-45 group-hover:bg-mubas-gold/10 transition-colors" />
                                <CardTitle className="flex items-center gap-4 relative z-10">
                                    <div className="w-14 h-14 flex items-center justify-center bg-mubas-gold">
                                        <Shield className="h-6 w-6 text-mubas-dark-blue stroke-1" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-mubas-dark-blue uppercase tracking-tight">General</h3>
                                        <p className="text-sm text-mubas-gold font-bold uppercase tracking-widest">Accounts & Technical</p>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 pt-0">
                                <ul className="space-y-3 text-sm text-gray-600 font-normal mb-8">
                                    <li className="flex items-center gap-3">
                                        <div className="w-1 h-1 bg-mubas-gold" />
                                        <span>Account management</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1 h-1 bg-mubas-gold" />
                                        <span>Forgot password</span>
                                    </li>
                                    <li className="flex items-center gap-3">
                                        <div className="w-1 h-1 bg-mubas-gold" />
                                        <span>Technical issues</span>
                                    </li>
                                </ul>
                                <Link
                                    href="#contact"
                                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-mubas-dark-blue group/link"
                                >
                                    Contact Us
                                    <ChevronRight className="h-4 w-4 group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Quick Stats */}
                    <div className="mt-20 grid grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-0 lg:divide-x divide-gray-100">
                        <div className="text-center">
                            <div className="text-4xl font-bold mb-3 text-mubas-dark-blue tracking-tighter">24/7</div>
                            <div className="text-sm font-bold uppercase tracking-widest text-gray-400">Platform Availability</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl font-bold mb-3 text-mubas-process-blue tracking-tighter">48h</div>
                            <div className="text-sm font-bold uppercase tracking-widest text-gray-400">Avg. Response Time</div>
                        </div>
                        <div className="text-center col-span-2 lg:col-span-1">
                            <div className="text-4xl font-bold mb-3 text-mubas-gold tracking-tighter">100%</div>
                            <div className="text-sm font-bold uppercase tracking-widest text-gray-400">Secure Channels</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Search Bar Section */}
            <section className="bg-mubas-gold py-12 border-y border-gray-100">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="max-w-3xl mx-auto">
                        <div className="relative group">
                            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-mubas-process-blue transition-colors" />
                            <input
                                type="text"
                                placeholder="Search for help articles, FAQs, or topics..."
                                className="w-full pl-16 pr-8 py-5 bg-white border border-transparent focus:border-mubas-process-blue focus:outline-none text-sm font-normal text-mubas-dark-blue shadow-sm transition-all"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Links Section */}
            <section className="bg-white border-b border-gray-100">
                <div className="container mx-auto px-4 lg:px-8 py-16">
                    <h2 className="text-lg font-bold text-mubas-dark-blue uppercase tracking-[0.1em] mb-5 flex items-center gap-3">
                        <BookOpen className="h-6 w-6 text-mubas-process-blue" />
                        Quick Navigation
                    </h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <QuickLink href="/auth/register" label="Submit Manuscript" icon={FileText} colorClass="bg-mubas-process-blue" iconColorClass="text-white" />
                        <QuickLink href="/authors/guidelines" label="Author Guidelines" icon={BookOpen} colorClass="bg-mubas-dark-blue" iconColorClass="text-white" />
                        <QuickLink href="/reviewer" label="Reviewer Portal" icon={Users} colorClass="bg-mubas-gold" iconColorClass="text-mubas-dark-blue" />
                        <QuickLink href="/policies" label="Editorial Policies" icon={Shield} colorClass="bg-mubas-process-blue" iconColorClass="text-white" />
                        <QuickLink href="/dashboard" label="Track Submission" icon={Clock} colorClass="bg-mubas-dark-blue" iconColorClass="text-white" />
                        <QuickLink href="/auth/register" label="Create Account" icon={Users} colorClass="bg-mubas-process-blue" iconColorClass="text-white" />
                        <QuickLink href="/auth/login" label="Sign In" icon={Shield} colorClass="bg-mubas-dark-blue" iconColorClass="text-white" />
                        <QuickLink href="/auth/forgot-password" label="Reset Password" icon={AlertCircle} colorClass="bg-mubas-gold" iconColorClass="text-mubas-dark-blue" />
                    </div>
                </div>
            </section>

            {/* Main Content (FAQ & Sidebar) */}
            <section className="bg-white">
                <div className="container mx-auto px-4 lg:px-8 py-20">
                    <div className="grid lg:grid-cols-12 gap-16">
                        {/* Sidebar Navigation */}
                        <div className="lg:col-span-3">
                            <div className="sticky top-24 space-y-10">
                                <div>
                                    <h3 className="font-bold text-mubas-dark-blue uppercase text-lg mb-8 pb-4 border-b border-gray-100">Categories</h3>
                                    <nav className="flex flex-col">
                                        <SidebarLink href="#account" label="Account & Login" />
                                        <SidebarLink href="#submission" label="Manuscript Submission" />
                                        <SidebarLink href="#peer-review" label="Peer Review Process" />
                                        <SidebarLink href="#decisions" label="Editorial Decisions" />
                                        <SidebarLink href="#technical" label="Technical Support" />
                                        <SidebarLink href="#policies" label="Policies & Ethics" />
                                        <SidebarLink href="#contact" label="Contact & Support" />
                                    </nav>
                                </div>

                                <div className="p-8 bg-mubas-neutral border-l-4 border-mubas-gold">
                                    <h4 className="text-sm font-bold uppercase tracking-widest text-mubas-dark-blue mb-2">Need urgent help?</h4>
                                    <p className="text-xs text-gray-500 font-normal mb-4 leading-relaxed">Our support team is available Monday-Friday (08:00 - 16:30 CAT).</p>
                                    <div className="flex items-center gap-3 text-xs">
                                        <div className="w-2 h-2 bg-green-500 animate-pulse"></div>
                                        <span className="text-green-600 font-bold uppercase tracking-widest text-[9px]">Online now</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* FAQ Content */}
                        <div className="lg:col-span-9 space-y-20">
                            <SupportSection
                                id="account"
                                title="Account & Access"
                                icon={<Shield className="h-6 w-6 stroke-1" />}
                                count="01"
                            >
                                <FAQItem
                                    question="I forgot my password &mdash; what should I do?"
                                    answer={
                                        <>
                                            Use the{" "}
                                            <Link
                                                href="/auth/forgot-password"
                                                className="font-bold text-mubas-process-blue hover:underline"
                                            >
                                                Reset Password
                                            </Link>{" "}
                                            link on the login page. Enter the email address associated
                                            with your MJASI account and follow the instructions in the
                                            email sent to you.
                                        </>
                                    }
                                    tips={[
                                        "Check your spam or junk folders",
                                        "Ensure you are using the correct registration email",
                                        "Add mjasi@mubas.ac.mw to your safe senders list"
                                    ]}
                                />
                                <FAQItem
                                    question="I did not receive my account activation email."
                                    answer={
                                        <>
                                            Please verify that the email address you entered is correct and
                                            check your spam folder. If the problem persists, contact
                                            support with your full name and the email address used to
                                            register.
                                        </>
                                    }
                                />
                            </SupportSection>

                            <SupportSection
                                id="submission"
                                title="Manuscript Submission"
                                icon={<FileText className="h-6 w-6 stroke-1" />}
                                count="02"
                            >
                                <FAQItem
                                    question="What documents are required before submitting?"
                                    answer={
                                        <>
                                            Typically, you will need the main manuscript file,
                                            a separate Title Page (for blind review compliance),
                                            and any relevant ethical clearance or copyright forms.
                                        </>
                                    }
                                    tips={[
                                        "Main manuscript in PDF or DOCX (Anonymized)",
                                        "Separate Title Page with author details",
                                        "Tables and figures as separate files or embedded",
                                        "Conflict of interest declaration"
                                    ]}
                                />
                                <FAQItem
                                    question="Can I edit my manuscript after it has been submitted?"
                                    answer={
                                        <>
                                            You may replace files while your manuscript is in the
                                            <span className="font-bold text-mubas-dark-blue"> Screening</span> stage.
                                            Once it has entered the <span className="font-bold text-mubas-dark-blue">Peer Review</span> process,
                                            changes can only be made if requested by the Editor.
                                        </>
                                    }
                                />
                            </SupportSection>

                            <SupportSection
                                id="peer-review"
                                title="Peer Review Process"
                                icon={<Users className="h-6 w-6 stroke-1" />}
                                count="03"
                            >
                                <FAQItem
                                    question="How long does the review process typically take?"
                                    answer={
                                        <>
                                            Review timelines depend on the manuscript and reviewer availability. Authors can check their submission status in the portal or contact the editorial office for an update.
                                        </>
                                    }
                                />
                                <FAQItem
                                    question="How does the peer-review process work?"
                                    answer={
                                        <>
                                            MJASI submissions are peer reviewed against relevance, quality,
                                            importance, originality, clarity, and alignment with the journal&apos;s
                                            aims and scope. Follow any anonymization instructions provided during
                                            submission.
                                        </>
                                    }
                                />
                            </SupportSection>

                            <SupportSection
                                id="technical"
                                title="Technical Support"
                                icon={<MonitorSmartphone className="h-6 w-6 stroke-1" />}
                                count="05"
                            >
                                <FAQItem
                                    question="I am having trouble uploading large file attachments."
                                    answer={
                                        <>
                                            The individual file size limit is 20MB. If your files exceed this,
                                            please compress figures or contact the technical support team
                                            at <span className="font-mono font-bold">tech-support@mubas.ac.mw</span> for assistance.
                                        </>
                                    }
                                />
                            </SupportSection>

                            <SupportSection
                                id="contact"
                                title="Contact & Channels"
                                icon={<Mail className="h-6 w-6 stroke-1" />}
                                count="08"
                            >
                                <div className="grid md:grid-cols-3 gap-8 mb-12">
                                    <ContactCard
                                        theme="blue"
                                        icon={<Mail className="h-6 w-6" />}
                                        title="Email Support"
                                        description="For general queries, submissions, or editorial issues."
                                        contact="mjasi@mubas.ac.mw"
                                    />
                                    <ContactCard
                                        theme="dark"
                                        icon={<Phone className="h-6 w-6" />}
                                        title="Phone Support"
                                        description="Contact the editorial office by phone."
                                        contact="+265 1 870 411"
                                    />
                                    <ContactCard
                                        theme="gold"
                                        icon={<MapPin className="h-6 w-6" />}
                                        title="Editorial Office"
                                        description="Malawi Journal of Applied Sciences and Innovation, MUBAS."
                                        contact="Blantyre, Malawi"
                                        address="Private Bag 303, Chichiri"
                                    />
                                </div>

                                <div className="bg-mubas-dark-blue p-10 text-center">
                                    <AlertCircle className="h-10 w-10 text-mubas-gold mx-auto mb-6" />
                                    <h4 className="text-xl font-bold text-white mb-4 uppercase tracking-tighter">Still need assistance?</h4>
                                    <p className="text-gray-300 text-sm mb-8 max-w-xl mx-auto font-normal leading-relaxed">
                                        If our FAQ hasn&apos;t answered your specific question, our team is ready to help. Please include your Manuscript ID in all correspondence if applicable.
                                    </p>
                                    <Link
                                        href="mailto:mjasi@mubas.ac.mw"
                                        className="inline-flex items-center gap-3 px-8 py-4 bg-mubas-process-blue hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-widest transition-all rounded-none"
                                    >
                                        <Mail className="h-4 w-4" />
                                        Contact Support Team
                                    </Link>
                                </div>
                            </SupportSection>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

/* --- Helper Components --- */

function QuickLink({ href, label, icon: Icon, colorClass, iconColorClass }: {
    href: string;
    label: string;
    icon: any;
    colorClass: string;
    iconColorClass: string;
}) {
    return (
        <Link
            href={href}
            className="flex items-center gap-3 p-4 border border-gray-200 hover:border-gray-200 transition-all group rounded-none"
        >
            <div className={`w-12 h-12 flex items-center justify-center ${colorClass}`}>
                <Icon className={`h-6 w-6 ${iconColorClass}`} />
            </div>
            <span className="text-sm font-semibold text-mubas-dark-blue group-hover:underline uppercase tracking-wide">{label}</span>
            <ChevronRight className="h-4 w-4 ml-auto text-gray-300 group-hover:translate-x-1 transition-transform" />
        </Link>
    )
}

function SidebarLink({ href, label }: { href: string; label: string }) {
    return (
        <a
            href={href}
            className="block px-4 py-3 text-sm font-semibold uppercase border border-transparent hover:border-gray-100 hover:bg-gray-50 transition-colors text-mubas-dark-blue"
        >
            {label}
        </a>
    )
}

function SupportSection({
    id,
    title,
    icon,
    count,
    children,
}: {
    id: string
    title: string
    icon?: React.ReactNode
    count?: string
    children: React.ReactNode
}) {
    return (
        <section id={id} className="scroll-mt-32">
            <div className="flex items-center gap-5 mb-10 pb-6 border-b border-gray-100">
                <div className="w-14 h-14 flex items-center justify-center border-2 border-mubas-dark-blue bg-white">
                    {count && <span className="text-base font-bold text-mubas-dark-blue tracking-tighter">{count}</span>}
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-mubas-gold">{icon}</div>
                    <h2 className="text-2xl font-bold text-mubas-dark-blue uppercase tracking-tighter">{title}</h2>
                </div>
            </div>
            <div className="grid gap-6">{children}</div>
        </section>
    )
}

function FAQItem({
    question,
    answer,
    tips
}: {
    question: string;
    answer: React.ReactNode;
    tips?: string[]
}) {
    return (
        <div className="border border-gray-100 p-10 hover:shadow-2xl transition-all duration-500 bg-white group">
            <h3 className="text-lg font-bold text-mubas-dark-blue mb-4 uppercase tracking-tight leading-snug group-hover:text-mubas-process-blue transition-colors">{question}</h3>
            <div className="text-sm text-gray-600 font-normal leading-relaxed mb-6">{answer}</div>

            {tips && tips.length > 0 && (
                <div className="mt-8 pt-8 border-t border-gray-50">
                    <div className="flex items-center gap-3 mb-4">
                        <CheckCircle className="h-4 w-4 text-mubas-process-blue" />
                        <span className="text-sm font-bold text-mubas-dark-blue uppercase tracking-[0.1em]">Quick Tips</span>
                    </div>
                    <ul className="space-y-3">
                        {tips.map((tip, index) => (
                            <li key={index} className="flex items-center gap-4 text-xs text-gray-400 font-normal">
                                <div className="w-1.5 h-1.5 bg-mubas-gold rounded-none shrink-0"></div>
                                {tip}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

function ContactCard({
    icon,
    title,
    description,
    contact,
    responseTime,
    hours,
    address,
    theme
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
    contact: string;
    responseTime?: string;
    hours?: string;
    address?: string;
    theme: 'blue' | 'dark' | 'gold'
}) {
    const themes = {
        blue: { bg: 'bg-mubas-process-blue', text: 'text-mubas-process-blue' },
        dark: { bg: 'bg-mubas-dark-blue', text: 'text-mubas-dark-blue' },
        gold: { bg: 'bg-mubas-gold', text: 'text-mubas-gold' }
    }
    const t = themes[theme] || themes.blue;

    return (
        <div className="border border-gray-100 p-8 pt-10 bg-white h-full hover:shadow-2xl transition-all duration-500 group">
            <div className={`w-14 h-14 flex items-center justify-center mb-8 ${t.bg} group-hover:scale-110 transition-transform duration-500`}>
                <div className={`${theme === 'gold' ? 'text-mubas-dark-blue' : 'text-white'}`}>{icon}</div>
            </div>
            <h3 className="text-[11px] font-bold text-mubas-dark-blue mb-3 uppercase tracking-[0.1em]">{title}</h3>
            <p className="text-xs text-gray-500 font-normal leading-relaxed mb-6 h-12">{description}</p>
            <div className="space-y-3 border-t border-gray-50 pt-6">
                <div className={`font-mono text-sm font-bold ${t.text} truncate`}>{contact}</div>
                {responseTime && (
                    <div className="text-[9px] uppercase font-bold tracking-widest text-gray-400">Response: {responseTime}</div>
                )}
                {hours && (
                    <div className="text-[9px] uppercase font-bold tracking-widest text-gray-400">{hours}</div>
                )}
                {address && (
                    <div className="text-[9px] uppercase font-bold tracking-widest text-gray-400">{address}</div>
                )}
            </div>
        </div>
    )
}