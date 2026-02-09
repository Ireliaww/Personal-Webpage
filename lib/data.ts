import { Github, Linkedin, Mail, FileText } from "lucide-react";

export const DATA = {
  bio: {
    name: "Chenyu Wang",
    role: "GenAI Engineer | Full-Stack Developer",
    tagline: "Building intelligent agents and scalable systems.",
    summary: "CS Master @ Rice University (GPA 4.0). Ex-Google & NVIDIA (Collab) Intern. Passionate about building self-healing coding agents and secure RAG systems.",
    location: "Houston, TX",
    email: "chenyu.wang@example.com", // Placeholder
    social: [
      {
        name: "GitHub",
        url: "https://github.com/Ireliaww",
        icon: Github,
      },
      {
        name: "LinkedIn",
        url: "https://linkedin.com/in/chenyuwang",
        icon: Linkedin,
      },
      {
        name: "Resume",
        url: "/resume.pdf",
        icon: FileText,
      },
      {
        name: "Email",
        url: "mailto:chenyu.wang@example.com",
        icon: Mail,
      },
    ],
  },
  projects: [
    {
      title: "Autonomous Multi-Mode AI Agent",
      slug: "ai-agent",
      description: "Architected a 'Self-Healing' coding agent that autonomously generates, executes, and debugs code. Reduced hallucinations by 30%.",
      tags: ["Gemini 2.0", "MCP", "Python Async", "LangChain"],
      image: "", // Placeholder
      gradient: "from-blue-500/20 to-purple-500/20",
      link: "https://github.com/Ireliaww/AI-Agent",
    },
    {
      title: "Enterprise Local RAG System",
      slug: "local-rag",
      description: "Built a secure, local RAG system for enterprise document analysis using NVIDIA NIMs, ensuring 100% data privacy.",
      tags: ["NVIDIA NIMs", "ChromaDB", "Docker", "Privacy-First"],
      image: "", // Placeholder
      gradient: "from-green-500/20 to-emerald-500/20",
      link: "https://github.com/Ireliaww/Local-RAG",
    },
    {
      title: "Multimodal GenAI Style Transfer",
      slug: "style-transfer",
      description: "Engineered a text-guided style transfer system. Fine-tuned CLIP on WikiArt achieving 38% better alignment.",
      tags: ["Stable Diffusion", "CLIP", "PyTorch", "Computer Vision"],
      image: "", // Placeholder
      gradient: "from-pink-500/20 to-rose-500/20",
      link: "#",
    },
    {
      title: "Ricebook",
      slug: "ricebook",
      description: "Full-stack social media app with real-time feeds and user authentication.",
      tags: ["MERN Stack", "Redux", "Google OAuth"],
      image: "", // Placeholder
      gradient: "from-indigo-500/20 to-cyan-500/20",
      link: "https://github.com/Ireliaww/Ricebook",
    },
  ],
  skills: {
    languages: ["Python", "Java", "TypeScript", "JavaScript", "Go", "C++", "SQL"],
    ai_ml: [
      "PyTorch",
      "TensorFlow",
      "LangChain",
      "HuggingFace",
      "Gemini API",
      "OpenAI API",
      "RAG Systems",
      "ChromaDB",
      "Vector Databases",
      "CLIP",
      "Stable Diffusion",
    ],
    frameworks: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Redux",
    ],
    infrastructure: [
      "AWS",
      "GCP",
      "Docker",
      "Kubernetes",
      "MongoDB",
      "Redis",
      "PostgreSQL",
      "Vercel",
      "Render",
    ],
    tools: [
      "Git",
      "GitHub Actions",
      "Firebase",
      "Gradio",
      "Postman",
      "VS Code",
    ],
  },
};
