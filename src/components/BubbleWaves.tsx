"use client"

import * as React from "react"
import data from "@/data/world-bubbles.json"

const { start, tested, quarters } = data
const last = quarters.length - 1
const MAX = 20
const x = (i: number) => (i / quarters.length) * 100
const y = (count: number) => 100 - (count / MAX) * 100
const xOfYear = (year: number) => x((year - start) * 4)
const area = `M0,100 ${quarters.map((names, i) => `L${x(i).toFixed(2)},${y(names.length)} L${x(i + 1).toFixed(2)},${y(names.length)}`).join(" ")} L100,100 Z`
const peaks = [
    { year: 2006, count: 17 },
    { year: 2021.5, count: 16 },
]

/** How many countries the Housing Observatory finds in a house price bubble, quarter by quarter. */
export function BubbleWaves() {
    const [selected, setSelected] = React.useState(last)
    const names = quarters[selected]

    const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        const box = e.currentTarget.getBoundingClientRect()
        const i = Math.floor(((e.clientX - box.left) / box.width) * quarters.length)
        setSelected(Math.min(last, Math.max(0, i)))
    }

    return (
        <figure className="mb-6">
            <p className="font-semibold">Housing bubbles hit many countries at once</p>
            <p className="mb-6 text-sm text-muted-foreground">Countries in a house price bubble, out of {tested} tested</p>
            <div
                className="relative h-48 touch-pan-y sm:h-56"
                onPointerMove={onPointerMove}
                onPointerDown={onPointerMove}
                onPointerLeave={() => setSelected(last)}
            >
                <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                    role="img"
                    aria-label={`Chart of the number of countries in a house price bubble from 1982 to 2026, out of ${tested}. It peaks at 17 in the mid-2000s and at 16 in 2021, and stands at ${quarters[last].length} in 2026.`}
                >
                    {[0, 10, 20].map((tick) => (
                        <line key={tick} x1="0" x2="100" y1={y(tick)} y2={y(tick)} className="stroke-border" vectorEffect="non-scaling-stroke" />
                    ))}
                    <path d={area} className="fill-primary" />
                </svg>
                {[10, 20].map((tick) => (
                    <span key={tick} aria-hidden className="absolute left-0 -translate-y-full text-xs tabular-nums text-muted-foreground" style={{ top: `${y(tick)}%` }}>
                        {tick}
                    </span>
                ))}
                {peaks.map(({ year, count }) => (
                    <span key={year} aria-hidden className="absolute -translate-x-1/2 -translate-y-full whitespace-nowrap pb-1 text-xs font-medium" style={{ left: `${xOfYear(year)}%`, top: `${y(count)}%` }}>
                        {count}
                    </span>
                ))}
                {selected !== last && (
                    <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-muted-foreground" style={{ left: `${x(selected + 0.5)}%` }} />
                )}
            </div>
            <div aria-hidden className="relative mt-1 h-5 text-xs tabular-nums text-muted-foreground">
                {[1990, 2000, 2010, 2020].map((year) => (
                    <span key={year} className="absolute -translate-x-1/2" style={{ left: `${xOfYear(year)}%` }}>{year}</span>
                ))}
            </div>
            <figcaption className="mt-2 min-h-10 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                    {start + Math.floor(selected / 4)} Q{(selected % 4) + 1}: {names.length} of {tested}.
                </span>{" "}
                {names.join(", ")}
            </figcaption>
        </figure>
    )
}
