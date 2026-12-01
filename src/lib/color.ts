/** `#8b5cf6` + 0.2 → `rgba(139, 92, 246, 0.2)`. */
export function withAlpha(hex: string, alpha: number): string {
  const value = hex.replace('#', '')
  const int = Number.parseInt(
    value.length === 3
      ? value
          .split('')
          .map((char) => char + char)
          .join('')
      : value,
    16,
  )
  return `rgba(${(int >> 16) & 255}, ${(int >> 8) & 255}, ${int & 255}, ${alpha})`
}

/** React Bits' BorderGlow takes an unpadded `H S L` triplet, not a CSS color. */
export function hexToHslTriplet(hex: string): string {
  const value = hex.replace('#', '')
  const int = Number.parseInt(
    value.length === 3
      ? value
          .split('')
          .map((char) => char + char)
          .join('')
      : value,
    16,
  )
  const r = ((int >> 16) & 255) / 255
  const g = ((int >> 8) & 255) / 255
  const b = (int & 255) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const lightness = (max + min) / 2
  const delta = max - min
  let hue = 0
  let saturation = 0
  if (delta !== 0) {
    saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min)
    if (max === r) hue = (g - b) / delta + (g < b ? 6 : 0)
    else if (max === g) hue = (b - r) / delta + 2
    else hue = (r - g) / delta + 4
    hue *= 60
  }
  return `${Math.round(hue)} ${Math.round(saturation * 100)} ${Math.round(lightness * 100)}`
}
