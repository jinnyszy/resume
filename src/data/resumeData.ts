import type { ResumeData } from '../types/resume'

export const resumeData: ResumeData = {
  name: 'Jinny Saw',
  title: 'DevOps Engineer',
  summary:
    'DevOps Engineer with close to five years of continuous software and delivery experience, the last four on an enterprise Guidewire insurance platform for If Insurance (formerly Topdanmark), working daily with a Denmark-based team. Progressed from Software Engineer to Scrum Master to DevOps Engineer within the same program. Owns CI/CD pipelines, environment provisioning, and production observability across ~70 environments, with a strong preference for hands-on infrastructure work over ticket-queue firefighting. Based in Kuala Lumpur and open to relocation.',
  skills: [
    {
      category: 'CI/CD & Infrastructure',
      items: [
        'Jenkins',
        'Azure DevOps',
        'Artifactory',
        'Consul',
        'Docker',
        'Git',
        'GitHub Enterprise',
        'Kubernetes (log inspection, LFS158)',
      ],
    },
    { category: 'Observability & Monitoring', items: ['Dynatrace', 'Kibana'] },
    { category: 'Languages', items: ['JavaScript', 'TypeScript', 'Java', 'Groovy'] },
    { category: 'Frontend', items: ['React', 'React Native', 'Next.js', 'Bootstrap'] },
    { category: 'Backend & Data', items: ['Node.js', 'SQL', 'Azure Data Studio', 'Java Spring Boot'] },
    { category: 'Insurance Platform', items: ['Guidewire InsuranceSuite', 'Jutro', 'Salesforce'] },
    {
      category: 'Certifications',
      items: ['Professional Scrum Master (PSM)', 'Introduction to Kubernetes (LFS158) — Linux Foundation'],
    },
  ],
  experience: [
    {
      role: 'DevOps Engineer',
      company: 'INSCALE (If Insurance)',
      location: 'Kuala Lumpur, Malaysia',
      startDate: 'Mar 2026',
      endDate: 'Present',
      highlights: [
        'Own CI/CD pipeline improvements (Jenkins, Azure DevOps) across ~70 environments, as part of a 4-person KL platform team working alongside a Denmark-based team handling production releases.',
        'Root-caused a four-day release blockage in the Guidewire PolicyCenter preproduction pipeline: a statistics-only call in a shared Jenkins library crashed parsing a 750 KB Jenkins API response on a 326-commit release, stranding a version that existed in git and Artifactory but was never registered in Consul, so every rerun collided on the same version number.',
        'Proposed the library and pipeline fixes — replacing a redundant HTTP fetch with the build’s own start time, narrowing over-broad exception handling, and adding a pre-flight version-collision check that fails in seconds instead of after ~45 minutes of compile and tests — and wrote the recovery runbook for stranded releases.',
        'Surfaced three latent defects while investigating: an integer overflow silently corrupting the duration field of every logged build event, release artifacts tagged with the wrong source-repository metadata, and an inverted boolean in a deploy permission check that restricted deploys to people in both teams rather than either.',
        'Manage environment provisioning and configuration using Consul for rapid environment rollout.',
        'Build Dynatrace and Kibana dashboards for release monitoring and observability, and handle production troubleshooting across customer-facing and performance issues.',
        'Shifted team focus from integration-dependent incident tickets toward hands-on pipeline and infrastructure work; independently building further infrastructure depth (Docker, Kubernetes).',
      ],
    },
    {
      role: 'Scrum Master',
      company: 'INSCALE (If Insurance)',
      location: 'Kuala Lumpur, Malaysia',
      startDate: 'Sep 2025',
      endDate: 'Mar 2026',
      highlights: [
        'Facilitated agile ceremonies and release communication for a KL team working alongside consultants in Denmark, Vietnam, and Poland.',
        'Coordinated release planning and cross-team communication ahead of production releases.',
      ],
    },
    {
      role: 'Software Engineer',
      company: 'INSCALE (If Insurance)',
      location: 'Kuala Lumpur, Malaysia',
      startDate: 'Nov 2022',
      endDate: 'Sep 2025',
      highlights: [
        'Worked alongside consultants from Denmark, Vietnam, and Poland on the Guidewire InsuranceSuite platform.',
        'Handled production support: worked directly with stakeholders to triage reported issues, separating genuine defects from data-driven edge cases, and resolved many through targeted data patching rather than code changes.',
        'Performed day-to-day bugfixing and code refactoring, plus environment configuration.',
      ],
    },
    {
      role: 'Software Engineer (Contract)',
      company: 'Digital Omnis Consulting Sdn Bhd',
      location: 'Malaysia',
      startDate: 'Jan 2022',
      endDate: 'Oct 2022',
      highlights: [
        'Full-stack development including deployment, front-end, and back-end work across ERP and CRM systems.',
        'Built RESTful APIs via Node.js serving the front-end and integrating third-party APIs.',
        'Developed and enhanced services and microservices via React and React Native.',
        'Worked directly with end-users, translating requirements into technical terms, and mentored new juniors on the team.',
      ],
    },
    {
      role: 'IT Specialist Intern',
      company: 'Sepakat Setia Perunding Sdn Bhd',
      location: 'Malaysia',
      startDate: 'Jan 2019',
      endDate: 'Mar 2019',
      highlights: [
        'Handled day-to-day troubleshooting and device maintenance across company premises.',
        'Designed and built the company website.',
        'Developed an in-house HR Leave Management System.',
      ],
    },
    {
      role: 'Full Stack Web Developer',
      company: 'Go International Group Dotcom Sdn Bhd',
      location: 'Malaysia',
      startDate: 'Dec 2017',
      endDate: 'Jan 2019',
      highlights: [
        'Designed and built content management systems and e-commerce websites to client specifications.',
        'Deployed, maintained, and monitored the health of multiple domains and web hosts.',
      ],
    },
  ],
  projects: [
    {
      name: 'Personal Resume Site',
      description:
        'This site — a React + TypeScript resume with a hidden DevTools-triggered canvas game, built as a hands-on Docker and Jenkins learning project. Multi-stage Dockerfile serving the static build via nginx, and a Jenkins pipeline covering lint, typecheck, test, build, and docker-build stages.',
      tags: ['React', 'TypeScript', 'Docker', 'Jenkins', 'CI/CD'],
    },
  ],
  contact: {
    email: 'jinnyszy@gmail.com',
    location: 'Kuala Lumpur, Malaysia (open to relocation)',
    links: [
      { label: 'GitHub', url: 'https://github.com/jinnyszy' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jinnyzyy/' },
    ],
  },
}
