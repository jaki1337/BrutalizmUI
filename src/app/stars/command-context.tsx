"use client"

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react"

type CommandValueContextType = string
type CommandSetterContextType = (pkg: string) => void

export const CommandValueContext = createContext<CommandValueContextType | undefined>(undefined)
export const CommandSetterContext = createContext<CommandSetterContextType | undefined>(undefined)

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

export function CommandProvider({ children }: { children: ReactNode }) {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const setCommandByPkg = useCallback((pkg: string) => {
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
    <CommandSetterContext.Provider value={setCommandByPkg}>
      <CommandValueContext.Provider value={command}>
        {children}
      </CommandValueContext.Provider>
    </CommandSetterContext.Provider>
  )
}
