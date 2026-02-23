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
import { TooltipProvider } from "@/components/ui/tooltip"

import React from "react"

import CopyBtn from "./copy-btn"
import ShadcnBtn from "./shadcn-btn"
import { CommandContext } from "./command-context"

const COMMAND_PREFIX = "shadcn@latest add https://brutalizmui.pages.dev/r/"

const PACKAGE_MANAGERS = {
  pnpm: "pnpm dlx " + COMMAND_PREFIX,
  npm: "npx " + COMMAND_PREFIX,
  yarn: "npx " + COMMAND_PREFIX,
  bun: "bunx --bun " + COMMAND_PREFIX,
}

const StarCard = React.memo(
  ({
    star,
    index,
  }: {
    star: { componentExample: React.ComponentType; code: string }
    index: number
  }) => {
    return (
      <div className="flex items-center gap-4 p-5 justify-center flex-col border-2 border-border bg-secondary-background rounded-base shadow-shadow">
        <div className="xl:size-[200px] md:size-[160px] size-[120px]">
          <star.componentExample />
        </div>

        <h4 className="font-heading">Star {index + 1}</h4>

        <div className="flex items-center gap-2">
          <ShadcnBtn index={index} />
          <CopyBtn code={star.code} />
        </div>
      </div>
    )
  },
)

StarCard.displayName = "StarCard"

export default function StarsGrid() {
  const [command, setCommand] = useState(PACKAGE_MANAGERS.pnpm)

  const handleChange = (pkg: string) => {
    setCommand(PACKAGE_MANAGERS[pkg as keyof typeof PACKAGE_MANAGERS])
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
            return <StarCard star={star} index={i} key={i} />
          })}
        </div>
      </TooltipProvider>
    </CommandContext.Provider>
  )
}
