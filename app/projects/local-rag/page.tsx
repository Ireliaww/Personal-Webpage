"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink, Shield, Database, Sparkles } from "lucide-react";
import Link from "next/link";

export default function LocalRAGProjectPage() {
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
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-green-500 to-emerald-500">
                        Enterprise Local RAG System
                    </h1>

                    <p className="text-xl text-muted-foreground">
                        Intelligent RAG system with hallucination detection and smart question classification. Upload documents and ask questions naturally—100% data privacy guaranteed.
                    </p>

                    <div className="flex gap-4">
                        <Link
                            href="https://github.com/Ireliaww/Local-RAG"
                            target="_blank"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                        >
                            <Github className="w-5 h-5" />
                            View on GitHub
                        </Link>
                        <Link
                            href="https://huggingface.co/spaces/Ireliaaaaaa/rag-document-qa"
                            target="_blank"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                        >
                            <ExternalLink className="w-5 h-5" />
                            Live Demo
                        </Link>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {["NVIDIA NIMs", "ChromaDB", "Docker", "Privacy-First", "Gradio", "Gemini", "RAG"].map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1.5 text-sm rounded-md bg-green-500/10 border border-green-500/20 text-green-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Content Sections */}
                <div className="space-y-12">
                    {/* Key Innovation */}
                    <Section title="Key Innovation" icon={Sparkles}>
                        <div className="glass-card p-6 rounded-xl border-green-500/20">
                            <p className="text-muted-foreground leading-relaxed">
                                <strong className="text-green-400">Intelligent question classification</strong> ensures casual greetings get natural responses while document queries require actual document support, dramatically reducing hallucination risk. The system automatically distinguishes between casual conversation and document queries.
                            </p>
                        </div>
                    </Section>

                    {/* Core Capabilities */}
                    <Section title="Core Capabilities" icon={Database}>
                        <FeatureGrid>
                            <FeatureCard
                                emoji="🧠"
                                title="Hallucination Detection"
                                description="Automatically distinguishes casual chat from document queries; returns 'not found' instead of hallucinating answers"
                            />
                            <FeatureCard
                                emoji="🔍"
                                title="Intelligent Classification"
                                description="Uses gemini-2.5-flash to classify questions as CASUAL or DOCUMENT_QUERY"
                            />
                            <FeatureCard
                                emoji="💬"
                                title="Conversation Memory"
                                description="Maintains context across multiple turns for coherent multi-turn dialogue"
                            />
                            <FeatureCard
                                emoji="📚"
                                title="Multi-PDF Support"
                                description="Index multiple documents with incremental indexing capability"
                            />
                            <FeatureCard
                                emoji="📊"
                                title="Source Citations"
                                description="Tracks and displays which document and page each answer comes from"
                            />
                            <FeatureCard
                                emoji="🎯"
                                title="Smart Response Strategy"
                                description="Casual questions get natural responses; document queries require actual evidence"
                            />
                        </FeatureGrid>
                    </Section>

                    {/* Privacy & Security */}
                    <Section title="Privacy & Security" icon={Shield}>
                        <ul className="space-y-3 text-muted-foreground">
                            <li className="flex gap-3">
                                <span className="text-green-400">✓</span>
                                <span><strong>100% Local Processing:</strong> All documents stay on your infrastructure</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-green-400">✓</span>
                                <span><strong>No Data Leaks:</strong> NVIDIA NIMs run locally without external API calls</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-green-400">✓</span>
                                <span><strong>Enterprise Ready:</strong> Docker containerization for easy deployment</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-green-400">✓</span>
                                <span><strong>Similarity Threshold:</strong> Only uses documents above 0.6 similarity score</span>
                            </li>
                        </ul>
                    </Section>

                    {/* How It Works */}
                    <Section title="How It Works">
                        <div className="space-y-4">
                            <Step number={1} title="Question Classification">
                                System uses Gemini to classify whether the question is casual chat or requires document lookup
                            </Step>
                            <Step number={2} title="Smart Routing">
                                CASUAL questions → Direct LLM response | DOCUMENT_QUERY → RAG pipeline with vector search
                            </Step>
                            <Step number={3} title="Retrieval & Validation">
                                Searches ChromaDB for relevant chunks, validates similarity scores, and optionally runs hallucination detection
                            </Step>
                            <Step number={4} title="Response Generation">
                                Generates answer with source citations or explicitly states "not found" if no relevant information exists
                            </Step>
                        </div>
                    </Section>

                    {/* Technical Stack */}
                    <Section title="Technical Stack">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <TechItem label="Vector DB" value="ChromaDB" />
                            <TechItem label="Embeddings" value="NVIDIA NIMs" />
                            <TechItem label="LLM" value="Gemini 2.5" />
                            <TechItem label="UI" value="Gradio" />
                            <TechItem label="Container" value="Docker" />
                            <TechItem label="Similarity" value="Cosine" />
                        </div>
                    </Section>

                    {/* Example Scenarios */}
                    <Section title="Example Scenarios">
                        <div className="space-y-4">
                            <ScenarioCard
                                question="Hello!"
                                classification="CASUAL"
                                response="Natural greeting response without querying documents"
                            />
                            <ScenarioCard
                                question="What is the main methodology used?"
                                classification="DOCUMENT_QUERY"
                                response="Retrieves relevant sections and provides answer with citations"
                            />
                            <ScenarioCard
                                question="What is machine learning?"
                                classification="DOCUMENT_QUERY"
                                response="Returns 'not found in documents' if not present, preventing hallucinations"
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
                {Icon && <Icon className="w-6 h-6 text-green-400" />}
                <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
            </div>
            {children}
        </motion.section>
    );
}

function FeatureGrid({ children }: { children: React.ReactNode }) {
    return <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{children}</div>;
}

function FeatureCard({ emoji, title, description }: { emoji: string; title: string; description: string }) {
    return (
        <div className="glass-card p-6 rounded-xl hover:border-green-500/30 transition-colors">
            <div className="text-2xl mb-2">{emoji}</div>
            <h3 className="font-semibold text-lg mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    );
}

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
    return (
        <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-green-400 font-bold">
                {number}
            </div>
            <div className="flex-1">
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground">{children}</p>
            </div>
        </div>
    );
}

function TechItem({ label, value }: { label: string; value: string }) {
    return (
        <div className="glass-card p-4 rounded-lg">
            <div className="text-xs text-muted-foreground mb-1">{label}</div>
            <div className="font-semibold text-green-400">{value}</div>
        </div>
    );
}

function ScenarioCard({ question, classification, response }: { question: string; classification: string; response: string }) {
    return (
        <div className="glass-card p-4 rounded-lg border-l-4 border-green-500/30">
            <div className="text-sm font-mono text-green-400 mb-2">&quot;{question}&quot;</div>
            <div className="text-xs text-muted-foreground mb-2">Classification: <span className="text-green-300">{classification}</span></div>
            <div className="text-sm text-muted-foreground">{response}</div>
        </div>
    );
}
