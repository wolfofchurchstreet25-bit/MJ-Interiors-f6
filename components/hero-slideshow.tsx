export function HeroSlideshow({ images }: { images: { src: string; title: string }[] }) {
  const image = images[0]

  if (!image) return null

  return (
    <>
      <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        <img
          src={image.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-80 md:object-[center_55%]"
          fetchPriority="high"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-background/30 via-background/10 to-transparent backdrop-blur-[2px]" aria-hidden="true" />
    </>
  )
}
