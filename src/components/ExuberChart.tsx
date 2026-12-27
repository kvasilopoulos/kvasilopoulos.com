"use client"

import * as React from "react"
import data from "@/data/uk-house-prices.json"

const { start, values, bubbles } = data
const span = (values.length - 1) / 4
const MAX = 140
const yearOf = (i: number) => start + i / 4
const x = (year: number) => ((year - start) / span) * 100
const y = (value: number) => 100 - (value / MAX) * 100
const line = (from: number, to: number) =>
    values
        .map((value, i) => ({ value, year: yearOf(i) }))
        .filter((p) => p.year >= from && p.year <= to)
        .map((p) => `${x(p.year).toFixed(2)},${y(p.value).toFixed(2)}`)
        .join(" ")
const inBubble = (year: number) => bubbles.some(([from, to]) => year >= from && year < to)

/** UK real house prices with the periods the exuber package dates as explosive. */
export function ExuberChart() {
    const [hover, setHover] = React.useState<number | null>(null)

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        const box = e.currentTarget.getBoundingClientRect()
        const share = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width))
        setHover(Math.round(share * (values.length - 1)))
    }

    const hoverYear = hover === null ? 0 : yearOf(hover)

    return (
        <figure className="mb-6">
            <div
                className="relative h-56 touch-pan-y sm:h-64"
                onPointerMove={onPointerMove}
                onPointerDown={onPointerMove}
                onPointerLeave={() => setHover(null)}
            >
                <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                    role="img"
                    aria-label="Line chart of UK real house prices from 1975 to 2026. exuber dates three bubble periods: 1987 to 1989, 1999 to 2005, and 2006 to 2008."
                >
                    {[0, 50, 100].map((tick) => (
                        <line key={tick} x1="0" x2="100" y1={y(tick)} y2={y(tick)} className="stroke-border" vectorEffect="non-scaling-stroke" />
                    ))}
                    {bubbles.map(([from, to]) => (
                        <rect key={from} x={x(from)} width={x(to) - x(from)} y="0" height="100" className="fill-primary/15" />
                    ))}
                    <polyline points={line(start, start + span)} fill="none" strokeWidth="2" strokeLinejoin="round" className="stroke-muted-foreground" vectorEffect="non-scaling-stroke" />
                    {bubbles.map(([from, to]) => (
                        <polyline key={from} points={line(from, to)} fill="none" strokeWidth="3" strokeLinejoin="round" className="stroke-primary" vectorEffect="non-scaling-stroke" />
                    ))}
                </svg>
                {[50, 100].map((tick) => (
                    <span key={tick} aria-hidden className="absolute left-0 -translate-y-full text-xs tabular-nums text-muted-foreground" style={{ top: `${y(tick)}%` }}>
                        {tick}
                    </span>
                ))}
                {hover !== null && (
                    <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-foreground/40" style={{ left: `${x(hoverYear)}%` }}>
                        <span className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground ring-2 ring-card" style={{ top: `${y(values[hover])}%` }} />
                        <span className={`absolute top-0 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-xs text-popover-foreground shadow-sm ${hover > values.length / 2 ? "right-2" : "left-2"}`}>
                            {Math.floor(hoverYear)} Q{(hover % 4) + 1}: {values[hover].toFixed(1)}
                            {inBubble(hoverYear) && ", bubble"}
                        </span>
                    </div>
                )}
            </div>
            <div aria-hidden className="relative mt-1 h-5 text-xs tabular-nums text-muted-foreground">
                {[1980, 1990, 2000, 2010, 2020].map((year) => (
                    <span key={year} className="absolute -translate-x-1/2" style={{ left: `${x(year)}%` }}>{year}</span>
                ))}
            </div>
            <figcaption className="mt-2 text-sm text-muted-foreground">
                UK real house price index. The shaded periods are the bubbles exuber finds: 1987 to 1989, 1999 to 2005, and 2006 to 2008. Data:{" "}
                <a href="https://int.housing-observatory.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    International Housing Observatory
                </a>
                , 2026 Q2.
            </figcaption>
        </figure>
    )
}
