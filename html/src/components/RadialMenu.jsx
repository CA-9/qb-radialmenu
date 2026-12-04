import { useCallback, useEffect, useRef, useState } from 'react'
import './RadialMenu.css'

const HUB_DIAMETER = 240
const GAP = 18
const RING_THICKNESS = 70

const RING_INNER = HUB_DIAMETER / 2 + GAP
const RING_OUTER = HUB_DIAMETER / 2 + GAP + RING_THICKNESS
const ICON_RADIUS = (RING_INNER + RING_OUTER) / 2
const SIZE = RING_OUTER * 2
const CENTER = SIZE / 2

const ROOT_TITLE = 'Interaction'

const WEDGE_WIDTH = 50

const polar = (cx, cy, r, deg) => {
  const rad = (deg * Math.PI) / 180
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)]
}

const annularSectorPath = (rOut, rIn, a1, a2) => {
  const [o1x, o1y] = polar(CENTER, CENTER, rOut, a1)
  const [o2x, o2y] = polar(CENTER, CENTER, rOut, a2)
  const [i1x, i1y] = polar(CENTER, CENTER, rIn, a1)
  const [i2x, i2y] = polar(CENTER, CENTER, rIn, a2)
  const large = a2 - a1 > 180 ? 1 : 0
  return `M ${o1x} ${o1y} A ${rOut} ${rOut} 0 ${large} 1 ${o2x} ${o2y} L ${i2x} ${i2y} A ${rIn} ${rIn} 0 ${large} 0 ${i1x} ${i1y} Z`
}

const fullDonutPath = (rOut, rIn) =>
  `M ${CENTER - rOut} ${CENTER} A ${rOut} ${rOut} 0 1 0 ${CENTER + rOut} ${CENTER} A ${rOut} ${rOut} 0 1 0 ${CENTER - rOut} ${CENTER} ` +
  `M ${CENTER - rIn} ${CENTER} A ${rIn} ${rIn} 0 1 0 ${CENTER + rIn} ${CENTER} A ${rIn} ${rIn} 0 1 0 ${CENTER - rIn} ${CENTER} Z`

export default function RadialMenu({ visible, items, onSelect, onClose }) {
  const [stack, setStack] = useState([{ title: ROOT_TITLE, items: [] }])
  const [angle, setAngle] = useState(90)
  const stageRef = useRef(null)

  useEffect(() => {
    if (visible) setStack([{ title: ROOT_TITLE, items }])
  }, [visible, items])

  const current = stack[stack.length - 1]
  const currentItems = current.items
  const count = currentItems.length
  const sector = count ? 360 / count : 360
  const startAngle =
    count === 2 || count === 3 ? 90 : count % 2 === 1 ? 90 : 90 + sector / 2

  const onMouseMove = useCallback((e) => {
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    let a = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI
    if (a < 0) a += 360
    setAngle(a)
  }, [])

  useEffect(() => {
    if (!visible) return
    window.addEventListener('mousemove', onMouseMove)
    return () => window.removeEventListener('mousemove', onMouseMove)
  }, [visible, onMouseMove])

  useEffect(() => {
    if (!visible) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [visible, onClose])

  if (!visible) return null

  const rel = (angle - startAngle + 360) % 360
  const active = count ? Math.floor(rel / sector) % count : -1

  const handleItem = (item) => {
    if (item.items && item.items.length) {
      setStack((s) => [...s, { title: item.title, items: item.items }])
      return
    }
    onSelect(item)
  }

  const handleBack = () => {
    if (stack.length > 1) {
      setStack((s) => s.slice(0, -1))
    } else {
      onClose()
    }
  }

  return (
    <div className="rm-overlay">
      <div
        className="rm-stage"
        ref={stageRef}
        style={{ width: SIZE, height: SIZE }}
      >
        <div className="rm-ring" />
        {count > 1 && (
          <svg
            className="rm-wedge"
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
          >
            <path
              d={annularSectorPath(
                RING_OUTER,
                RING_INNER,
                angle - WEDGE_WIDTH / 2,
                angle + WEDGE_WIDTH / 2
              )}
              fill="rgba(255, 85, 0, 0.25)"
            />
          </svg>
        )}
        {count === 1 && (
          <svg
            className="rm-wedge"
            width={SIZE}
            height={SIZE}
            viewBox={`0 0 ${SIZE} ${SIZE}`}
          >
            <path
              d={fullDonutPath(RING_OUTER, RING_INNER)}
              fill="rgba(255, 85, 0, 0.25)"
              fillRule="evenodd"
            />
          </svg>
        )}
        {currentItems.map((item, i) => {
          const a = ((startAngle + i * sector) * Math.PI) / 180
          const x = CENTER + ICON_RADIUS * Math.cos(a)
          const y = CENTER + ICON_RADIUS * Math.sin(a)
          const isActive = i === active
          return (
            <button
              type="button"
              className={`rm-item${isActive ? ' rm-item--active' : ''}`}
              key={item.id ?? i}
              style={{ left: x, top: y }}
              onClick={() => handleItem(item)}
            >
              <i className={`fa-solid fa-${item.icon || 'circle'}`} />
              <span className="rm-item-label">{item.title}</span>
            </button>
          )
        })}
        <div className="rm-hub">
          <span className="rm-hub-title">{current.title}</span>
          <button type="button" className="rm-hub-back" onClick={handleBack}>
            <i className="fa-solid fa-rotate-left" />
          </button>
        </div>
      </div>
    </div>
  )
}
