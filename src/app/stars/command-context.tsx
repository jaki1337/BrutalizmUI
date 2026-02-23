"use client"

import { createContext } from "react"

export const CommandContext = createContext<string>("")

CommandContext.displayName = "CommandContext"
