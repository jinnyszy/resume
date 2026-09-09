import { resumeData } from '../../data/resumeData'

const NAV_ITEMS = ['about', 'skills', 'experience', 'projects', 'contact']

export function Header() {
  return (
    <header>
      <h1>{resumeData.name}</h1>
      <p className="meta">{resumeData.title}</p>
      <nav>
        <ul className="tag-list">
          {NAV_ITEMS.map((item) => (
            <li key={item}>
              <a href={`#${item}`} className="tag">
                {item[0].toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
