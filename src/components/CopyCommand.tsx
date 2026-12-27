"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"

export function CopyCommand({ command }: { command: string }) {
    const [copied, setCopied] = React.useState(false)

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(command)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            // Clipboard blocked: the command stays selectable.
        }
    }

    return (
        <div className="mb-6 flex items-center justify-between gap-2 rounded-lg border bg-muted/50 py-1 pl-4 pr-1">
            <code className="min-w-0 break-words text-sm">{command}</code>
            <button type="button" onClick={copy} aria-label={copied ? "Copied" : "Copy install command"} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
            </button>
        </div>
    )
}
