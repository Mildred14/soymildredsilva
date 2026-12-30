import React, { useState } from 'react'
import { pathFor } from '../routes'
import { ArrowLeft, ArrowRight, CloseIcon, MenuIcon, PlaneIcon } from './Icons'

const LanguageSwitch = ({ t, page }) => {
  const other = t.lang === 'en' ? 'es' : 'en'
  return (
    <div className="lang-switch" role="group" aria-label={t.nav.language}>
      {['en', 'es'].map((code) =>
        code === t.lang ? (
          <span key={code} className="lang-switch__item is-current" aria-current="true">
            {code.toUpperCase()}
          </span>
        ) : (
          <a key={code} className="lang-switch__item" href={pathFor(other, page)} lang={other} hrefLang={other}>
            {code.toUpperCase()}
          </a>
        )
      )}
    </div>
  )
}

const Logo = ({ href }) => (
  <a className="logo" href={href}>
    <span className="logo__mark">
      <PlaneIcon size={22} />
    </span>
    <span className="logo__name">
      MILDRED
      <br />
      SILVA
    </span>
  </a>
)

const Header = ({ t, page }) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const home = pathFor(t.lang, 'home')

  if (page === 'projects') {
    return (
      <header className="header container">
        <Logo href={home} />
        <nav className="header__nav header__nav--simple" aria-label={t.nav.label}>
          <a className="header__link header__back" href={home}>
            <ArrowLeft size={18} />
            {t.nav.backHome}
          </a>
          <a className="header__link header__talk" href={`${home}#contact`}>
            {t.nav.talk}
          </a>
          <LanguageSwitch t={t} page={page} />
        </nav>
      </header>
    )
  }

  const close = () => setMenuOpen(false)
  return (
    <header className="header container">
      <Logo href="#top" />
      <nav className="header__nav" aria-label={t.nav.label}>
        <div className="header__links">
          {t.nav.links.map((link) => (
            <a key={link.href} className="header__link" href={link.href}>
              {link.text}
            </a>
          ))}
          <a className="header__link header__talk" href="#contact">
            {t.nav.talk}
            <ArrowRight size={18} />
          </a>
        </div>
        <LanguageSwitch t={t} page={page} />
        <button
          type="button"
          className="header__menu-button"
          aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </nav>
      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          {t.nav.links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.text}
            </a>
          ))}
          <a className="mobile-menu__talk" href="#contact" onClick={close}>
            {t.nav.talk}
          </a>
        </div>
      )}
    </header>
  )
}

export default Header
