'use client'

import { useEffect, useRef, useState } from 'react'

type Pose = 'left' | 'center' | 'right'

const poses: Pose[] = ['left', 'center', 'right']

const stickers = [
  { label: 'PM @ Taabi', className: 'sticker-a', depth: 18 },
  { label: '0 → 1', className: 'sticker-b', depth: -22 },
  { label: '₹3L+ MRR', className: 'sticker-c', depth: 26 },
  { label: 'ex-HyperVerge', className: 'sticker-d', depth: -16 },
]

export function AvatarHero() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [pose, setPose] = useState<Pose>('center')
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const onMove = (event: PointerEvent) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const stage = stageRef.current
        if (!stage) return
        const rect = stage.getBoundingClientRect()
        // -1 … 1 relative to the avatar's centre
        const nx = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2)))
        const ny = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2)))
        setTilt({ x: nx, y: ny })
        setPose(nx < -0.28 ? 'left' : nx > 0.28 ? 'right' : 'center')
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <section className="avatar-hero" id="top">
      <div className="avatar-hero-grain" aria-hidden="true" />

      <h1 className="avatar-hero-title">
        <span className="avatar-hero-script">About Shubh</span>
        <span className="sr-only"> — Shubh Radia, Product Manager &amp; Builder</span>
      </h1>

      <div
        ref={stageRef}
        className="avatar-stage"
        style={{
          transform: `perspective(1200px) rotateY(${tilt.x * 6}deg) rotateX(${-tilt.y * 4}deg)`,
        }}
      >
        <div className="avatar-frame">
          {poses.map((p) => (
            <img
              key={p}
              src={`/avatar/shubh-${p}.webp`}
              alt={p === 'center' ? 'Illustrated 3D avatar of Shubh Radia wearing amber glasses and a purple t-shirt' : ''}
              aria-hidden={p === 'center' ? undefined : true}
              className={`avatar-pose ${pose === p ? 'is-active' : ''}`}
              fetchPriority={p === 'center' ? 'high' : 'low'}
              draggable={false}
            />
          ))}
        </div>
        {stickers.map((s) => (
          <span
            key={s.label}
            className={`avatar-sticker ${s.className}`}
            aria-hidden="true"
            style={{ transform: `translate(${tilt.x * s.depth}px, ${tilt.y * s.depth * 0.6}px)` }}
          >
            {s.label}
          </span>
        ))}
      </div>

      <div className="avatar-hero-bio">
        <p>
          Hi, I&apos;m Shubh — a product manager who connects the dots between messy systems and clear decisions. I build
          enterprise SaaS for logistics, and small tools on the side.
        </p>
        <div className="hero-actions">
          <a className="primary-link" href="#work">
            See selected work
          </a>
          <a
            className="secondary-link"
            href="https://drive.google.com/file/d/1OaGpVz7F6UDeIeHsFCyLnjjdgJm6yu_c/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            View resume
          </a>
        </div>
      </div>

      <a className="avatar-scroll-cue" href="#story" aria-label="Scroll to story">
        scroll
      </a>
    </section>
  )
}
