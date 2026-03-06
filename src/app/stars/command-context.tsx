"use client"

import React, { createContext, useContext, useMemo, useState } from "react"

type CommandContextType = {
  commandPrefix: string
  setPackageManager: (pkg: string) => void
}

const CommandContext = createContext<CommandContextType | null>(null)

export const CommandProvider = ({ children }: { children: React.ReactNode }) => {
  const [commandPrefix, setCommandPrefix] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const setPackageManager = (pkg: string) => {
    const baseCommand = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommandPrefix("pnpm dlx " + baseCommand)
    } else if (pkg === "npm" || pkg === "yarn") {
      setCommandPrefix("npx " + baseCommand)
    } else {
      setCommandPrefix("bunx --bun " + baseCommand)
    }
  }

  const value = useMemo(
    () => ({ commandPrefix, setPackageManager }),
    [commandPrefix],
  )

  return (
    <CommandContext.Provider value={value}>{children}</CommandContext.Provider>
  )
}

export const useCommand = () => {
  const context = useContext(CommandContext)
  if (!context) {
    throw new Error("useCommand must be used within a CommandProvider")
  }
  return context
}
