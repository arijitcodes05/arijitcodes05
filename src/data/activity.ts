// Snapshot of public commit history, generated from the git logs of the 11 public repositories on 12 Dec 2026.
// Counts are commits (not lines or quality) and dates are commit dates, which can differ from when work began.
export const activitySnapshot = {
  generatedOn: '2026-12-12',
  repositories: 11,
  totalCommits: 42,
  months: [
    { key: '2026-03', label: 'MAR', commits: 8, repos: ['My_Portfolio'] },
    { key: '2026-04', label: 'APR', commits: 7, repos: ['Library_managing_system', 'Relief_Dao'] },
    { key: '2026-05', label: 'MAY', commits: 0, repos: [] },
    { key: '2026-06', label: 'JUN', commits: 0, repos: [] },
    { key: '2026-07', label: 'JUL', commits: 7, repos: ['Phising_link_analyzer', 'arijitcodes05'] },
    { key: '2026-08', label: 'AUG', commits: 0, repos: [] },
    { key: '2026-09', label: 'SEP', commits: 3, repos: ['Code-sentinel'] },
    { key: '2026-10', label: 'OCT', commits: 0, repos: [] },
    { key: '2026-11', label: 'NOV', commits: 0, repos: [] },
    { key: '2026-12', label: 'DEC', commits: 17, repos: ['Pay-sheild', 'Code-sentinel', 'Word-Report', 'JSON-To-Do-List', 'Unit-converter', 'Testing-practice-library-loan-helpers', 'arijitcodes05'] },
  ],
  practices: [
    { label: 'Tests that mock external services', detail: 'PayShield AI and CodeSentinel document offline unit tests that mock PayPal, Gemini, OSV and model calls.' },
    { label: 'Documented limitations', detail: 'The featured READMEs state their scope, limitations and non-production status.' },
    { label: 'Security-minded handling', detail: 'Allow-listed inputs, upload limits, escaped output, HMAC pseudonymization and local-only credentials appear in the project documentation.' },
    { label: 'Boundary-case testing', detail: 'A separate repository practices standard-library unit tests for loan rules and boundary cases.' },
  ],
} as const;
