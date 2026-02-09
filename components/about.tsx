"use client";

import { motion } from "framer-motion";
import { DATA } from "@/lib/data";

export function About() {
    return (
        <section id="about" className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="space-y-8"
                >
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center mb-12">
                        About Me
                    </h2>

                    <div className="glass-card p-8 rounded-2xl">
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {DATA.bio.summary}
                        </p>
                        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <h3 className="text-xl font-semibold text-foreground">Education</h3>
                                <p className="text-muted-foreground">Master of Computer Science (GPA 4.0)</p>
                                <p className="text-sm text-primary">Rice University</p>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-xl font-semibold text-foreground">Experience</h3>
                                <p className="text-muted-foreground">Google & NVIDIA (Collab)</p>
                                <p className="text-sm text-primary">GenAI Engineer Intern</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
