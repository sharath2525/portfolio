export const skillGroups = [
  {
    title: 'LLM applications',
    example:
      'In AI Context Capsule I use LLM APIs to carry context between chats.',
    skills: [
      { name: 'Anthropic Claude', icon: '/skills/anthropic.svg' },
      { name: 'Google Gemini', icon: '/skills/googlegemini.svg' },
      { name: 'LangChain', icon: '/skills/langchain.svg' },
      { name: 'Hugging Face', icon: '/skills/huggingface.svg' },
    ],
  },
  {
    title: 'Programming & backend',
    example: 'I use Python for DevSnapshot and TypeScript for web apps.',
    skills: [
      { name: 'Python', icon: '/skills/python.svg' },
      { name: 'JavaScript', icon: '/skills/javascript.svg' },
      { name: 'Flask', icon: '/skills/flask.svg' },
      { name: '.NET', icon: '/skills/dotnet.svg' },
    ],
  },
  {
    title: 'Automation & integration',
    example: 'I use n8n in personal workflows and Power Automate at work.',
    skills: [
      { name: 'n8n', icon: '/skills/n8n.svg' },
      { name: 'Streamlit', icon: '/skills/streamlit.svg' },
    ],
  },
  {
    title: 'Data & development',
    example:
      'I validate production data with Oracle SQL and manage project code with Git.',
    skills: [
      { name: 'Oracle', icon: '/skills/oracle.svg' },
      { name: 'Git', icon: '/skills/git.svg' },
      { name: 'Docker', icon: '/skills/docker.svg' },
    ],
  },
  {
    title: 'Production reliability',
    example:
      'I use Dynatrace and Jira at Cognizant to investigate and track incidents.',
    skills: [
      { name: 'Linux', icon: '/skills/linux.svg' },
      { name: 'AWS', icon: '/skills/amazonwebservices.svg' },
      { name: 'Jira', icon: '/skills/jira.svg' },
      { name: 'Dynatrace', icon: '/skills/dynatrace.svg' },
    ],
  },
] as const;

export const learning = {
  description:
    'I’m exploring how retrieval and prompt changes affect the quality of LLM responses.',
  topics: ['LangGraph', 'Vector search', 'Prompt evaluation'],
};
