"use client"

import * as React from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { CopyCommand } from "@/components/CopyCommand"
import { ExuberChart } from "@/components/ExuberChart"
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
                                {"image" in project && project.image && (
                                    <Image {...project.image} alt={project.image.alt} className="mb-6 h-auto w-full rounded-md border" />
                                )}
                                <h2 className="mb-2 text-2xl font-semibold">{project.title}</h2>
                                <p className="mb-6 text-lg leading-relaxed text-muted-foreground">{project.description}</p>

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
                                    <ul className="mb-6 divide-y border-y">
                                        {project.packages.filter((pkg) => pkg.name !== "exuber").map((pkg) => (
                                            <li key={pkg.name} className="flex flex-col gap-x-4 py-3 sm:flex-row sm:items-baseline">
                                                <a href={pkg.url} target="_blank" rel="noopener noreferrer" className="w-24 shrink-0 font-semibold text-primary hover:underline">
                                                    {pkg.name}
                                                </a>
                                                <span className="text-muted-foreground">{pkg.description}</span>
                                            </li>
                                        ))}
                                    </ul>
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
