import React from 'react'
import { links } from '../content/data'
import { LinkedInIcon } from './Icons'

const Footer = ({ t, simple = false }) => (
  <footer className={`footer${simple ? ' footer--simple' : ''}`}>
    <div className="footer__inner container">
      <p className="footer__copyright">{t.footer.copyright}</p>
      {!simple && (
        <nav aria-label={t.footer.social} className="footer__social">
          <a href={links.linkedin} aria-label="LinkedIn" className="round-icon" target="_blank" rel="noreferrer">
            <LinkedInIcon />
          </a>
        </nav>
      )}
    </div>
  </footer>
)

export default Footer
