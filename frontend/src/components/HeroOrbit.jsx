import { useState } from 'react'
import { scrollToId } from '../lib/scroll.js'

const ORBIT_NODES = [
  { label: 'Web', angle: 0, target: 'services' },
  { label: 'Design', angle: 90, target: 'services' },
  { label: 'SEO', angle: 180, target: 'services' },
  { label: 'Social', angle: 270, target: 'services' },
]

/**
 * Frameless floating 3D animated orbital showpiece for the Hero right space.
 * - Continuously spinning tilted 3D rings + 4 upright orbiting service planets
 * - Interactive magnetic 3D tilt on hover
 * - Click center core to pulse a shockwave and cycle business mode + 3D room mood
 */
export default function HeroOrbit({ mode, onCycleMode }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [rippleKey, setRippleKey] = useState(0)

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    setTilt({ rx: -ny * 20, ry: nx * 20 })
  }

  const handleLeave = () => setTilt({ rx: 0, ry: 0 })

  const handleCoreClick = () => {
    setRippleKey((k) => k + 1)
    onCycleMode?.()
    window.dispatchEvent(new CustomEvent('scene:wave'))
  }

  return (
    <div
      className="pe hidden shrink-0 self-end xl:flex items-center justify-center"
      style={{ width: '250px', height: '250px', perspective: '900px' }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="orbit-float h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
        <div
          className="relative flex h-full w-full items-center justify-center transition-transform duration-300 ease-out"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
        {/* Ambient radial energy glow (frameless, blends into 3D room) */}
        <div
          className="pointer-events-none absolute h-44 w-44 rounded-full blur-3xl transition-colors duration-700"
          style={{ backgroundColor: `${mode.color}28` }}
        />

        {/* Outer dashed SVG telemetry ring */}
        <svg
          className="orbit-spin-slow pointer-events-none absolute h-[228px] w-[228px]"
          viewBox="0 0 240 240"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="120"
            cy="120"
            r="112"
            stroke={mode.color}
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="120"
            cy="120"
            r="84"
            stroke={mode.color}
            strokeOpacity="0.18"
            strokeWidth="1"
          />
          {/* Small glowing ticks on outer ring */}
          <circle cx="120" cy="8" r="2.8" fill={mode.color} />
          <circle cx="232" cy="120" r="2.2" fill={mode.color} fillOpacity="0.7" />
          <circle cx="120" cy="232" r="2.8" fill={mode.color} />
          <circle cx="8" cy="120" r="2.2" fill={mode.color} fillOpacity="0.7" />
        </svg>

        {/* 3D Tilted Gyro Ring A */}
        <div
          className="orbit-gyro-a pointer-events-none absolute h-[196px] w-[196px] rounded-full border transition-colors duration-700"
          style={{
            borderColor: `${mode.color}55`,
            boxShadow: `0 0 18px ${mode.color}30, inset 0 0 18px ${mode.color}18`,
          }}
        />

        {/* 3D Tilted Gyro Ring B */}
        <div
          className="orbit-gyro-b pointer-events-none absolute h-[164px] w-[164px] rounded-full border border-dashed transition-colors duration-700"
          style={{
            borderColor: `${mode.color}45`,
          }}
        />

        {/* Expanding shockwave ripple when clicking center core or switching mode */}
        <span
          key={`${mode.id}-${rippleKey}`}
          className="orbit-ripple pointer-events-none absolute h-20 w-20 rounded-full border-2"
          style={{ borderColor: mode.color }}
        />

        {/* 4 Continuously Orbiting Service Pills (stay upright via counter-spin) */}
        <div className="orbit-track absolute inset-0">
          {ORBIT_NODES.map((node) => (
            <div
              key={node.label}
              className="pointer-events-none absolute inset-0 flex items-start justify-center"
              style={{ transform: `rotate(${node.angle}deg)` }}
            >
              <div
                className="pointer-events-auto -mt-1"
                style={{ transform: `rotate(${-node.angle}deg)` }}
              >
                <button
                  type="button"
                  onClick={() => scrollToId(node.target)}
                  className="orbit-counter-spin group flex items-center gap-1.5 rounded-full border border-white/18 bg-[#070b18]/90 px-3 py-1 text-[11px] font-semibold text-white shadow-[0_6px_20px_rgba(0,0,0,0.65)] backdrop-blur-md transition-colors duration-200 hover:border-white"
                  style={{ boxShadow: `0 0 16px ${mode.color}22` }}
                  title={`Explore ${node.label} services`}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full transition-transform group-hover:scale-125"
                    style={{ backgroundColor: mode.color }}
                  />
                  <span>{node.label}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Center Interactive Glowing Core Orb */}
        <button
          type="button"
          onClick={handleCoreClick}
          className="group relative z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border bg-[#060a17]/90 backdrop-blur-xl transition-transform duration-300 hover:scale-110 active:scale-95"
          style={{
            borderColor: `${mode.color}99`,
            boxShadow: `0 0 32px ${mode.color}45, inset 0 0 20px ${mode.color}25`,
          }}
          title="Click to switch business mode & wave robot"
          aria-label="Switch business mode"
        >
          <span
            className="text-[10px] font-bold uppercase tracking-[0.18em] transition-colors duration-500"
            style={{ color: mode.color }}
          >
            {mode.label}
          </span>
          <span className="mt-0.5 font-mono text-[9px] text-white/55 transition-colors group-hover:text-white">
            Tap ↻
          </span>
        </button>
        </div>
      </div>
    </div>
  )
}
