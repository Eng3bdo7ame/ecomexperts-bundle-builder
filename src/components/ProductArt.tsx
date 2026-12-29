interface Props {
  src: string
  alt?: string
  size?: 'sm' | 'card'
  fit?: 'contain' | 'padded'
}

export default function ProductArt({
  src,
  alt = '',
  size = 'card',
  fit = 'contain',
}: Props) {
  if (size === 'sm') {
    const imgClass =
      fit === 'padded' ? 'h-[80%] w-[80%] object-contain' : 'h-full w-full object-contain'
    return (
      <div
        aria-hidden={alt === '' ? true : undefined}
        className="flex h-[41px] w-[41px] shrink-0 items-center justify-center overflow-hidden rounded-[5px] bg-thumb"
      >
        <img src={src} alt={alt} width={41} height={41} className={imgClass} />
      </div>
    )
  }

  const cardImgClass =
    fit === 'padded' ? 'h-[76%] w-[76%] object-contain' : 'h-full w-full object-contain'

  return (
    <div
      aria-hidden={alt === '' ? true : undefined}
      className="flex h-[137px] w-[101px] shrink-0 items-center justify-center overflow-hidden rounded-[5px] bg-thumb md:h-[112px] md:w-full xl:h-[137px] xl:w-[101px] 2xl:h-[144px] 2xl:w-full"
    >
      <img src={src} alt={alt} width={101} height={137} className={cardImgClass} />
    </div>
  )
}
