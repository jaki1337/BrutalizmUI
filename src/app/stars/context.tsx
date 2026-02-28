"use client"

import * as React from "react"
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"

/**
 * CommandContext provides the CLI command state for the Stars gallery.
 * This allows individual copy buttons to update when the package manager changes
 * without triggering a re-render of the entire grid of 40 SVG stars.
 */
type CommandContextProps = {
  command: string
  setCommand: (pkg: string) => void
}

const CommandContext = createContext<CommandContextProps | null>(null)

export const CommandProvider = ({ children }: { children: React.ReactNode }) => {
  const [command, setCommandState] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const setCommand = useCallback((pkg: string) => {
    const commandBase = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommandState("pnpm dlx " + commandBase)
    } else if (pkg === "npm") {
      setCommandState("npx " + commandBase)
    } else if (pkg === "yarn") {
      setCommandState("npx " + commandBase)
    } else {
      setCommandState("bunx --bun " + commandBase)
    }
  }, [])

  const contextValue = useMemo(
    () => ({ command, setCommand }),
    [command, setCommand],
  )

  return (
    <CommandContext.Provider value={contextValue}>
      {children}
    </CommandContext.Provider>
  )
}

export const useCommand = () => {
  const context = useContext(CommandContext)

  if (!context) {
    throw new Error("useCommand must be used within a <CommandProvider />")
  }

  return context
}
