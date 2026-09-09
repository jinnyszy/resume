import { resumeData } from '../../data/resumeData'
import { SectionContainer } from '../common/SectionContainer'

export function Projects() {
  return (
    <SectionContainer id="projects" title="Projects">
      {resumeData.projects.map((project) => (
        <div key={project.name} className="card">
          <strong>
            {project.url ? (
              <a href={project.url} target="_blank" rel="noreferrer">
                {project.name}
              </a>
            ) : (
              project.name
            )}
          </strong>
          <p>{project.description}</p>
          <ul className="tag-list">
            {project.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </SectionContainer>
  )
}
