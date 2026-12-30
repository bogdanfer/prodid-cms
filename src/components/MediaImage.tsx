import Image from 'next/image'

import type { Media } from '@/payload-types'
import { isMedia, mediaAlt, mediaUrl } from '@/lib/media'

type MediaImageProps = {
  media: number | Media | null | undefined
  className?: string
  fallbackAlt?: string
}

export function MediaImage({ media, className, fallbackAlt = '' }: MediaImageProps) {
  const url = mediaUrl(media)
  if (!url) return null

  const width = isMedia(media) && media.width ? media.width : 1200
  const height = isMedia(media) && media.height ? media.height : 800

  return (
    <Image
      className={className}
      src={url}
      alt={mediaAlt(media, fallbackAlt)}
      width={width}
      height={height}
    />
  )
}
