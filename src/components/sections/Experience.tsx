import { resumeData } from '../../data/resumeData'
import { SectionContainer } from '../common/SectionContainer'

export function Experience() {
  return (
    <SectionContainer id="experience" title="Experience">
      {resumeData.experience.map((entry) => (
        <div key={`${entry.company}-${entry.role}`} className="card">
          <strong>{entry.role}</strong> · {entry.company}
          <p className="meta">
            {entry.location} · {entry.startDate} – {entry.endDate}
          </p>
          <ul>
            {entry.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      ))}
    </SectionContainer>
  )
}
