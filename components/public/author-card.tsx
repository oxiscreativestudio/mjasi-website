"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MapPin, BookOpen } from "@/components/ui/icons"
import Link from "next/link"
import { cn } from "@/lib/utils"

export interface AuthorCardProps {
    author: {
        id: number
        name: string
        email?: string
        affiliation?: string
        expertise?: string[]
        bio?: string
        avatar?: string | null
        publication_count?: number
    }
    variant?: "grid" | "list"
    showLink?: boolean
    className?: string
}

export function AuthorCard({
    author,
    variant = "grid",
    showLink = true,
    className
}: AuthorCardProps) {
    const initials = author.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)

    const cardContent = (
        <Card
            className={cn(
                "group transition-all duration-300 hover:shadow-lg border-gray-200",
                showLink && "cursor-pointer hover:border-mubas-process-blue/50",
                variant === "list" && "flex flex-row items-center",
                className
            )}
        >
            <CardHeader className={cn(
                "pb-3",
                variant === "list" && "flex-shrink-0 pb-0"
            )}>
                <div className={cn(
                    "flex items-center gap-4",
                    variant === "grid" && "flex-col text-center"
                )}>
                    <Avatar className={cn(
                        "border-2 border-mubas-process-blue/20 transition-all duration-300",
                        showLink && "group-hover:border-mubas-process-blue",
                        variant === "grid" ? "h-20 w-20" : "h-16 w-16"
                    )}>
                        <AvatarImage src={author.avatar || undefined} alt={author.name} />
                        <AvatarFallback className="bg-mubas-dark-blue text-white text-lg font-semibold">
                            {initials}
                        </AvatarFallback>
                    </Avatar>

                    <div className={cn(
                        "flex-1",
                        variant === "grid" && "w-full"
                    )}>
                        <h3 className={cn(
                            "font-semibold text-mubas-dark-blue transition-colors",
                            showLink && "group-hover:text-mubas-process-blue",
                            variant === "grid" ? "text-lg" : "text-base"
                        )}>
                            {author.name}
                        </h3>

                        {author.affiliation && (
                            <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                                <MapPin className="h-3 w-3" />
                                <span className="line-clamp-1">{author.affiliation}</span>
                            </div>
                        )}
                    </div>
                </div>
            </CardHeader>

            <CardContent className={cn(
                "pt-0",
                variant === "list" && "flex-1"
            )}>
                {author.expertise && author.expertise.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                        {author.expertise.slice(0, 3).map((exp, idx) => (
                            <Badge
                                key={idx}
                                variant="outline"
                                className="text-xs bg-mubas-process-blue/5 border-mubas-process-blue/20 text-mubas-dark-blue"
                            >
                                {exp}
                            </Badge>
                        ))}
                        {author.expertise.length > 3 && (
                            <Badge
                                variant="outline"
                                className="text-xs bg-gray-100 border-gray-300 text-gray-600"
                            >
                                +{author.expertise.length - 3}
                            </Badge>
                        )}
                    </div>
                )}

                {author.bio && variant === "list" && (
                    <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                        {author.bio}
                    </p>
                )}

                {author.publication_count !== undefined && author.publication_count > 0 && (
                    <div className="flex items-center gap-1.5 text-sm text-gray-500">
                        <BookOpen className="h-4 w-4" />
                        <span>
                            {author.publication_count} {author.publication_count === 1 ? 'publication' : 'publications'}
                        </span>
                    </div>
                )}
            </CardContent>
        </Card>
    )

    if (showLink) {
        return (
            <Link href={`/authors/${author.id}`}>
                {cardContent}
            </Link>
        )
    }

    return cardContent
}
