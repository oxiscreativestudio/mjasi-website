"use client"

import { useState } from "react"
import { ChevronDown, Plus } from "@/components/ui/icons"

export interface SearchFilterOption {
  label: string
  value: string
}

export interface SearchFilterGroup {
  name: string
  options: SearchFilterOption[]
}

interface SearchFiltersProps {
  groups: SearchFilterGroup[]
  selected: Record<string, string>
  onSelect: (group: string, value: string) => void
  fromYear: string
  toYear: string
  quickRange: string
  onFromYearChange: (year: string) => void
  onToYearChange: (year: string) => void
  onQuickRangeChange: (range: string) => void
  onApplyDates: () => void
  onResetDates: () => void
  onResetAll: () => void
}

const quickRanges = [
  { label: "Past 3 months", value: "3" },
  { label: "Past 6 months", value: "6" },
  { label: "Past 12 months", value: "12" },
  { label: "Past 24 months", value: "24" },
]

export function SearchFilters({
  groups,
  selected,
  onSelect,
  fromYear,
  toYear,
  quickRange,
  onFromYearChange,
  onToYearChange,
  onQuickRangeChange,
  onApplyDates,
  onResetDates,
  onResetAll,
}: SearchFiltersProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const currentYear = new Date().getFullYear()

  return (
    <aside className="text-sm text-mubas-dark-blue">
      <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-3">
        <h2 className="font-semibold">Filters</h2>
        <button type="button" onClick={onResetAll} className="text-xs text-mubas-process-blue hover:underline">
          Reset all
        </button>
      </div>

      <section className="mb-7">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-semibold">Publication Date</h3>
          <button type="button" onClick={onResetDates} className="text-xs text-[#53627b] hover:text-mubas-process-blue">
            Reset
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <label className="text-xs text-[#53627b]">
            From
            <input
              type="number"
              min="1998"
              max={toYear || currentYear}
              value={fromYear}
              onChange={(event) => onFromYearChange(event.target.value)}
              className="mt-1 h-9 w-full border border-[var(--border)] bg-mubas-neutral px-2 text-sm text-mubas-dark-blue outline-none focus:border-mubas-process-blue"
              aria-label="Publication year from"
            />
          </label>
          <label className="text-xs text-[#53627b]">
            To
            <input
              type="number"
              min={fromYear || 1998}
              max={currentYear}
              value={toYear}
              onChange={(event) => onToYearChange(event.target.value)}
              className="mt-1 h-9 w-full border border-[var(--border)] bg-mubas-neutral px-2 text-sm text-mubas-dark-blue outline-none focus:border-mubas-process-blue"
              aria-label="Publication year to"
            />
          </label>
        </div>
        <div className="my-3 flex items-center justify-between text-[10px] text-[#53627b]">
          <span>1998</span>
          <span>{currentYear}</span>
        </div>
        <fieldset className="space-y-2">
          <legend className="sr-only">Quick publication date ranges</legend>
          {quickRanges.map((range) => (
            <label key={range.value} className="flex cursor-pointer items-center gap-2 text-xs">
              <input
                type="radio"
                name="publication-date-range"
                value={range.value}
                checked={quickRange === range.value}
                onChange={() => onQuickRangeChange(range.value)}
                className="h-3.5 w-3.5 accent-mubas-process-blue"
              />
              {range.label}
            </label>
          ))}
        </fieldset>
        <button
          type="button"
          onClick={onApplyDates}
          className="mt-4 h-9 rounded-sm bg-mubas-process-blue px-4 text-xs font-semibold text-white hover:bg-mubas-dark-blue"
        >
          Apply
        </button>
      </section>

      {groups.map((group) => {
        const isExpanded = expanded[group.name] ?? false
        const selectedOption = group.options.find((option) => option.value === selected[group.name])
        return (
          <section key={group.name} className="mb-5 border-b border-[var(--border)] pb-4">
            <button
              type="button"
              onClick={() => setExpanded((previous) => ({ ...previous, [group.name]: !isExpanded }))}
              aria-expanded={isExpanded}
              className="flex min-h-9 w-full items-center justify-between bg-mubas-neutral px-3 text-left text-xs hover:bg-mubas-process-blue/10"
            >
              <span className="truncate">{selectedOption?.label ?? `Select ${group.name}`}</span>
              {isExpanded ? <ChevronDown className="h-4 w-4 rotate-180" /> : <Plus className="h-4 w-4" />}
            </button>
            <h3 className="mb-2 mt-4 font-semibold">{group.name}</h3>
            {isExpanded && (
              <div className="max-h-52 space-y-2 overflow-y-auto py-1">
                {group.options.length ? group.options.map((option) => (
                  <label key={option.value} className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-[#53627b] hover:text-mubas-process-blue">
                    <input
                      type="checkbox"
                      checked={selected[group.name] === option.value}
                      onChange={() => onSelect(group.name, selected[group.name] === option.value ? "" : option.value)}
                      className="mt-1 h-3.5 w-3.5 accent-mubas-process-blue"
                    />
                    <span>{option.label}</span>
                  </label>
                )) : (
                  <p className="text-xs text-[#666666]">No options available.</p>
                )}
              </div>
            )}
          </section>
        )
      })}
    </aside>
  )
}
