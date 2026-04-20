"use client"

import React, { memo } from "react"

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

import { CommandProvider, useCommand } from "./command-context"
import CopyBtn from "./copy-btn"
import ShadcnBtn from "./shadcn-btn"

interface Star {
  componentExample: React.ComponentType
  code: string
}

const StarCard = memo(({ star, index }: { star: Star; index: number }) => {
  return (
    <div className="flex items-center gap-4 p-5 justify-center flex-col border-2 border-border bg-secondary-background rounded-base shadow-shadow">
      <div className="xl:size-[200px] md:size-[160px] size-[120px]">
        <star.componentExample />
      </div>

      <h4 className="font-heading">Star {index + 1}</h4>

      <div className="flex items-center gap-2">
        <ShadcnBtn id={index + 1} />
        <CopyBtn code={star.code} />
      </div>
    </div>
  )
})

StarCard.displayName = "StarCard"

function StarsGridContent() {
  const { setCommand } = useCommand()

  return (
    <>
      <div className="mb-5 flex justify-end">
        <Select onValueChange={setCommand} defaultValue="pnpm">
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
    </>
  )
}

export default function StarsGrid() {
  return (
    <CommandProvider>
      <StarsGridContent />
    </CommandProvider>
  )
}
