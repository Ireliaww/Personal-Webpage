"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink, Code2, Brain, Zap } from "lucide-react";
import Link from "next/link";

export default function AIAgentProjectPage() {
    return (
        <div className="min-h-screen py-20 px-4">
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <Link href="/#projects" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Projects
                </Link>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6 mb-12"
                >
                    <div className="flex flex-wrap items-center gap-4">
                        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-blue-500 to-purple-500">
                            AI-Agent: Multi-Agent Research & Code Generation System
                        </h1>
                    </div>

                    <p className="text-xl text-muted-foreground">
                        Intelligent Multi-Agent System for Research, Coding, and Academic Paper Reproduction
                    </p>

                    <div className="flex gap-4">
                        <Link
                            href="https://github.com/Ireliaww/AI-Agent"
                            target="_blank"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                        >
                            <Github className="w-5 h-5" />
                            View on GitHub
                        </Link>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {["Gemini 2.0", "MCP", "Python Async", "LangChain", "ChromaDB", "RAG", "Multi-Agent"].map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1.5 text-sm rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Content Sections */}
                <div className="space-y-12">
                    {/* Overview */}
                    <Section title="Overview" icon={Brain}>
                        <p className="text-muted-foreground leading-relaxed">
                            An advanced <strong>multi-agent AI system</strong> powered by specialized agents working together to research, understand, and code. From deep web research to production ML implementations, this system automates the entire workflow from academic paper to running code.
                        </p>
                    </Section>

                    {/* Key Features */}
                    <Section title="Key Features" icon={Zap}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FeatureCard
                                title="Research Agent"
                                description="Deep web search, PDF analysis, and knowledge synthesis with RAG-powered paper understanding"
                            />
                            <FeatureCard
                                title="Coding Agent"
                                description="Production-ready code generation from requirements across PyTorch, TensorFlow, and JAX"
                            />
                            <FeatureCard
                                title="Paper Reproduction"
                                description="End-to-end academic paper implementation with automatic PDF parsing and ChromaDB indexing"
                            />
                            <FeatureCard
                                title="Multi-Agent Orchestration"
                                description="Intelligent Coordinator Agent routes tasks to specialized agents with LLM-based classification"
                            />
                        </div>
                    </Section>

                    {/* Technical Highlights */}
                    <Section title="Technical Highlights" icon={Code2}>
                        <ul className="space-y-3 text-muted-foreground">
                            <li className="flex gap-3">
                                <span className="text-primary">•</span>
                                <span><strong>ChromaDB Integration:</strong> Each paper gets isolated vector collection with 300-500 token intelligent chunking</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-primary">•</span>
                                <span><strong>Dual-Mode Research:</strong> Paper analysis mode with RAG + general research mode with multi-iteration search</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-primary">•</span>
                                <span><strong>Production Code:</strong> Generates complete ML projects with 8-12 files including training loops, evaluation, and documentation</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-primary">•</span>
                                <span><strong>Academic Integration:</strong> arXiv API, Papers with Code, and GitHub search for comprehensive research</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-primary">•</span>
                                <span><strong>Self-Healing:</strong> Automatic error detection and retry logic with 30% reduction in hallucinations</span>
                            </li>
                        </ul>
                    </Section>

                    {/* System Architecture */}
                    <Section title="System Architecture">
                        <div className="glass-card p-6 rounded-xl">
                            <p className="text-muted-foreground mb-4">
                                The system uses a <strong>Coordinator Agent</strong> to intelligently route tasks:
                            </p>
                            <div className="space-y-2 text-sm text-muted-foreground">
                                <p>🔍 <strong>Enhanced Research Agent:</strong> PDF parsing, RAG indexing, deep Q&A analysis</p>
                                <p>💻 <strong>Enhanced Coding Agent:</strong> Model generation, training scripts, project structuring</p>
                                <p>🎯 <strong>Coordinator Agent:</strong> LLM-based task classification and orchestration</p>
                            </div>
                        </div>
                    </Section>

                    {/* Performance Metrics */}
                    <Section title="Performance">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <MetricCard label="Paper Analysis" value="2-3 min" />
                            <MetricCard label="Code Generation" value="1-2 min" />
                            <MetricCard label="Files per Project" value="8-12" />
                            <MetricCard label="Search Accuracy" value=">90%" />
                            <MetricCard label="Test Pass Rate" value=">95%" />
                            <MetricCard label="Frameworks" value="3" />
                        </div>
                    </Section>

                    {/* Use Cases */}
                    <Section title="Real-World Use Cases">
                        <div className="space-y-4">
                            <UseCase
                                title="Research Reproduction"
                                description="PhD students can reproduce CVPR/NeurIPS papers: Paper → Understanding → Code → Training → Results"
                            />
                            <UseCase
                                title="Course Assignments"
                                description="Generate complete assignments with one command (e.g., implement ResNet for deep learning class)"
                            />
                            <UseCase
                                title="Production Implementation"
                                description="Startups can implement latest transformer models with production-ready code"
                            />
                            <UseCase
                                title="Technical Learning"
                                description="Engineers can learn through interactive Q&A on papers + working code examples"
                            />
                        </div>
                    </Section>
                </div>
            </div>
        </div>
    );
}

function Section({ title, icon: Icon, children }: { title: string; icon?: any; children: React.ReactNode }) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
        >
            <div className="flex items-center gap-3">
                {Icon && <Icon className="w-6 h-6 text-primary" />}
                <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
            </div>
            {children}
        </motion.section>
    );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
    return (
        <div className="glass-card p-6 rounded-xl hover:border-primary/30 transition-colors">
            <h3 className="font-semibold text-lg mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    );
}

function MetricCard({ label, value }: { label: string; value: string }) {
    return (
        <div className="glass-card p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-primary mb-1">{value}</div>
            <div className="text-xs text-muted-foreground">{label}</div>
        </div>
    );
}

function UseCase({ title, description }: { title: string; description: string }) {
    return (
        <div className="border-l-2 border-primary/30 pl-4">
            <h3 className="font-semibold mb-1">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    );
}
