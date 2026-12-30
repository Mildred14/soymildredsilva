import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Testimonials from '../components/Testimonials'
import Contact from '../components/Contact'
import Rich from '../components/Rich'
import ProjectBadge from '../components/ProjectBadge'
import { ArrowRight, CheckIcon, ClockIcon, StepIcon } from '../components/Icons'
import { featuredProjectIds, findProject, tools } from '../content/data'
import { pathFor } from '../routes'
import mildredPhoto from '../assets/images/mildred.jpg'


const Hero = ({ t }) => {
  const h = t.hero
  // Order of the stacked cards, back to front.
  const been = [
    { id: 'salesloft', className: 'been-card--salesloft' },
    { id: 'michelada', className: 'been-card--michelada' },
    { id: 'roverpass', className: 'been-card--roverpass' },
    { id: 'fountain', className: 'been-card--fountain' },
  ]
  return (
    <section id="top" className="hero container">
      <div className="hero__main">
        <div>
          <h1 className="hero__title">{h.title}</h1>
          <p className="hero__subtitle">
            {h.subtitleStart}
            <span className="accent">{h.subtitleAccent}</span>
          </p>
        </div>
        <p className="hero__intro">{h.intro}</p>
        <div className="button-row">
          <a className="button button--primary" href="#contact">
            {h.primary}
          </a>
          <a className="button button--outline" href="#packages">
            {h.secondary}
          </a>
        </div>
        <dl className="stats">
          {h.stats.map((stat) => (
            <div key={stat.label} className="stats__item">
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="hero__been">
        <p className="hero__been-title">{h.beenTitle}</p>
        <ul className="been-stack">
          {been.map(({ id, className }) => {
            const project = findProject(id)
            return (
              <li key={id} className={`been-card ${className}`}>
                <img
                  src={project.logo}
                  alt={`${project.name} logo`}
                  width="40"
                  height="40"
                  className={project.logoCover ? 'is-cover' : ''}
                  style={{ background: project.logoBackground }}
                />
                <p className="been-card__name">{project.name}</p>
                <p className="been-card__text">{h.been[id]}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

const Services = ({ t }) => (
  <section id="services" className="services container">
    <h2 className="title-xl">
      {t.services.title[0]}
      <br />
      {t.services.title[1]}
    </h2>
    <p className="services__intro">{t.services.intro}</p>
    <div className="services__grid">
      {t.services.items.map((item) => (
        <div key={item.title} className="service">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  </section>
)

const Portfolio = ({ t }) => {
  const projectsPath = pathFor(t.lang, 'projects')
  return (
    <section id="projects" className="portfolio">
      <div className="portfolio__panel">
        <div className="portfolio__top">
          <div>
            <p className="portfolio__kicker">{t.portfolio.kicker}</p>
            <h2 className="title-xl">{t.portfolio.title}</h2>
          </div>
          <a className="portfolio__all" href={projectsPath}>
            {t.portfolio.seeAll}
            <span className="portfolio__all-circle">
              <ArrowRight size={28} />
            </span>
          </a>
        </div>
        <div className="portfolio__grid">
          {featuredProjectIds.map((id) => {
            const project = findProject(id)
            return (
              <article key={id} className="portfolio-card">
                <img
                  className="portfolio-card__image"
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  style={{ objectPosition: project.imagePosition }}
                />
                <div className="portfolio-card__bottom">
                  <ProjectBadge project={project} />
                  <div className="portfolio-card__text">
                    <h3>{project.name}</h3>
                    <p>{t.portfolio.cards[id]}</p>
                  </div>
                  <a
                    className="pill-arrow"
                    href={`${projectsPath}#${id}`}
                    aria-label={t.portfolio.seeProject(project.name)}
                  >
                    <ArrowRight />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const Process = ({ t }) => (
  <section className="process">
    <div className="process__inner container">
      <h2 className="process__title">
        {t.process.title[0]}
        <br />
        {t.process.title[1]}
      </h2>
      <ol className="process__steps">
        {t.process.steps.map((step) => (
          <li key={step.icon}>
            <StepIcon name={step.icon} />
            <span className="process__step-title">{step.title}</span>
            <span className="process__step-text">{step.text}</span>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

const Packages = ({ t, onChoose }) => {
  const p = t.packages
  return (
    <section id="packages" className="packages">
      <div className="packages__inner container">
        <div className="packages__intro">
          <p className="kicker">{p.kicker}</p>
          <h2 className="title-l">{p.title}</h2>
          <p className="packages__text">{p.intro}</p>
          <p className="deadline">
            <ClockIcon size={18} />
            {p.deadline}
          </p>
        </div>
        <div className="packages__grid">
          {p.items.map((item, index) => (
            <article key={item.id} className={`package${item.featured ? ' package--featured' : ''}`}>
              {item.featured && <span className="package__popular">{p.popular}</span>}
              <div>
                <h3>{item.name}</h3>
                <p className="package__text">{item.text}</p>
              </div>
              <div className="package__prices">
                <p className="package__was">
                  <s>{item.was}</s>
                  <span className="package__offer">{p.offer}</span>
                </p>
                <p className="package__price">
                  <span className="package__amount">{item.price}</span>
                  <span className="package__currency">MXN</span>
                </p>
              </div>
              <ul className="package__features">
                {item.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <a className="package__cta" href="#contact" onClick={() => onChoose(t.contact.options[index])}>
                {p.cta}
              </a>
            </article>
          ))}
        </div>
        <p className="packages__note">{p.note}</p>
        <p className="packages__custom">
          {p.customStart}
          <a href="#contact" onClick={() => onChoose(t.contact.options[3])}>
            {p.customLink}
          </a>
          {p.customEnd}
        </p>
      </div>
    </section>
  )
}

const About = ({ t }) => (
  <section id="about" className="about">
    <div className="about__inner container">
      <img className="about__photo" src={mildredPhoto} alt={t.about.photoAlt} loading="lazy" />
      <div className="about__text">
        <h2 className="about__title">{t.about.title}</h2>
        <p>
          <Rich text={t.about.text} />
        </p>
        <div className="about__tools">
          <p className="about__tools-title">{t.about.toolsTitle}</p>
          <ul className="tool-list">
            {tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
)

const Faq = ({ t }) => (
  <section id="faq" className="faq container">
    <h2 className="title-l">{t.faq.title}</h2>
    <div className="faq__list">
      {t.faq.items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  </section>
)

const Home = ({ t }) => {
  const [selectedPackage, setSelectedPackage] = useState(null)
  return (
    <div className="site">
      <Header t={t} page="home" />
      <main>
        <Hero t={t} />
        <Services t={t} />
        <Portfolio t={t} />
        <Process t={t} />
        <Packages t={t} onChoose={setSelectedPackage} />
        <Testimonials t={t} />
        <About t={t} />
        <Faq t={t} />
        <Contact t={t} selectedPackage={selectedPackage} />
      </main>
      <Footer t={t} />
    </div>
  )
}

export default Home
