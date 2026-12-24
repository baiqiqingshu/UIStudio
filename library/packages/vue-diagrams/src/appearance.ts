import type { FishboneAppearance } from './types'

export const HEAD_WIDTH_LIMITS = { min: 240, max: 960 } as const

export const fishboneAppearanceOptions = {
  headStyle: [
    'fish',
    'slim',
    'shark',
    'roundfish',
    'carp',
    'sunfish',
    'triangle',
    'rounded',
    'label'
  ],
  tailStyle: ['fork', 'fan', 'crescent', 'chevron'],
  spineStyle: ['tapered', 'vertebrae', 'double', 'line'],
  boneStyle: ['curved', 'tapered', 'jointed', 'straight'],
  categoryStyle: ['fin', 'pill', 'ribbon', 'outline'],
  causeStyle: ['dot', 'card', 'underline']
} as const satisfies { [K in keyof FishboneAppearance]: readonly FishboneAppearance[K][] }

// Nominal width, minimum height, safe text width, center X/Y and usable height ratio.
// The last three values are relative to the silhouette drawn by paintHead.
const headProfiles = {
  fish: [300, 160, 144, 0.465, 0.57, 0.3],
  slim: [300, 108, 158, 0.445, 0.5, 0.4],
  shark: [300, 184, 132, 0.4, 0.6, 0.36],
  roundfish: [340, 240, 158, 0.36, 0.5, 0.52],
  carp: [340, 230, 158, 0.43, 0.54, 0.4],
  sunfish: [340, 260, 132, 0.4, 0.6, 0.36],
  triangle: [340, 240, 144, 0.36, 0.5, 0.4],
  rounded: [300, 108, 246, 0.5, 0.5, 0.74],
  label: [300, 108, 258, 0.5, 0.5, 0.8]
} as const

export function fishHeadMetrics(
  style: FishboneAppearance['headStyle'],
  headWidth?: number,
  labelWidth = 0
) {
  const [baseWidth, minHeight, safeWidth, textCenter, textY, textHeightRatio] = headProfiles[style]
  // Beyond two lines, share growth between width and height instead of stretching one axis.
  const scale = Math.sqrt(Math.max(1, labelWidth / (2 * safeWidth)))
  const width = headWidth ?? Math.min(HEAD_WIDTH_LIMITS.max, Math.ceil(baseWidth * scale))
  return {
    width,
    minHeight,
    textWidth: (safeWidth * width) / baseWidth,
    textCenter,
    textY,
    textHeightRatio
  }
}

/** Same interpolation used by the painted rib and its cause attachments. */
export function bonePoint(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  t: number,
  style: FishboneAppearance['boneStyle']
) {
  const bend =
    style === 'curved' ? 60 * t * (1 - t) : style === 'jointed' ? 18 * (1 - Math.abs(2 * t - 1)) : 0
  return { x: x1 + (x2 - x1) * t + bend, y: y1 + (y2 - y1) * t }
}
