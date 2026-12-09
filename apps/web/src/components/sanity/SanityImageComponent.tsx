import type { SanityImage } from '@/types/sanity'
import { Box, type SxProps } from '@mui/material'
import Image from 'next/image'

interface SanityImageComponentProps {
  // May be empty: an image an editor has not added (yet). Then nothing is shown.
  imageData: SanityImage | null | undefined
  width?: number
  alt: string
  sx?: SxProps
}

export const SanityImageComponent = ({ imageData, width, alt, sx }: SanityImageComponentProps) => {
  const url = imageData?.asset?.url
  const metadata = imageData?.asset?.metadata
  const dimensions = metadata?.dimensions

  // Next.js's Image needs the image's address and size. Without them, show nothing.
  if (!url || !dimensions?.width || !dimensions.height) {
    return null
  }
  const imageWidth = dimensions.width
  const imageHeight = dimensions.height
  const aspectRatio = dimensions.aspectRatio ?? imageWidth / imageHeight

  function calcWidth() {
    if (width) {
      return width
    }

    return imageWidth
  }

  function calcHeight() {
    if (width) {
      return width / aspectRatio
    }

    return imageHeight
  }

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        maxWidth: `${calcWidth()}px`,
        maxHeight: `${calcHeight()}px`,
        ...sx, // Merge custom sx props
      }}
    >
      <Image
        placeholder='blur'
        blurDataURL={metadata?.blurHash ?? undefined}
        src={url}
        alt={alt}
        width={calcWidth()}
        height={calcHeight()}
        style={{
          width: '100%',
          height: 'auto',
        }}
      />
    </Box>
  )
}
