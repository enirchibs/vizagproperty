/**
 * Shrinks photos in the browser before they are uploaded to storage.
 * A 12 MP phone photo (3–6 MB) becomes ~100–250 KB at 1600 px, which is
 * still sharp on the property details page and loads far faster.
 */

const MAX_DIMENSION = 1600
const QUALITY = 0.8
const SKIP_BELOW_BYTES = 200 * 1024

let webpSupported: boolean | null = null

function supportsWebp(): boolean {
  if (webpSupported === null) {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    webpSupported = canvas.toDataURL('image/webp').startsWith('data:image/webp')
  }
  return webpSupported
}

async function loadBitmap(file: File): Promise<ImageBitmap | HTMLImageElement> {
  if ('createImageBitmap' in window) {
    try {
      // respects the EXIF orientation of phone photos
      return await createImageBitmap(file, { imageOrientation: 'from-image' })
    } catch {
      // fall through to <img> decoding (e.g. older Safari)
    }
  }
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    return img
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Returns a smaller WebP/JPEG version of an image file, or the original if it can't be improved. */
export async function compressImage(file: File): Promise<File> {
  if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') return file
  if (file.size <= SKIP_BELOW_BYTES) return file

  try {
    const source = await loadBitmap(file)
    const scale = Math.min(1, MAX_DIMENSION / Math.max(source.width, source.height))
    const width = Math.round(source.width * scale)
    const height = Math.round(source.height * scale)

    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx) return file
    ctx.drawImage(source, 0, 0, width, height)
    if ('close' in source) source.close()

    const type = supportsWebp() ? 'image/webp' : 'image/jpeg'
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, QUALITY))
    if (!blob || blob.size >= file.size) return file

    const ext = type === 'image/webp' ? 'webp' : 'jpg'
    const name = file.name.replace(/\.[^.]+$/, '') + '.' + ext
    return new File([blob], name, { type, lastModified: file.lastModified })
  } catch {
    return file // never block an upload because compression failed
  }
}

/** File extension to store an (already compressed) file under. */
export function extensionFor(file: File): string {
  if (file.type === 'image/webp') return 'webp'
  if (file.type === 'image/jpeg') return 'jpg'
  if (file.type === 'image/png') return 'png'
  return (file.name.split('.').pop() || 'jpg').toLowerCase()
}
