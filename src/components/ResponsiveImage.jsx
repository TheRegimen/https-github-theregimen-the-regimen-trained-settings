export function ResponsiveImage({
  image,
  alt,
  sizes = '100vw',
  priority = false,
  ...props
}) {
  return (
    <img
      {...props}
      src={image.src}
      srcSet={image.srcSet}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  )
}
