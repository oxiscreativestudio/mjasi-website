"use client"

import { HeroSection, JournalIdentity } from "@/components/shared"
import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    MapPin,
    Mail,
    Phone,
} from "@/components/ui/icons"

const supportCategories = [
    "Technical Support",
    "Author Support",
    "Data Protection",
    "Invoices and Payments",
    "Collaborations",
    "Corporate Contacts",
    "Editorial Office",
]

type SupportCategory = {
    description: string
    forms: string[]
    faqs: {
        question: string
        answer: string
    }[]
}

const supportContent: Record<string, SupportCategory> = {
    "Technical Support": {
        description:
            "Having trouble accessing the journal or using its online submission and publishing systems? Find assistance with common technical issues below.",
        forms: [
            "Login and Account Issues",
            "Forgotten Password",
            "Submission System Issues",
            "Website and Access Issues",
            "Email Address Changes",
            "Other Technical Issues",
        ],
        faqs: [
            {
                question: "I cannot log into my account. What should I do?",
                answer:
                    "First, ensure that you are using the correct email address and password associated with your MJASI account. If the problem persists, contact the technical support team with details of the issue.",
            },
            {
                question: "I have forgotten my account password.",
                answer:
                    "Use the password recovery option on the journal login page to request a password reset. If you do not receive the recovery email, check your spam folder or contact technical support.",
            },
            {
                question: "I am experiencing problems submitting a manuscript.",
                answer:
                    "Check that all required submission fields and documents have been completed. If the issue continues, contact the editorial office and describe the problem you are experiencing.",
            },
        ],
    },

    "Author Support": {
        description:
            "Information and assistance for authors preparing, submitting and tracking manuscripts for publication in MJASI.",
        forms: [
            "Manuscript Submission",
            "Submission Status",
            "Manuscript Revision",
            "Publication Queries",
            "Author Information Changes",
            "Other Author Enquiries",
        ],
        faqs: [
            {
                question: "How do I submit a manuscript to MJASI?",
                answer:
                    "Authors should use the journal's online manuscript submission system. Please ensure that your manuscript follows the journal's submission guidelines before submitting.",
            },
            {
                question: "How can I check the status of my submission?",
                answer:
                    "Authors can check the progress of their manuscripts through their submission accounts. For additional clarification, contact the editorial office and provide your manuscript reference number.",
            },
            {
                question: "How do I submit a revised manuscript?",
                answer:
                    "If revisions have been requested, follow the instructions provided in the editorial decision notification. Submit the revised manuscript and any required response to reviewer comments through the submission system.",
            },
        ],
    },

    "Data Protection": {
        description:
            "For questions concerning personal information, account information, privacy and the handling of submitted research materials.",
        forms: [
            "Personal Information Enquiries",
            "Account Information Changes",
            "Data Correction Requests",
            "Privacy Enquiries",
        ],
        faqs: [
            {
                question: "How is my personal information handled?",
                answer:
                    "Personal information provided during journal registration and manuscript submission is handled in accordance with applicable institutional policies and data protection requirements.",
            },
            {
                question: "How can I request a correction to my account information?",
                answer:
                    "Contact the editorial office with details of the information that needs to be corrected. The team will advise you on the appropriate procedure.",
            },
        ],
    },

    "Invoices and Payments": {
        description:
            "Get assistance with publication charges, invoices, payment documentation and related financial enquiries.",
        forms: [
            "Invoice Enquiries",
            "Payment Confirmation",
            "Publication Charges",
            "Payment Documentation",
        ],
        faqs: [
            {
                question: "Where can I enquire about publication charges?",
                answer:
                    "Please contact the editorial office for information about applicable publication charges and any associated payment requirements.",
            },
            {
                question: "How do I confirm a payment?",
                answer:
                    "Contact the editorial office and provide the relevant payment documentation or transaction reference for verification.",
            },
        ],
    },

    "Collaborations": {
        description:
            "For institutions, researchers and organisations interested in academic partnerships and collaborative opportunities with MJASI.",
        forms: [
            "Institutional Partnerships",
            "Research Collaborations",
            "Academic Initiatives",
            "Other Collaboration Enquiries",
        ],
        faqs: [
            {
                question: "Can institutions collaborate with MJASI?",
                answer:
                    "Institutions and research organisations interested in academic collaboration can contact the editorial office with a description of their proposed initiative.",
            },
            {
                question: "How can I propose a collaborative research initiative?",
                answer:
                    "Send a brief proposal outlining the objectives, participating institutions and expected outcomes to the editorial office for consideration.",
            },
        ],
    },

    "Corporate Contacts": {
        description:
            "Contact the appropriate office for institutional, administrative and official correspondence relating to MJASI.",
        forms: [
            "Institutional Enquiries",
            "Official Correspondence",
            "Administrative Enquiries",
            "Media and Communications",
        ],
        faqs: [
            {
                question: "Where should official correspondence be directed?",
                answer:
                    "Official correspondence relating to MJASI can be addressed to the editorial office at Malawi University of Business and Applied Sciences.",
            },
            {
                question: "How can an organisation contact the journal?",
                answer:
                    "Organisations can use the contact details provided on this page to communicate with the editorial office regarding institutional matters.",
            },
        ],
    },

    "Editorial Office": {
        description:
            "Get in touch with the MJASI editorial office for general journal enquiries, editorial decisions and other matters relating to the publication.",
        forms: [
            "General Journal Enquiries",
            "Editorial Decisions",
            "Peer Review Enquiries",
            "Journal Policies",
            "Indexing and Abstracting",
            "Other Editorial Enquiries",
        ],
        faqs: [
            {
                question: "How can I contact the editorial office?",
                answer:
                    "You can contact the MJASI editorial office using mjasi@mubas.ac.mw or by completing the enquiry form on this page.",
            },
            {
                question: "How can I enquire about journal policies?",
                answer:
                    "Information about journal policies can be obtained from the relevant sections of the MJASI website. You may also contact the editorial office for clarification.",
            },
            {
                question: "How do I enquire about journal indexing?",
                answer:
                    "For questions concerning indexing and abstracting, contact the editorial office with your enquiry. The team will provide information about the journal's indexing status.",
            },
        ],
    },
}

const generalEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL_GENERAL || "mjasi@mubas.ac.mw"

const editorialEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL_EDITORIAL || "mjasi@mubas.ac.mw"

const supportEmail =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL_SUPPORT || "mjasi@mubas.ac.mw"

export default function ContactPage() {
    const [activeCategory, setActiveCategory] = useState(
        "Technical Support"
    )

    const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

    const [submitted, setSubmitted] = useState(false)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    })

    const currentContent = supportContent[activeCategory]

    const handleCategoryChange = (category: string) => {
        setActiveCategory(category)
        setExpandedFaq(null)
    }

    const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const emailSubject = encodeURIComponent(
            `[MJASI Enquiry] ${formData.subject}`
        )

        const emailBody = encodeURIComponent(
            `Name: ${formData.name}\n` +
            `Email: ${formData.email}\n` +
            `Category: ${activeCategory}\n\n` +
            `Message:\n${formData.message}`
        )

        const mailtoLink =
            `mailto:${editorialEmail}?subject=${emailSubject}&body=${emailBody}`

        window.location.href = mailtoLink

        setSubmitted(true)
    }

    const handleFormReset = () => {
        setSubmitted(false)
        setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
        })
    }

    const handleSupportSelection = (item: string) => {
        setFormData((prev) => ({
            ...prev,
            subject: item,
        }))

        document.getElementById("contact-form")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        })
    }

    return (
        <main className="bg-white min-h-screen">

            {/* HERO SECTION */}
            <HeroSection
                badge="Support"
                title="Contact Us"
                description="Get in touch with the editorial office for any inquiries, support, or feedback."
            />


            {/* MAIN SUPPORT CONTENT */}
            <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">

                <div className="max-w-7xl mx-auto">

                    {/* SUPPORT CATEGORY NAVIGATION */}
                    <div className="mb-12 lg:mb-16">

                        <div className="mb-6">

                            <p className="text-xs uppercase tracking-[0.2em] text-mubas-process-blue font-bold mb-2">
                                How can we help?
                            </p>

                            <h2 className="text-2xl sm:text-3xl font-bold text-mubas-dark-blue">
                                Browse Support Topics
                            </h2>

                        </div>

                        {/* Desktop Tabs */}
                        <div className="hidden lg:flex flex-wrap gap-2 border-b border-gray-200">

                            {supportCategories.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => handleCategoryChange(category)}
                                    aria-pressed={activeCategory === category}
                                    className={`
                                        px-4 py-4 text-sm font-semibold
                                        border-b-2 -mb-px transition-all
                                        ${
                                            activeCategory === category
                                                ? "border-mubas-process-blue text-mubas-process-blue"
                                                : "border-transparent text-gray-500 hover:text-mubas-dark-blue hover:border-gray-300"
                                        }
                                    `}
                                >
                                    {category}
                                </button>
                            ))}

                        </div>

                        {/* Mobile Category Selector */}
                        <div className="lg:hidden">

                            <label
                                htmlFor="support-category"
                                className="block text-xs font-bold text-mubas-dark-blue uppercase tracking-widest mb-2"
                            >
                                Select Support Category
                            </label>

                            <select
                                id="support-category"
                                value={activeCategory}
                                onChange={(e) =>
                                    handleCategoryChange(e.target.value)
                                }
                                className="w-full h-12 px-4 border border-gray-200 bg-white text-sm text-mubas-dark-blue focus:outline-none focus:border-mubas-process-blue"
                            >
                                {supportCategories.map((category) => (
                                    <option key={category} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>

                        </div>

                    </div>


                    {/* OUR FORMS */}
                    <section className="mb-20">

                        <div className="mb-8 max-w-3xl">

                            <h2 className="text-2xl font-bold text-mubas-dark-blue mb-3">
                                Support Resources
                            </h2>

                            <p className="text-sm text-gray-600 leading-relaxed">
                                {currentContent.description}
                            </p>

                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">

                            {currentContent.forms.map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => handleSupportSelection(item)}
                                    className="group rounded-md border-1 border-gray-300 p-6 text-left flex items-center justify-between gap-4 hover:border-mubas-process-blue transition-all duration-300"
                                >
                                    <span className="text-sm font-semibold text-mubas-dark-blue group-hover:text-mubas-process-blue transition-colors">
                                        {item}
                                    </span>

                                    <span className="text-xl text-mubas-process-blue group-hover:translate-x-1 transition-transform">
                                        →
                                    </span>
                                </button>
                            ))}

                        </div>

                    </section>


                    {/* FREQUENTLY ASKED QUESTIONS */}
                    <section className="mb-20">

                        <div className="mb-8">

                            <p className="text-xs uppercase tracking-[0.2em] text-mubas-process-blue font-bold mb-2">
                                Knowledge Centre
                            </p>

                            <h2 className="text-2xl sm:text-3xl font-bold text-mubas-dark-blue">
                                Frequently Asked Questions
                            </h2>

                            <p className="text-sm text-gray-500 mt-3">
                                Find answers to some of the most common
                                questions relating to {activeCategory.toLowerCase()}.
                            </p>

                        </div>

                        <div className="border-t border-gray-200">

                            {currentContent.faqs.map((faq, index) => {

                                const isExpanded = expandedFaq === index

                                return (
                                    <div
                                        key={`${activeCategory}-${index}`}
                                        className="border-b border-gray-200"
                                    >

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setExpandedFaq(
                                                    isExpanded ? null : index
                                                )
                                            }
                                            aria-expanded={isExpanded}
                                            className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                                        >

                                            <span className="text-sm sm:text-base font-semibold text-mubas-dark-blue group-hover:text-mubas-process-blue transition-colors">
                                                {faq.question}
                                            </span>

                                            <span
                                                className={`text-xl text-mubas-process-blue transition-transform ${
                                                    isExpanded
                                                        ? "rotate-180"
                                                        : ""
                                                }`}
                                            >
                                                ⌄
                                            </span>

                                        </button>

                                        {isExpanded && (
                                            <div className="pb-6 pr-8 text-sm text-gray-600 leading-relaxed">
                                                {faq.answer}
                                            </div>
                                        )}

                                    </div>
                                )
                            })}

                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-2 text-sm text-gray-500">

                            <span>Still need assistance?</span>

                            <button
                                type="button"
                                onClick={() =>
                                    document.getElementById("contact-form")?.scrollIntoView({
                                        behavior: "smooth",
                                    })
                                }
                                className="text-mubas-process-blue font-bold hover:underline"
                            >
                                Contact the editorial office →
                            </button>

                        </div>

                    </section>


                    {/* CONTACT INFORMATION */}
                    <section className="mb-20">

                        <div className="mb-8">

                            <p className="text-xs uppercase tracking-[0.2em] text-mubas-process-blue font-bold mb-2">
                                Get in touch
                            </p>

                            <h2 className="text-2xl sm:text-3xl font-bold text-mubas-dark-blue">
                                Editorial Office
                            </h2>

                            <p className="text-sm text-gray-500 mt-3 max-w-2xl">
                                You can also reach the journal directly using
                                the official contact information below.
                            </p>

                            <JournalIdentity variant="compact" showPublisher className="mt-5" />

                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

                            {/* ADDRESS */}
                            <div className="border border-gray-200 p-7 relative overflow-hidden group rounded-md h-fit">

                                <MapPin className="h-60 w-60 text-mubas-process-blue/20 group-hover:text-mubas-process-blue/70 transition-all duration-300 absolute right-[-40px] top-[0px] z-[10]" />

                                <h3 className="text-base font-semibold text-mubas-dark-blue mb-2">
                                    Physical Address
                                </h3>

                                <div className="text-sm text-gray-600 space-y-1 leading-relaxed">
                                    <p>Malawi University of Business and Applied Sciences (MUBAS)</p>
                                    <p>Private Bag 303, Chichiri</p>
                                    <p>Blantyre 3, Malawi</p>
                                </div>

                            </div>


                            {/* EMAIL */}
                            <div className="border border-gray-200 p-7 rounded-md h-fit relative overflow-hidden group">
                                <Mail className="h-60 w-60 text-mubas-process-blue/20 group-hover:text-mubas-process-blue/70 transition-all duration-300 absolute right-[-40px] top-[0px] z-[10]" />

                                <h3 className="text-base font-semibold text-mubas-dark-blue mb-2">
                                    Electronic Mail
                                </h3>

                                <div className="space-y-4 text-sm">

                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                                            General Enquiries
                                        </p>

                                        <a
                                            href={`mailto:${generalEmail}`}
                                            className="text-mubas-process-blue font-semibold hover:underline break-all"
                                        >
                                            {generalEmail}
                                        </a>
                                    </div>

                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                                            Editorial Office
                                        </p>

                                        <a
                                            href={`mailto:${editorialEmail}`}
                                            className="text-mubas-process-blue font-semibold hover:underline break-all"
                                        >
                                            {editorialEmail}
                                        </a>
                                    </div>

                                </div>

                            </div>


                            {/* TELEPHONE */}
                            <div className="border border-gray-200 p-7 rounded-md h-full relative overflow-hidden group">

                                <Phone className="h-60 w-60 text-mubas-process-blue/20 group-hover:text-mubas-process-blue/70 transition-all duration-300 absolute right-[-40px] top-[0px] z-[10]" />

                                <h3 className="text-base font-semibold text-mubas-dark-blue mb-2">
                                    Telephone & Fax
                                </h3>

                                <div className="text-sm text-gray-600 space-y-2">
                                    <p>+265 1 870 411</p>
                                    <p>Fax: +265 1 870 578</p>
                                </div>

                            </div>

                        </div>

                    </section>


                    {/* CONTACT FORM */}
                    <section
                        id="contact-form"
                        className="scroll-mt-24"
                    >

                        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">

                            {/* FORM INTRO */}
                            <div className="lg:col-span-4">

                                <p className="text-xs uppercase tracking-[0.2em] text-mubas-process-blue font-bold mb-3">
                                    Direct Assistance
                                </p>

                                <h2 className="text-3xl font-bold text-mubas-dark-blue leading-tight mb-5">
                                    Send Us an Enquiry
                                </h2>

                                <p className="text-sm text-gray-600 leading-relaxed mb-8">
                                    Couldn't find the information you were
                                    looking for? Send a message to our
                                    editorial office and we will assist you.
                                </p>

                                <div className="bg-mubas-neutral p-6">

                                    <h3 className="text-sm font-bold text-mubas-dark-blue mb-3">
                                        Need technical assistance?
                                    </h3>

                                    <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                                        For issues involving the journal
                                        website, user accounts or manuscript
                                        submission system, contact our
                                        technical support team.
                                    </p>

                                    <a
                                        href={`mailto:${supportEmail}`}
                                        className="text-xs font-bold text-mubas-process-blue hover:underline"
                                    >
                                        Email Technical Support →
                                    </a>

                                </div>

                            </div>


                            {/* FORM */}
                            <div className="lg:col-span-8">

                                <div className="border border-gray-200 p-6 sm:p-10">

                                    {!submitted ? (

                                        <>
                                            <div className="mb-8">

                                                <h3 className="text-xl font-bold text-mubas-dark-blue mb-2">
                                                    Inquiry Form
                                                </h3>

                                                <div className="w-12 h-1 bg-mubas-gold mb-4" />

                                                <p className="text-sm text-gray-500">
                                                    Complete the form below
                                                    with details of your enquiry.
                                                    All fields are required.
                                                </p>

                                            </div>

                                            <form
                                                onSubmit={handleFormSubmit}
                                                className="space-y-6"
                                            >

                                                <div className="grid sm:grid-cols-2 gap-6">

                                                    <div className="space-y-2">

                                                        <label
                                                            htmlFor="name"
                                                            className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest"
                                                        >
                                                            Full Name
                                                        </label>

                                                        <Input
                                                            id="name"
                                                            value={formData.name}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    name: e.target.value,
                                                                })
                                                            }
                                                            placeholder="Enter your full name"
                                                            className="rounded-none border-gray-200 focus:border-mubas-gold focus:ring-0 h-12"
                                                            required
                                                        />

                                                    </div>

                                                    <div className="space-y-2">

                                                        <label
                                                            htmlFor="email"
                                                            className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest"
                                                        >
                                                            Email Address
                                                        </label>

                                                        <Input
                                                            id="email"
                                                            type="email"
                                                            value={formData.email}
                                                            onChange={(e) =>
                                                                setFormData({
                                                                    ...formData,
                                                                    email: e.target.value,
                                                                })
                                                            }
                                                            placeholder="example@email.com"
                                                            className="rounded-none border-gray-200 focus:border-mubas-gold focus:ring-0 h-12"
                                                            required
                                                        />

                                                    </div>

                                                </div>


                                                <div className="space-y-2">

                                                    <label
                                                        htmlFor="category"
                                                        className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest"
                                                    >
                                                        Support Category
                                                    </label>

                                                    <select
                                                        id="category"
                                                        value={activeCategory}
                                                        onChange={(e) =>
                                                            handleCategoryChange(e.target.value)
                                                        }
                                                        className="w-full h-12 px-4 bg-white border border-gray-200 text-sm text-gray-600 focus:outline-none focus:border-mubas-gold"
                                                    >
                                                        {supportCategories.map((category) => (
                                                            <option key={category} value={category}>
                                                                {category}
                                                            </option>
                                                        ))}
                                                    </select>

                                                </div>


                                                <div className="space-y-2">

                                                    <label
                                                        htmlFor="subject"
                                                        className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest"
                                                    >
                                                        Subject of Inquiry
                                                    </label>

                                                    <Input
                                                        id="subject"
                                                        value={formData.subject}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                subject: e.target.value,
                                                            })
                                                        }
                                                        placeholder="Enter your subject"
                                                        className="rounded-none border-gray-200 focus:border-mubas-gold focus:ring-0 h-12"
                                                        required
                                                    />

                                                </div>


                                                <div className="space-y-2">

                                                    <label
                                                        htmlFor="message"
                                                        className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest"
                                                    >
                                                        Detailed Message
                                                    </label>

                                                    <Textarea
                                                        id="message"
                                                        value={formData.message}
                                                        onChange={(e) =>
                                                            setFormData({
                                                                ...formData,
                                                                message: e.target.value,
                                                            })
                                                        }
                                                        placeholder="Describe your inquiry in detail..."
                                                        className="mt-1 rounded-none border-gray-200 focus:border-mubas-gold focus:ring-0 min-h-[180px] resize-none"
                                                        required
                                                    />

                                                </div>


                                                <Button
                                                    type="submit"
                                                    className="rounded-none w-full bg-mubas-dark-blue hover:bg-mubas-process-blue transition-all h-14 uppercase tracking-[0.2em] font-bold text-xs"
                                                >
                                                    Prepare & Forward Message
                                                </Button>

                                                <p className="text-[11px] text-gray-400 text-center leading-relaxed">
                                                    Submitting this form will
                                                    open your default email
                                                    application with your
                                                    enquiry details prepared.
                                                </p>

                                            </form>
                                        </>

                                    ) : (

                                        <div className="text-center py-16 px-6 bg-mubas-neutral">

                                            <div className="w-16 h-16 bg-mubas-gold flex items-center justify-center mx-auto mb-6">
                                                <Mail className="h-8 w-8 text-mubas-dark-blue" />
                                            </div>

                                            <h3 className="text-2xl font-bold text-mubas-dark-blue mb-4">
                                                Message Prepared
                                            </h3>

                                            <p className="text-sm text-gray-600 mb-8 max-w-md mx-auto leading-relaxed">
                                                Your enquiry has been prepared
                                                in your default email
                                                application. Please complete
                                                sending it from there.
                                            </p>

                                            <Button
                                                variant="outline"
                                                onClick={handleFormReset}
                                                className="rounded-none border-mubas-dark-blue text-mubas-dark-blue hover:bg-mubas-dark-blue hover:text-white uppercase tracking-widest font-bold text-[10px]"
                                            >
                                                New Enquiry
                                            </Button>

                                        </div>

                                    )}

                                </div>

                            </div>

                        </div>

                    </section>


                    {/* FEEDBACK */}
                    <section className="mt-20 bg-mubas-dark-blue p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

                        <div>

                            <p className="text-xs uppercase tracking-[0.2em] text-mubas-gold font-bold mb-3">
                                Help us improve
                            </p>

                            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
                                Have feedback for MJASI?
                            </h2>

                            <p className="text-sm text-gray-300 max-w-xl">
                                We value your feedback and suggestions.
                                Let us know how we can improve your experience
                                with the journal.
                            </p>

                        </div>

                        <a
                            href={`mailto:${generalEmail}?subject=${encodeURIComponent("MJASI Website Feedback")}`}
                            className="shrink-0 inline-flex items-center justify-center px-7 py-4 bg-mubas-gold text-mubas-dark-blue text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                        >
                            Send Us Feedback →
                        </a>

                    </section>

                </div>

            </section>

        </main>
    )
}
