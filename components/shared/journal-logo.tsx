import { MjasiLogo, type MjasiLogoColor, type MjasiLogoProps } from "./mjasi-logo"

interface JournalLogoProps extends MjasiLogoProps {
    brandName?: string
    variant?: "main" | "complimentary" | "primary" | "secondary" | "dark" | "white" | "black" | "inverse"
}

export function JournalLogo({
    variant = "main",
    color,
    ...props
}: JournalLogoProps) {
    const colorByVariant: Record<NonNullable<JournalLogoProps["variant"]>, MjasiLogoColor> = {
        main: "primary",
        complimentary: "white",
        primary: "primary",
        secondary: "inverse",
        dark: "black",
        white: "white",
        black: "black",
        inverse: "inverse",
    }

    return <MjasiLogo {...props} color={color ?? colorByVariant[variant]} />
}
