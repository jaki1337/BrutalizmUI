"use client"

import React, { useCallback, useMemo, useState } from "react"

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
import { TooltipProvider } from "@/components/ui/tooltip"

import { CommandContext } from "./command-context"
import CopyBtn from "./copy-btn"
import ShadcnBtn from "./shadcn-btn"

// Memoized StarCard prevents re-rendering all stars when the package manager changes.
const StarCard = React.memo(
  ({ star, index }: { star: (typeof STARS)[0]; index: number }) => {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-base border-2 border-border bg-secondary-background p-5 shadow-shadow">
        <div className="size-[120px] md:size-[160px] xl:size-[200px]">
          <star.componentExample />
        </div>

        <h4 className="font-heading">Star {index + 1}</h4>

        <div className="flex items-center gap-2">
          <ShadcnBtn id={index + 1} />
          <CopyBtn code={star.code} />
        </div>
      </div>
    )
  },
)

StarCard.displayName = "StarCard"

export default function StarsGrid() {
  const [command, setCommandState] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const handleSetCommand = useCallback((pkg: string) => {
    const baseCommand = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommandState("pnpm dlx " + baseCommand)
    } else if (pkg === "npm") {
      setCommandState("npx " + baseCommand)
    } else if (pkg === "yarn") {
      setCommandState("npx " + baseCommand)
    } else {
      setCommandState("bunx --bun " + baseCommand)
    }
  }, [])

  const contextValue = useMemo(
    () => ({
      command,
      setCommand: handleSetCommand,
    }),
    [command, handleSetCommand],
  )

  return (
    <CommandContext.Provider value={contextValue}>
      <div className="mb-5 flex justify-end">
        <Select onValueChange={handleSetCommand} defaultValue="pnpm">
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

      <TooltipProvider delayDuration={0}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-[50px]">
          {STARS.map((star, i) => (
            <StarCard key={i} star={star} index={i} />
          ))}
        </div>
      </TooltipProvider>
    </CommandContext.Provider>
  )
}
