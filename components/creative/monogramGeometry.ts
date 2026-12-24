import { BufferAttribute, BufferGeometry, Path, Quaternion, ShapeUtils, Vector2, Vector3 } from 'three'

const { cos, sin, PI } = Math
const halfDepth = 5.8
const dotRadius = 5.25
const dotCenter = new Vector3(29.425, -13.65, -0.4)
const dotTilt = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -1.45)
const halfSteps = 26

// Quarter ellipse with either a horizontal or vertical tangent at its start.
function quarter(path: Path, x: number, y: number, horizontal: boolean) {
  const start = path.currentPoint
  const dx = (x - start.x) * 0.552285
  const dy = (y - start.y) * 0.552285
  if (horizontal) path.bezierCurveTo(start.x + dx, start.y, x, y - dy, x, y)
  else path.bezierCurveTo(start.x, start.y + dy, x - dx, y, x, y)
}

// Two nested profiles based on sp.svg. Each stroke has its own inset so the
// bevels meet along the middle of the stroke, even around the bends of the S.
function contours(inset: number) {
  const radius = 1.3 - 1.18 * inset
  const top = 3.77 * inset
  const middle = 3.33 * inset
  const bottom = 4.01 * inset
  const tip = 30 - 1.618 * top
  const cut = 26 - 0.618 * top

  const s = new Path()
  s.moveTo(tip - radius, top)
  s.lineTo(12, top)
  quarter(s, 0.2 + 4.19 * inset, 10.5, true)
  quarter(s, 11, 21 - middle, false)
  s.lineTo(19, 21 - middle)
  quarter(s, 22.3 + 4.27 * inset, 24.3, true)
  quarter(s, 19, 27.6 + bottom, false)
  s.lineTo(1 + bottom + radius, 27.6 + bottom)
  s.quadraticCurveTo(1 + bottom, 27.6 + bottom, 1 + bottom, 27.6 + bottom + radius)
  s.lineTo(1 + bottom, 36 - bottom - radius)
  s.quadraticCurveTo(1 + bottom, 36 - bottom, 1 + bottom + radius, 36 - bottom)
  s.lineTo(19, 36 - bottom)
  quarter(s, 31.3 - 4.27 * inset, 25, true)
  quarter(s, 19.5, 14 + middle, false)
  s.lineTo(12, 14 + middle)
  quarter(s, 9 - 4.19 * inset, 11, true)
  quarter(s, 12, 8 - top, false)
  s.lineTo(cut - radius, 8 - top)
  s.quadraticCurveTo(cut, 8 - top, cut + radius * 0.5, 8 - top - radius)
  s.lineTo(tip - radius * 0.5, top + radius)
  s.quadraticCurveTo(tip, top, tip - radius, top)

  const left = 33 + 4.75 * inset
  const right = 43 - 4.75 * inset
  const p = new Path()
  p.moveTo(49, top)
  p.lineTo(left + radius, top)
  p.quadraticCurveTo(left, top, left, top + radius)
  p.lineTo(left, 36 - top - radius)
  p.quadraticCurveTo(left, 36 - top, left + radius, 36 - top)
  p.lineTo(right - radius, 36 - top)
  p.quadraticCurveTo(right, 36 - top, right, 36 - top - radius)
  p.lineTo(right, 27 - 3 * inset)
  p.quadraticCurveTo(right, 26 - top, 44 - 3 * inset, 26 - top)
  p.lineTo(49, 26 - top)
  quarter(p, 62 - 4.24 * inset, 13, true)
  quarter(p, 49, top, false)

  const counter = new Path()
  counter.moveTo(48, 8 - top)
  quarter(counter, 53 + 4.24 * inset, 13, true)
  quarter(counter, 48, 18 + top, false)
  counter.lineTo(44 - 3 * inset, 18 + top)
  counter.quadraticCurveTo(right, 18 + top, right, 17 + 3 * inset)
  counter.lineTo(right, 9 - 3 * inset)
  counter.quadraticCurveTo(right, 8 - top, 44 - 3 * inset, 8 - top)
  counter.closePath()
  return [s, p, counter]
}

function place(point: Vector2, letter: number) {
  // Compensate for the angle of the camera to preserve the logo's italic slant.
  return new Vector2(point.x - 24 - 0.439 * point.y + (letter === 0 ? -1.425 : 1.425), (18 - point.y) * 1.05)
}

function sample(path: Path, letter: number) {
  return path.curves.flatMap((curve) => {
    const divisions = curve.type === 'LineCurve' ? 1 : curve.type === 'CubicBezierCurve' ? 18 : 5
    return curve
      .getPoints(divisions)
      .slice(0, -1)
      .map((point) => place(point, letter))
  })
}

