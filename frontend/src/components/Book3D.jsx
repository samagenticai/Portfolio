import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Web Audio API synthesized subtle paper & wood slide sound
 */
function playPaperSound(type = 'paper') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const dur = type === 'wood-slide' ? 0.22 : 0.16
    const bufferSize = Math.floor(ctx.sampleRate * dur)
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)

    for (let i = 0; i < bufferSize; i++) {
      const progress = i / bufferSize
      const envelope = Math.sin(progress * Math.PI)
      data[i] = (Math.random() * 2 - 1) * envelope * (type === 'wood-slide' ? 0.05 : 0.035)
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(type === 'wood-slide' ? 800 : 1500, ctx.currentTime)
    filter.frequency.exponentialRampToValueAtTime(type === 'wood-slide' ? 400 : 1200, ctx.currentTime + dur)
    filter.Q.value = 1.0

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.01, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0.045, ctx.currentTime + dur * 0.4)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur)

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    noise.start()
    noise.onended = () => {
      noise.disconnect()
      ctx.close()
    }
  } catch {
    // Graceful fallback
  }
}

function BookOpenIcon({ className = 'h-4 w-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}

function ExternalLinkIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

const hasLiveUrl = (project) => Boolean(project?.live && project.live.trim() && project.live.trim() !== '#')

/**
 * Standing Book Spine on the Desktop Illuminated Almari Shelf
 * Wobbles on hover, updates the live spotlight preview, and pulls out smoothly on click.
 */
function AlmariStandingBook({ project, index, isFocused, onFocus, onPullOut, isPulling }) {
  const hue = project.hue ?? 200
  const accentColor = `hsl(${hue}, 90%, 66%)`

  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        onClick={() => onPullOut(index)}
        onMouseEnter={() => {
          onFocus(index)
          playPaperSound('paper')
        }}
        onFocus={() => onFocus(index)}
        className={`book-shelf-item group relative flex flex-col justify-between overflow-hidden rounded-xl border p-3 text-center select-none ${
          isPulling ? 'anim-pull-out-slow' : ''
        }`}
        style={{
          width: '90px',
          height: '260px',
          background: `linear-gradient(165deg, hsl(${hue}, 42%, 18%) 0%, hsl(${hue}, 45%, 10%) 52%, #070b17 100%)`,
          borderColor: isFocused ? `hsl(${hue}, 90%, 64%, 0.85)` : 'rgba(255,255,255,0.12)',
          boxShadow: isFocused
            ? `0 22px 40px rgba(0,0,0,0.8), 0 0 28px hsl(${hue}, 90%, 58%, 0.32), inset 0 1px 0 rgba(255,255,255,0.28)`
            : `0 16px 30px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.14)`,
        }}
        title={`Pull out ${project.title}`}
      >
        {/* Subtle modern glass diagonal sheen */}
        <span
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 38%, transparent 55%)',
          }}
        />

        {/* Sleek Left Vertical Accent Edge Bar */}
        <span
          className="pointer-events-none absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full transition-opacity duration-300"
          style={{
            backgroundColor: accentColor,
            opacity: isFocused ? 1 : 0.45,
            boxShadow: isFocused ? `0 0 12px ${accentColor}` : 'none',
          }}
        />

        {/* Top Modern Volume Pill */}
        <div className="relative z-10 pt-1">
          <span
            className="inline-flex h-6 w-9 items-center justify-center rounded-md border tabular-nums text-[10px] font-bold"
            style={{
              borderColor: `${accentColor}55`,
              backgroundColor: `${accentColor}1c`,
              color: accentColor,
            }}
          >
            0{index + 1}
          </span>
        </div>

        {/* Crisp Upright Vertical Title */}
        <div className="relative z-10 my-auto flex flex-1 items-center justify-center overflow-hidden py-1">
          <span
            className="inline-block whitespace-nowrap rotate-180 text-[12px] font-bold uppercase tracking-[0.18em] text-white/95"
            style={{
              writingMode: 'vertical-rl',
              textShadow: isFocused ? `0 0 14px hsl(${hue}, 90%, 60%, 0.55)` : 'none',
            }}
          >
            {project.spineTitle || project.title}
          </span>
        </div>

        {/* Bottom Minimal Studio Signature & Indicator */}
        <div className="relative z-10 flex flex-col items-center gap-1.5 pb-0.5">
          <span className="tabular-nums text-[9px] tracking-widest text-white/45">{project.year}</span>
          <span
            className="h-1 w-8 rounded-full transition-all duration-300"
            style={{
              backgroundColor: accentColor,
              opacity: isFocused ? 1 : 0.5,
              boxShadow: isFocused ? `0 0 10px ${accentColor}` : 'none',
            }}
          />
        </div>
      </button>

      {/* Soft Ambient Color Reflection on Glass Shelf Underneath */}
      <span
        className="pointer-events-none mt-1 h-1.5 w-14 rounded-full blur-sm transition-opacity duration-300"
        style={{
          backgroundColor: accentColor,
          opacity: isFocused ? 0.55 : 0.14,
        }}
      />
    </div>
  )
}

/**
 * Unique Mobile 3D Cover-Flow Bookshelf Carousel
 * Displays realistic 3D hardcover books angled along an illuminated walnut shelf rail.
 * Supports thumb-drag swiping, tapping peeking side books, and 1-tap opening.
 */
