"use client"

import { Check, Copy } from "lucide-react"

import React, { useState, memo } from "react"

import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

// CopyBtn is memoized to prevent re-renders when package manager (context) changes.
const CopyBtn = memo(({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    if (copied) return

    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button onClick={handleCopy} variant="noShadow">
          Copy
          {copied ? (
            <Check className="size-[18px]" />
          ) : (
            <Copy className="size-[18px]" />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Copy to clipboard</p>
      </TooltipContent>
    </Tooltip>
  )
})

CopyBtn.displayName = "CopyBtn"

export default CopyBtn
