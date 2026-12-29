// Source of truth: the current resume (public/files/resume.pdf).
// Keep every claim here consistent with it.

export interface ArchNode {
  id: string
  label: string
  /** Position in the diagram, in % of the canvas (0–100). */
  x: number
  y: number
  /** Optional hand-tuned position for narrow screens (falls back to x/y transposed). */
  m?: [number, number]
  detail: string
  kind?: 'input' | 'agent' | 'gate' | 'output' | 'store'
}

export interface ArchEdge {
  from: string
  to: string
  dashed?: boolean
}

export interface Metric {
  value: string
  label: string
}

/** Links render in order: case study, video and live demo first, code last. */
export interface ProjectLink {
  label: string
  href: string
  kind: 'case-study' | 'video' | 'demo' | 'code'
}

export interface Project {
  id: string
  title: string
  company?: string
  year?: string
  type: string
  summary: string
  role: string
  technologies: string[]
  metric?: Metric
  result: string
  note?: string
  links?: ProjectLink[]
  featured: boolean
  arch?: { nodes: ArchNode[]; edges: ArchEdge[] }
}

export interface Role {
  company: string
  title: string
  dates: string
  description: string
  stack: string[]
}

export interface Education {
  school: string
  degree: string
  dates: string
  gpa?: string
}

export interface Credential {
  name: string
  issuer: string
  date: string
}

export const profile = {
  name: 'Venkata Sai Prashanth Pilla',
  short: 'Prashanth',
  role: 'AI Engineer',
  location: 'Dallas, TX',
  relocation: 'Open to relocation',
  summary:
    'I build production LLM agents, RAG systems, and evaluation infrastructure in Python on AWS.',
}

