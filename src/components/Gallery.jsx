import { useCallback, useEffect, useState } from 'react'
import { gallery } from '../data.js'

export default function Gallery() {
  const [active, setActive] = useState(null)
  const count = gallery.length
  const current = gallery[active]

  const step = useCallback((dir) => setActive((i) => (i + dir + count) % count), [count])

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.target instanceof HTMLVideoElement) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active, step])

  return (
    <section id="gallery" className="section gallery">
      <div className="wrap">
        <p className="kicker">04 · Gallery</p>
        <h2 className="heading">Every match has a story</h2>
        <div className="photo-wall">
          {gallery.map((g, i) => (
            <button
              key={g.src}
              className={g.poster ? 'photo photo-video' : 'photo'}
              onClick={() => setActive(i)}
              aria-label={`Open ${g.poster ? 'video' : 'photo'}: ${g.caption}`}
            >
              <img src={g.poster ?? g.src} alt={g.caption} loading="lazy" />
              <span>{g.caption}</span>
            </button>
          ))}
        </div>
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.caption} onClick={() => setActive(null)}>
          <button className="lightbox-close" aria-label="Close" onClick={() => setActive(null)}>×</button>
          <button className="lightbox-nav prev" aria-label="Previous gallery item" onClick={(e) => { e.stopPropagation(); step(-1) }}>‹</button>
          <figure onClick={(e) => e.stopPropagation()}>
            {current.poster ? (
              <video key={current.src} src={current.src} poster={current.poster} controls playsInline preload="metadata" aria-label={current.caption} />
            ) : (
              <img src={current.src} alt={current.caption} />
            )}
            <figcaption>
              {current.caption}
              <small>{active + 1} / {count}</small>
            </figcaption>
          </figure>
          <button className="lightbox-nav next" aria-label="Next gallery item" onClick={(e) => { e.stopPropagation(); step(1) }}>›</button>
        </div>
      )}
    </section>
  )
}
