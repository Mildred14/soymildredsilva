import React, { useEffect } from 'react'
import Home from './pages/Home'
import Projects from './pages/Projects'
import en from './content/en'
import es from './content/es'
import { parseLocation } from './routes'
import './styles/site.scss'

const content = { en, es }

const App = ({ pathname = window.location.pathname }) => {
  const { lang, page } = parseLocation(pathname)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = page === 'projects' ? t.meta.projectsTitle : t.meta.homeTitle
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', t.meta.description)
    // Opening /projects#fountain scrolls to that card once the page has drawn.
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1))
      if (target) target.scrollIntoView()
    }
  }, [lang, page, t])

  return page === 'projects' ? <Projects t={t} /> : <Home t={t} />
}

export default App
