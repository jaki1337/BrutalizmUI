"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"

type CommandContextType = {
  command: string
  setCommand: (pkg: string) => void
}

const CommandContext = createContext<CommandContextType | null>(null)

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommandState] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const setCommand = useCallback((pkg: string) => {
    const baseCommand = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommandState("pnpm dlx " + baseCommand)
    } else if (pkg === "npm") {
      setCommandState("npx " + baseCommand)
    } else if (pkg === "yarn") {
      setCommandState("npx " + baseCommand)
    } else {
      setCommandState("bunx --bun " + baseCommand)
    }
  }, [])

  const value = useMemo(
    () => ({
      command,
      setCommand,
    }),
    [command, setCommand],
  )

  return (
    <CommandContext.Provider value={value}>{children}</CommandContext.Provider>
  )
}

export function useCommand() {
  const context = useContext(CommandContext)

  if (!context) {
    throw new Error("useCommand must be used within a CommandProvider")
  }

  return context
}
