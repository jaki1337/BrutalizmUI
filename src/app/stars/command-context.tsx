"use client"

import React, { createContext, useCallback, useContext, useState } from "react"

const DEFAULT_COMMAND =
  "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/"

const CommandValueContext = createContext<string>(DEFAULT_COMMAND)
const CommandSetterContext = createContext<(pkg: string) => void>(() => {})

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommand] = useState(DEFAULT_COMMAND)

  const handleChange = useCallback((pkg: string) => {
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
