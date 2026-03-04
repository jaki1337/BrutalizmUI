"use client"

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"

type PackageManager = "pnpm" | "npm" | "yarn" | "bun"

interface CommandContextType {
  command: string
  setPackageManager: (pkg: PackageManager) => void
}

const CommandContext = createContext<CommandContextType | undefined>(undefined)

const BASE_COMMAND = "shadcn@latest add https://brutalizmui.pages.dev/r/"

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommand] = useState("pnpm dlx " + BASE_COMMAND)

  const setPackageManager = useCallback((pkg: PackageManager) => {
    if (pkg === "pnpm") {
      setCommand("pnpm dlx " + BASE_COMMAND)
    } else if (pkg === "npm" || pkg === "yarn") {
      setCommand("npx " + BASE_COMMAND)
    } else {
      setCommand("bunx --bun " + BASE_COMMAND)
    }
  }, [])

  const value = useMemo(
    () => ({ command, setPackageManager }),
    [command, setPackageManager],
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
