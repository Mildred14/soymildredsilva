import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { ArrowUpRight } from '../components/Icons'
import { projects } from '../content/data'
import { pathFor } from '../routes'
import ProjectBadge from '../components/ProjectBadge'

const Projects = ({ t }) => {
  const p = t.projects
  return (
    <div className="site">
      <Header t={t} page="projects" />
      <main>
        <section className="projects-hero">
          <div className="projects-hero__panel">
            <p className="projects-hero__kicker">{p.kicker}</p>
            <h1 className="projects-hero__title">{p.title}</h1>
            <p className="projects-hero__text">{p.intro}</p>
          </div>
        </section>
        <section className="projects-grid container">
          {projects.map((project) => (
            <article key={project.id} id={project.id} className="project-card">
              <img
                className="project-card__image"
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                style={{ objectPosition: project.imagePosition }}
              />
              <div className="project-card__body">
                <div className="project-card__head">
                  <ProjectBadge project={project} size={44} />
                  <div>
                    <h2>{project.name}</h2>
                    <p className="project-card__role">{p.items[project.id].role}</p>
                  </div>
                </div>
                <p className="project-card__text">{p.items[project.id].text}</p>
                {project.tags.length > 0 && (
                  <ul className="tag-list">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
                <a className="project-card__link" href={project.url} target="_blank" rel="noreferrer">
                  {project.isApp ? p.visitApp : p.visitSite}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </section>
        <section className="projects-cta">
          <div className="projects-cta__panel">
            <h2>{p.ctaTitle}</h2>
            <a className="button button--dark" href={`${pathFor(t.lang, 'home')}#contact`}>
              {p.cta}
            </a>
          </div>
        </section>
      </main>
      <Footer t={t} simple />
    </div>
  )
}

export default Projects
