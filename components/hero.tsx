"use client";

import { motion } from "framer-motion";
import { ArrowDown, FileText } from "lucide-react";
import Link from "next/link";
import { DATA } from "@/lib/data";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden px-4">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse-slow" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] animate-pulse-slow delay-1000" />
            </div>

            <div className="z-10 text-center max-w-4xl space-y-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-secondary/50 border border-primary/20 text-primary text-sm font-mono mb-4 glass">
                        Available for Hire
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-white to-white/60 pb-2">
                        Hi, I'm {DATA.bio.name}.
                    </h1>
                </motion.div>

                <motion.h2
                    className="text-2xl md:text-3xl text-muted-foreground font-light"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    {DATA.bio.role}
                </motion.h2>

                <motion.p
                    className="text-lg text-muted-foreground/80 max-w-2xl mx-auto"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                >
                    {DATA.bio.tagline}
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                >
                    <Link
                        href="#projects"
                        className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-primary px-8 font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                    >
                        <span className="mr-2">View Projects</span>
                        <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
                    </Link>

                    <Link
                        href={DATA.bio.social.find(s => s.name === "Resume")?.url || "#"}
                        target="_blank"
                        className="group inline-flex h-12 items-center justify-center rounded-md border border-input bg-background/50 px-8 font-medium text-foreground shadow-xs transition-colors hover:bg-accent/10 hover:text-accent hover:border-accent/50 glass"
                    >
                        <FileText className="mr-2 w-4 h-4" />
                        <span>Resume</span>
                    </Link>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <ArrowDown className="w-6 h-6 opacity-50" />
            </motion.div>
        </section>
    );
}
