const placeholder = '/placeholder.svg'

export default function ProductImage({ src, alt }) {
  function showPlaceholder(event) {
    const image = event.currentTarget
    if (image.getAttribute('src') !== placeholder) image.src = placeholder
  }

  return <img src={src || placeholder} alt={alt} onError={showPlaceholder} />
}
