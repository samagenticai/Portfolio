import { useRef, useState } from 'react'

/**
 * Unique Mobile-Only 3D Stacked Swipeable Card Deck (md:hidden)
 * - Displays cards stacked in 3D perspective depth with peeking back layers.
 * - Real thumb-drag horizontal swipe with live tilt rotation.
 * - Tap peeking card behind or use quick tabs/arrows to cycle effortlessly.
 */
export default function MobileCardDeck({ items = [], renderCard, getLabel, getAccent, accentColor = '#67e8f9' }) {
  const [index, setIndex] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startX = useRef(0)
  const startY = useRef(0)
  const lockedAxis = useRef(null)

  const total = items.length
  if (!total) return null

  const safeIndex = index % total
  const activeAccent = getAccent ? getAccent(items[safeIndex], safeIndex) || accentColor : accentColor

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
      {/* Compact quick-select pill bar with soft right fade */}
      {getLabel && (
        <div className="mb-4 flex max-w-full items-center gap-1.5 overflow-x-auto pb-1 pr-6 [mask-image:linear-gradient(to_right,black_88%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item, i) => {
            const active = i === safeIndex
            const itemAccent = getAccent ? getAccent(item, i) || accentColor : accentColor
            return (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className="min-h-[34px] shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors duration-200"
                style={
                  active
                    ? {
                        borderColor: `${itemAccent}99`,
                        backgroundColor: `${itemAccent}20`,
                        color: itemAccent,
                      }
                    : {
                        borderColor: 'rgba(255,255,255,0.1)',
                        backgroundColor: 'rgba(255,255,255,0.03)',
                        color: 'rgba(255,255,255,0.62)',
                      }
                }
              >
                {getLabel(item, i)}
              </button>
            )
          })}
        </div>
      )}

      {/* 3D Stacked Card Stage */}
      <div
        className="relative select-none overflow-hidden px-0.5 pt-1 pb-5"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: 'pan-y' }}
      >
        <div className="relative grid">
          {layers.map(({ offset, itemIndex }) => {
            const isFront = offset === 0
            const scale = 1 - offset * 0.045
            const translateY = offset * 10
            const opacity = isFront ? 1 : offset === 1 ? 0.52 : 0.24
            const xShift = isFront ? dragX : 0
            const tilt = isFront ? dragX * 0.04 : offset === 1 ? 1 : -1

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
                        background: `linear-gradient(90deg, transparent, ${activeAccent}, transparent)`,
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

      {/* Sleek Compact Mobile Deck Bar (keeps bottom-right clear for floating Back-to-Top button) */}
      <div className="mt-1 mr-14 flex items-center justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[#070b18]/85 px-2 py-1.5 backdrop-blur-xl">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous card"
          className="inline-flex h-8 items-center gap-1 rounded-xl border border-white/[0.08] bg-white/[0.04] px-2.5 text-xs font-medium text-white/80 transition-colors active:scale-95 hover:bg-white/10"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 3.5 5.5 8 10 12.5" />
          </svg>
          <span>Prev</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold tabular-nums" style={{ color: activeAccent }}>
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
                  i === safeIndex ? 'w-4' : 'w-1.5 bg-white/20'
                }`}
                style={i === safeIndex ? { backgroundColor: activeAccent } : undefined}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next card"
          className="inline-flex h-8 items-center gap-1 rounded-xl px-3 text-xs font-semibold text-[#05060f] transition-[filter,transform] active:scale-95 hover:brightness-110"
          style={{ backgroundColor: activeAccent }}
        >
          <span>Next</span>
          <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 3.5 10.5 8 6 12.5" />
          </svg>
        </button>
      </div>
    </div>
  )
}
