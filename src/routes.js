// The site has four addresses: / and /projects in English, /es and /es/projects in Spanish.
// public/_redirects sends every address to index.html, so these work on Netlify.

export const parseLocation = (pathname = '/') => {
  const parts = pathname.toLowerCase().split('/').filter(Boolean)
  const lang = parts[0] === 'es' ? 'es' : 'en'
  const rest = lang === 'es' ? parts.slice(1) : parts
  const page = rest[0] === 'projects' || rest[0] === 'proyectos' ? 'projects' : 'home'
  return { lang, page }
}

export const pathFor = (lang, page) => {
  const base = lang === 'es' ? '/es' : ''
  if (page === 'projects') return `${base}/projects`
  return base || '/'
}
