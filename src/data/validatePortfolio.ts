import { achievements } from './achievements';
import { certifications } from './certifications';
import { contact } from './contact';
import { contributions } from './contributions';
import { education } from './education';
import { experience } from './experience';
import { projects } from './projects';
import { research } from './research';
import { skills } from './skills';

type Identified = { id: string };

function uniqueIds(label: string, entries: Identified[]): string[] {
  const seen = new Set<string>();
  const errors: string[] = [];
  for (const entry of entries) {
    if (!entry.id.trim()) errors.push(`${label}: an entry is missing its id.`);
    else if (seen.has(entry.id)) errors.push(`${label}: duplicate id "${entry.id}".`);
    seen.add(entry.id);
  }
  return errors;
}

function validWebUrl(value: string, label: string): string[] {
  try {
    const url = new URL(value);
    return ['https:', 'http:'].includes(url.protocol) ? [] : [`${label}: use an http(s) URL.`];
  } catch {
    return [`${label}: "${value}" is not a valid URL.`];
  }
}

export function validatePortfolioData(): string[] {
  const errors = [
    ...uniqueIds('projects', projects),
    ...uniqueIds('skills', skills),
    ...uniqueIds('education', education),
    ...uniqueIds('certifications', certifications),
    ...uniqueIds('experience', experience),
    ...uniqueIds('research', research),
    ...uniqueIds('achievements', achievements),
    ...uniqueIds('contributions', contributions),
  ];

  const repositoryUrls = new Set<string>();
  for (const project of projects) {
    if (!project.title.trim()) errors.push(`projects/${project.id}: title is required.`);
    if (!project.description.trim()) errors.push(`projects/${project.id}: description is required.`);
    if (!project.category.trim()) errors.push(`projects/${project.id}: category is required.`);
    if (!project.technologies.length) errors.push(`projects/${project.id}: add at least one technology.`);
    errors.push(...validWebUrl(project.repoUrl, `projects/${project.id}.repoUrl`));
    if (repositoryUrls.has(project.repoUrl)) errors.push(`projects: duplicate repository URL "${project.repoUrl}".`);
    repositoryUrls.add(project.repoUrl);
    if (project.liveUrl) errors.push(...validWebUrl(project.liveUrl, `projects/${project.id}.liveUrl`));
    for (const screenshot of project.screenshots ?? []) {
      if (screenshot.startsWith('http')) errors.push(...validWebUrl(screenshot, `projects/${project.id}.screenshots`));
      else if (!screenshot.startsWith('/')) errors.push(`projects/${project.id}.screenshots: use a site-root asset path.`);
    }
  }

  for (const skill of skills) {
    if (!skill.title.trim()) errors.push(`skills/${skill.id}: title is required.`);
    if (!skill.items.length) errors.push(`skills/${skill.id}: add at least one item or remove the category.`);
  }
  for (const item of education) {
    if (!item.program.trim() || !item.stage.trim()) errors.push(`education/${item.id}: program and stage are required.`);
  }
  for (const item of certifications) {
    if (!item.name.trim() || !item.issuer.trim()) errors.push(`certifications/${item.id}: name and issuer are required.`);
    if (item.credentialUrl) errors.push(...validWebUrl(item.credentialUrl, `certifications/${item.id}.credentialUrl`));
  }
  for (const item of experience) {
    if (!item.role.trim() || !item.organization.trim() || !item.summary.trim()) errors.push(`experience/${item.id}: role, organization, and summary are required.`);
    if (item.url) errors.push(...validWebUrl(item.url, `experience/${item.id}.url`));
  }
  for (const item of research) {
    if (!item.title.trim() || !item.venue.trim() || !item.year.trim()) errors.push(`research/${item.id}: title, venue, and year are required.`);
    if (item.doiUrl) errors.push(...validWebUrl(item.doiUrl, `research/${item.id}.doiUrl`));
    if (item.directoryUrl) errors.push(...validWebUrl(item.directoryUrl, `research/${item.id}.directoryUrl`));
  }

  errors.push(...validWebUrl(contact.githubUrl, 'contact.githubUrl'));
  errors.push(...validWebUrl(contact.linkedinUrl, 'contact.linkedinUrl'));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) errors.push('contact.email is malformed.');
  if (contact.emailUrl !== `mailto:${contact.email}`) errors.push('contact.emailUrl must be a mailto link for contact.email.');
  if (contact.gmailUrl !== `https://mail.google.com/mail/?view=cm&fs=1&to=${contact.email}`) errors.push('contact.gmailUrl must open a Gmail compose draft for contact.email.');
  errors.push(...validWebUrl(contact.gmailUrl, 'contact.gmailUrl'));
  if (contact.portfolioUrl) errors.push(...validWebUrl(contact.portfolioUrl, 'contact.portfolioUrl'));

  return errors;
}
