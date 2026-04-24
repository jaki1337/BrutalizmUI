"use client"

import React, { createContext, useContext, useState, useCallback } from "react"

const CommandContext = createContext<string | undefined>(undefined)
const CommandUpdateContext = createContext<((pkg: string) => void) | undefined>(undefined)

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const updateCommand = useCallback((pkg: string) => {
    const base = "shadcn@latest add https://brutalizmui.pages.dev/r/"
    if (pkg === "pnpm") {
      setCommand("pnpm dlx " + base)
    } else if (pkg === "npm") {
      setCommand("npx " + base)
    } else if (pkg === "yarn") {
      setCommand("npx " + base)
    } else {
      setCommand("bunx --bun " + base)
    }
  }, [])

  return (
    <CommandContext.Provider value={command}>
      <CommandUpdateContext.Provider value={updateCommand}>
        {children}
      </CommandUpdateContext.Provider>
    </CommandContext.Provider>
  )
}

export function useCommand() {
  const context = useContext(CommandContext)
  if (context === undefined) {
    throw new Error("useCommand must be used within a CommandProvider")
  }
  return context
}

export function useCommandUpdate() {
  const context = useContext(CommandUpdateContext)
  if (context === undefined) {
    throw new Error("useCommandUpdate must be used within a CommandProvider")
  }
  return context
}
