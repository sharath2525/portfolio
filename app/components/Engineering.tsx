import {
  MessagesSquare,
  Workflow,
  Archive,
  Activity,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';

const examples = [
  {
    icon: MessagesSquare,
    title: 'LLM applications & context',
    source: 'AI Context Capsule',
    id: 'ai-context-capsule',
    steps: ['Capture', 'Summarize', 'Reuse'],
    detail:
      'A conversation can travel as raw text or as a shorter model summary. Keeping both options lets the user choose between fidelity and brevity.',
  },
  {
    icon: Workflow,
    title: 'Agents, MCP & tools',
    source: 'Agent Invoice',
    id: 'agent-invoice',
    steps: ['Analyze', 'Invoice', 'Verify'],
    detail:
      'The hackathon prototype uses Binance MCP for market data. The backend verifies payment on-chain before releasing a report.',
  },
  {
    icon: Archive,
    title: 'Backend & automation',
    source: 'DevSnapshot',
    id: 'devsnapshot',
    steps: ['Select', 'Archive', 'Verify'],
    detail:
      'A background task copies project files and checks the ZIP archive while the desktop interface stays responsive.',
  },
  {
    icon: Activity,
    title: 'Enterprise reliability',
    source: 'Work experience',
    id: 'experience',
    steps: ['Trace', 'Query', 'Validate'],
    detail:
      'I follow failed transactions in Dynatrace, check application logs and use Oracle SQL to verify the affected records.',
  },
];

export function Engineering() {
  return (
    <section aria-labelledby="engineering">
      <h2 id="engineering">Applied AI &amp; Engineering</h2>
      <div className="flows">
        {examples.map(({ icon: Icon, title, steps, detail, id, source }) => (
          <article key={id}>
            <details>
              <summary>
                <span className="flow-title">
                  <Icon size={18} aria-hidden />
                  {title}
                </span>
                <span className="steps">
                  {steps.map((step, i) => (
                    <span key={step}>
                      {i > 0 && <ArrowRight size={15} aria-hidden />}
                      {step}
                    </span>
                  ))}
                </span>
              </summary>
              <p>{detail}</p>
            </details>
            <a className="text" href={'#' + id}>
              {source}
              <ArrowUpRight aria-hidden size={14} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
