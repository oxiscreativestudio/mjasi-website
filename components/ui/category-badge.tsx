import { Badge } from "@/components/ui/badge"
import { Category } from "@/lib/types"

const CATEGORY_COLORS = {
    "applied-sciences": "bg-blue-100 text-blue-800 hover:bg-blue-100/80",
    "health-environmental-sciences": "bg-green-100 text-green-800 hover:bg-green-100/80",
    "technology-engineering": "bg-purple-100 text-purple-800 hover:bg-purple-100/80",
}

interface CategoryBadgeProps {
    category: Category
    className?: string
}

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
    const colorClass = CATEGORY_COLORS[category.slug as keyof typeof CATEGORY_COLORS] || "bg-gray-100 text-gray-800 hover:bg-gray-100/80"

    return (
        <Badge variant="outline" className={`border-none ${colorClass} ${className}`}>
            {category.name}
        </Badge>
    )
}
