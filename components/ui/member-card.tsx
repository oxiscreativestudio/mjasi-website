import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, MapPin } from "@/components/ui/icons"

interface MemberProps {
    name: string
    role: string
    institution: string
    country?: string
    email?: string | string[] | null
    image?: string
    expertise?: string
    bio?: string | null
    profileLink?: string
    compact?: boolean
}

export function MemberCard({ name, role, institution, country, email, image, expertise, profileLink, compact = false }: MemberProps) {
    const initials = name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    const emailAddresses = (Array.isArray(email) ? email : email ? [email] : []).filter(Boolean)

    return (
        <article className="group min-w-0">
            <Card className={`gap-0 overflow-hidden text-mubas-dark-blue ${compact
                ? "flex-row items-center gap-3 rounded-md border border-gray-200 bg-white p-3 shadow-none"
                : "rounded-[1rem] border-none bg-white py-0 transition-[background-color,box-shadow,transform] duration-300 ease-out group-hover:-translate-y-1"
                }`}>
                <div className={`relative overflow-hidden bg-mubas-neutral ${compact
                    ? "size-14 shrink-0 rounded-full"
                    : "aspect-[0.88] w-full rounded-t-[1rem]"
                    }`}>
                    <Avatar className={`h-full w-full ${compact ? "rounded-full" : "rounded-none group-hover:hidden group-focus-within:hidden"}`}>
                        <AvatarImage
                            src={image}
                            alt={name}
                            className={`${compact ? "rounded-full" : "rounded-none"} object-cover transition-transform duration-500 ease-out group-hover:scale-105`}
                        />
                        <AvatarFallback className={`${compact ? "rounded-full text-base" : "rounded-none text-5xl"} bg-mubas-neutral font-semibold text-mubas-dark-blue`}>
                            {initials}
                        </AvatarFallback>
                    </Avatar>

                    {!compact && <div className="absolute inset-0 hidden flex-col rounded-t-[1rem] bg-mubas-dark-blue p-4 text-white group-hover:flex group-focus-within:flex sm:p-5">
                        {emailAddresses.length > 0 ? (
                            <a
                                href={`mailto:${emailAddresses[0]}`}
                                aria-label={`Email ${name} at ${emailAddresses[0]}`}
                                className="flex size-9 items-center justify-center rounded-full bg-mubas-gold text-mubas-dark-blue transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                <Mail className="size-4" aria-hidden="true" />
                            </a>
                        ) : <span />}
                    </div>}
                </div>

                <CardContent className={`min-w-0 ${compact
                    ? "flex-1 space-y-1 p-0"
                    : "space-y-1.5 px-3 pt-3 pb-3 transition-colors duration-200 group-hover:bg-mubas-dark-blue"
                    }`}>
                    <h3 className={`max-w-full truncate text-sm font-semibold leading-tight ${compact
                        ? "text-mubas-dark-blue"
                        : "w-fit rounded-full border-[0.15em] border-mubas-dark-blue px-2.5 py-0.5 transition-colors duration-200 group-hover:border-mubas-gold group-hover:text-white"
                        }`}>
                        {profileLink ? (
                            <a href={profileLink} target="_blank" rel="noopener noreferrer" className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mubas-process-blue">
                                {name}
                            </a>
                        ) : name}
                    </h3>
                    <p className={`truncate text-xs font-medium leading-snug text-mubas-process-blue ${compact ? "" : "text-sm font-bold transition-colors duration-200 group-hover:text-mubas-gold"}`}>{role}</p>
                    {institution && institution !== "Institution not listed" && (
                        <p className={`truncate text-xs leading-snug text-gray-600 ${compact ? "" : "transition-colors duration-200 group-hover:text-white/80"}`}>{institution}</p>
                    )}
                    {country && (
                        <p className={`flex items-center gap-1 text-xs leading-snug text-gray-600 ${compact ? "" : "transition-colors duration-200 group-hover:text-white/80"}`}>
                            <MapPin className="size-3 shrink-0" aria-hidden="true" />
                            {country}
                        </p>
                    )}
                    {expertise && (
                        <p className="line-clamp-2 text-xs leading-snug text-gray-600 transition-colors duration-200 group-hover:text-white/80">
                            <span className="font-bold text-mubas-dark-blue group-hover:text-mubas-gold">Expertise:</span> {expertise}
                        </p>
                    )}
                    {emailAddresses.length > 0 && (
                        <div className="space-y-1">
                            {emailAddresses.map((address) => (
                                <a
                                    key={address}
                                    href={`mailto:${address}`}
                                    className={`flex items-center gap-1.5 truncate text-xs leading-snug text-gray-600 hover:text-mubas-process-blue ${compact
                                        ? "mt-1"
                                        : "opacity-0 transition-colors focus-visible:text-mubas-gold group-hover:text-white/80 group-hover:opacity-100 group-focus-within:text-white/80 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100"
                                        }`}
                                >
                                    <Mail className="size-3 shrink-0" aria-hidden="true" />
                                    <span className="truncate">{address}</span>
                                </a>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </article>
    )
}
