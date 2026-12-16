"use client"

import React from "react"
import Link from "next/link"
import { ChevronRight } from "@/components/ui/icons"
import type { HugeIconComponent } from "@/components/ui/icons"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface UserGuideCardProps {
  title: string
  description: string
  icon: HugeIconComponent
  href: string
  className?: string
}

export function UserGuideCard({
  title,
  description,
  icon: Icon,
  href,
  className,
}: UserGuideCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col p-8 bg-gradient-to-t from-white to-gray-100 rounded-none transition-all hover:bg-gray-50/50",
        className
      )}
    >
      <Icon className="w-11 stroke-1 h-11 mb-3 text-mubas-process-blue" />
      <h3 className="text-xl font-bold text-[#25215d] mb-3 group-hover:text-[#1782c5] transition-colors uppercase tracking-tight">
        {title}
      </h3>
      <p className="text-sm font-medium text-gray-500 mb-8 flex-1 leading-relaxed">
        {description}
      </p>
      <Button className="w-fit tracking-wider rounded-full text-xs border-2 border-gray-200 group-hover:border-mubas-process-blue hover:border-mubas-process-blue group-hover:bg-mubas-process-blue hover:bg-mubas-process-blue" variant="outline">
        <span className="font-bold mt-1 group-hover:text-white transition-colors text-gray-600">READ GUIDE</span>
        <ChevronRight className="group-hover:text-white ml-2 w-3.5 h-3.5 transition-transform" />
      </Button>
    </Link>
  )
}
