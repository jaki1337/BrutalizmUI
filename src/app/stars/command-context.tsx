"use client"

import React, { createContext, useContext, useState, useCallback } from "react"

const CommandValueContext = createContext<string | undefined>(undefined)
const CommandSetterContext = createContext<((pkg: string) => void) | undefined>(undefined)

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const handleChange = useCallback((pkg: string) => {
    const command = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommand("pnpm dlx " + command)
    } else if (pkg === "npm") {
      setCommand("npx " + command)
    } else if (pkg === "yarn") {
      setCommand("npx " + command)
    } else {
      setCommand("bunx --bun " + command)
    }
  }, [])

  return (
    <CommandSetterContext.Provider value={handleChange}>
      <CommandValueContext.Provider value={command}>
        {children}
      </CommandValueContext.Provider>
    </CommandSetterContext.Provider>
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
