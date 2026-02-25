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

import React, { memo } from "react"
import CopyBtn from "./copy-btn"
import ShadcnBtn from "./shadcn-btn"
import { CommandProvider, useCommand } from "./context"

type Star = {
  componentExample: React.ComponentType
  code: string
}

const StarCard = memo(({ star, index }: { star: Star; index: number }) => {
  return (
    <div
      className="flex items-center gap-4 p-5 justify-center flex-col border-2 border-border bg-secondary-background rounded-base shadow-shadow"
      key={index}
    >
      <div className="xl:size-[200px] md:size-[160px] size-[120px]">
        <star.componentExample />
      </div>

      <h4 className="font-heading">Star {index + 1}</h4>

      <div className="flex items-center gap-2">
        <ShadcnBtn id={`s${index + 1}`} />
        <CopyBtn code={star.code} />
      </div>
    </div>
  )
})

StarCard.displayName = "StarCard"

function GridContent() {
  const { setCommandPrefix } = useCommand()

  const handleChange = (pkg: string) => {
    const command = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommandPrefix("pnpm dlx " + command)
    } else if (pkg === "npm") {
      setCommandPrefix("npx " + command)
    } else if (pkg === "yarn") {
      setCommandPrefix("npx " + command)
    } else {
      setCommandPrefix("bunx --bun " + command)
    }
  }

  return (
    <>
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
    </>
  )
}

export default function StarsGrid() {
  return (
    <CommandProvider initial="pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/">
      <GridContent />
    </CommandProvider>
  )
}
