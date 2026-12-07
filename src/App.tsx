import { useState } from 'react'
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
  const [gameDismissed, setGameDismissed] = useState(false)
  const [wasDevToolsOpen, setWasDevToolsOpen] = useState(isDevToolsOpen)

  if (wasDevToolsOpen !== isDevToolsOpen) {
    setWasDevToolsOpen(isDevToolsOpen)
    if (!isDevToolsOpen) setGameDismissed(false)
  }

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
      {isDevToolsOpen && !gameDismissed && <DinoGame onClose={() => setGameDismissed(true)} />}
    </>
  )
}

export default App
