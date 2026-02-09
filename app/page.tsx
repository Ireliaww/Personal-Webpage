import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { ChatWidget } from "@/components/chat-widget";

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent">
      <div className="fixed inset-0 z-[-1] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0a0a] to-black" />

      <Hero />
      <About />
      <Projects />
      <Skills />

      <footer className="py-8 text-center text-muted-foreground text-sm border-t border-white/5 bg-black/20 backdrop-blur-md">
        <p>&copy; {new Date().getFullYear()} Chenyu Wang. Built with Next.js & GenAI.</p>
      </footer>

      <ChatWidget />
    </main>
  );
}
