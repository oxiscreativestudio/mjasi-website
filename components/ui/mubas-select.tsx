"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export interface MubasSelectOption {
    value: string;
    label: string;
}

interface MubasSelectProps {
    value: string;
    onChange: (value: string) => void;
    options: MubasSelectOption[];
    className?: string;
    placeholder?: string;
}

export function MubasSelect({
    value,
    onChange,
    options,
    className,
    placeholder = "Select..."
}: MubasSelectProps) {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement | null>(null);

    const selected = options.find((opt) => opt.value === value);

    // Close when clicking outside
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (!containerRef.current) return;
            if (!containerRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div
            ref={containerRef}
            className={cn(
                "relative flex items-stretch border-x border-mubas-black/20",
                className
            )}
        >
            {/* Trigger */}
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="flex items-center justify-between px-3 py-2 text-sm bg-[var(--color-mubas-white)] text-[var(--color-mubas-black)] w-40 focus:outline-none hover:bg-[var(--color-mubas-neutral)]"
            >
                <span className="truncate">
                    {selected ? selected.label : placeholder}
                </span>
                <ChevronDown className={cn(
                    "ml-2 h-3 w-3 text-[var(--color-mubas-dark-blue)] transition-transform",
                    open && "rotate-180"
                )} />
            </button>

            {/* Menu */}
            {open && (
                <div className="absolute left-0 top-full mt-0.5 w-[15em] bg-[var(--color-mubas-white)] z-50">
                    {options.map((opt) => (
                        <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                                onChange(opt.value);
                                setOpen(false);
                            }}
                            className={cn(
                                "w-full text-left px-3 py-1.5 text-sm hover:bg-[var(--color-mubas-neutral)]",
                                opt.value === value &&
                                "bg-[var(--color-mubas-neutral)] font-medium"
                            )}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
