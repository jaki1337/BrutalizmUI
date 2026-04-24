"use client"

import { memo } from "react"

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

import { CommandProvider, useCommandUpdate } from "./command-context"
import CopyBtn from "./copy-btn"
import ShadcnBtn from "./shadcn-btn"

const StarCard = memo(
  ({
    star,
    index,
  }: {
    star: (typeof STARS)[0]
    index: number
  }) => {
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
  return (
    <CommandProvider>
      <div className="mb-5 flex justify-end">
        <PackageProvider />
      </div>

      {/* One provider for all cards avoids creating 40 duplicate tooltip contexts. */}
      <TooltipProvider delayDuration={0}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-[50px]">
          {STARS.map((star, i) => {
            return <StarCard key={i} star={star} index={i} />
          })}
        </div>
      </TooltipProvider>
    </CommandProvider>
  )
}

function PackageProvider() {
  const updateCommand = useCommandUpdate()

  return (
    <Select onValueChange={updateCommand} defaultValue="pnpm">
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
  )
}
