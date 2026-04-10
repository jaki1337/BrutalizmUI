"use client"

import { useState } from "react"

import STARS from "@/data/stars"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import React, { memo } from "react"

import { TooltipProvider } from "@/components/ui/tooltip"

import { CommandValueProvider } from "./command-context"
import CopyBtn from "./copy-btn"
import ShadcnBtn from "./shadcn-btn"

/**
 * Individual star item component.
 * Wrapped in React.memo to prevent redundant re-renders when the
 * parent component (StarsGrid) re-renders due to package manager changes.
 * Only the ShadcnBtn inside re-renders as it consumes the context.
 */
const StarItem = memo(({ star, i }: { star: any; i: number }) => {
  return (
    <div className="flex items-center gap-4 p-5 justify-center flex-col border-2 border-border bg-secondary-background rounded-base shadow-shadow">
      <div className="xl:size-[200px] md:size-[160px] size-[120px]">
        <star.componentExample />
      </div>

      <h4 className="font-heading">Star {i + 1}</h4>

      <div className="flex items-center gap-2">
        <ShadcnBtn index={i + 1} />
        <CopyBtn code={star.code} />
      </div>
    </div>
  )
})

StarItem.displayName = "StarItem"

export default function StarsGrid() {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const handleChange = (pkg: string) => {
    const command = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommand("pnpm dlx " + command)
    } else if (pkg === "npm") {
      setCommand("npx " + command)
    } else if (pkg === "yarn") {
      setCommand("npx " + command)
    } else {
      setCommand("bunx --bun " + command)
    }
  }

  return (
    <CommandValueProvider value={command}>
      <div className="mb-5 flex justify-end">
        <Select onValueChange={handleChange} defaultValue="pnpm">
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Pnpm" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Package manager</SelectLabel>
              <SelectItem value="pnpm">Pnpm</SelectItem>
              <SelectItem value="npm">Npm</SelectItem>
              <SelectItem value="yarn">Yarn</SelectItem>
              <SelectItem value="bun">Bun</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      {/* One provider for all cards avoids creating 40 duplicate tooltip contexts. */}
      <TooltipProvider delayDuration={0}>
        <div className="grid gap-5 xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 xl:gap-[50px]">
          {STARS.map((star, i) => (
            <StarItem key={i} star={star} i={i} />
          ))}
        </div>
      </TooltipProvider>
    </CommandValueProvider>
  )
}
