import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Intro from '@/components/intro/Intro'
import Home from '@/pages/Home'
import About from '@/pages/About'
import Education from '@/pages/Education'
import Projects from '@/pages/Projects'
import Skills from '@/pages/Skills'
import Achievements from '@/pages/Achievements'
import PageTransition from '@/components/transitions/PageTransition'
import MouseGlow from '@/components/common/MouseGlow'
import BackToTop from '@/components/common/BackToTop'

function App() {
  const [showIntro, setShowIntro] = useState(true)

  return (
    <PageTransition>
      <div className="min-h-screen bg-white text-black font-sans relative">
        <MouseGlow />
        <BackToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/education" element={<Education />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="*" element={<Home />} />
        </Routes>

        {/* Intro sequence overlay */}
        {showIntro && <Intro onComplete={() => setShowIntro(false)} />}
      </div>
    </PageTransition>
  )
}

export default App

