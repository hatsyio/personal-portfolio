import { useLayoutEffect } from 'react'
import { Navigation } from '../components/Navigation'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Projects } from '../components/Projects'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'

export function Home() {
  useLayoutEffect(() => {
    const sectionId = window.location.hash.slice(1)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <div id="top" className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

