/**
 * @file components/shared/index.ts
 * @description Barrel export for shared components
 * Makes imports cleaner and more maintainable
 */

export { HeroSection } from "./hero-section"
export type { HeroSectionProps } from "./hero-section"

export { StatCard } from "./stat-card"
export type { StatCardProps } from "./stat-card"

export { ContentSection } from "./content-section"
export type { ContentSectionProps } from "./content-section"

export { FeatureCard } from "./feature-card"
export type { FeatureCardProps } from "./feature-card"

export { CTAButton } from "./cta-button"
export type { CTAButtonProps } from "./cta-button"

export { JournalLogo } from "./journal-logo"
export {
  MjasiLogo,
  MjasiHorizontalLogo,
  MjasiBadgeLogo,
  MjasiBrandmarkLogo,
  MjasiVerticalLogo,
  MjasiVerticalShortLogo,
} from "./mjasi-logo"
export type { MjasiLogoColor, MjasiLogoFormat, MjasiLogoProps, MjasiLogoType } from "./mjasi-logo"

export { JournalIdentity, SocialMediaLinks } from "./journal-identity"
export type { JournalIdentityProps, SocialMediaLinksProps } from "./journal-identity"
