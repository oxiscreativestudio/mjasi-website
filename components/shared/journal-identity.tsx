import { cn } from "@/lib/utils"
import { SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants"
import { Facebook, Linkedin, TwitterX, Youtube } from "@/components/ui/icons"

const socialIconMap = {
  facebook: Facebook,
  x: TwitterX,
  linkedin: Linkedin,
  youtube: Youtube,
} as const

export interface SocialMediaLinksProps {
  className?: string
  variant?: "dark" | "light"
}

/**
 * Renders social media icon links for the journal and its publisher (MUBAS).
 */
export function SocialMediaLinks({ className, variant = "dark" }: SocialMediaLinksProps) {
  return (
    <div className={cn("flex items-center gap-2", className)} role="list" aria-label="Social media">
      {SOCIAL_LINKS.map((item) => {
        const Icon = socialIconMap[item.key]
        return (
          <a
            key={item.key}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.name}
            role="listitem"
            className={cn(
              "inline-flex h-8 w-8 items-center justify-center rounded-sm border transition-colors",
              variant === "dark"
                ? "border-white/20 bg-white/5 text-white/85 hover:border-mubas-process-blue hover:bg-mubas-process-blue hover:text-white"
                : "border-gray-200 bg-white text-mubas-dark-blue hover:border-mubas-process-blue hover:bg-mubas-process-blue hover:text-white",
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )
}

export interface JournalIdentityProps {
  variant?: "dark" | "light" | "compact"
  align?: "left" | "right"
  showPublisher?: boolean
  showSocial?: boolean
  className?: string
}

/**
 * Displays the journal's official publisher statement and Online/Print ISSNs.
 */
export function JournalIdentity({
  variant = "light",
  align = "left",
  showPublisher = true,
  showSocial = false,
  className,
}: JournalIdentityProps) {
  const isDark = variant === "dark"
  const isCompact = variant === "compact"

  return (
    <div
      className={cn(
        "flex flex-col gap-2.5",
        align === "right" ? "md:items-end md:text-right" : "items-start text-left",
        className,
      )}
    >
      {showPublisher && (
        <p
          className={cn(
            "text-xs leading-relaxed",
            isDark ? "text-white/85" : "text-gray-600",
          )}
        >
          Published by{" "}
          <span className={cn("font-semibold", isDark ? "text-white" : "text-mubas-dark-blue")}>
            {SITE_CONFIG.PUBLISHER}
          </span>
        </p>
      )}

      <div
        className={cn(
          "flex flex-wrap items-center gap-2",
          align === "right" && "md:justify-end",
        )}
      >
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-medium tabular-nums",
            isDark
              ? "border-white/20 bg-white/5 text-white"
              : isCompact
                ? "border-gray-200 bg-gray-50 text-mubas-dark-blue"
                : "border-mubas-process-blue/20 bg-mubas-process-blue/5 text-mubas-dark-blue",
          )}
        >
          <span className={cn("text-[10px] font-bold uppercase tracking-wider", isDark ? "text-mubas-gold" : "text-mubas-process-blue")}>
            ISSN (Online)
          </span>
          <span>{SITE_CONFIG.ISSN_ONLINE}</span>
        </span>

        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-medium tabular-nums",
            isDark
              ? "border-white/20 bg-white/5 text-white"
              : isCompact
                ? "border-gray-200 bg-gray-50 text-mubas-dark-blue"
                : "border-mubas-process-blue/20 bg-mubas-process-blue/5 text-mubas-dark-blue",
          )}
        >
          <span className={cn("text-[10px] font-bold uppercase tracking-wider", isDark ? "text-mubas-gold" : "text-mubas-process-blue")}>
            ISSN (Print)
          </span>
          <span>{SITE_CONFIG.ISSN_PRINT}</span>
        </span>
      </div>

      {showSocial && <SocialMediaLinks variant={isDark ? "dark" : "light"} className="pt-0.5" />}
    </div>
  )
}

