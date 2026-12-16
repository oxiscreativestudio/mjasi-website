import Image from "next/image"
import { cn } from "@/lib/utils"

export type MjasiLogoType = "horizontal" | "badge" | "brandmark" | "vertical" | "vertical-short"
export type MjasiLogoColor = "primary" | "black" | "white" | "inverse"
export type MjasiLogoFormat = "svg" | "png"

export interface MjasiLogoProps {
  type?: MjasiLogoType
  color?: MjasiLogoColor
  format?: MjasiLogoFormat
  width?: number
  height?: number
  alt?: string
  className?: string
  priority?: boolean
}

const logoAssets: Record<MjasiLogoType, { file: string; width: number; height: number }> = {
  horizontal: { file: "mjas-horizontal-logo", width: 160, height: 77 },
  badge: { file: "mjasi-badge-logo", width: 111, height: 111 },
  brandmark: { file: "mjasi-brandmark", width: 69, height: 77 },
  vertical: { file: "mjasi-vertical-logo", width: 208, height: 131 },
  "vertical-short": { file: "mjasi-vertical-short", width: 136, height: 97 },
}

export function MjasiLogo({
  type = "horizontal",
  color = "primary",
  format = "svg",
  width,
  height,
  alt = "MJASI logo",
  className,
  priority = false,
}: MjasiLogoProps) {
  const asset = logoAssets[type]
  const displayWidth = width ?? (height ? Math.round((height * asset.width) / asset.height) : asset.width)
  const displayHeight = height ?? (width ? Math.round((width * asset.height) / asset.width) : asset.height)

  return (
    <Image
      src={`/brand-assets/mjasi-logos/${asset.file}-${color}.${format}`}
      alt={alt}
      width={displayWidth}
      height={displayHeight}
      className={cn("h-auto w-auto object-contain", className)}
      sizes={`${displayWidth}px`}
      priority={priority}
    />
  )
}

type SpecificLogoProps = Omit<MjasiLogoProps, "type">

export function MjasiHorizontalLogo(props: SpecificLogoProps) {
  return <MjasiLogo {...props} type="horizontal" />
}

export function MjasiBadgeLogo(props: SpecificLogoProps) {
  return <MjasiLogo {...props} type="badge" />
}

export function MjasiBrandmarkLogo(props: SpecificLogoProps) {
  return <MjasiLogo {...props} type="brandmark" />
}

export function MjasiVerticalLogo(props: SpecificLogoProps) {
  return <MjasiLogo {...props} type="vertical" />
}

export function MjasiVerticalShortLogo(props: SpecificLogoProps) {
  return <MjasiLogo {...props} type="vertical-short" />
}
