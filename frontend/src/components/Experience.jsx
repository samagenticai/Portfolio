import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { createScene, POSES } from '../three/createScene.js'
import { scrollToId } from '../lib/scroll.js'
import { brand } from '../data.js'

gsap.registerPlugin(ScrollTrigger)

const ORDER = ['hero', 'services', 'industries', 'portfolio', 'process', 'about', 'faq', 'contact']

/* Fixed WebGL room behind the page. The camera is scrubbed through POSES while you scroll. */
export default function Experience() {
  const canvasRef = useRef(null)
  const tipRef = useRef(null)

  useEffect(() => {
    let scene
    try {
      scene = createScene(canvasRef.current, {
        photo: brand.photo,
        onSelect: scrollToId,
        onHover: (label) => {
          const tip = tipRef.current
          tip.textContent = label ?? ''
          tip.style.opacity = label ? '1' : '0'
        },
      })
    } catch (err) {
      console.warn('WebGL unavailable, showing the content only.', err)
      return
    }

    const move = (e) => {
      tipRef.current.style.transform = `translate3d(${e.clientX + 16}px, ${e.clientY + 18}px, 0)`
    }
    window.addEventListener('pointermove', move, { passive: true })

    // Hero business switcher -> transform 3D room mood, monitor preview & cubes
    const onMood = (e) => scene.setMood(e.detail)
    const onLamp = () => scene.toggleLamp?.()
    const onWave = () => scene.waveRobot?.()
    window.addEventListener('scene:mood', onMood)
    window.addEventListener('scene:lamp', onLamp)
    window.addEventListener('scene:wave', onWave)
    if (window.__sceneMood) scene.setMood(window.__sceneMood)

    const ctx = gsap.context(() => {
      ORDER.slice(1).forEach((id, i) => {
        if (!document.getElementById(id)) return
        gsap.fromTo(
          scene.cam,
          { ...POSES[ORDER[i]] },
          {
            ...POSES[id],
            ease: 'none',
            immediateRender: false,
            scrollTrigger: { trigger: `#${id}`, start: 'top bottom', end: 'top 15%', scrub: 1.2 },
          },
        )
      })
    })

    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scene:mood', onMood)
      window.removeEventListener('scene:lamp', onLamp)
      window.removeEventListener('scene:wave', onWave)
      ctx.revert()
      scene.dispose()
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="fixed inset-0 z-0 h-screen w-screen" aria-hidden="true" />
      <div
        ref={tipRef}
        className="pointer-events-none fixed left-0 top-0 z-50 hidden rounded-full border border-white/15 bg-black/70 px-3 py-1 font-mono text-xs text-white opacity-0 backdrop-blur transition-opacity duration-200 md:block"
      />
    </>
  )
}