export const projects: Project[] = [
  {
    id: 'agentic-framework',
    title: 'Enterprise Agentic Framework',
    company: 'InRhythm',
    year: '2026',
    type: 'Featured project',
    summary:
      'A team of review agents that takes engineers from a spec to a reviewed implementation, and gets regression-tested in CI/CD like any other code.',
    role:
      'One of three engineers. I built the multi-agent review workflow, taught it to run on two different client AI stacks, and wired monitoring, testing, and regression evals into CI/CD.',
    technologies: ['Python', 'Bash', 'Claude SDK', 'MCP', 'GitHub Copilot'],
    metric: { value: '35%', label: 'shorter review cycles' },
    result:
      'Across one client business unit with 3,000+ engineers. I also ran workshops there to help teams adopt it.',
    note: 'Client code is private; the public demo uses fictional data.',
    links: [
      { label: 'Read the case study', href: '/case-study.html', kind: 'case-study' },
      { label: 'Watch the video', href: '/media/agentic-framework.mp4', kind: 'video' },
    ],
    featured: true,
    arch: {
      nodes: [
        { id: 'spec', m: [25, 8], label: 'Specification', x: 8, y: 50, kind: 'input',
          detail: 'Everything starts with a written spec. It’s the contract every review gets checked against.' },
        { id: 'review', m: [50, 33], label: 'Multi-agent review', x: 34, y: 50, kind: 'agent',
          detail: 'My part: agents that review the implementation against the spec, built in Python and Bash with the Claude SDK and MCP.' },
        { id: 'stacks', m: [75, 8], label: '2 client AI stacks', x: 34, y: 14, kind: 'store',
          detail: 'One workflow, two different client AI stacks. No rewrite per client.' },
        { id: 'ci', m: [26, 60], label: 'CI/CD regression evals', x: 62, y: 50, kind: 'gate',
          detail: 'Tests and regression evals run in CI/CD. Yes, the reviewer gets reviewed too.' },
        { id: 'monitor', m: [76, 60], label: 'Monitoring', x: 62, y: 86, kind: 'store',
          detail: 'Monitoring alongside the pipeline, so nobody has to guess how it behaves in the wild.' },
        { id: 'out', m: [50, 90], label: 'Reviewed implementation', x: 92, y: 50, kind: 'output',
          detail: 'The result: 35% shorter review cycles across a business unit of 3,000+ engineers.' },
      ],
      edges: [
        { from: 'spec', to: 'review' },
        { from: 'stacks', to: 'review', dashed: true },
        { from: 'review', to: 'ci' },
        { from: 'ci', to: 'monitor', dashed: true },
        { from: 'ci', to: 'out' },
      ],
    },
  },
  {
    id: 'hybrid-retrieval',
    title: 'Hybrid Retrieval & Calibrated Evaluation',
    company: 'XSignOn',
    year: '2025',
    type: 'Private company work',
    summary:
      'Keyword search and vector search, working as a team. Then graders, checked against real domain experts, whose scores decide what ships.',
    role:
      'I built hybrid BM25 and vector retrieval for EvalOne, then sat down with domain experts to build graders they’d actually agree with.',
    technologies: ['Python', 'FastAPI', 'BM25', 'Vector retrieval'],
    metric: { value: '23%', label: 'higher response quality' },
    result: 'In aggregate response-quality scores for EvalOne.',
    featured: true,
    arch: {
      nodes: [
        { id: 'q', m: [50, 7], label: 'Query', x: 7, y: 50, kind: 'input',
          detail: 'A question that has to be answered from the knowledge base, not from the model’s vibes.' },
        { id: 'bm25', m: [25, 29], label: 'BM25', x: 27, y: 20, kind: 'store',
          detail: 'Keyword retrieval. Great at exact names and IDs that embeddings tend to blur.' },
        { id: 'vec', m: [75, 29], label: 'Vector search', x: 27, y: 80, kind: 'store',
          detail: 'Semantic retrieval. Great at paraphrases that keyword search walks right past.' },
        { id: 'hybrid', m: [50, 51], label: 'Hybrid results', x: 48, y: 50, kind: 'agent',
          detail: 'Both retrievers merged into one result set, so each covers the other’s blind spot.' },
        { id: 'grader', m: [50, 72], label: 'Expert-validated graders', x: 70, y: 50, kind: 'gate',
          detail: 'Graders score every response, and the graders themselves were checked against domain experts.' },
        { id: 'gate', m: [50, 92], label: 'Release gate', x: 93, y: 50, kind: 'output',
          detail: 'If the score is under the bar, it doesn’t ship. The result: 23% higher aggregate response-quality scores.' },
      ],
      edges: [
        { from: 'q', to: 'bm25' },
        { from: 'q', to: 'vec' },
        { from: 'bm25', to: 'hybrid' },
        { from: 'vec', to: 'hybrid' },
        { from: 'hybrid', to: 'grader' },
        { from: 'grader', to: 'gate' },
      ],
    },
  },
  {
    id: 'governed-assistants',
    title: 'Governed Enterprise Assistants',
    company: 'InRhythm',
    year: '2026',
    type: 'Private company work',
    summary:
      'GTM assistants with good manners: they cite their sources, respect permissions, and stop when a required lookup fails instead of making something up.',
    role: 'I built the assistant features for GTM and delivery teams, and the governed MCP server underneath them.',
    technologies: ['Claude Code plugins', 'MCP', 'Python', 'AWS'],
    metric: { value: '~50%', label: 'less proposal research' },
    result: 'With every answer showing where it came from.',
    featured: true,
    arch: {
      nodes: [
        { id: 'user', m: [50, 7], label: 'GTM request', x: 8, y: 50, kind: 'input',
          detail: 'A seller asks a question without leaving the tools they already use.' },
        { id: 'assist', m: [25, 28], label: 'Assistant', x: 29, y: 50, kind: 'agent',
          detail: 'Research, meeting debriefs, and proposal drafts, shipped as Claude Code plugins.' },
        { id: 'mcp', m: [50, 52], label: 'Governed MCP server', x: 52, y: 50, kind: 'gate',
          detail: 'Every lookup goes through a governed MCP server that checks permissions before it fetches anything.' },
        { id: 'src', m: [75, 28], label: 'Permitted sources', x: 52, y: 14, kind: 'store',
          detail: 'Only sources this person is allowed to see. No peeking.' },
        { id: 'stop', m: [25, 85], label: 'Stop on failed lookup', x: 74, y: 86, kind: 'gate',
          detail: 'If a required lookup fails, the assistant stops. A confident wrong answer is worse than “I don’t know.”' },
        { id: 'ans', m: [75, 85], label: 'Cited answer', x: 91, y: 50, kind: 'output',
          detail: 'Every answer shows where it came from. The result: about 50% less proposal research effort.' },
      ],
      edges: [
        { from: 'user', to: 'assist' },
        { from: 'assist', to: 'mcp' },
        { from: 'mcp', to: 'src', dashed: true },
        { from: 'mcp', to: 'ans' },
        { from: 'mcp', to: 'stop', dashed: true },
      ],
    },
  },
  {
    id: 'casework',
    title: 'Casework',
    year: '2026',
    type: 'Public build',
    summary:
      'A support desk run by agents. They check orders and payments against policy, argue about it, and then wait: every simulated refund needs a human to approve it. The public demo replays a recorded run with rule-based agents, not a live model.',
    role: 'Designed and built.',
    technologies: ['Python', 'LangGraph', 'MCP', 'TypeScript', 'Next.js'],
    result: '206 backend tests and 68 interface tests passing',
    links: [
      { label: 'Try the demo', href: 'https://casework-theta.vercel.app', kind: 'demo' },
      { label: 'GitHub', href: 'https://github.com/pvs156/casework', kind: 'code' },
    ],
    featured: false,
  },
  {
    id: 'dispute-assistant',
    title: 'Dispute & Scam Assistant',
    year: '2026',
    type: 'Public build',
    summary:
      'Answers bank dispute and scam questions from the text of Regulations E and Z. Tested code works out every deadline, the model only writes the explanation, and a verifier checks it before anyone sees it.',
    role: 'Designed and built.',
    technologies: ['Python', 'LangGraph', 'FastAPI', 'Qdrant', 'DeepEval'],
    result: 'Tested with a hosted LLM on 45 main and 16 held-out cases',
    links: [
      { label: 'Test results', href: 'https://github.com/pvs156/dispute-assistant/blob/main/evals/RESULTS.md', kind: 'demo' },
      { label: 'GitHub', href: 'https://github.com/pvs156/dispute-assistant', kind: 'code' },
    ],
    featured: false,
  },
  {
    id: 'job-search-command',
    title: 'Job Search Command Center',
    year: '2026',
    type: 'Public build',
    summary:
      'Job hunting, rebuilt as a local-first multi-agent system. It finds jobs, checks them against hard rules, tailors a Word resume, and hands every package to a human for review before anything goes out.',
    role: 'Designed and built.',
    technologies: ['Python', 'FastAPI', 'asyncio', 'SQLite'],
    result: '96 tests across policy, truthfulness, and DOCX gates',
    links: [
      { label: 'Watch the demo', href: '/media/command-center-demo.mp4', kind: 'video' },
      { label: 'GitHub', href: 'https://github.com/pvs156/command_center', kind: 'code' },
    ],
    featured: false,
  },
  {
    id: 'groundedgate',
    title: 'GroundedGate',
    type: 'Public build',
    summary:
      'An answer pipeline with trust issues, in a good way. It retrieves local evidence, checks exact quotes, then releases, blocks, or abstains, and logs a full trace of every run.',
    role: 'Designed and built.',
    technologies: ['Python', 'FastAPI', 'Next.js', 'Claude SDK (optional)'],
    result: '5/5 fixed offline cases passed',
    links: [{ label: 'GitHub', href: 'https://github.com/pvs156/grounded-gate', kind: 'code' }],
    featured: false,
  },
  {
    id: 'we-zaap',
    title: 'We Zaap',
    year: '2025',
    type: 'Hackathon build',
    summary:
      'A voice-based mock interviewer that asks role-specific questions, transcribes your answers, and gives you feedback. Practice the nerves away.',
    role: 'Built at UNT GradInnoHack 2025.',
    technologies: ['Python', 'Flask', 'PostgreSQL', 'OpenAI Whisper'],
    result: 'Winner, UNT GradInnoHack 2025',
    links: [{ label: 'GitHub', href: 'https://github.com/pvs156/We-ZAAPP-', kind: 'code' }],
    featured: false,
  },
]

