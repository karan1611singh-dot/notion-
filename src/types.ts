export interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface WorkflowStage {
  id: number;
  title: string;
  trigger: string;
  action: string;
  agentResponsible: string;
}

export interface GeneratedWorkflow {
  title: string;
  goal: string;
  stages: WorkflowStage[];
  agents: string[];
}

export interface ChatbotSpec {
  displayName: string;
  welcomeMessage: string;
  systemInstructions: string;
  suggestedFaqs: Array<{ q: string; a: string }>;
  recommendedActions: string[];
}

export interface CaseStudy {
  company: string;
  logo: string;
  industry: string;
  metric: string;
  improvement: string;
  quote: string;
  author: string;
  role: string;
  tags: string[];
}
