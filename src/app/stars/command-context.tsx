"use client"

import * as React from "react"

type CommandContextType = {
  command: string
  setPackageManager: (pkg: string) => void
}

const CommandContext = React.createContext<CommandContextType | undefined>(
  undefined,
)

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [packageManager, setPackageManagerState] = React.useState("pnpm")

  const setPackageManager = React.useCallback((pkg: string) => {
    setPackageManagerState(pkg)
  }, [])

  const command = React.useMemo(() => {
    const base = "shadcn@latest add https://brutalizmui.pages.dev/r/"
    if (packageManager === "pnpm") {
      return "pnpm dlx " + base
    } else if (packageManager === "npm" || packageManager === "yarn") {
      return "npx " + base
    } else {
      return "bunx --bun " + base
    }
  }, [packageManager])

  const value = React.useMemo(
    () => ({
      command,
      setPackageManager,
    }),
    [command, setPackageManager],
  )

  return (
    <CommandContext.Provider value={value}>{children}</CommandContext.Provider>
  )
}

export function useCommand() {
  const context = React.useContext(CommandContext)
  if (context === undefined) {
    throw new Error("useCommand must be used within a CommandProvider")
  }
  return context
}