export const experience: Role[] = [
  {
    company: 'InRhythm',
    title: 'AI Engineer',
    dates: 'Jan 2026 — Present',
    description:
      'I build multi-agent review, governed tool access, and a GTM knowledge assistant. I spend most of my time on the unglamorous bits: permissions, validation, source trails, and human approval.',
    stack: ['Python', 'Bash', 'Claude SDK', 'MCP', 'AWS'],
  },
  {
    company: 'XSignOn Corporation',
    title: 'AI Software Engineer',
    dates: 'Jun — Dec 2025',
    description:
      'Built hybrid BM25 and vector retrieval for EvalOne that raised aggregate response-quality scores by 23%, plus graders built with domain experts to keep that number honest.',
    stack: ['Python', 'FastAPI', 'BM25', 'Vector retrieval'],
  },
  {
    company: 'University of North Texas',
    title: 'Software Developer (Student Assistant)',
    dates: 'Jan 2024 — May 2025',
    description:
      'Built a source-grounded library assistant that answered in under five seconds and cut manual retrieval time by about 60%. Every answer pointed back to where it came from.',
    stack: ['Python', 'LangGraph', 'RAG', 'FastAPI', 'PostgreSQL'],
  },
  {
    company: 'FIS',
    title: 'Software Engineer',
    dates: 'Jun 2022 — Aug 2023',
    description:
      'Python REST APIs for a commercial banking platform handling 500,000+ transactions a month at 99.9% uptime. Raised throughput by 20% and improved peak-load response times by about 25%, and learned that “works on my machine” isn’t proof.',
    stack: ['Python', 'REST APIs'],
  },
]

