"use client"

import React, { createContext, useContext, memo, useState } from "react"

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

import STARS from "@/data/stars"

import CopyBtn from "./copy-btn"
import ShadcnBtn from "./shadcn-btn"

const COMMAND_PREFIXES: Record<string, string> = {
  pnpm: "pnpm dlx ",
  npm: "npx ",
  yarn: "npx ",
  bun: "bunx --bun ",
}

const BASE_COMMAND = "shadcn@latest add https://brutalizmui.pages.dev/r/"

const CommandContext = createContext<string>("")

const ShadcnBtnWithContext = ({ index }: { index: number }) => {
  const command = useContext(CommandContext)
  return <ShadcnBtn command={`${command}s${index}.json`} />
}

const StarCard = memo(function StarCard({
  star,
  index,
}: {
  star: (typeof STARS)[0]
  index: number
}) {
  return (
    <div className="flex items-center gap-4 p-5 justify-center flex-col border-2 border-border bg-secondary-background rounded-base shadow-shadow">
      <div className="xl:size-[200px] md:size-[160px] size-[120px]">
        <star.componentExample />
      </div>

      <h4 className="font-heading">Star {index + 1}</h4>

      <div className="flex items-center gap-2">
        <ShadcnBtnWithContext index={index + 1} />
        <CopyBtn code={star.code} />
      </div>
    </div>
  )
})

export default function StarsGrid() {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const handleChange = (pkg: string) => {
    setCommand((COMMAND_PREFIXES[pkg] || COMMAND_PREFIXES.pnpm) + BASE_COMMAND)
  }

  return (
    <CommandContext.Provider value={command}>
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
          {STARS.map((star, i) => {
            return <StarCard key={i} star={star} index={i} />
          })}
        </div>
      </TooltipProvider>
    </CommandContext.Provider>
  )
}
