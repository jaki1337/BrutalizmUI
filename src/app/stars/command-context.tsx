"use client"

import React, { createContext, useContext, useState, useMemo } from "react"

const CommandValueContext = createContext<string | undefined>(undefined)
const CommandSetterContext = createContext<((pkg: string) => void) | undefined>(
  undefined,
)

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

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const handleChange = useMemo(() => {
    return (pkg: string) => {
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
  }, [])

  return (
    <CommandValueContext.Provider value={command}>
      <CommandSetterContext.Provider value={handleChange}>
        {children}
      </CommandSetterContext.Provider>
    </CommandValueContext.Provider>
  )
}
