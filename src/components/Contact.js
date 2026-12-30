import React, { useState } from 'react'
import { CheckIcon, MailIcon } from './Icons'

// Netlify Forms reads the hidden form named "contact" in public/index.html when the site is deployed,
// and this form posts the same fields to it. Messages show up in the Netlify dashboard under Forms.
export const FORM_NAME = 'contact'

const encode = (data) => new URLSearchParams(data).toString()

const Contact = ({ t, selectedPackage }) => {
  const c = t.contact
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const fields = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': FORM_NAME, language: t.lang, ...fields }),
      })
      if (!response.ok) throw new Error(`Form error ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch (error) {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__panel">
        <div className="contact__intro">
          <h2 className="title-xl">{c.title}</h2>
          <p className="contact__text">{c.text}</p>
          <p className="contact__email">
            <MailIcon />
            <a href={`mailto:${c.email}`}>{c.email}</a>
          </p>
        </div>
        <form
          className="contact__form"
          name={FORM_NAME}
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="form-name" value={FORM_NAME} />
          <p className="visually-hidden" aria-hidden="true">
            <label>
              Don’t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
          <label className="field">
            {c.name}
            <input name="name" type="text" placeholder={c.namePlaceholder} autoComplete="name" required />
          </label>
          <label className="field">
            {c.emailLabel}
            <input name="email" type="email" placeholder={c.emailPlaceholder} autoComplete="email" required />
          </label>
          <label className="field">
            {c.need}
            <select name="package" defaultValue={selectedPackage || c.options[0]} key={selectedPackage || 'default'}>
              {c.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label className="field">
            {c.message}
            <textarea name="message" rows="4" placeholder={c.messagePlaceholder} required />
          </label>
          <button type="submit" className="contact__send" disabled={status === 'sending'}>
            {status === 'sending' ? c.sending : c.send}
          </button>
          {status === 'sent' && (
            <p role="status" className="form-message form-message--ok">
              <CheckIcon />
              {c.sent}
            </p>
          )}
          {status === 'error' && (
            <p role="alert" className="form-message form-message--error">
              {c.error}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
