"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { DATA } from "@/lib/data";

export function Projects() {
    return (
        <section id="projects" className="py-20 px-4">
            <div className="max-w-6xl mx-auto space-y-12">
                <motion.h2
                    className="text-3xl md:text-5xl font-bold text-center mb-16 bg-clip-text text-transparent bg-linear-to-r from-primary to-accent"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Featured Projects
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {DATA.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 hover:border-primary/50 transition-colors duration-300"
                        >
                            {/* Clickable card area - links to detail page */}
                            {project.slug ? (
                                <Link href={`/projects/${project.slug}`} className="block">
                                    <div
                                        className={`relative h-48 w-full overflow-hidden bg-linear-to-br ${project.gradient} transition-transform duration-500 group-hover:scale-105`}
                                    >
                                        {/* Visual Placeholder */}
                                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/70">
                                            <span className="text-sm font-semibold tracking-wider uppercase backdrop-blur-sm px-3 py-1 rounded-full border border-white/10 bg-black/20">
                                                View Details
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-6 space-y-4">
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                                                {project.title}
                                            </h3>
                                        </div>

                                        <p className="text-muted-foreground text-sm line-clamp-3">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 pt-2">
                                            {project.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-1 text-xs rounded-md bg-secondary/50 border border-white/5 text-secondary-foreground"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            ) : (
                                /* Projects without detail pages */
                                <div>
                                    <div
                                        className={`relative h-48 w-full overflow-hidden bg-linear-to-br ${project.gradient} transition-transform duration-500 group-hover:scale-105`}
                                    >
                                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/70">
                                            <span className="text-sm font-semibold tracking-wider uppercase backdrop-blur-sm px-3 py-1 rounded-full border border-white/10 bg-black/20">
                                                Coming Soon
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-6 space-y-4">
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                                                {project.title}
                                            </h3>
                                        </div>

                                        <p className="text-muted-foreground text-sm line-clamp-3">
                                            {project.description}
                                        </p>

                                        <div className="flex flex-wrap gap-2 pt-2">
                                            {project.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="px-2 py-1 text-xs rounded-md bg-secondary/50 border border-white/5 text-secondary-foreground"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* External links - positioned absolutely on top */}
                            {project.link && project.link !== "#" && (
                                <div className="absolute top-4 right-4 flex gap-2 z-10">
                                    <Link
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={(e) => e.stopPropagation()}
                                        className="p-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm transition-colors"
                                    >
                                        <Github className="w-4 h-4" />
                                    </Link>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
