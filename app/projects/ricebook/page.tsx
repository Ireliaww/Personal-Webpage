"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink, Users, MessageSquare, Heart } from "lucide-react";
import Link from "next/link";

export default function RicebookProjectPage() {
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
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-indigo-500 to-cyan-500">
                        Ricebook
                    </h1>

                    <p className="text-xl text-muted-foreground">
                        A full-stack social media application built with the MERN stack. Share posts, follow users, comment on content, and manage your profile with Google OAuth authentication.
                    </p>

                    <div className="flex gap-4">
                        <Link
                            href="https://github.com/Ireliaww/Ricebook"
                            target="_blank"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                        >
                            <Github className="w-5 h-5" />
                            View on GitHub
                        </Link>
                        <Link
                            href="https://ricebook-frontend.vercel.app"
                            target="_blank"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                        >
                            <ExternalLink className="w-5 h-5" />
                            Live Demo
                        </Link>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {["MongoDB", "Express.js", "React", "Node.js", "Redux", "Google OAuth", "Firebase"].map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1.5 text-sm rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Content Sections */}
                <div className="space-y-12">
                    {/* Overview */}
                    <Section title="Overview" icon={Users}>
                        <p className="text-muted-foreground leading-relaxed">
                            Ricebook is a modern social media platform where users can share their thoughts, connect with others, and engage with content. Built from scratch with the MERN stack, it demonstrates full-stack development best practices including RESTful API design, state management with Redux, and secure authentication.
                        </p>
                    </Section>

                    {/* Features */}
                    <Section title="Features" icon={Heart}>
                        <FeatureGrid>
                            <FeatureCard
                                emoji="🔐"
                                title="User Authentication"
                                description="Register and login with email/password or Google OAuth via Firebase for secure access"
                            />
                            <FeatureCard
                                emoji="👤"
                                title="Profile Management"
                                description="Customize profile with avatar, headline, and contact information that updates in real-time"
                            />
                            <FeatureCard
                                emoji="📝"
                                title="Post Creation"
                                description="Share text and image posts with your followers, with instant updates to the feed"
                            />
                            <FeatureCard
                                emoji="💬"
                                title="Social Interactions"
                                description="Follow/unfollow users, comment on posts, and build your social network"
                            />
                            <FeatureCard
                                emoji="🌓"
                                title="Dark Mode"
                                description="Toggle between light and dark themes for comfortable viewing at any time"
                            />
                            <FeatureCard
                                emoji="🔍"
                                title="Search & Filter"
                                description="Filter posts by keywords to find exactly what you're looking for"
                            />
                        </FeatureGrid>
                    </Section>

                    {/* Tech Stack */}
                    <Section title="Tech Stack">
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-lg mb-3 text-indigo-400">Frontend</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    <TechBadge>React</TechBadge>
                                    <TechBadge>Redux</TechBadge>
                                    <TechBadge>React Router</TechBadge>
                                    <TechBadge>Axios</TechBadge>
                                    <TechBadge>Firebase Auth</TechBadge>
                                    <TechBadge>CSS3</TechBadge>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-3 text-indigo-400">Backend</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    <TechBadge>Node.js</TechBadge>
                                    <TechBadge>Express.js</TechBadge>
                                    <TechBadge>MongoDB</TechBadge>
                                    <TechBadge>Mongoose</TechBadge>
                                    <TechBadge>JWT</TechBadge>
                                    <TechBadge>Cloudinary</TechBadge>
                                </div>
                            </div>
                        </div>
                    </Section>

                    {/* API Endpoints */}
                    <Section title="API Design" icon={MessageSquare}>
                        <div className="space-y-3">
                            <APIEndpoint method="POST" path="/auth/register" description="User registration" />
                            <APIEndpoint method="POST" path="/auth/login" description="User login with JWT" />
                            <APIEndpoint method="GET" path="/articles" description="Fetch all posts" />
                            <APIEndpoint method="POST" path="/article" description="Create new post" />
                            <APIEndpoint method="PUT" path="/articles/:id" description="Update post with comments" />
                            <APIEndpoint method="GET" path="/profile/:user" description="Get user profile" />
                            <APIEndpoint method="PUT" path="/following/:user" description="Follow/unfollow user" />
                        </div>
                    </Section>

                    {/* Project Structure */}
                    <Section title="Project Architecture">
                        <div className="glass-card p-6 rounded-xl font-mono text-sm">
                            <div className="space-y-1 text-muted-foreground">
                                <div>ricebook/</div>
                                <div>├── frontend/</div>
                                <div>│   ├── src/</div>
                                <div>│   │   ├── components/    # React components</div>
                                <div>│   │   ├── actions/       # Redux actions</div>
                                <div>│   │   ├── reducers/      # Redux reducers</div>
                                <div>│   │   └── store.js       # Redux store</div>
                                <div>│   └── public/</div>
                                <div>└── backend/</div>
                                <div>    ├── models/           # MongoDB schemas</div>
                                <div>    ├── routes/           # Express routes</div>
                                <div>    ├── middleware/       # Auth middleware</div>
                                <div>    └── server.js         # Entry point</div>
                            </div>
                        </div>
                    </Section>

                    {/* Deployment */}
                    <Section title="Deployment">
                        <div className="grid md:grid-cols-2 gap-4">
                            <DeploymentCard
                                platform="Vercel"
                                component="Frontend"
                                url="ricebook-frontend.vercel.app"
                            />
                            <DeploymentCard
                                platform="Render"
                                component="Backend API"
                                url="ricebook.onrender.com"
                            />
                        </div>
                    </Section>

                    {/* Key Learnings */}
                    <Section title="Key Learnings">
                        <ul className="space-y-3 text-muted-foreground">
                            <li className="flex gap-3">
                                <span className="text-indigo-400">•</span>
                                <span><strong>State Management:</strong> Implementing Redux for predictable state updates across the application</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-indigo-400">•</span>
                                <span><strong>Authentication:</strong> Integrating Google OAuth with Firebase and JWT for secure sessions</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-indigo-400">•</span>
                                <span><strong>RESTful APIs:</strong> Designing clean, resource-based API endpoints</span>
                            </li>
                            <li className="flex gap-3">
                                <span className="text-indigo-400">•</span>
                                <span><strong>Full-Stack Integration:</strong> Connecting React frontend with Node.js backend seamlessly</span>
                            </li>
                        </ul>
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
                {Icon && <Icon className="w-6 h-6 text-indigo-400" />}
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
        <div className="glass-card p-6 rounded-xl hover:border-indigo-500/30 transition-colors">
            <div className="text-2xl mb-2">{emoji}</div>
            <h3 className="font-semibold text-lg mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
    );
}

