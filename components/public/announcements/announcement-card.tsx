import Link from "next/link"
import { Bell, Calendar, User, Clock, ArrowRight, Megaphone, Newspaper, MoveRight } from "lucide-react"
import clsx from "clsx"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export type AnnouncementType =
    | "call_for_papers"
    | "new_release"
    | "editorial"
    | "news"
    | "announcement"

interface AnnouncementCardProps {
    title: string
    excerpt: string
    href: string
    date: string
    readTime?: string
    author?: string
    type?: AnnouncementType
    imageUrl?: string
}

export function AnnouncementCard({
    title,
    excerpt,
    href,
    date,
    readTime = "5 min read",
    author = "Editorial Team",
    type,
    imageUrl
}: AnnouncementCardProps) {
    return (
        <div className="group relative overflow-hidden h-[450px] flex flex-col justify-end bg-mubas-dark-blue rounded-none">
            {/* Background Image */}
            {imageUrl ? (
                <Image
                    src={imageUrl}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="absolute saturate-0 inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity transition-all duration-700 ease-in-out group-hover:opacity-100"
                />
            ) : (
                <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-mubas-dark-blue to-mubas-process-blue opacity-50" />
            )}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-mubas-dark-blue via-mubas-dark-blue/40 to-transparent" />

            {/* Content Container */}
            <div className="relative z-10 p-8 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start">
                    {/* Badge */}
                    {type && (
                        <div className="mb-3">
                            <Badge variant="secondary" className={clsx("text-[11px] px-3 py-2 font-semibold uppercase tracking-widest rounded-none inline-flex items-center gap-2",
                                (type === 'call_for_papers' || type === 'announcement') && "bg-mubas-process-blue text-white",
                                (type === 'new_release' || type === 'news') && "bg-mubas-gold text-mubas-dark-blue",
                                type === 'editorial' && "bg-white text-mubas-dark-blue"
                            )}>
                                {(type === 'call_for_papers' || type === 'announcement') && <Megaphone className="h-3 w-3" />}
                                {(type === 'new_release' || type === 'news') && <Newspaper className="h-3 w-3" />}
                                {type === 'call_for_papers' && "Call for Papers"}
                                {type === 'new_release' && "Recent News"}
                                {type === 'editorial' && "Editorial"}
                                {type === 'news' && "News"}
                                {type === 'announcement' && "Announcement"}
                            </Badge>
                        </div>
                    )}
                </div>

                <div className="space-y-3">
                    <div className="flex items-center gap-2 text-[10px] text-gray-300 font-bold uppercase tracking-widest">
                        <Calendar className="h-3 w-3 text-mubas-gold" />
                        <span className="mt-1">{date}</span>
                        <span className="mx-1 opacity-30">|</span>
                        <Clock className="h-3 w-3 text-mubas-gold" />
                        <span className="mt-1">{readTime}</span>
                    </div>

                    <Link href={href}>
                        <h3 className="text-2xl font-bold text-white leading-tight uppercase group-hover:text-gray-100 transition-colors line-clamp-2">
                            {title}
                        </h3>
                    </Link>

                    <p className="text-gray-300 text-xs mt-2 line-clamp-2 font-medium">
                        {excerpt}
                    </p>

                    <div className="pt-2">
                        <Link
                            href={href}
                            className="inline-flex items-center gap-2 text-[12px] font-bold text-white uppercase tracking-[0.2em] transition-all py-2 bg-mubas-process-blue px-6 rounded-full"
                        >
                            <MoveRight className="h-6 w-6" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
