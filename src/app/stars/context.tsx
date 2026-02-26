"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from "react"

type CommandContextType = {
  commandPrefix: string
  setCommandPrefix: (pkg: string) => void
}

const CommandContext = createContext<CommandContextType | undefined>(undefined)

export function CommandProvider({ children }: { children: ReactNode }) {
  const [commandPrefix, setCommandPrefixState] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const setCommandPrefix = useCallback((pkg: string) => {
    const command = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommandPrefixState("pnpm dlx " + command)
    } else if (pkg === "npm") {
      setCommandPrefixState("npx " + command)
    } else if (pkg === "yarn") {
      setCommandPrefixState("npx " + command)
    } else {
      setCommandPrefixState("bunx --bun " + command)
    }
  }, [])

  const value = useMemo(
    () => ({
      commandPrefix,
      setCommandPrefix,
    }),
    [commandPrefix],
  )

  return (
    <CommandContext.Provider value={value}>{children}</CommandContext.Provider>
  )
}

export function useCommand() {
  const context = useContext(CommandContext)
  if (context === undefined) {
    throw new Error("useCommand must be used within a CommandProvider")
  }
  return context
}
