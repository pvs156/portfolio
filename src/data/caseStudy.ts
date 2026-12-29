// Enterprise Agentic Framework case study, moved from the Framer-hosted markdown
// (framerusercontent.com/assets/WEXAAYmtCq1SlNjbAHNj8k4R0XQ.md).

export const caseStudy = {
  kicker: 'InRhythm · 2026 · Case study',
  title: 'One agent framework, two enterprise AI stacks',
  oneLine:
    'The end-to-end review cycle fell by 35% in one client business unit of more than 3,000 engineers, while required checks and a person remained in the release path.',
  video: {
    src: '/media/agentic-framework.mp4',
    alt: 'An abstract specification splits into parallel agent tasks, passes through checks and human review, then shows the measured review-cycle result.',
  },
  sections: [
    {
      heading: 'Context',
      paragraphs: [
        'At InRhythm, a technology and AI consulting firm, I work on a team of three engineers. We adapt a baseline agent framework to the environments of two regulated financial-services clients. The work sits inside private client environments. The video uses fictional data and abstract diagrams; it does not show client code or screens.',
        'The baseline turns a written specification into reviewed, checked code. One client runs it on the Claude SDK and the other on GitHub Copilot, because that is the approved infrastructure in its environment. I cannot say which client uses which stack. In both settings, Python and Bash run the workflow and MCP connects it to client tools.',
      ],
    },
    {
      heading: 'The problem',
      paragraphs: [
        'An agent can produce an engineering change quickly. That does not, by itself, make the change ready to merge. A reviewer still needs to know what the original specification required, what evidence supports the change, which checks ran, and which issues remain. In a regulated setting, a complete-looking AI review cannot be the final authority over its own output.',
        'The team needed a workflow that could divide work among agents without losing a clear route back to the specification. It also needed to work in two different AI environments. A separate implementation for each provider would put provider differences into the workflow itself.',
      ],
    },
    {
      heading: 'How it works',
      paragraphs: [
        'A written specification enters the framework and is broken into small tasks. The plan receives an independent check. Agents then work in parallel, each in an isolated workspace. Their work passes through automatic checks that do not depend on an AI model. A failed task returns for revision while the other tasks can continue. The resulting change is reviewed against the original specification.',
        'The human reviewer sees evidence behind each claim, the results of the checks, and flagged issues. Required checks block release until they pass. The person makes the approval decision before the change is merged. Retries, timeouts, loop limits, and validation of tool results constrain the workflow; invalid or high-risk outputs escalate to a person.',
        'The release path also includes regression evaluations in CI/CD, automated quality gates, health checks, and rollback. These are part of putting an agent workflow into an engineering process rather than treating one successful run as enough evidence.',
      ],
    },
    {
      heading: 'My part and the trade-offs',
      paragraphs: [
        'I engineered the multi-agent review workflow, worked on adapting the framework to the two client AI stacks, built the agent monitoring and testing framework, and integrated regression evaluations into CI/CD. I describe the broader framework as team work; these are the parts I can attribute to my own work.',
        'We placed checks that do not rely on an AI model before the human review. The alternative was to let an AI reviewer judge everything. Mechanical checks can reject a problem without consuming a reviewer’s time. We kept the final decision with a person, with evidence attached to each claim, rather than letting the system approve its own work. We also separated provider-specific integration from workflow logic instead of building a different workflow for each client.',
      ],
    },
    {
      heading: 'Results and limits',
      paragraphs: [
        'End-to-end review-cycle time fell by 35% in one client business unit of more than 3,000 engineers. The figure covers that unit only; the rollout is expanding across the organisation. The client’s name and internal data stay private, so this page does not give before-and-after times.',
      ],
    },
    {
      heading: 'What I cannot show',
      paragraphs: [
        'The code and client details are private. The accompanying video explains the workflow pattern with fictional data and abstract shapes. In an interview I can walk through the design, the decisions and what went wrong, without client details.',
      ],
    },
  ],
  stack: ['Python', 'Bash', 'Claude SDK', 'MCP', 'GitHub Copilot', 'Docker', 'CI/CD with regression evaluations'],
}
