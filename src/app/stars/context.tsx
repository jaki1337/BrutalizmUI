"use client"

import React, { createContext, useContext, useMemo, useState } from "react"

interface CommandContextType {
  commandPrefix: string
  setCommandPrefix: (prefix: string) => void
}

const CommandContext = createContext<CommandContextType | undefined>(undefined)

export const CommandProvider = ({
  children,
  initial,
}: {
  children: React.ReactNode
  initial: string
}) => {
  const [commandPrefix, setCommandPrefix] = useState(initial)

  const value = useMemo(
    () => ({ commandPrefix, setCommandPrefix }),
    [commandPrefix],
  )

  return (
    <CommandContext.Provider value={value}>
      {children}
    </CommandContext.Provider>
  )
}

export const useCommand = () => {
  const context = useContext(CommandContext)
  if (context === undefined) {
    throw new Error("useCommand must be used within a CommandProvider")
  }
  return context
}
