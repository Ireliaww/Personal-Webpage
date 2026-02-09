"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Download, ExternalLink, FileText, Briefcase, GraduationCap } from "lucide-react";
import Link from "next/link";
import { DATA } from "@/lib/data";

export default function ResumePage() {
    return (
        <div className="min-h-screen py-20 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <Link href="/#" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                </Link>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6 mb-12"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                            <FileText className="w-12 h-12" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold">Resume</h1>
                            <p className="text-muted-foreground mt-2">{DATA.bio.name} - {DATA.bio.role}</p>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <a
                            href="/resume.pdf"
                            download
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                        >
                            <Download className="w-5 h-5" />
                            Download PDF
                        </a>
                        <a
                            href="/resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                        >
                            <ExternalLink className="w-5 h-5" />
                            Open in New Tab
                        </a>
                    </div>
                </motion.div>

                {/* Quick Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="grid md:grid-cols-2 gap-6 mb-12"
                >
                    <div className="glass-card p-6 rounded-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <GraduationCap className="w-6 h-6 text-primary" />
                            <h2 className="text-xl font-semibold">Education</h2>
                        </div>
                        <div className="space-y-2">
                            <p className="font-semibold">Master of Computer Science</p>
                            <p className="text-sm text-muted-foreground">Rice University</p>
                            <p className="text-sm text-primary">GPA: 4.0/4.0</p>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <Briefcase className="w-6 h-6 text-primary" />
                            <h2 className="text-xl font-semibold">Experience</h2>
                        </div>
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <p>• Google - GenAI Engineer Intern</p>
                            <p>• NVIDIA (Collab) - AI Infrastructure</p>
                            <p>• iSoftStone - RAG Systems Analysis</p>
                        </div>
                    </div>
                </motion.div>

                {/* PDF Viewer */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card p-4 rounded-xl"
                >
                    <div className="aspect-[8.5/11] w-full bg-secondary/20 rounded-lg overflow-hidden">
                        <iframe
                            src="/resume.pdf"
                            className="w-full h-full"
                            title="Resume Preview"
                        />
                    </div>
                    <p className="text-center text-sm text-muted-foreground mt-4">
                        Can't see the resume? <a href="/resume.pdf" download className="text-primary hover:underline">Download PDF</a>
                    </p>
                </motion.div>

                {/* Contact CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-12 text-center glass-card p-8 rounded-xl"
                >
                    <h2 className="text-2xl font-bold mb-4">Interested in working together?</h2>
                    <p className="text-muted-foreground mb-6">
                        I'm currently open to SDE and GenAI Engineering opportunities.
                    </p>
                    <div className="flex justify-center gap-4">
                        <a
                            href={`mailto:${DATA.bio.email}`}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                        >
                            Get in Touch
                        </a>
                        <Link
                            href="/#projects"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                        >
                            View My Work
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
