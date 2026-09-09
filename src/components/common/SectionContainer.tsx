import type { ReactNode } from 'react'

interface SectionContainerProps {
  id: string
  title: string
  children: ReactNode
}

export function SectionContainer({ id, title, children }: SectionContainerProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      {children}
    </section>
  )
}
