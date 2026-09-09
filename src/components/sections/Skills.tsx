import { resumeData } from '../../data/resumeData'
import { SectionContainer } from '../common/SectionContainer'

export function Skills() {
  return (
    <SectionContainer id="skills" title="Skills">
      {resumeData.skills.map((group) => (
        <div key={group.category} className="card">
          <strong>{group.category}</strong>
          <ul className="tag-list">
            {group.items.map((item) => (
              <li key={item} className="tag">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </SectionContainer>
  )
}
