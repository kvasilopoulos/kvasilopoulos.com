import * as React from "react"

// Helper function to parse markdown-style bold (**text**) and links ([text](url)) and render them
export function parseBoldText(text: string): React.ReactNode {
    const parts: React.ReactNode[] = []
    const regex = /\*\*(.*?)\*\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g
    let lastIndex = 0
    let match

    while ((match = regex.exec(text)) !== null) {
        // Add text before the match
        if (match.index > lastIndex) {
            parts.push(text.substring(lastIndex, match.index))
        }
        if (match[1] !== undefined) {
            // Add the bold text
            parts.push(<strong key={match.index} className="font-semibold">{match[1]}</strong>)
        } else {
            // Add the link
            parts.push(<a key={match.index} href={match[3]} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{match[2]}</a>)
        }
        lastIndex = regex.lastIndex
    }

    // Add remaining text
    if (lastIndex < text.length) {
        parts.push(text.substring(lastIndex))
    }

    return parts.length > 0 ? <>{parts}</> : text
}