function TechBadge({ children }: { children: React.ReactNode }) {
    return (
        <div className="glass-card px-3 py-2 rounded-lg text-sm text-center">
            {children}
        </div>
    );
}

function APIEndpoint({ method, path, description }: { method: string; path: string; description: string }) {
    const methodColors = {
        GET: "text-blue-400 bg-blue-500/10",
        POST: "text-green-400 bg-green-500/10",
        PUT: "text-yellow-400 bg-yellow-500/10",
        DELETE: "text-red-400 bg-red-500/10",
    };

    return (
        <div className="flex items-center gap-4 glass-card p-4 rounded-lg">
            <span className={`px-3 py-1 rounded text-xs font-semibold ${methodColors[method as keyof typeof methodColors]}`}>
                {method}
            </span>
            <code className="flex-1 text-sm font-mono text-indigo-300">{path}</code>
            <span className="text-sm text-muted-foreground">{description}</span>
        </div>
    );
}

function DeploymentCard({ platform, component, url }: { platform: string; component: string; url: string }) {
    return (
        <div className="glass-card p-4 rounded-xl">
            <div className="text-sm text-muted-foreground mb-1">{component}</div>
            <div className="font-semibold text-indigo-400 mb-2">{platform}</div>
            <a href={`https://${url}`} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                {url} →
            </a>
        </div>
    );
}
