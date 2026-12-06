import { useRef, useState } from 'react'

/**
 * Unique Mobile-Only 3D Stacked Swipeable Card Deck (md:hidden)
 * - Displays cards stacked in 3D perspective depth with peeking back layers.
 * - Real thumb-drag horizontal swipe with live tilt rotation.
 * - Tap peeking card behind or use quick tabs/arrows to cycle effortlessly.
 */
export default function MobileCardDeck({ items = [], renderCard, getLabel, accentColor = '#67e8f9' }) {
  const [index, setIndex] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startX = useRef(0)
  const startY = useRef(0)
  const lockedAxis = useRef(null)

  const total = items.length
  if (!total) return null

  const safeIndex = index % total

  const goNext = () => setIndex((i) => (i + 1) % total)
  const goPrev = () => setIndex((i) => (i - 1 + total) % total)

  const handleTouchStart = (e) => {
    const t = e.touches[0]
    startX.current = t.clientX
    startY.current = t.clientY
    lockedAxis.current = null
    setDragging(true)
  }

  const handleTouchMove = (e) => {
    const t = e.touches[0]
    const dx = t.clientX - startX.current
    const dy = t.clientY - startY.current

    if (!lockedAxis.current && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      lockedAxis.current = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
    }

    if (lockedAxis.current === 'x') {
      setDragX(Math.max(-140, Math.min(140, dx)))
    }
  }

  const handleTouchEnd = () => {
    if (lockedAxis.current === 'x') {
      if (dragX < -48) goNext()
      else if (dragX > 48) goPrev()
    }
    setDragX(0)
    setDragging(false)
    lockedAxis.current = null
  }

  // Up to 3 visible layers: active front card + 2 peeking cards behind
  const visibleCount = Math.min(3, total)
  const layers = Array.from({ length: visibleCount }, (_, offset) => ({
    offset,
    itemIndex: (safeIndex + offset) % total,
  })).reverse()

  return (
    <div className="w-full min-w-0 overflow-x-clip md:hidden">
      {/* Compact quick-select pill bar */}
      {getLabel && (
        <div className="mb-4 flex max-w-full items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item, i) => {
            const active = i === safeIndex
            return (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-200 ${
                  active
                    ? 'border-cyan-300/70 bg-cyan-300/15 text-cyan-200'
                    : 'border-white/10 bg-white/[0.03] text-white/60'
                }`}
              >
                {getLabel(item, i)}
              </button>
            )
          })}
        </div>
      )}

      {/* 3D Stacked Card Stage */}
      <div
        className="relative select-none overflow-hidden px-1 pt-1 pb-7"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: 'pan-y' }}
      >
        <div className="relative grid">
          {layers.map(({ offset, itemIndex }) => {
            const isFront = offset === 0
            const scale = 1 - offset * 0.055
            const translateY = offset * 14
            const opacity = isFront ? 1 : offset === 1 ? 0.58 : 0.28
            const xShift = isFront ? dragX : 0
            const tilt = isFront ? dragX * 0.045 : offset === 1 ? 1.2 : -1.2

            return (
              <div
                key={itemIndex}
                onClick={!isFront ? goNext : undefined}
                className={`col-start-1 row-start-1 origin-bottom ${
                  dragging && isFront ? '' : 'transition-all duration-300 ease-out'
                } ${!isFront ? 'cursor-pointer' : ''}`}
                style={{
                  zIndex: visibleCount - offset,
                  transform: `translate3d(${xShift}px, ${translateY}px, 0) scale(${scale}) rotate(${tilt}deg)`,
                  opacity,
                  pointerEvents: isFront ? 'auto' : offset === 1 ? 'auto' : 'none',
                }}
                aria-hidden={!isFront}
              >
                <div
                  className={`relative overflow-hidden rounded-2xl border shadow-[0_18px_45px_rgba(0,0,0,0.7)] ${
                    isFront
                      ? 'border-white/16 bg-[#080d1c]'
                      : 'border-white/10 bg-[#0b1124]'
                  }`}
                >
                  {isFront && (
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
                      }}
                    />
                  )}
                  <div className={isFront ? '' : 'opacity-25'}>
                    {renderCard(items[itemIndex], itemIndex, isFront)}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom Deck Controls: Counter, Progress Dots, Swipe Hint, Prev/Next */}
      <div className="mt-1 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs font-semibold text-cyan-300">
            0{safeIndex + 1}
            <span className="text-white/35"> / 0{total}</span>
          </span>
          <div className="flex items-center gap-1">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show card ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  i === safeIndex ? 'w-5 bg-cyan-300' : 'w-1.5 bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-white/40">Swipe</span>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous card"
            className="grid h-9 w-9 place-content-center rounded-full border border-white/15 bg-white/5 text-sm text-white active:scale-95"
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next card"
            className="grid h-9 w-9 place-content-center rounded-full border border-cyan-300/40 bg-cyan-300/12 text-sm text-cyan-200 active:scale-95"
          >
            →
          </button>
        </div>
      </div>
    </div>
  )
}