function MobileBookCoverFlow({ projects, activeIdx, onChangeIdx, onOpenVolume }) {
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startX = useRef(0)
  const startY = useRef(0)
  const axis = useRef(null)
  const total = projects.length

  const goNext = () => {
    playPaperSound('wood-slide')
    onChangeIdx((activeIdx + 1) % total)
  }
  const goPrev = () => {
    playPaperSound('wood-slide')
    onChangeIdx((activeIdx - 1 + total) % total)
  }

  const onTouchStart = (e) => {
    const t = e.touches[0]
    startX.current = t.clientX
    startY.current = t.clientY
    axis.current = null
    setDragging(true)
  }

  const onTouchMove = (e) => {
    const t = e.touches[0]
    const dx = t.clientX - startX.current
    const dy = t.clientY - startY.current
    if (!axis.current && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      axis.current = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'
    }
    if (axis.current === 'x') {
      setDragX(Math.max(-110, Math.min(110, dx)))
    }
  }

  const onTouchEnd = () => {
    if (axis.current === 'x') {
      if (dragX < -42) goNext()
      else if (dragX > 42) goPrev()
    }
    setDragX(0)
    setDragging(false)
    axis.current = null
  }

  const prevIdx = (activeIdx - 1 + total) % total
  const nextIdx = (activeIdx + 1) % total
  const activeBook = projects[activeIdx]
  const activeHue = activeBook?.hue ?? 200
  const activeAccent = `hsl(${activeHue}, 88%, 65%)`

  const slots = [
    { idx: prevIdx, pos: -1 },
    { idx: nextIdx, pos: 1 },
    { idx: activeIdx, pos: 0 },
  ]

  return (
    <div className="w-full min-w-0 overflow-x-clip md:hidden">
      {/* Quick Volume Pills */}
      <div className="mb-4 flex max-w-full items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {projects.map((p, i) => {
          const active = i === activeIdx
          return (
            <button
              key={p._id || i}
              type="button"
              onClick={() => {
                playPaperSound('paper')
                onChangeIdx(i)
              }}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                active
                  ? 'border-cyan-300/70 bg-cyan-300/15 text-cyan-200'
                  : 'border-white/10 bg-white/[0.03] text-white/60'
              }`}
            >
              0{i + 1} · {p.spineTitle || p.title}
            </button>
          )
        })}
      </div>

      {/* Illuminated 3D Cover-Flow Stage */}
      <div
        className="almari-cabinet relative overflow-hidden px-3 pt-6 pb-0"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{ touchAction: 'pan-y' }}
      >
        {/* Dynamic Top Spotlight Matching Active Volume */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-40 transition-all duration-500"
          style={{
            background: `radial-gradient(ellipse 75% 65% at 50% 0%, hsl(${activeHue}, 90%, 60%, 0.18) 0%, transparent 72%)`,
          }}
        />
        <div
          className="almari-led-strip pointer-events-none relative mx-auto mb-4 h-[2px] w-3/4 rounded-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${activeAccent}, transparent)`,
            boxShadow: `0 2px 20px 2px hsl(${activeHue}, 90%, 60%, 0.45)`,
          }}
        />

        {/* 3D Books Row */}
        <div
          className="relative mx-auto flex h-[306px] w-full items-end justify-center pb-5"
          style={{ perspective: '1000px' }}
        >
          {slots.map(({ idx, pos }) => {
            const book = projects[idx]
            const hue = book?.hue ?? 200
            const accent = `hsl(${hue}, 88%, 65%)`
            const isCenter = pos === 0
            const baseX = pos * 92
            const x = baseX + (isCenter ? dragX : dragX * 0.35)
            const rotY = pos === -1 ? 30 : pos === 1 ? -30 : dragX * 0.12
            const scale = isCenter ? 1 : 0.76
            const opacity = isCenter ? 1 : 0.45

            return (
              <div
                key={`${idx}-${pos}`}
                onClick={() => {
                  if (isCenter) onOpenVolume(idx)
                  else if (pos === -1) goPrev()
                  else goNext()
                }}
                className={`absolute bottom-5 cursor-pointer select-none ${
                  dragging ? '' : 'transition-all duration-350 ease-out'
                }`}
                style={{
                  width: 'min(206px, 64vw)',
                  height: '272px',
                  zIndex: isCenter ? 30 : 10,
                  transform: `translate3d(${x}px, 0, ${isCenter ? 20 : -40}px) rotateY(${rotY}deg) scale(${scale})`,
                  opacity,
                }}
              >
                {/* Ground Shadow */}
                <div className="pointer-events-none absolute -bottom-3 left-3 right-3 h-5 rounded-[50%] bg-black/90 blur-md" />

                {/* Left 3D Spine Thickness */}
                <div
                  className="pointer-events-none absolute bottom-0 left-0 top-0 w-3.5 rounded-l-md border-y border-l border-white/15"
                  style={{ backgroundColor: `hsl(${hue}, 65%, 10%)` }}
                />

                {/* Right Stacked Paper Pages Edge */}
                <div className="book-paper-edge pointer-events-none absolute bottom-1.5 right-0 top-1.5 w-2.5 translate-x-1 rounded-r-sm" />

                {/* Front Hardcover */}
                <div
                  className="relative ml-2.5 flex h-full flex-col justify-between overflow-hidden rounded-r-xl rounded-l-sm border p-4 shadow-2xl"
                  style={{
                    background: `radial-gradient(circle at 80% 20%, hsl(${hue}, 68%, 20%) 0%, hsl(${hue}, 65%, 10%) 55%, #070913 100%)`,
                    borderColor: isCenter ? `hsl(${hue}, 82%, 55%, 0.65)` : 'rgba(255,255,255,0.12)',
                  }}
                >
                  {/* Top Sleek Accent Hairline */}
                  {isCenter && (
                    <span
                      className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
                      }}
                    />
                  )}

                  {/* Decorative Inner Foil Frame */}
                  <div className="pointer-events-none absolute inset-2.5 rounded-lg border border-white/10" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded border border-amber-400/35 bg-amber-500/15 px-1.5 py-0.5 tabular-nums text-[9px] uppercase tracking-wider text-amber-200">
                      {book.volume || `VOL. 0${idx + 1}`}
                    </span>
                    <span className="tabular-nums text-[10px] font-bold" style={{ color: accent }}>
                      {book.year}
                    </span>
                  </div>

                  <div className="relative z-10 my-auto py-2 text-center">
                    <div
                      className="mx-auto mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5"
                      style={{ boxShadow: `0 0 18px hsl(${hue}, 80%, 50%, 0.25)` }}
                    >
                      <span className="tabular-nums text-base font-bold" style={{ color: accent }}>
                        {book.title.slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                    <h4 className="text-base font-bold leading-snug text-white">
                      {book.title}
                    </h4>
                    <p className="mt-1 text-[11px] text-white/60">{book.industry}</p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5">
                    <span className="text-[10px] font-medium text-emerald-300/90">Live Demo</span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold" style={{ color: accent }}>
                      <span>Open</span>
                      <span>→</span>
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Illuminated Smoked-Glass Shelf Rail */}
        <div className="almari-plank -mx-3 flex h-8 items-center justify-between px-4">
          <span className="tabular-nums text-[9px] uppercase tracking-widest text-white/55">
            Swipe Shelf · Tap Book to Read
          </span>
          <span className="tabular-nums text-[9px] font-semibold" style={{ color: activeAccent }}>
            0{activeIdx + 1} / 0{total}
          </span>
        </div>
      </div>

      {/* Bottom Easy Action Bar for Mobile */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous book"
            className="grid h-10 w-10 place-content-center rounded-full border border-white/15 bg-white/5 text-sm text-white active:scale-95"
          >
            ←
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next book"
            className="grid h-10 w-10 place-content-center rounded-full border border-white/15 bg-white/5 text-sm text-white active:scale-95"
          >
            →
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpenVolume(activeIdx)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-white active:scale-95"
        >
          <BookOpenIcon className="h-3.5 w-3.5" />
          <span>Details</span>
        </button>

        {hasLiveUrl(activeBook) && (
          <a
            href={activeBook.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold text-[#05060f] shadow-lg transition-transform active:scale-95"
            style={{ backgroundColor: activeAccent }}
          >
            <span>Live Demo</span>
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </div>
  )
}

const CHAPTER_TABS = [
  { page: 1, label: 'Goal' },
  { page: 2, label: 'Our Work' },
  { page: 3, label: 'Deliverables' },
  { page: 4, label: 'Quote' },
]

/**
 * 3D Portfolio Showcase:
 * - Desktop: Illuminated Walnut Almari Bookshelf + Live Hover Spotlight -> Pull-out 3D Closed Book -> Zero-Lag 2-Page Manual
 * - Mobile: Unique 3D Cover-Flow Bookshelf Carousel on shelf rail -> 1-Tap Swipeable 4-Chapter Reading Folio
 */
export default function BookShowcase({ projects = [], onRequestQuote, requestedBook = null }) {
  // Desktop hover spotlight index
  const [focusedIndex, setFocusedIndex] = useState(0)
  // Mobile cover-flow carousel index
  const [mobileShelfIndex, setMobileShelfIndex] = useState(0)

  // selectedIndex: null = in shelf; number = book pulled out onto desk
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [pullingIndex, setPullingIndex] = useState(null)

  // isOpen: false = closed 3D hardcover book on desk; true = open 2-page spread / mobile folio
  const [isOpen, setIsOpen] = useState(false)
  const [spread, setSpread] = useState(1)

  // Zero-lag page flip states
  const [isSlowFlipping, setIsSlowFlipping] = useState(false)
  const [flipDirection, setFlipDirection] = useState(null)

  // Mobile single page index (1..4)
  const [mobilePage, setMobilePage] = useState(1)

  const touchStartX = useRef(0)
  const touchStartY = useRef(0)

  const total = projects?.length ?? 0
  const activeProject = selectedIndex !== null ? projects[selectedIndex] : null
  const previewProject = projects[focusedIndex] || projects[0]

  // Pull out book from Almari in slow motion -> lands on desk as a CLOSED 3D BOOK
  const handlePullOutBook = useCallback((idx) => {
    playPaperSound('wood-slide')
    setFocusedIndex(idx)
    setPullingIndex(idx)

    setTimeout(() => {
      playPaperSound('paper')
      setSelectedIndex(idx)
      setIsOpen(false)
      setPullingIndex(null)
      setSpread(1)
      setMobilePage(1)
    }, 650)
  }, [])

  // Fast 1-click direct open (used by "Read Directly" button & mobile cover-flow tap)
  const handleDirectOpen = useCallback((idx) => {
    playPaperSound('paper')
    setFocusedIndex(idx)
    setMobileShelfIndex(idx)
    setSelectedIndex(idx)
    setIsOpen(true)
    setPullingIndex(null)
    setSpread(1)
    setMobilePage(1)
  }, [])

  useEffect(() => {
    if (!requestedBook || !requestedBook._ts) return
    const idx = requestedBook.index ?? 0
    if (idx >= 0 && idx < total) {
      const id = setTimeout(() => {
        handleDirectOpen(idx)
      }, 0)
      return () => clearTimeout(id)
    }
  }, [requestedBook, total, handleDirectOpen])

  // Switch volume directly while inspecting/reading without going back to shelf
  const handleSwitchVolume = useCallback((idx) => {
    playPaperSound('paper')
    setFocusedIndex(idx)
    setMobileShelfIndex(idx)
    setSelectedIndex(idx)
    setSpread(1)
    setMobilePage(1)
  }, [])

  const handleOpenBook = useCallback(() => {
    playPaperSound('paper')
    setIsOpen(true)
    setSpread(1)
    setMobilePage(1)
  }, [])

  const handleCloseBook = useCallback(() => {
    playPaperSound('paper')
    setIsOpen(false)
    setSpread(1)
    setMobilePage(1)
  }, [])

  const handleReturnToAlmari = useCallback(() => {
    playPaperSound('wood-slide')
    setSelectedIndex(null)
    setIsOpen(false)
    setPullingIndex(null)
    setSpread(1)
    setMobilePage(1)
  }, [])

  const handleSlowTurnForward = useCallback(() => {
    if (isSlowFlipping || spread >= 2) return
    playPaperSound('paper')
    setIsSlowFlipping(true)
    setFlipDirection('forward')

    setTimeout(() => {
      setSpread(2)
      setMobilePage(3)
      setIsSlowFlipping(false)
      setFlipDirection(null)
    }, 700)
  }, [isSlowFlipping, spread])

  const handleSlowTurnBackward = useCallback(() => {
    if (isSlowFlipping || spread <= 1) return
    playPaperSound('paper')
    setIsSlowFlipping(true)
    setFlipDirection('backward')

    setTimeout(() => {
      setSpread(1)
      setMobilePage(1)
      setIsSlowFlipping(false)
      setFlipDirection(null)
    }, 700)
  }, [isSlowFlipping, spread])

  const handleMobileNext = useCallback(() => {
    if (mobilePage < 4) {
      playPaperSound('paper')
      setMobilePage((p) => p + 1)
      if (mobilePage === 2) setSpread(2)
    }
  }, [mobilePage])

  const handleMobilePrev = useCallback(() => {
    if (mobilePage > 1) {
      playPaperSound('paper')
      setMobilePage((p) => p - 1)
      if (mobilePage === 3) setSpread(1)
    }
  }, [mobilePage])

  useEffect(() => {
    const onKey = (e) => {
      if (selectedIndex === null) return
      if (e.key === 'Escape') {
        if (isOpen) handleCloseBook()
        else handleReturnToAlmari()
      } else if (e.key === 'Enter' || e.key === ' ') {
        if (!isOpen) {
          e.preventDefault()
          handleOpenBook()
        }
      } else if (e.key === 'ArrowRight' && isOpen) {
        if (spread === 1) handleSlowTurnForward()
      } else if (e.key === 'ArrowLeft' && isOpen) {
        if (spread === 2) handleSlowTurnBackward()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [
    selectedIndex,
    isOpen,
    spread,
    handleCloseBook,
    handleReturnToAlmari,
    handleOpenBook,
    handleSlowTurnForward,
    handleSlowTurnBackward,
  ])

  const handleTouchStart = (e) => {
    const t = e.touches[0]
    touchStartX.current = t.clientX
    touchStartY.current = t.clientY
  }

  const handleTouchEnd = (e) => {
    const t = e.changedTouches[0]
    const deltaX = t.clientX - touchStartX.current
    const deltaY = t.clientY - touchStartY.current

    if (Math.abs(deltaX) > 42 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      if (deltaX < 0) handleMobileNext()
      else handleMobilePrev()
    }
  }

  if (!projects || total === 0) return null

  const activeHue = activeProject?.hue ?? 200
  const activeAccentColor = `hsl(${activeHue}, 90%, 65%)`
  const previewHue = previewProject?.hue ?? 200
  const previewAccent = `hsl(${previewHue}, 88%, 64%)`

  // ==============================================================
  // INDIVIDUAL BOOK PAGES (Color-Matched Modern Editorial Spreads)
  // ==============================================================
  const renderPage1 = (p) => {
    const accent = `hsl(${p.hue ?? 200}, 88%, 66%)`
    const liveReady = hasLiveUrl(p)

    return (
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-28"
          style={{ background: `radial-gradient(ellipse 80% 70% at 30% 0%, hsl(${p.hue ?? 200}, 90%, 60%, 0.12) 0%, transparent 75%)` }}
        />

        <div className="relative z-10">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent, boxShadow: `0 0 8px ${accent}` }} />
              <span className="tabular-nums text-[11px] font-semibold uppercase tracking-widest" style={{ color: accent }}>
                01 · Project Overview
              </span>
            </div>
            <span className="tabular-nums text-[11px] text-white/40">Page 01</span>
          </div>

          <div className="mb-2.5 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/80">
              {p.badge || 'Concept Project'}
            </span>
            <span className="text-xs font-medium" style={{ color: accent }}>
              {p.industry}
            </span>
          </div>

          <h3 className="mt-1 mb-4 text-xl font-semibold leading-snug tracking-[-0.02em] text-white">
            {p.title}
          </h3>

          <div
            className="mb-4 rounded-xl border border-white/10 bg-white/[0.035] p-4"
            style={{ borderLeftWidth: '3px', borderLeftColor: accent }}
          >
            <span className="mb-1.5 block tabular-nums text-[10px] font-semibold uppercase tracking-widest" style={{ color: accent }}>
              Project Goal
            </span>
            <p className="text-sm leading-relaxed text-white/85">{p.goal}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {p.tags?.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-white/75"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Action Row: Direct View Project Button right on Page 1 */}
        <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5">
          {liveReady ? (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold text-[#05060f] transition-all hover:brightness-110"
              style={{ backgroundColor: accent, boxShadow: `0 6px 20px hsl(${p.hue ?? 200}, 85%, 55%, 0.28)` }}
            >
              <span>Live Demo</span>
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() =>
                onRequestQuote?.({
                  service: p.servicePreset || 'Website Development',
                  businessType: p.businessPreset || 'Small / Medium Business',
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors hover:bg-white/10"
              style={{ borderColor: `${accent}55`, color: accent, backgroundColor: `${accent}12` }}
            >
              <ExternalLinkIcon className="h-3.5 w-3.5" />
              <span>Request Live Demo</span>
            </button>
          )}
          <span className="tabular-nums text-[10px] text-white/40">{p.year}</span>
        </div>
      </div>
    )
  }

  const renderPage2 = (p) => {
    const accent = `hsl(${p.hue ?? 200}, 88%, 66%)`

    return (
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div className="relative z-10">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="tabular-nums text-[11px] font-semibold uppercase tracking-widest" style={{ color: accent }}>
              02 · What We Built
            </span>
            <span className="tabular-nums text-[11px] text-white/40">Page 02</span>
          </div>

          <p className="mb-5 text-sm leading-relaxed text-white/80">{p.workSummary}</p>

          <div className="space-y-3">
            {(p.ourWork || []).map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 transition-colors hover:border-white/20"
              >
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md tabular-nums text-[10px] font-bold"
                  style={{ backgroundColor: `${accent}1c`, color: accent }}
                >
                  0{idx + 1}
                </span>
                <div>
                  <span className="block text-xs font-bold tracking-tight text-white">
                    {item.area}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-white/75">
                    {item.detail}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
          <span className="text-[11px] text-white/45">Next: Deliverables &amp; Live Link</span>
          <button
            onClick={handleSlowTurnForward}
            disabled={isSlowFlipping}
            className="hidden items-center gap-1.5 rounded-lg border px-3.5 py-1.5 font-semibold transition-colors hover:brightness-125 disabled:opacity-40 md:flex"
            style={{ borderColor: `${accent}55`, backgroundColor: `${accent}15`, color: accent }}
          >
            <span>Turn Page</span>
            <span>→</span>
          </button>
        </div>
      </div>
    )
  }

  const renderPage3 = (p) => {
    const accent = `hsl(${p.hue ?? 200}, 88%, 66%)`

    return (
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div className="relative z-10">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
              <span className="tabular-nums text-[11px] font-semibold uppercase tracking-widest" style={{ color: accent }}>
                03 · Deliverables
              </span>
            </div>
            <span className="tabular-nums text-[11px] text-white/40">Page 03</span>
          </div>

          <h4 className="mb-3 text-base font-bold text-white">Key Project Deliverables</h4>

          <div className="mb-4 space-y-2.5">
            {(p.deliverables || []).map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.035] px-3.5 py-2.5 text-sm text-white/85"
              >
                <span className="mt-0.5 font-bold" style={{ color: accent }}>
                  ✓
                </span>
                <span className="leading-snug">{item}</span>
              </div>
            ))}
          </div>

          <p className="rounded-lg border border-emerald-400/20 bg-emerald-500/5 px-3 py-2 text-[11px] text-emerald-200/85">
            Live production project built and deployed. Launch the Live Demo to test it directly.
          </p>
        </div>

        <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
          <button
            onClick={handleSlowTurnBackward}
            disabled={isSlowFlipping}
            className="hidden items-center gap-1.5 font-semibold hover:underline disabled:opacity-40 md:flex"
            style={{ color: accent }}
          >
            <span>←</span>
            <span>Back to Overview</span>
          </button>
          <span className="text-[11px] text-white/45">Page 04: Live Preview</span>
        </div>
      </div>
    )
  }

  const renderPage4 = (p) => {
    const accent = `hsl(${p.hue ?? 200}, 88%, 66%)`
    const liveReady = hasLiveUrl(p)

    return (
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-28"
          style={{ background: `radial-gradient(ellipse 80% 70% at 70% 0%, hsl(${p.hue ?? 200}, 90%, 60%, 0.12) 0%, transparent 75%)` }}
        />

        <div className="relative z-10">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="tabular-nums text-[11px] font-semibold uppercase tracking-widest" style={{ color: accent }}>
              04 · Preview &amp; Next Step
            </span>
            <span className="tabular-nums text-[11px] text-white/40">Page 04</span>
          </div>

          <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: accent }}>
            {liveReady ? 'Live Project Ready' : 'Tailored for Your Business'}
          </span>
          <h3 className="mt-1 mb-3 text-xl font-semibold tracking-[-0.02em] text-white">
            {liveReady ? 'Explore the live project' : 'Want a similar website?'}
          </h3>

          <p className="mb-6 text-sm leading-relaxed text-white/75">
            {liveReady
              ? 'Open the live version below to experience the layout, speed and mobile responsiveness firsthand, or reach out to build a tailored version for your business.'
              : 'Every website, design set and marketing scope is tailored to your business goals and authentic content. Share what you need to receive a custom quote or live walkthrough.'}
          </p>

          <div className="space-y-3">
            {liveReady ? (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold text-[#05060f] transition-all hover:brightness-110"
                style={{ backgroundColor: accent, boxShadow: `0 8px 24px hsl(${p.hue ?? 200}, 85%, 55%, 0.3)` }}
              >
                <span>Open Live Demo</span>
                <ExternalLinkIcon className="h-4 w-4" />
              </a>
            ) : (
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs">
                <span className="text-white/60">Live project preview</span>
                <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 tabular-nums text-[10px] text-white/70">
                  Link on Request
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                onRequestQuote?.({
                  service: p.servicePreset || 'Website Development',
                  businessType: p.businessPreset || 'Small / Medium Business',
                })
              }
              className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold transition-all ${
                liveReady
                  ? 'border border-white/20 bg-white/5 text-white hover:bg-white/10'
                  : 'text-[#05060f] hover:brightness-110'
              }`}
              style={!liveReady ? { backgroundColor: accent } : undefined}
            >
              <span>Discuss a Similar Project</span>
              <span>→</span>
            </button>
          </div>
        </div>

        <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
          <button
            onClick={handleSlowTurnBackward}
            disabled={isSlowFlipping}
            className="hidden font-semibold hover:underline disabled:opacity-40 md:inline"
            style={{ color: accent }}
          >
            ← Back to Page 3
          </button>

          <button
            onClick={handleCloseBook}
            className="text-white/55 transition-colors hover:text-white"
          >
            Close Book ✕
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* ==============================================================
          STATE 1: BOOKSHELF (DESKTOP ILLUMINATED ALMARI + MOBILE 3D COVER-FLOW)
         ============================================================== */}
      {selectedIndex === null ? (
        <div className="w-full">
          {/* UNIQUE MOBILE VIEW: 3D Cover-Flow Bookshelf Carousel */}
          <MobileBookCoverFlow
            projects={projects}
            activeIdx={mobileShelfIndex}
            onChangeIdx={setMobileShelfIndex}
            onOpenVolume={handleDirectOpen}
          />

          {/* REFINED DESKTOP VIEW: Illuminated Walnut Almari + Live Hover Spotlight */}
          <div className="hidden grid-cols-12 items-stretch gap-6 md:grid">
            {/* Left: Modern Glassmorphic Architectural Showcase */}
            <div className="almari-cabinet relative col-span-7 flex flex-col justify-between overflow-hidden px-6 pt-5 pb-0">
              {/* Dynamic Reactive Ambient Downlight synced to Focused Book */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-44 transition-all duration-500"
                style={{
                  background: `radial-gradient(ellipse 75% 65% at 50% 0%, hsl(${previewHue}, 90%, 60%, 0.2) 0%, transparent 75%)`,
                }}
              />
              <div
                className="almari-led-strip pointer-events-none relative mx-auto h-[2px] w-4/5 rounded-full"
                style={{
                  background: `linear-gradient(90deg, transparent, ${previewAccent}, transparent)`,
                  boxShadow: `0 2px 24px 3px hsl(${previewHue}, 90%, 60%, 0.45)`,
                }}
              />

              {/* Clean Modern Showcase Header Bar */}
              <div className="relative z-10 mt-4 flex items-center justify-between border-b border-white/8 pb-3">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full transition-colors duration-300"
                    style={{ backgroundColor: previewAccent, boxShadow: `0 0 10px ${previewAccent}` }}
                  />
                  <span className="tabular-nums text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                    Syed Ahmad Studio Archive
                  </span>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 tabular-nums text-[10px] text-white/60">
                  0{focusedIndex + 1} / 0{total}
                </span>
              </div>

              {/* Standing Designer Volumes */}
              <div className="relative z-10 flex items-end justify-center gap-7 px-2 pt-7 pb-1">
                {projects.map((p, i) => (
                  <AlmariStandingBook
                    key={p._id || i}
                    project={p}
                    index={i}
                    isFocused={focusedIndex === i}
                    onFocus={setFocusedIndex}
                    onPullOut={handlePullOutBook}
                    isPulling={pullingIndex === i}
                  />
                ))}
              </div>

              {/* Illuminated Smoked-Glass Shelf Platform */}
              <div className="almari-plank relative z-10 -mx-6 flex h-9 items-center justify-between px-6">
                <span className="tabular-nums text-[10px] uppercase tracking-widest text-white/50">
                  Hover to preview · Click volume to pull out
                </span>
                <span
                  className="tabular-nums text-[10px] font-semibold uppercase tracking-wider transition-colors duration-300"
                  style={{ color: previewAccent }}
                >
                  {previewProject.spineTitle || `Vol 0${focusedIndex + 1}`}
                </span>
              </div>
            </div>

            {/* Right: Live Volume Spotlight Panel (instant clarity + 1-click actions) */}
            <div className="col-span-5 flex flex-col justify-between rounded-3xl border border-white/12 bg-[#070b18]/86 p-6 backdrop-blur-2xl">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full border px-2.5 py-0.5 tabular-nums text-[10px] font-bold uppercase tracking-wider"
                    style={{
                      borderColor: `${previewAccent}55`,
                      backgroundColor: `${previewAccent}18`,
                      color: previewAccent,
                    }}
                  >
                    {previewProject.volume || `VOL. 0${focusedIndex + 1}`}
                  </span>
                  <span className="text-xs font-medium text-white/55">
                    {previewProject.industry}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em] text-white">
                  {previewProject.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {previewProject.goal}
                </p>

                {/* Quick Deliverables Preview */}
                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                  {(previewProject.deliverables || []).slice(0, 3).map((d, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-white/80">
                      <span className="mt-0.5 font-bold" style={{ color: previewAccent }}>
                        ✓
                      </span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-white/10 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  {hasLiveUrl(previewProject) && (
                    <a
                      href={previewProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold text-[#05060f] transition-all hover:brightness-110"
                      style={{
                        backgroundColor: previewAccent,
                        boxShadow: `0 8px 24px hsl(${previewHue}, 80%, 50%, 0.28)`,
                      }}
                    >
                      <span>Live Demo</span>
                      <ExternalLinkIcon className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => handlePullOutBook(focusedIndex)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3.5 py-3 text-xs font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
                  >
                    <BookOpenIcon className="h-3.5 w-3.5" />
                    <span>3D Book</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDirectOpen(focusedIndex)}
                    className="rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-3 text-xs font-semibold text-white/85 transition-colors hover:border-white/35 hover:text-white"
                  >
                    Read
                  </button>
                </div>

                {/* Quick Volume Selector Dots */}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-white/45">Switch volume:</span>
                  <div className="flex items-center gap-1.5">
                    {projects.map((p, i) => (
                      <button
                        key={p._id || i}
                        type="button"
                        onClick={() => setFocusedIndex(i)}
                        className={`rounded-md px-2 py-0.5 tabular-nums text-[10px] font-semibold transition-colors ${
                          focusedIndex === i
                            ? 'bg-white text-black'
                            : 'bg-white/5 text-white/55 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        0{i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : !isOpen ? (
        /* ==============================================================
            STATE 2: CLOSED 3D HARDCOVER BOOK ON DESK
           ============================================================== */
        <div className="anim-book-open w-full py-2">
          {/* Top Bar with Easy Volume Switcher + Actions */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              {projects.map((p, i) => (
                <button
                  key={p._id || i}
                  type="button"
                  onClick={() => handleSwitchVolume(i)}
                  className={`rounded-full px-3 py-1 tabular-nums text-xs font-semibold transition-colors ${
                    selectedIndex === i
                      ? 'bg-white text-black'
                      : 'border border-white/10 bg-white/5 text-white/60 hover:text-white'
                  }`}
                >
                  0{i + 1} · {p.spineTitle || p.title}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {hasLiveUrl(activeProject) && (
                <a
                  href={activeProject.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-400/25"
                >
                  <span>Live Demo</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              )}

              <button
                onClick={handleOpenBook}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-1.5 text-xs font-bold text-[#05060f] transition-colors hover:bg-white"
              >
                <BookOpenIcon className="h-3.5 w-3.5" />
                <span>Open Book</span>
              </button>

              <button
                onClick={handleReturnToAlmari}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-200 transition-colors hover:bg-amber-500/20"
              >
                <span>↩ Back to Shelf</span>
              </button>
            </div>
          </div>

          {/* 3D Closed Hardcover Book */}
          <div className="stage-3d flex flex-col items-center justify-center py-4">
            <div
              onClick={handleOpenBook}
              className="group relative cursor-pointer select-none transition-transform duration-500 ease-out hover:-translate-y-2"
              style={{
                width: 'min(330px, 84vw)',
                height: '450px',
                perspective: '1400px',
              }}
              title="Click cover to open book"
            >
              <div className="absolute -bottom-6 left-6 right-6 h-10 rounded-[50%] bg-black/90 blur-xl transition-all duration-500 group-hover:scale-105" />

              {/* Left 3D Spine */}
              <div
                className="book-spine-ribs absolute bottom-0 left-0 top-0 z-20 flex w-8 -translate-x-full origin-right flex-col items-center justify-between rounded-l-md border-y border-l border-white/15 py-6"
                style={{
                  backgroundColor: `hsl(${activeHue}, 60%, 10%)`,
                  transform: 'rotateY(-90deg)',
                }}
              >
                <span className="tabular-nums text-[10px] uppercase tracking-wider text-white/50">SADS</span>
                <span className="origin-center -rotate-90 whitespace-nowrap tabular-nums text-[9px] uppercase tracking-widest text-cyan-300">
                  {activeProject.spineTitle || activeProject.title}
                </span>
                <span className="tabular-nums text-[9px] text-white/40">{activeProject.year}</span>
              </div>

              {/* Right Paper Pages Edge */}
              <div
                className="book-paper-edge absolute bottom-2 right-0 top-2 z-10 w-6 translate-x-[90%] origin-left rounded-r-sm"
                style={{ transform: 'rotateY(90deg)' }}
              />

              {/* Front Cover */}
              <div
                className="book-stand-shadow relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-xl rounded-l-sm border p-7 transition-all duration-300"
                style={{
                  background: `radial-gradient(circle at 75% 25%, hsl(${activeHue}, 70%, 18%) 0%, hsl(${activeHue}, 65%, 9%) 55%, #070913 100%)`,
                  borderColor: `hsl(${activeHue}, 80%, 48%, 0.5)`,
                }}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />
                <div className="pointer-events-none absolute inset-3 rounded-lg border border-white/10" />

                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <span className="inline-block rounded border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 tabular-nums text-[10px] uppercase tracking-widest text-emerald-200">
                      {activeProject.badge || 'Live Project'}
                    </span>
                    <p className="mt-1.5 text-xs font-medium text-white/65">
                      {activeProject.industry}
                    </p>
                  </div>
                  <span className="tabular-nums text-xs font-bold" style={{ color: activeAccentColor }}>
                    {activeProject.year}
                  </span>
                </div>

                <div className="relative z-10 my-auto py-4 text-center">
                  <div
                    className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/5 transition-transform duration-300 group-hover:scale-105"
                    style={{ boxShadow: `0 0 24px hsl(${activeHue}, 80%, 45%, 0.25)` }}
                  >
                    <span className="tabular-nums text-xl font-bold" style={{ color: activeAccentColor }}>
                      {activeProject.title.slice(0, 2).toUpperCase()}
                    </span>
                  </div>

                  <h3 className="mb-2 text-2xl font-bold leading-snug tracking-tight text-white transition-colors group-hover:text-cyan-200">
                    {activeProject.title}
                  </h3>
                  <p className="tabular-nums text-[10px] uppercase tracking-widest text-white/50">
                    {activeProject.volume || `VOL. 0${selectedIndex + 1}`} · Live Demo Ready
                  </p>
                </div>

                <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4">
                  <div>
                    <span className="block tabular-nums text-[9px] uppercase tracking-widest text-white/40">Studio</span>
                    <span className="text-xs font-semibold text-white/85">Syed Ahmad Digital</span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/12 px-3.5 py-1.5 text-xs font-bold text-cyan-300 transition-colors group-hover:bg-cyan-300 group-hover:text-black">
                    <span>Open</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-white/50">
              Click the book cover to read all 4 chapters
            </p>
          </div>
        </div>
      ) : (
        /* ==============================================================
            STATE 3: OPEN BOOK READING VIEW (DESKTOP 2-PAGE + MOBILE CHAPTER FOLIO)
           ============================================================== */
        <div className="anim-book-open w-full py-2">
          {/* Clean Top Toolbar */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="rounded bg-white/10 px-2.5 py-0.5 tabular-nums text-xs font-semibold text-cyan-300">
                {activeProject.volume || `VOL. 0${selectedIndex + 1}`}
              </span>
              <span className="text-sm font-semibold text-white">{activeProject.title}</span>
            </div>

            <div className="flex items-center gap-2">
              {hasLiveUrl(activeProject) && (
                <a
                  href={activeProject.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#05060f] transition-all hover:brightness-110"
                  style={{ backgroundColor: activeAccentColor }}
                >
                  <span>Live Demo</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              )}

              <button
                onClick={spread === 1 ? handleSlowTurnForward : handleSlowTurnBackward}
                disabled={isSlowFlipping}
                className="hidden items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/12 px-3.5 py-1.5 text-xs font-semibold text-cyan-300 transition-colors hover:bg-cyan-400/20 disabled:opacity-40 md:flex"
              >
                <span>{spread === 1 ? 'Next Pages →' : '← Previous Pages'}</span>
              </button>

              <button
                onClick={handleCloseBook}
                className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/80 transition-colors hover:bg-white/10 md:flex"
              >
                <span>Close Cover</span>
              </button>

              <button
                onClick={handleReturnToAlmari}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/20"
              >
                <span>↩ Back to Shelf</span>
              </button>
            </div>
          </div>

          {/* DESKTOP VIEW: 2-PAGE SPREAD WITH ZERO-LAG PHYSICAL FLIP */}
          <div className="stage-3d relative mx-auto hidden w-full max-w-4xl py-2 md:block">
            <div className="absolute -bottom-8 left-10 right-10 h-16 rounded-[50%] bg-black/90 blur-2xl" />

            <div className="preserve-3d book-open-glow relative grid min-h-[470px] grid-cols-2 overflow-hidden rounded-2xl border border-white/15 bg-[#0a0d18]">
              {/* Center Spine Crease */}
              <div className="pointer-events-none absolute inset-y-0 left-1/2 z-30 flex w-8 -translate-x-1/2 justify-center">
                <div className="h-full w-px bg-white/10" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/80 to-black/50 opacity-80" />
              </div>

              <div className="page-gutter-shadow-left pointer-events-none absolute inset-y-0 left-0 right-1/2 z-20" />
              <div className="page-gutter-shadow-right pointer-events-none absolute inset-y-0 left-1/2 right-0 z-20" />

              {spread === 1 ? (
                <div onClick={handleSlowTurnForward} className="corner-fold-right" title="Turn page" />
              ) : (
                <div onClick={handleSlowTurnBackward} className="corner-fold-left" title="Previous page" />
              )}

              {/* Base Left Page */}
              <div className="relative overflow-hidden rounded-l-2xl border-r border-white/5 bg-[#0b0e1a]">
                {isSlowFlipping && flipDirection === 'backward'
                  ? renderPage1(activeProject)
                  : spread === 1
                  ? renderPage1(activeProject)
                  : renderPage3(activeProject)}
              </div>

              {/* Base Right Page */}
              <div className="relative overflow-hidden rounded-r-2xl bg-[#0c0f1e]">
                {isSlowFlipping && flipDirection === 'forward'
                  ? renderPage4(activeProject)
                  : spread === 2
                  ? renderPage4(activeProject)
                  : renderPage2(activeProject)}
              </div>

              {/* Turning 3D Sheet */}
              {isSlowFlipping && (
                <div
                  className={`preserve-3d pointer-events-none absolute bottom-0 right-0 top-0 z-40 w-1/2 ${
                    flipDirection === 'forward' ? 'anim-slow-turn-forward' : 'anim-slow-turn-backward'
                  }`}
                  style={{ transformOrigin: 'left center' }}
                >
                  <div className="backface-hidden absolute inset-0 overflow-hidden rounded-r-2xl border-l border-white/10 bg-[#0c0f1e] shadow-2xl">
                    {renderPage2(activeProject)}
                    <div className="anim-slow-curl-shadow absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
                  </div>
                  <div
                    className="backface-hidden absolute inset-0 overflow-hidden rounded-l-2xl border-r border-white/10 bg-[#0b0e1a] shadow-2xl"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    {renderPage3(activeProject)}
                    <div className="anim-slow-curl-shadow absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent" />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE VIEW: EASY SWIPEABLE 4-CHAPTER FOLIO WITH INSTANT TABS */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="touch-book book-open-glow relative mx-auto flex min-h-[450px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#0a0f1e] md:hidden"
          >
            {/* Interactive Chapter Tabs */}
            <div className="grid grid-cols-4 gap-1 border-b border-white/10 bg-[#060914] p-1.5">
              {CHAPTER_TABS.map((tab) => {
                const active = mobilePage === tab.page
                return (
                  <button
                    key={tab.page}
                    type="button"
                    onClick={() => {
                      playPaperSound('paper')
                      setMobilePage(tab.page)
                    }}
                    className={`rounded-lg py-2 text-[11px] font-semibold transition-colors ${
                      active
                        ? 'bg-cyan-300 text-[#05060f]'
                        : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            {/* Active Page Content */}
            <div key={mobilePage} className="anim-mobile-page flex-1">
              {mobilePage === 1 && renderPage1(activeProject)}
              {mobilePage === 2 && renderPage2(activeProject)}
              {mobilePage === 3 && renderPage3(activeProject)}
              {mobilePage === 4 && renderPage4(activeProject)}
            </div>

            {/* Mobile Bottom Navigation */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#060914]/90 px-4 py-3 text-xs">
              <button
                type="button"
                onClick={handleMobilePrev}
                disabled={mobilePage <= 1}
                className="font-semibold text-white/75 disabled:opacity-30"
              >
                ← Prev
              </button>
              <span className="tabular-nums text-[11px] text-white/45">
                Page 0{mobilePage} / 04 · Swipe
              </span>
              <button
                type="button"
                onClick={handleMobileNext}
                disabled={mobilePage >= 4}
                className="font-semibold text-cyan-300 disabled:opacity-30"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
