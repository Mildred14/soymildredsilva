import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import App from './App'
import { parseLocation, pathFor } from './routes'

beforeAll(() => {
  window.matchMedia =
    window.matchMedia ||
    (() => ({ matches: false, addEventListener: () => {}, removeEventListener: () => {} }))
  window.HTMLElement.prototype.scrollIntoView = () => {}
})

describe('routes', () => {
  it('reads the language and page from the address', () => {
    expect(parseLocation('/')).toEqual({ lang: 'en', page: 'home' })
    expect(parseLocation('/es')).toEqual({ lang: 'es', page: 'home' })
    expect(parseLocation('/projects')).toEqual({ lang: 'en', page: 'projects' })
    expect(parseLocation('/es/projects/')).toEqual({ lang: 'es', page: 'projects' })
  })

  it('builds the address for each page', () => {
    expect(pathFor('en', 'home')).toBe('/')
    expect(pathFor('es', 'home')).toBe('/es')
    expect(pathFor('en', 'projects')).toBe('/projects')
    expect(pathFor('es', 'projects')).toBe('/es/projects')
  })
})

describe('home page', () => {
  it('shows the English home page', () => {
    render(<App pathname="/" />)
    expect(screen.getByRole('heading', { level: 1, name: 'TRANSFORMING IDEAS' })).toBeInTheDocument()
    expect(screen.getByText('Clear packages, fixed prices')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'ES' })).toHaveAttribute('href', '/es')
    expect(document.documentElement.lang).toBe('en')
  })

  it('shows the Spanish home page', () => {
    render(<App pathname="/es" />)
    expect(screen.getByRole('heading', { level: 1, name: 'TRANSFORMANDO IDEAS' })).toBeInTheDocument()
    expect(screen.getByText('Paquetes claros, precios fijos')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'EN' })).toHaveAttribute('href', '/')
    expect(document.documentElement.lang).toBe('es')
  })

  it('moves between reviews', () => {
    render(<App pathname="/" />)
    expect(screen.getAllByRole('figure')[0]).toHaveTextContent('Naomi Pohl')
    fireEvent.click(screen.getByRole('button', { name: 'Next review' }))
    expect(screen.getAllByRole('figure')[0]).toHaveTextContent('Wade Hundley')
  })

  it('picks the package in the form when you ask about it', () => {
    render(<App pathname="/" />)
    fireEvent.click(screen.getAllByRole('link', { name: 'Request info' })[1])
    expect(screen.getByLabelText('What do you need?')).toHaveValue('Business Website')
  })
})

describe('contact form', () => {
  afterEach(() => {
    delete global.fetch
  })

  const fillForm = () => {
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ana' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ana@example.com' } })
    fireEvent.change(screen.getByLabelText('Tell me about your project'), { target: { value: 'A site for my bakery' } })
    fireEvent.click(screen.getByRole('button', { name: 'Send message' }))
  }

  it('sends the message to Netlify Forms', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: true }))
    render(<App pathname="/" />)
    fillForm()
    expect(await screen.findByRole('status')).toHaveTextContent('Thanks! Your message is on its way.')
    const [url, options] = global.fetch.mock.calls[0]
    expect(url).toBe('/')
    const body = new URLSearchParams(options.body)
    expect(body.get('form-name')).toBe('contact')
    expect(body.get('name')).toBe('Ana')
    expect(body.get('package')).toBe('Landing Page')
    expect(body.get('language')).toBe('en')
  })

  it('says so when the message could not be sent', async () => {
    global.fetch = jest.fn(() => Promise.resolve({ ok: false, status: 500 }))
    render(<App pathname="/" />)
    fillForm()
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('couldn’t be sent'))
  })
})

describe('projects page', () => {
  it('lists every project in Spanish', () => {
    render(<App pathname="/es/projects" />)
    expect(screen.getByRole('heading', { level: 1, name: 'TODOS MIS PROYECTOS' })).toBeInTheDocument()
    ;['Cremería Lider', 'Fountain', 'Salesloft', 'Roverpass', 'michelada.io'].forEach((name) =>
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    )
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/es')
  })
})
