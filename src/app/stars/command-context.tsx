"use client"

import React, { createContext, useContext, useMemo, useState } from "react"

type CommandContextType = {
  command: string
  setCommand: (command: string) => void
}

const CommandContext = createContext<CommandContextType | undefined>(undefined)

export function CommandProvider({ children }: { children: React.ReactNode }) {
  const [command, setCommand] = useState(
    "pnpm dlx shadcn@latest add https://brutalizmui.pages.dev/r/",
  )

  const value = useMemo(
    () => ({
      command,
      setCommand,
    }),
    [command],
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
