"use client"

import React, { createContext, useContext, useState, useCallback } from "react"

type CommandValueContextType = string

type CommandSetterContextType = (pkg: string) => void

const CommandValueContext = createContext<CommandValueContextType | undefined>(
  undefined,
)
const CommandSetterContext = createContext<CommandSetterContextType | undefined>(
  undefined,
)

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const handleChange = useCallback((pkg: string) => {
    const baseCommand = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommand("pnpm dlx " + baseCommand)
    } else if (pkg === "npm" || pkg === "yarn") {
      setCommand("npx " + baseCommand)
    } else {
      setCommand("bunx --bun " + baseCommand)
    }
  }, [])

  return (
    <CommandValueContext.Provider value={command}>
      <CommandSetterContext.Provider value={handleChange}>
        {children}
      </CommandSetterContext.Provider>
    </CommandValueContext.Provider>
  )
}

export function useCommandValue() {
  const context = useContext(CommandValueContext)
  if (context === undefined) {
    throw new Error("useCommandValue must be used within a CommandProvider")
  }
  return context
}

export function useCommandSetter() {
  const context = useContext(CommandSetterContext)
  if (context === undefined) {
    throw new Error("useCommandSetter must be used within a CommandProvider")
  }
  return context
}
