import type { CSSProperties } from 'react'

export interface SceneSize {
  width: number
  height: number
}

/** Left, top, right, bottom. */
export type Box = [number, number, number, number]
/** Left, top, width, height. */
export type Crop = [number, number, number, number]

const percent = (part: number, whole: number) => `${(part / whole) * 100}%`

function placedStyle([x, y, width, height]: Crop, scene: SceneSize): CSSProperties {
  return {
    '--x': percent(x, scene.width),
    '--y': percent(y, scene.height),
    '--w': percent(width, scene.width),
    '--h': percent(height, scene.height),
  } as CSSProperties
}

/** Clips a box to the scene, then shrinks it by a share of its own size on each side. */
function hitArea([x0, y0, x1, y1]: Box, scene: SceneSize, insetX = 0, insetY = 0): Crop {
  const left = Math.max(0, x0)
  const top = Math.max(0, y0)
  const width = Math.min(scene.width, x1) - left
  const height = y1 - top
  return [
    left + width * insetX,
    top + height * insetY,
    width * (1 - 2 * insetX),
    height * (1 - 2 * insetY),
  ]
}

interface HotspotGeometry {
  box: Box
  scene: SceneSize
  crop?: Crop
  insetX?: number
  insetY?: number
}

/** Styles for a hotspot over a render, and for the "lifted" crop inside it. */
export function hotspotStyles({ box, scene, crop, insetX, insetY }: HotspotGeometry) {
  const area = hitArea(box, scene, insetX, insetY)
  const [x, y, width, height] = area
  return {
    area: placedStyle(area, scene),
    lifted: crop && placedStyle([crop[0] - x, crop[1] - y, crop[2], crop[3]], { width, height }),
  }
}

export function centreStyle([x0, y0, x1, y1]: Box, scene: SceneSize): CSSProperties {
  return { left: percent((x0 + x1) / 2, scene.width), top: percent((y0 + y1) / 2, scene.height) }
}
