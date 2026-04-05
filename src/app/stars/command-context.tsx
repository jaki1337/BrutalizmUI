"use client"

import React, { createContext, useContext } from "react"

const CommandValueContext = createContext<string | undefined>(undefined)

export function useCommandValue() {
  const context = useContext(CommandValueContext)
  if (context === undefined) {
    throw new Error("useCommandValue must be used within a CommandProvider")
  }
  return context
}

export { CommandValueContext }
