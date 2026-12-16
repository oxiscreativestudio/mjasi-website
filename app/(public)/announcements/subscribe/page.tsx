"use client"

import { useState } from "react"
import { useSubscribe, useCategories } from "@/hooks/use-api"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Bell, Mail, ShieldCheck, ArrowRight, CheckCircle2, Sparkles, Send } from "@/components/ui/icons"
import Link from "next/link"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { HeroSection } from "@/components/shared"

export default function SubscribePage() {
    const { data: categories, isLoading: categoriesLoading } = useCategories()
    const { trigger: subscribe, isMutating } = useSubscribe()
    const { toast } = useToast()
    const [submitted, setSubmitted] = useState(false)

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        selectedCategories: [] as number[],
        frequency: "instant"
    })

    const handleCategoryChange = (categoryId: number) => {
        setFormData(prev => ({
            ...prev,
            selectedCategories: prev.selectedCategories.includes(categoryId)
                ? prev.selectedCategories.filter(id => id !== categoryId)
                : [...prev.selectedCategories, categoryId]
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            await subscribe({
                name: formData.name,
                email: formData.email,
                category_ids: formData.selectedCategories,
                frequency: formData.frequency
            })
            setSubmitted(true)
            toast({
                title: "Subscription Successful",
                description: "You've been added to our newsletter. Welcome to MJASI!",
            })
        } catch (err: any) {
            toast({
                title: "Subscription Failed",
                description: err.message || "Something went wrong. Please try again.",
                variant: "destructive"
            })
        }
    }

    if (submitted) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center bg-gray-50/50 px-4">
                <Card className="max-w-md w-full border-none shadow-2xl overflow-hidden">
                    <div className="bg-mubas-dark-blue p-10 text-center">
                        <div className="w-16 h-16 bg-mubas-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                            <CheckCircle2 className="h-8 w-8 text-mubas-dark-blue" />
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-4 uppercase tracking-tight">You're Subscribed!</h2>
                        <p className="text-white/70 font-medium">
                            Thank you for joining the Malawi Journal of Applied Sciences and Innovation community. We've sent a welcome email to your inbox.
                        </p>
                    </div>
                    <CardContent className="p-8 text-center bg-white">
                        <p className="text-gray-500 mb-8 text-sm">
                            You'll receive high-impact research, calls for papers, and editorial updates based on your interests.
                        </p>
                        <div className="space-y-4">
                            <Button asChild className="w-full bg-mubas-process-blue hover:bg-mubas-dark-blue text-white font-bold h-12 rounded-none transition-all uppercase tracking-widest text-xs">
                                <Link href="/issues">Browse Recent Issues</Link>
                            </Button>
                            <Button asChild variant="outline" className="w-full border-gray-200 text-gray-600 hover:bg-gray-50 font-bold h-12 rounded-none transition-all uppercase tracking-widest text-xs">
                                <Link href="/">Back to Homepage</Link>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="bg-white min-h-screen">
            <HeroSection
                badge="Subscribe"
                title={<>Stay Informed on <span className="text-mubas-gold">Scholarly Excellence</span></>}
                description="Join thousands of researchers, legal experts, and business leaders receiving the latest breakthroughs from MJASI."
                paddingSize="xlarge"
            />

            {/* Subscription Form Section */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-20">
                <div className="max-w-4xl mx-auto">
                    <Card className="border-none overflow-hidden">
                        <div className="grid lg:grid-cols-12">
                            {/* Left Side: Benefits */}
                            <div className="lg:col-span-4 bg-mubas-process-blue/10 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-gray-100 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-sm font-bold text-mubas-dark-blue uppercase tracking-widest mb-8 flex items-center gap-2">
                                        <Sparkles className="h-4 w-4 text-mubas-gold" />
                                        Member Benefits
                                    </h3>
                                    <ul className="space-y-6">
                                        {[
                                            { title: "Early Access", desc: "Get notifications as soon as new articles are published online." },
                                            { title: "Calls for Papers", desc: "Never miss an opportunity to contribute to special issues." },
                                            { title: "Editorial Insights", desc: "Curated selections from our Chief Editor's desk." },
                                            { title: "Personalized", desc: "Content tailored specifically to your research interests." }
                                        ].map((benefit, i) => (
                                            <li key={i} className="flex gap-3">
                                                <div className="mt-1">
                                                    <ArrowRight className="h-4 w-4 text-mubas-process-blue" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-sm text-mubas-dark-blue">{benefit.title}</p>
                                                    <p className="text-xs text-gray-500 leading-relaxed">{benefit.desc}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-12 pt-8 border-t border-gray-200">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                        <ShieldCheck className="h-4 w-4 text-mubas-gold" />
                                        Privacy Guaranteed
                                    </div>
                                    <p className="text-[10px] text-gray-400 mt-2 leading-tight">
                                        We respect your inbox. You can unsubscribe at any time with a single click.
                                    </p>
                                </div>
                            </div>

                            {/* Right Side: Form */}
                            <div className="lg:col-span-8 bg-white p-8 lg:p-12">
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="name" className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest">Full Name</Label>
                                            <Input
                                                id="name"
                                                placeholder="Dr. Jane Smith"
                                                className="h-12 border-gray-200 focus:border-mubas-process-blue focus:ring-mubas-process-blue rounded-none transition-all"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email" className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest">Email Address</Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="jane.smith@university.edu"
                                                className="h-12 border-gray-200 focus:border-mubas-process-blue focus:ring-mubas-process-blue rounded-none transition-all"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <Label className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest block mb-4">Research Interests (Select all that apply)</Label>

                                        {categoriesLoading ? (
                                            <div className="flex gap-4">
                                                <LoadingSpinner size="sm" />
                                                <span className="text-sm text-gray-400">Loading areas...</span>
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 p-6 border border-gray-100">
                                                {categories?.map((cat) => (
                                                    <div key={cat.id} className="flex items-center space-x-3 group cursor-pointer" onClick={() => handleCategoryChange(cat.id)}>
                                                        <Checkbox
                                                            id={`cat-${cat.id}`}
                                                            checked={formData.selectedCategories.includes(cat.id)}
                                                            onCheckedChange={() => handleCategoryChange(cat.id)}
                                                            className="border-gray-300 data-[state=checked]:bg-mubas-process-blue data-[state=checked]:border-mubas-process-blue rounded-none"
                                                        />
                                                        <Label
                                                            htmlFor={`cat-${cat.id}`}
                                                            className="text-sm text-gray-600 group-hover:text-mubas-dark-blue transition-colors cursor-pointer font-medium"
                                                        >
                                                            {cat.name}
                                                        </Label>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-4">
                                        <Label className="text-xs font-bold text-mubas-dark-blue uppercase tracking-widest">Update Frequency</Label>
                                        <RadioGroup
                                            value={formData.frequency}
                                            onValueChange={(v) => setFormData({ ...formData, frequency: v })}
                                            className="flex flex-col sm:flex-row gap-6 bg-gray-50 p-6 border border-gray-100"
                                        >
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="instant" id="instant" className="border-gray-300 text-mubas-process-blue focus:ring-mubas-process-blue" />
                                                <Label htmlFor="instant" className="text-sm text-gray-600 font-medium">As Published</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="weekly" id="weekly" className="border-gray-300 text-mubas-process-blue focus:ring-mubas-process-blue" />
                                                <Label htmlFor="weekly" className="text-sm text-gray-600 font-medium">Weekly Digest</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="monthly" id="monthly" className="border-gray-300 text-mubas-process-blue focus:ring-mubas-process-blue" />
                                                <Label htmlFor="monthly" className="text-sm text-gray-600 font-medium">Monthly Wrap-up</Label>
                                            </div>
                                        </RadioGroup>
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={isMutating}
                                        className="w-full bg-mubas-dark-blue hover:bg-mubas-process-blue text-white font-bold h-14 rounded-none shadow-xl transition-all uppercase tracking-[0.2em] text-xs flex items-center gap-3"
                                    >
                                        {isMutating ? (
                                            <>Processing... <LoadingSpinner size="sm" /></>
                                        ) : (
                                            <>Confirm Subscription <Send className="h-4 w-4" /></>
                                        )}
                                    </Button>
                                </form>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}
