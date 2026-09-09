import { resumeData } from '../../data/resumeData'
import { SectionContainer } from '../common/SectionContainer'

export function About() {
  return (
    <SectionContainer id="about" title="About">
      <p>{resumeData.summary}</p>
    </SectionContainer>
  )
}
