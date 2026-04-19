"use client"

import React, { createContext, useContext, useState, useMemo, useCallback } from "react"

interface CommandContextType {
  command: string
  setPackage: (pkg: string) => void
}

const CommandContext = createContext<CommandContextType | undefined>(undefined)

export const CommandProvider = ({ children }: { children: React.ReactNode }) => {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const setPackage = useCallback((pkg: string) => {
    const baseCommand = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommand("pnpm dlx " + baseCommand)
    } else if (pkg === "npm" || pkg === "yarn") {
      setCommand("npx " + baseCommand)
    } else {
      setCommand("bunx --bun " + baseCommand)
    }
  }, [])

  const value = useMemo(() => ({ command, setPackage }), [command, setPackage])

  return (
    <CommandContext.Provider value={value}>
      {children}
    </CommandContext.Provider>
  )
}

export const useCommand = () => {
  const context = useContext(CommandContext)
  if (!context) {
    throw new Error("useCommand must be used within a CommandProvider")
  }
  return context
}
