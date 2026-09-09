export interface SkillGroup {
  category: string
  items: string[]
}

export interface ExperienceEntry {
  role: string
  company: string
  location: string
  startDate: string
  endDate: string
  highlights: string[]
}

export interface ProjectEntry {
  name: string
  description: string
  tags: string[]
  url?: string
}

export interface ContactInfo {
  email: string
  location: string
  links: { label: string; url: string }[]
}

export interface ResumeData {
  name: string
  title: string
  summary: string
  skills: SkillGroup[]
  experience: ExperienceEntry[]
  projects: ProjectEntry[]
  contact: ContactInfo
}
