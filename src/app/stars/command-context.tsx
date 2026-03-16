"use client"

import * as React from "react"

const CommandValueContext = React.createContext<string | null>(null)
const CommandSetterContext = React.createContext<((pkg: string) => void) | null>(
  null,
)

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommandState] = React.useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const setCommand = React.useCallback((pkg: string) => {
    const baseCommand = "shadcn@latest add https://brutalizmui.pages.dev/r/"

    if (pkg === "pnpm") {
      setCommandState("pnpm dlx " + baseCommand)
    } else if (pkg === "npm" || pkg === "yarn") {
      setCommandState("npx " + baseCommand)
    } else {
      setCommandState("bunx --bun " + baseCommand)
    }
  }, [])

  return (
    <CommandValueContext.Provider value={command}>
      <CommandSetterContext.Provider value={setCommand}>
        {children}
      </CommandSetterContext.Provider>
    </CommandValueContext.Provider>
  )
}

export function useCommandValue() {
  const context = React.useContext(CommandValueContext)

  if (context === null) {
    throw new Error("useCommandValue must be used within a CommandProvider")
  }

  return context
}

export function useCommandSetter() {
  const context = React.useContext(CommandSetterContext)

  if (context === null) {
    throw new Error("useCommandSetter must be used within a CommandProvider")
  }

  return context
}