// Approximate soft shadows inside the letterforms once, in object space.
function exposure(point: Vector3, normal: Vector3, samples: Vector2[]) {
  let shadow = 0
  for (const sample of samples) {
    const dx = sample.x - point.x,
      dy = sample.y - point.y
    const facing = dx * normal.x + dy * normal.y - point.z * normal.z
    if (facing <= 0) continue
    const distance = dx * dx + dy * dy + point.z * point.z + 0.2
    shadow += facing / (distance * Math.sqrt(distance))
  }
  return Math.exp(-2.3 * shadow)
}

export function monogramGeometry() {
  const crest = contours(1)
  const inside = crest.map(sample)
  const [, p, counter] = inside
  const outside = contours(-0.14).map(sample)
  const samples = crest.flatMap((path, letter) =>
    path
      .getSpacedPoints(Math.round(path.getLength() / 4))
      .slice(1)
      .map((p) => place(p, letter)),
  )
  samples.push(new Vector2(dotCenter.x, dotCenter.y))

  const circle = Array.from({ length: 80 }, (_, i) => {
    const a = (i * PI) / 40
    return new Vector2(cos(a), sin(a))
  })
  const loops = [...inside, circle]
  const stride = loops.reduce((sum, loop) => sum + loop.length, 0)
  const count = stride * (halfSteps * 2 + 1)
  const positions = new Float32Array(count * 3)
  const normals = new Float32Array(count * 3)
  const directions = new Float32Array(count * 3)
  const angles = new Float32Array(count)
  const light = new Float32Array(count)
  const indices: number[] = []
  const point = new Vector3(),
    normal = new Vector3(),
    across = new Vector3()
  const tangent = new Vector3(),
    temp = new Vector3()

  // Loft the profiles about a rounded cross section. The angle doubles as
  // the material coordinate so the fluting runs continuously around each bend.
  for (let row = 0; row <= halfSteps * 2; row++) {
    const a = ((row / halfSteps - 1) * PI) / 2
    const c = cos(a),
      s = sin(a)
    const scale = (Math.abs(c) ** 3.05 + Math.abs(s) ** 3.05) ** (-1 / 3.05)
    let offset = row * stride
    for (const [part, loop] of loops.entries()) {
      for (const [i, center] of loop.entries()) {
        const index = offset + i
        if (loop === circle) {
          point.set(center.x * c, center.y * c, s).multiplyScalar(dotRadius)
          point.applyQuaternion(dotTilt).add(dotCenter)
        } else {
          const edge = outside[part][i]
          point.set(
            center.x + (edge.x - center.x) * scale * c,
            center.y + (edge.y - center.y) * scale * c,
            halfDepth * scale * s,
          )
        }
        point.toArray(positions, index * 3)
        angles[index] = a
        if (row < 2 * halfSteps) {
          const next = offset + ((i + 1) % loop.length)
          if (loop !== circle || row !== 0) indices.push(index, next, index + stride)
          if (loop !== circle || row !== 2 * halfSteps - 1) indices.push(index + stride, next, next + stride)
        }
      }
      offset += loop.length
    }
  }

  for (let row = 0; row <= halfSteps * 2; row++) {
    const cap = row === 0 || row === 2 * halfSteps
    let offset = row * stride
    for (const loop of loops) {
      if (cap && loop !== circle && loop !== counter) {
        const holes = loop === p ? [counter] : []
        for (const [i, j, k] of ShapeUtils.triangulateShape(loop, holes)) {
          if (row === 0) indices.push(offset + k, offset + j, offset + i)
          else indices.push(offset + i, offset + j, offset + k)
        }
      }
      for (let i = 0; i < loop.length; i++) {
        const index = offset + i
        point.fromArray(positions, index * 3)
        if (loop === circle) {
          normal.subVectors(point, dotCenter).normalize()
          tangent.set(-loop[i].y, loop[i].x, 0).applyQuaternion(dotTilt)
        } else {
          tangent
            .fromArray(positions, (offset + ((i + 1) % loop.length)) * 3)
            .sub(point)
            .normalize()
          temp
            .fromArray(positions, (offset + ((i + loop.length - 1) % loop.length)) * 3)
            .sub(point)
            .normalize()
          tangent.sub(temp).normalize()
          if (cap) normal.set(0, 0, row === 0 ? -1 : 1)
          else {
            across.fromArray(positions, (index + stride) * 3)
            temp.fromArray(positions, (index - stride) * 3)
            normal.crossVectors(tangent, across.sub(temp)).normalize()
          }
        }
        normal.toArray(normals, index * 3)
        across
          .crossVectors(normal, tangent)
          .normalize()
          .toArray(directions, index * 3)
        // The backs of the letters have identical occlusion to their fronts.
        light[index] =
          loop !== circle && row > halfSteps
            ? light[index - 2 * (row - halfSteps) * stride]
            : exposure(point, normal, samples)
      }
      offset += loop.length
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new BufferAttribute(normals, 3))
  geometry.setAttribute('across', new BufferAttribute(directions, 3))
  geometry.setAttribute('theta', new BufferAttribute(angles, 1))
  geometry.setAttribute('exposure', new BufferAttribute(light, 1))
  geometry.setIndex(indices)
  return geometry
}
