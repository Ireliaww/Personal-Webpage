"use client";

import { motion } from "framer-motion";
import { DATA } from "@/lib/data";
import { Code2, Cpu, Database, Box, Wrench } from "lucide-react";

const icons = {
    languages: Code2,
    ai_ml: Cpu,
    frameworks: Box,
    infrastructure: Database,
    tools: Wrench,
};

export function Skills() {
    return (
        <section id="skills" className="py-20 px-4 bg-secondary/20">
            <div className="max-w-6xl mx-auto space-y-12">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-center mb-12"
                >
                    Technical Arsenal
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Object.entries(DATA.skills).map(([category, skills], index) => {
                        // @ts-ignore - Dynamic key access
                        const Icon = icons[category] || Code2;
                        const title = category.replace("_", " & ").toUpperCase();

                        return (
                            <motion.div
                                key={category}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="glass-card p-6 rounded-2xl hover:bg-white/5 transition-colors"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-semibold tracking-wide">{title}</h3>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="px-3 py-1.5 text-sm rounded-md bg-background/50 border border-white/5 hover:border-primary/30 transition-colors"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
