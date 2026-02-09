import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { message } = await req.json();

        // Simple keyword matching for now
        let responseText = "I'm Chenyu's AI assistant. Feel free to ask about his projects, skills, or experience!";
        const lowerMessage = message.toLowerCase();

        if (lowerMessage.includes("project") || lowerMessage.includes("agent") || lowerMessage.includes("rag")) {
            responseText = "Chenyu has worked on several impressive projects:\n\n1. **Autonomous AI Agent** - A self-healing coding agent using Gemini 2.0 and LangChain\n2. **Enterprise Local RAG System** - Privacy-first RAG using NVIDIA NIMs and ChromaDB\n3. **Multimodal Style Transfer** - Text-guided style transfer with CLIP\n4. **Ricebook** - Full-stack social media app with MERN stack\n\nCheck them out in the Projects section above!";
        } else if (lowerMessage.includes("skill") || lowerMessage.includes("stack") || lowerMessage.includes("technology") || lowerMessage.includes("tech")) {
            responseText = "Chenyu's skill set includes:\n\n**Languages**: Python, Java, TypeScript, Go, C++\n**AI/ML**: PyTorch, LangChain, HuggingFace, Gemini/OpenAI APIs\n**Infrastructure**: AWS, GCP, Docker, Kubernetes, Redis, MongoDB";
        } else if (lowerMessage.includes("contact") || lowerMessage.includes("email") || lowerMessage.includes("hire") || lowerMessage.includes("reach")) {
            responseText = "You can reach Chenyu at **chenyu.wang@example.com** or connect with him on [LinkedIn](https://linkedin.com/in/chenyuwang)!";
        } else if (lowerMessage.includes("education") || lowerMessage.includes("rice") || lowerMessage.includes("university") || lowerMessage.includes("school")) {
            responseText = "Chenyu holds a **Master's in Computer Science from Rice University** with a perfect **4.0 GPA**. He's passionate about GenAI and Full-Stack development!";
        } else if (lowerMessage.includes("experience") || lowerMessage.includes("work") || lowerMessage.includes("google") || lowerMessage.includes("nvidia")) {
            responseText = "Chenyu has impressive experience:\n\n- **Google**: GenAI Engineer Intern, optimized RAG systems with 12x performance improvement\n- **NVIDIA (Collab)**: Worked on cutting-edge AI infrastructure\n- **iSoftStone**: Analyzed and improved RAG systems";
        } else if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
            responseText = "Hi! 👋 I'm Chenyu's AI assistant. I can tell you about his projects, skills, education, and experience. What would you like to know?";
        }

        // Simulate network delay for realism
        await new Promise(resolve => setTimeout(resolve, 800));

        return NextResponse.json({ response: responseText });
    } catch (error: any) {
        console.error('Error processing chat:', error);
        return NextResponse.json({
            response: "Sorry, something went wrong. Please try again."
        });
    }
}
