import type { ResumeData } from '../types/resume'

// TODO: replace every field below with your real information.
export const resumeData: ResumeData = {
  name: 'Jane Doe',
  title: 'Software Engineer',
  summary: 'Placeholder summary — a couple of sentences about what you do and what you care about.',
  skills: [
    { category: 'Languages', items: ['TypeScript', 'Python', 'Go'] },
    { category: 'Frontend', items: ['React', 'Vite', 'CSS'] },
    { category: 'Tools', items: ['Docker', 'Jenkins', 'Git'] },
  ],
  experience: [
    {
      role: 'Software Engineer',
      company: 'Acme Corp',
      location: 'Remote',
      startDate: '2023',
      endDate: 'Present',
      highlights: [
        'Placeholder highlight describing an impact you had.',
        'Another placeholder highlight — replace with a real accomplishment.',
      ],
    },
  ],
  projects: [
    {
      name: 'This resume site',
      description: 'A React + TypeScript resume with a hidden DevTools easter-egg game.',
      tags: ['React', 'TypeScript', 'Docker', 'Jenkins'],
    },
  ],
  contact: {
    email: 'jane.doe@example.com',
    location: 'Somewhere, Earth',
    links: [
      { label: 'GitHub', url: 'https://github.com/example' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/example' },
    ],
  },
}
