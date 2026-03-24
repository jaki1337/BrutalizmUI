"use client"

import React, { createContext, useContext, useState, useMemo } from "react"

const CommandValueContext = createContext<string | undefined>(undefined)
const CommandSetterContext = createContext<
  ((command: string) => void) | undefined
>(undefined)

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const setter = useMemo(() => setCommand, [])

  return (
    <CommandValueContext.Provider value={command}>
      <CommandSetterContext.Provider value={setter}>
        {children}
      </CommandSetterContext.Provider>
    </CommandValueContext.Provider>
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
