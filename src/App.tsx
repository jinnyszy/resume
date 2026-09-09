import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { DinoGame } from './game'
import { useDevToolsStatus } from './hooks/useDevToolsStatus'

function App() {
  const isDevToolsOpen = useDevToolsStatus()

  return (
    <>
      <Header />
      <main>
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
      {isDevToolsOpen && <DinoGame />}
    </>
  )
}

export default App
