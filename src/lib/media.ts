export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error ?? new Error('Could not read file'))
    reader.readAsDataURL(file)
  })
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Could not load image'))
    image.src = src
  })
}

function shouldCompress(file: File): boolean {
  if (!file.type.startsWith('image/')) return false
  return file.type !== 'image/gif' && file.type !== 'image/svg+xml'
}

async function drawOptimized(
  file: File,
  maxDimension: number,
  quality: number,
  type: string,
): Promise<Blob | null> {
  const dataUrl = await fileToDataUrl(file)
  const image = await loadImage(dataUrl)
  const scale = Math.min(1, maxDimension / Math.max(image.width, image.height))
  if (scale === 1) return null
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)
  const context = canvas.getContext('2d')
  if (!context) return null
  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality)
  })
}

export async function optimizeImageBlob(file: File, maxDimension = 1600, quality = 0.82): Promise<Blob> {
  if (!shouldCompress(file)) return file
  try {
    const blob = await drawOptimized(file, maxDimension, quality, file.type === 'image/png' ? 'image/png' : 'image/jpeg')
    return blob ?? file
  } catch {
    return file
  }
}

export async function optimizeImage(file: File, maxDimension = 1600, quality = 0.82): Promise<string> {
  const dataUrl = await fileToDataUrl(file)
  if (!shouldCompress(file)) return dataUrl
  try {
    const blob = await drawOptimized(file, maxDimension, quality, file.type === 'image/png' ? 'image/png' : 'image/jpeg')
    if (!blob) return dataUrl
    return await fileToDataUrl(new File([blob], 'image', { type: blob.type }))
  } catch {
    return dataUrl
  }
}
