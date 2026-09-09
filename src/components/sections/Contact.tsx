import { resumeData } from '../../data/resumeData'
import { SectionContainer } from '../common/SectionContainer'

export function Contact() {
  const { email, location, links } = resumeData.contact
  return (
    <SectionContainer id="contact" title="Contact">
      <p>
        <a href={`mailto:${email}`}>{email}</a> · {location}
      </p>
      <ul className="tag-list">
        {links.map((link) => (
          <li key={link.url}>
            <a href={link.url} target="_blank" rel="noreferrer" className="tag">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </SectionContainer>
  )
}
