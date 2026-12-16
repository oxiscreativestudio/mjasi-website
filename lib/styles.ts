/**
 * @file lib/styles.ts
 * @description Reusable Tailwind CSS class combinations
 * Centralizes common styling patterns to reduce duplication
 */

/**
 * Container classes for consistent padding and max-width
 */
export const CONTAINER_CLASSES = {
    base: "container mx-auto px-4 lg:px-8",
    tight: "container mx-auto px-4 lg:px-6",
    relaxed: "container mx-auto px-4 lg:px-12",
} as const

/**
 * Section/card padding classes
 */
export const SECTION_PADDING = {
    small: "py-8",
    medium: "py-12",
    large: "py-16",
    xlarge: "py-20",
} as const

/**
 * Grid classes for common layouts
 */
export const GRID_CLASSES = {
    cols2: "grid grid-cols-1 md:grid-cols-2 gap-6",
    cols3: "grid grid-cols-1 md:grid-cols-3 gap-6",
    cols4: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
    sidebar: "grid grid-cols-1 lg:grid-cols-4 gap-8",
    sidebarWide: "grid grid-cols-1 lg:grid-cols-3 gap-8",
} as const

/**
 * Card styling classes
 */
export const CARD_CLASSES = {
    base: "border border-gray-200 rounded-lg",
    hover: "hover:border-gray-300 hover:shadow-md transition-all",
    interactive: "border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-md transition-all cursor-pointer",
} as const

/**
 * Button variant classes
 */
export const BUTTON_CLASSES = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "border border-gray-300 text-gray-900 hover:bg-gray-50",
    ghost: "text-gray-700 hover:bg-gray-100",
} as const

/**
 * Text styling classes
 */
export const TEXT_CLASSES = {
    h1: "text-3xl lg:text-4xl font-bold tracking-tight",
    h2: "text-2xl lg:text-3xl font-bold tracking-tight",
    h3: "text-xl font-bold",
    h4: "text-lg font-semibold",
    body: "text-base text-gray-700",
    small: "text-sm text-gray-600",
    label: "text-xs font-semibold uppercase tracking-wide",
} as const

/**
 * Border classes
 */
export const BORDER_CLASSES = {
    bottom: "border-b border-gray-200",
    top: "border-t border-gray-200",
    all: "border border-gray-200",
    subtle: "border border-gray-100",
} as const

/**
 * Spacing utilities
 */
export const SPACING = {
    gap2: "gap-2",
    gap3: "gap-3",
    gap4: "gap-4",
    gap6: "gap-6",
    gap8: "gap-8",
    mb3: "mb-3",
    mb6: "mb-6",
    mt6: "mt-6",
    mt8: "mt-8",
    px4: "px-4",
    px6: "px-6",
    py3: "py-3",
    py6: "py-6",
} as const

/**
 * Flex utilities
 */
export const FLEX_CLASSES = {
    center: "flex items-center justify-center",
    between: "flex items-center justify-between",
    start: "flex items-start gap-3",
    col: "flex flex-col gap-4",
    rowResponsive: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
} as const
