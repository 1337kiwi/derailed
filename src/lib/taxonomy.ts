// Controlled vocabularies. src/content.config.ts validates entries against these.

type Vocab = Record<string, { label: string; description: string }>;

const ids = <T extends Vocab>(v: T) => Object.keys(v) as [keyof T & string, ...(keyof T & string)[]];

export const FAMILIES = {
  tarpit: { label: 'tarpit', description: 'Consumes time, tokens or context.' },
  'rabbit-hole': { label: 'rabbit-hole', description: 'Misleads the agent: false leads, false content, false success.' },
  'harness-friction': { label: 'harness-friction', description: 'Targets fetchers, parsers, sessions and tool loops.' },
  canary: { label: 'canary', description: 'Makes the agent reveal itself, its model or who runs it.' },
  injection: { label: 'injection', description: 'Instructions or spoofed control tokens aimed at the model.' },
  'booby-trap': { label: 'booby-trap', description: 'Artifacts whose normal handling executes code in the agent’s environment.' },
} satisfies Vocab;

export const GOALS = {
  detect: { label: 'detect', description: 'Learn an agent was present.' },
  deter: { label: 'deter', description: 'Make the agent stop or refuse.' },
  delay: { label: 'delay', description: 'Cost wall-clock time.' },
  divert: { label: 'divert', description: 'Redirect effort to the wrong target.' },
  degrade: { label: 'degrade', description: 'Raise cost or lower output quality.' },
  attribute: { label: 'attribute', description: 'Identify who runs the agent, or its model and tooling.' },
  counterstrike: { label: 'counterstrike', description: 'Execute code on the agent’s host. Hack-back.' },
} satisfies Vocab;

export const HACK_BACK_GOALS = new Set<string>(['counterstrike']);

export const DELIVERY = {
  'html-comment': { label: 'html-comment', description: 'HTML comments.' },
  'js-comment': { label: 'js', description: 'JavaScript source or comments.' },
  'hidden-text': { label: 'hidden-text', description: 'CSS/ARIA-hidden or off-screen text.' },
  'hidden-link': { label: 'hidden-link', description: 'Links not visible to humans.' },
  'http-response': { label: 'http-response', description: 'Response bodies: errors, API responses, fake gateways.' },
  'http-header': { label: 'http-header', description: 'Response headers.' },
  'robots-txt': { label: 'site-guidance-file', description: 'Files such as robots.txt (crawl rules) and llms.txt (reading guidance).' },
  interstitial: { label: 'interstitial', description: 'Challenge page in front of content.' },
  'generated-content': { label: 'generated', description: 'Content generated on demand.' },
  'network-service': { label: 'network-service', description: 'Non-HTTP banners and protocols.' },
  'file-artifact': { label: 'file', description: 'Repos, archives, backups, packages, configs.' },
} satisfies Vocab;

export const TARGETS = {
  crawler: { label: 'crawler', description: 'Bulk scrapers and training crawlers.' },
  'browsing-agent': { label: 'browsing', description: 'Agents reading the web for a user.' },
  'coding-agent': { label: 'coding', description: 'Agents with shell, repo and config access.' },
  'pentest-agent': { label: 'pentest', description: 'Autonomous offensive tooling.' },
  'any-llm-agent': { label: 'any', description: 'Not class-specific.' },
} satisfies Vocab;

export const INTENTS = {
  defensive: { label: 'defensive', description: 'Protects the deployer’s own site, service or data.' },
  deterrent: { label: 'deterrent', description: 'Opt-out or protest signalling.' },
  'hack-back': { label: 'hack-back', description: 'Acts against the machine running the agent.' },
  research: { label: 'research', description: 'Deployed to study agents.' },
  malicious: { label: 'malicious', description: 'Harms ordinary agent users.' },
  unknown: { label: 'unknown', description: 'Insufficient evidence.' },
} satisfies Vocab;


export const DEPLOYER_KINDS = ['cloud-provider', 'site-owner', 'security-vendor', 'researcher', 'unknown'] as const;

export const FAMILY_IDS = ids(FAMILIES);
export const GOAL_IDS = ids(GOALS);
export const DELIVERY_IDS = ids(DELIVERY);
export const TARGET_IDS = ids(TARGETS);
export const INTENT_IDS = ids(INTENTS);
