'use client'

import { useEffect, useState } from 'react'

export function HeroSlideshow({ images }: { images: { src: string; title: string }[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || images.length < 2) return
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length)
    }, 6000)
    return () => window.clearInterval(interval)
  }, [images.length, isPaused])

  return (
    <>
      <div className="absolute inset-0 -z-20" aria-hidden="true">
        {images.map((image, index) => (
          <img
            key={image.src}
            src={image.src}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`}
            fetchPriority={index === 0 ? 'high' : 'auto'}
          />
        ))}
      </div>
      <div className="absolute inset-0 -z-10 bg-foreground/45" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground/60 via-foreground/25 to-transparent" aria-hidden="true" />
      <button
        type="button"
        onClick={() => setIsPaused((paused) => !paused)}
        aria-pressed={isPaused}
        className="absolute bottom-5 right-5 z-10 rounded-full border border-background/50 bg-foreground/35 px-3 py-2 text-xs font-medium text-background backdrop-blur-sm transition hover:bg-foreground/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background md:bottom-8 md:right-8"
      >
        {isPaused ? 'Play slideshow' : 'Pause slideshow'}
      </button>
      <span className="sr-only" aria-live="polite">
        {images[activeIndex]?.title}
      </span>
    </>
  )
}
