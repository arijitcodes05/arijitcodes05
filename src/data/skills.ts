import type { SkillGroup } from './types';

export const skills: SkillGroup[] = [
  { id: 'programming', title: 'Programming', summary: 'Languages used in project work', items: ['Python', 'JavaScript', 'TypeScript'] },
  { id: 'backend', title: 'Backend development', summary: 'API and application frameworks', items: ['FastAPI', 'Django'] },
  { id: 'frontend', title: 'Frontend development', summary: 'Interfaces used in public projects', items: ['React', 'HTML', 'CSS'] },
  { id: 'databases', title: 'Databases', summary: 'Data stores documented in project setup', items: ['SQLite', 'MySQL'] },
  { id: 'security', title: 'Application security', summary: 'Topics explored through prototypes', items: ['URL risk heuristics', 'Dependency finding prioritization', 'Evidence-based risk explanations'] },
  { id: 'tools', title: 'Development tools', summary: 'Testing and external interfaces', items: ['Git', 'GitHub', 'Python unittest', 'OSV API', 'PayPal Sandbox'] },
];
