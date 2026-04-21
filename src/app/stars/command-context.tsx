"use client"

import { createContext } from "react"

export interface CommandContextType {
  command: string
  setCommand: (pkg: string) => void
}

export const CommandContext = createContext<CommandContextType | null>(null)
