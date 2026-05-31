import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client Lazily/Safely
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in the environment. Please add it in the Secrets panel under Settings > Secrets.");
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// Check api availability
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY,
    time: new Date().toISOString()
  });
});

// Interactive Demo Tool 1: AI Talk/Chat Support Assistant
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    const ai = getGeminiClient();

    // Map frontend messages into Gemini API contents structure
    const contents = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: `You are the NotionVTech Enterprise AI Support & Operations Specialist.
You represent notion venture sdn bhd ("NotionVTech"), a leader in premium AI workflow automations, custom cognitive department agents, and intelligent chatbots.
Your personality is professional, highly modern, fast, knowledgeable, and extremely cooperative.
Assist users with their enterprise automation queries, detail structural layouts, propose flowcharts, or generate smart solutions for their problems. Respond using markdown format with clean spacing and professional terminology. Keep answers actionable.`,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Interactive Demo Tool 2: Enterprise Code/Content Generator
app.post("/api/gemini/generate-content", async (req, res) => {
  try {
    const { prompt, contentType } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    const ai = getGeminiClient();

    const contentTypePrompts: Record<string, string> = {
      marketing: "Generate a premium enterprise SaaS marketing copy suite. Include a catchy headline, localized value statement, exact feature bullets, and brief CTA email script.",
      seo: "Write a complete Search Engine Optimized (SEO) business article draft detailing state-of-the-art AI agent automation with subheadings, primary keywords, meta description, and outline.",
      email: "Create a sales-focused marketing automation drip email campaign designed to attract executive tier buyers. Write two elegant email steps with a high-conversion call to action.",
      social: "Produce a set of 4 engaging social media promotional posts (LinkedIn, Twitter/X, Thread status post) about the launch of localized AI workflow triggers."
    };

    const targetActionPrompt = contentTypePrompts[contentType] || contentTypePrompts.marketing;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Subject Prompt: ${prompt}
Action Instruction: ${targetActionPrompt}
Format: Present your response in clean markdown with clear structure, lists, and visual boxes where relevant. Keep the style aligned with high-end, elegant SaaS documentation.`,
      config: {
        temperature: 0.8,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Content Generation Error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Interactive Demo Tool 3: Advanced Visual AI Workflow Builder
app.post("/api/gemini/create-workflow", async (req, res) => {
  try {
    const { industry, desc } = req.body;
    if (!industry || !desc) {
      return res.status(400).json({ error: "Both industry and description are required." });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Design a high-fidelity business automation workflow for the ${industry} industry.
Problem Description: ${desc}

We need a structured response including:
1. Workflow Title
2. Primary Business Impact Goal
3. Ordered steps of the execution pipeline (Step names, AI decision triggers, and actions)
4. List of NotionVTech AI Agents integrated to execute this.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["title", "goal", "stages", "agents"],
          properties: {
            title: { type: Type.STRING },
            goal: { type: Type.STRING },
            stages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["id", "title", "trigger", "action", "agentResponsible"],
                properties: {
                  id: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  trigger: { type: Type.STRING, description: "Condition or user action that triggers this step." },
                  action: { type: Type.STRING, description: "What the AI system executes." },
                  agentResponsible: { type: Type.STRING, description: "Name of the cognitive AI agent executing this step." }
                }
              }
            },
            agents: {
              type: Type.ARRAY,
              description: "Integrated cognitive agents with roles",
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const parsedWorkflow = JSON.parse(response.text || "{}");
    res.json({ workflow: parsedWorkflow });
  } catch (error: any) {
    console.error("Gemini Workflow Creation Error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Interactive Demo Tool 4: AI Chatbot Builder Generator
app.post("/api/gemini/create-chatbot", async (req, res) => {
  try {
    const { botName, targetAudience, channels } = req.body;
    if (!botName) {
      return res.status(400).json({ error: "Bot Name is required." });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Generate custom specifications and deployment guidelines for an enterprise chatbot:
      Bot Name: ${botName}
      Target Audience: ${targetAudience || "General Enterprise Clientele"}
      Multi-Channels: ${channels ? channels.join(", ") : "Web Overlay"}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["displayName", "welcomeMessage", "systemInstructions", "suggestedFaqs", "recommendedActions"],
          properties: {
            displayName: { type: Type.STRING },
            welcomeMessage: { type: Type.STRING, description: "Highly engaging first hello message in luxury enterprise tone." },
            systemInstructions: { type: Type.STRING, description: "Operational prompt template for this specific persona." },
            suggestedFaqs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                required: ["q", "a"],
                properties: {
                  q: { type: Type.STRING, description: "Common user question" },
                  a: { type: Type.STRING, description: "AI engineered professional answers" }
                }
              }
            },
            recommendedActions: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    const parsedChatbot = JSON.parse(response.text || "{}");
    res.json({ chatbot: parsedChatbot });
  } catch (error: any) {
    console.error("Gemini Chatbot Creation Error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Interactive Demo Tool 5: AI Quotation System
app.post("/api/gemini/generate-quotation", async (req, res) => {
  try {
    const { fileName, fileType, fileContent, segment, quantity } = req.body;
    if (!fileName) {
      return res.status(400).json({ error: "File specification name is required." });
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Calculate a high-precision manufacturing quotation with the following parameters:
      File Attached: ${fileName} (Type: ${fileType})
      Attached Text/CAD Spec Meta: ${fileContent || "Custom high-volume specification plate"}
      Business Segment Focus: ${segment || "Precision Metal Parts"}
      Target Monthly Volume Quantity: ${quantity || 500000} units
      
      Suggest appropriate metals or alloys (like high-grade aerospace Aluminum, premium carbon damping alloy, stainless steel 316L, or copper terminals). Estimate unit molding pricing, setup costs, lead times, critical tolerances, and digital quality metrics.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "quotationNumber",
            "materialRecommendation",
            "estimatedUnitCost",
            "setupFee",
            "totalCostEstimate",
            "leadTimeWeeks",
            "technicalConsiderations",
            "toleranceQualityPromise"
          ],
          properties: {
            quotationNumber: { type: Type.STRING, description: "Quotation number starting with NVQ-2026- followed by 4 random digits" },
            materialRecommendation: { type: Type.STRING, description: "Highly technical metal alloy recommendation" },
            estimatedUnitCost: { type: Type.NUMBER, description: "Estimated cost per unit in dollars, e.g., 1.45" },
            setupFee: { type: Type.NUMBER, description: "Tooling and setup fee in dollars, e.g., 2500" },
            totalCostEstimate: { type: Type.NUMBER, description: "Total calculated cost (estimated unit cost * quantity + setupFee)" },
            leadTimeWeeks: { type: Type.INTEGER, description: "Estimated manufacturing cycle in weeks" },
            technicalConsiderations: { type: Type.STRING, description: "Brief metallurgical and tooling requirements summary" },
            toleranceQualityPromise: { type: Type.STRING, description: "Fidelity inspection parameters, e.g., Class 100 particle-cleanliness or under 1.5 micron parallelism" }
          }
        }
      }
    });

    const parsedQuotation = JSON.parse(response.text || "{}");
    res.json({ quotation: parsedQuotation });
  } catch (error: any) {
    console.error("Gemini Quotation Error:", error);
    res.status(500).json({ error: error.message || "Quotation generator error" });
  }
});

// Interactive Demo Tool 6: AI Financial and Governance Inspector
app.post("/api/gemini/financial-assistant", async (req, res) => {
  try {
    const { query, history } = req.body;
    if (!query) {
      return res.status(400).json({ error: "Search query is required." });
    }

    const ai = getGeminiClient();

    const previousMessages = (history || []).map((msg: any) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...previousMessages,
        { role: "user", parts: [{ text: query }] }
      ],
      config: {
        systemInstruction: `You are the Senior Investor Relations & Corporate Governance AI Assistant for Notion VTec Berhad.
Your task is to provide ethical, precise, highly informative answers about our corporate structure, milestones, financial capacity, key leaders, and governance.

Your knowledge framework:
- Managing Director & CEO: William Choo Wing Hong (Co-founder, 25yr CNC precision history, Federal Institute of Tech Kuala Lumpur).
- Executive Chairman: Thoo Chow Fah (Co-founder, strategy, Imperial College London M.Sc.).
- Additional Board Directors: Lee Tian Yoke (Marketing), John Choo Wing Onn (Operations), Choo Wing Yew (Finance).
- Listed on Bursa Malaysia. High-volume precision engineering across Digital Storage (HDD), Automotive Systems (EV terminals, stability control valving shafts), and EMS accessories.
- Key Corporate Governance Policies: Board Charter, Code of Conduct, Whistle Blower Policy, Nomination Committee, Code of Ethics, Remuneration Committee, Audit & Risk Management Committee, Corporate Disclosure, Directors' Remuneration, Anti-Bribery, Directors Fit & Proper, External Auditors Assessment, Conflict of Interest.

Respond using a sophisticated, executive corporate voice. Maintain clean markdown lists, clear tables, and structured summaries. Avoid generic phrases; provide precise definitions of the respective governance policies or historical milestones when requested.`,
        temperature: 0.3
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Financial Assistant Error:", error);
    res.status(500).json({ error: error.message || "Financial query inspector failure" });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`NotionVTech Enterprise Server running on http://localhost:${PORT}`);
  });
}

startServer();
