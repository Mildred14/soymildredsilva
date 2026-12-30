import React, { useEffect, useState } from 'react'
import { reviews } from '../content/data'
import { ArrowLeft, ArrowRight } from './Icons'

const PHONE_QUERY = '(max-width: 759px)'

// Three reviews at a time on wide screens, one on phones.
const usePerView = () => {
  const getValue = () =>
    typeof window !== 'undefined' && window.matchMedia && window.matchMedia(PHONE_QUERY).matches ? 1 : 3
  const [perView, setPerView] = useState(getValue)
  useEffect(() => {
    if (!window.matchMedia) return undefined
    const query = window.matchMedia(PHONE_QUERY)
    const update = () => setPerView(query.matches ? 1 : 3)
    query.addEventListener ? query.addEventListener('change', update) : query.addListener(update)
    return () => (query.removeEventListener ? query.removeEventListener('change', update) : query.removeListener(update))
  }, [])
  return perView
}

const Testimonials = ({ t }) => {
  const [current, setCurrent] = useState(0)
  const perView = usePerView()
  const count = reviews.length
  const visible = Array.from({ length: perView }, (_, i) => reviews[(current + i) % count])

  return (
    <section id="testimonials" className="testimonials container">
      <div className="testimonials__top">
        <h2 className="title-l">{t.testimonials.title}</h2>
        <div className="testimonials__arrows">
          <button
            type="button"
            className="circle-button"
            aria-label={t.testimonials.previous}
            onClick={() => setCurrent((current - 1 + count) % count)}
          >
            <ArrowLeft size={22} />
          </button>
          <button
            type="button"
            className="circle-button circle-button--dark"
            aria-label={t.testimonials.next}
            onClick={() => setCurrent((current + 1) % count)}
          >
            <ArrowRight size={22} />
          </button>
        </div>
      </div>
      <div className="testimonials__list" aria-live="polite" style={{ gridTemplateColumns: `repeat(${perView}, minmax(0, 1fr))` }}>
        {visible.map((review) => (
          <figure key={review.name} className="review">
            <blockquote lang="en">“{review.quote}”</blockquote>
            <figcaption>
              <img src={review.photo} alt="" width="48" height="48" loading="lazy" />
              <span>
                <strong>{review.name}</strong>
                <span>{review.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="testimonials__dots" role="group" aria-label={t.testimonials.choose}>
        {reviews.map((review, index) => (
          <button
            key={review.name}
            type="button"
            aria-label={t.testimonials.show(review.name)}
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
          >
            <span className={index === current ? 'is-current' : ''} />
          </button>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
