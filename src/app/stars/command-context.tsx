"use client"

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react"

const CommandContext = createContext<string | undefined>(undefined)
const CommandUpdateContext = createContext<((pkg: string) => void) | undefined>(
  undefined,
)

export function CommandProvider({ children }: { children: ReactNode }) {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const handleChange = useCallback((pkg: string) => {
    const base = "shadcn@latest add https://brutalizmui.pages.dev/r/"
    if (pkg === "pnpm") setCommand("pnpm dlx " + base)
    else if (pkg === "npm" || pkg === "yarn") setCommand("npx " + base)
    else setCommand("bunx --bun " + base)
  }, [])

  return (
    <CommandContext.Provider value={command}>
      <CommandUpdateContext.Provider value={handleChange}>
        {children}
      </CommandUpdateContext.Provider>
    </CommandContext.Provider>
  )
}

export const useCommand = () => {
  const context = useContext(CommandContext)
  if (context === undefined)
    throw new Error("useCommand must be used within CommandProvider")
  return context
}

export const useCommandUpdate = () => {
  const context = useContext(CommandUpdateContext)
  if (context === undefined)
    throw new Error("useCommandUpdate must be used within CommandProvider")
  return context
}
