import {
  FileCode2,
  Server,
  Route,
  Terminal,
  Workflow,
  Tickets,
} from 'lucide-react';
export const skillGroups = [
  {
    title: 'LLM applications',
    skills: [
      { name: 'Anthropic Claude', icon: '/skills/anthropic.svg' },
      { name: 'Google Gemini', icon: '/skills/googlegemini.svg' },
      { name: 'LangChain', icon: '/skills/langchain.svg' },
      { name: 'Hugging Face', icon: '/skills/huggingface.svg' },
    ],
  },
  {
    title: 'Programming',
    skills: [
      { name: 'Python', icon: '/skills/python.svg' },
      { name: 'JavaScript', icon: '/skills/javascript.svg' },
      { name: 'TypeScript', symbol: FileCode2 },
    ],
  },
  {
    title: 'Backend & tools',
    skills: [
      { name: 'Node.js', symbol: Server },
      { name: 'Express', symbol: Route },
      { name: 'Streamlit', icon: '/skills/streamlit.svg' },
      { name: 'Flask', icon: '/skills/flask.svg' },
      { name: '.NET', icon: '/skills/dotnet.svg' },
    ],
  },
  {
    title: 'Automation & integration',
    skills: [
      { name: 'n8n', icon: '/skills/n8n.svg' },
      { name: 'PowerShell', symbol: Terminal },
      { name: 'Power Automate', symbol: Workflow },
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'Git', icon: '/skills/git.svg' },
      { name: 'Docker', icon: '/skills/docker.svg' },

      { name: 'Linux', icon: '/skills/linux.svg' },
      { name: 'AWS', icon: '/skills/amazonwebservices.svg' },
    ],
  },
  {
    title: 'Production reliability',
    skills: [
      { name: 'Oracle SQL', icon: '/skills/oracle.svg' },
      { name: 'ServiceNow', symbol: Tickets },
      { name: 'Jira', icon: '/skills/jira.svg' },
      { name: 'Dynatrace', icon: '/skills/dynatrace.svg' },
    ],
  },
] as const;

export const learning = {
  context:
    'I’ve experimented with retrieval-augmented generation in personal document Q&A and incident triage projects.',
  topics: [
    'RAG evaluation',
    'LangGraph',
    'Vector search',
    'Prompt evaluation',
    'Machine learning',
    'Cloud AI',
  ],
};
