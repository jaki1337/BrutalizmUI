"use client"

import React, { createContext, useContext } from "react"

const CommandValueContext = createContext<string | undefined>(undefined)

export function useCommandValue() {
  const context = useContext(CommandValueContext)
  if (context === undefined) {
    throw new Error(
      "useCommandValue must be used within a CommandValueProvider",
    )
  }
  return context
}

export function CommandValueProvider({
  children,
  value,
}: {
  children: React.ReactNode
  value: string
}) {
  return (
    <CommandValueContext.Provider value={value}>
      {children}
    </CommandValueContext.Provider>
  )
}