export const education: Education[] = [
  {
    school: 'University of North Texas',
    degree: 'M.S. Computer Science',
    dates: 'Aug 2023 — May 2025',
    gpa: '3.81 / 4.0',
  },
  {
    school: 'Dayananda Sagar Institutions',
    degree: 'B.E. Computer Science',
    dates: '2018 — 2022',
  },
]

export const credentials: Credential[] = [
  { name: 'Claude Certified Architect — Foundations', issuer: 'Anthropic', date: 'Jul 2026' },
  { name: 'AWS Certified Developer — Associate', issuer: 'Amazon Web Services', date: 'Jul 2024 — Jul 2027' },
  { name: 'Winner, UNT GradInnoHack 2025', issuer: 'For We Zaap', date: 'Apr 2025' },
]

/**
 * Expertise is evidence-linked: every skill points at the work where it was used.
 * The source page has no standalone skills list, so nothing here goes beyond
 * the technologies named on projects and roles.
 */
export interface Skill {
  name: string
  group: 'Agents' | 'Retrieval & evals' | 'Platform'
  blurb: string
  evidence: string[]
}

export const skills: Skill[] = [
  { name: 'Agentic AI', group: 'Agents',
    blurb: 'Agents that work as a team, check each other, and still let a human have the final say.',
    evidence: ['Enterprise Agentic Framework', 'Job Search Command Center'] },
  { name: 'LangGraph', group: 'Agents',
    blurb: 'State, handoffs, and a pause for a human before anything irreversible.',
    evidence: ['Casework', 'UNT library assistant'] },
  { name: 'Claude Agent SDK', group: 'Agents',
    blurb: 'Agents and evidence pipelines built on Claude.',
    evidence: ['Enterprise Agentic Framework', 'GroundedGate'] },
  { name: 'MCP', group: 'Agents',
    blurb: 'Giving agents tools, and the house rules that come with them.',
    evidence: ['Governed Enterprise Assistants', 'Enterprise Agentic Framework'] },
  { name: 'RAG', group: 'Retrieval & evals',
    blurb: 'Retrieval that shows its sources, hybrid or source-grounded.',
    evidence: ['Hybrid Retrieval (XSignOn)', 'UNT library assistant', 'GroundedGate'] },
  { name: 'LLM evaluations', group: 'Retrieval & evals',
    blurb: 'Graders that domain experts agree with, and thresholds with the power to say no.',
    evidence: ['Hybrid Retrieval (XSignOn)', 'CI/CD regression evals (InRhythm)', 'Dispute & Scam Assistant'] },
  { name: 'Python', group: 'Platform',
    blurb: 'Home base. Every agent, pipeline, and grader on this page.',
    evidence: ['InRhythm', 'XSignOn', 'Public builds'] },
  { name: 'FastAPI', group: 'Platform',
    blurb: 'The front door for retrieval and agent pipelines.',
    evidence: ['Hybrid Retrieval (XSignOn)', 'Job Search Command Center', 'GroundedGate'] },
  { name: 'AWS', group: 'Platform',
    blurb: 'Certified Developer, Associate, and part of the governed assistants’ stack.',
    evidence: ['Governed Enterprise Assistants', 'AWS certification'] },
  { name: 'Enterprise AI integrations', group: 'Platform',
    blurb: 'Making agents get along with real client stacks, CI/CD, and permission models.',
    evidence: ['2 client AI stacks (InRhythm)', 'GitHub Copilot', 'Claude Code plugins'] },
]

export const about = {
  statement:
    'I’m someone who asks a lot of questions. Sometimes more than necessary. I like getting past the obvious answer, noticing the little things, and hearing how other people see the world.',
  outside:
    'Outside of work, I enjoy playing soccer. And I’m always up for a good conversation, especially one that leaves me thinking about something differently.',
}

export const contact = {
  email: 'venkatasaiprashanthpilla@gmail.com',
  linkedin: 'https://www.linkedin.com/in/venkatasaiprashanth/',
  github: 'https://github.com/pvs156',
  resume: '/files/resume.pdf',
}
