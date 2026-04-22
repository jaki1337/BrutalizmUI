"use client"

import React, { createContext, useContext, useState } from "react"

const CommandContext = createContext<string | undefined>(undefined)

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const updateCommand = (pkg: string) => {
    const baseCommand = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommand("pnpm dlx " + baseCommand)
    } else if (pkg === "npm") {
      setCommand("npx " + baseCommand)
    } else if (pkg === "yarn") {
      setCommand("npx " + baseCommand)
    } else {
      setCommand("bunx --bun " + baseCommand)
    }
  }

  return (
    <CommandContext.Provider value={command}>
      <CommandUpdateContext.Provider value={updateCommand}>
        {children}
      </CommandUpdateContext.Provider>
    </CommandContext.Provider>
  )
}

const CommandUpdateContext = createContext<((pkg: string) => void) | undefined>(
  undefined,
)

export function useCommand() {
  const context = useContext(CommandContext)
  if (context === undefined) {
    throw new Error("useCommand must be used within a CommandProvider")
  }
  return context
}

export function useUpdateCommand() {
  const context = useContext(CommandUpdateContext)
  if (context === undefined) {
    throw new Error("useUpdateCommand must be used within a CommandProvider")
  }
  return context
}
