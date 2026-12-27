"use client"

import * as React from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { CopyCommand } from "@/components/CopyCommand"
import { ExuberChart } from "@/components/ExuberChart"
import { BubbleWaves } from "@/components/BubbleWaves"
import data from "../../data/data.json"

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
        },
    },
}

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
}

export default function Projects() {
    return (
        <div className="relative pt-20 pb-20">
            {/* Hero Section */}
            <section className="py-12 bg-gradient-to-b from-background to-background/80">
                <div className="container mx-auto max-w-4xl px-4">
                    <motion.h1 
                        className="mb-4 text-4xl font-bold text-center sm:text-5xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        Projects
                    </motion.h1>
                    <motion.p 
                        className="text-lg text-muted-foreground text-center max-w-2xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        A collection of my notable projects, including research platforms and open-source software contributions.
                    </motion.p>
                </div>
            </section>

            {/* Projects Section */}
            <section className="py-12">
                <div className="container mx-auto max-w-4xl px-4">
                    <motion.div
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="space-y-12"
                    >
                        {data.projects.map((project, index) => (
                            <motion.div
                                key={index}
                                variants={item}
                                className="rounded-lg border bg-card p-5 shadow-sm sm:p-8"
                            >
                                <h2 className="mb-2 text-2xl font-semibold">{project.title}</h2>
                                <p className="mb-6 text-lg leading-relaxed text-muted-foreground">{project.description}</p>

                                {project.title === "Housing Observatory" && <BubbleWaves />}
                                {project.title === "exuber" && <ExuberChart />}

                                {project.highlights && (
                                    <ul className="mb-6 list-disc space-y-2 pl-5 marker:text-primary">
                                        {project.highlights.map((highlight) => (
                                            <li key={highlight}>{highlight}</li>
                                        ))}
                                    </ul>
                                )}

                                {"install" in project && project.install && <CopyCommand command={project.install} />}

                                {project.packages && (
                                    <div className="mb-6">
                                        <ul className="divide-y border-y">
                                            {project.packages.filter((pkg) => pkg.name !== "exuber").map((pkg) => {
                                                return (
                                                    <li key={pkg.name} className="flex items-start gap-3 py-3 sm:items-center sm:gap-4">
                                                        {pkg.logo && <Image src={pkg.logo} alt="" width={240} height={277} unoptimized className="h-11 w-9 shrink-0 sm:h-14 sm:w-12 object-contain" />}
                                                        <div className="min-w-0 flex-1">
                                                            <div className="flex items-baseline justify-between gap-2">
                                                                <a href={pkg.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                                                                    {pkg.name}
                                                                </a>
                                                                <span className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">
                                                                    <span className="text-sm font-medium text-foreground">{pkg.downloads}</span> downloads
                                                                </span>
                                                            </div>
                                                            <p className="text-sm text-muted-foreground">{pkg.summary}</p>
                                                        </div>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                        <p className="mt-2 text-xs text-muted-foreground">Total downloads from the Posit CRAN mirror, December 2026.</p>
                                    </div>
                                )}

                                <div className="mb-6 flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <span key={tech} className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">{tech}</span>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-x-6 gap-y-2">
                                    {project.links.map((link) => (
                                        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-primary hover:underline">
                                            {link.label}
                                            <ExternalLink aria-hidden className="h-4 w-4" />
                                        </a>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
