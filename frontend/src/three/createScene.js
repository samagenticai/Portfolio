import * as THREE from 'three'
import gsap from 'gsap'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

/* Camera poses, one per page section. GSAP + ScrollTrigger scrub between them. */
export const POSES = {
  hero: { px: 1.4, py: 1.75, pz: 5.4, tx: -0.2, ty: 1.35, tz: -2.2 },
  services: { px: -0.3, py: 1.45, pz: 0.6, tx: -1.5, ty: 0.95, tz: -2.1 },
  industries: { px: 0.4, py: 1.65, pz: 1.5, tx: -0.5, ty: 1.25, tz: -2.2 },
  portfolio: { px: 0.9, py: 1.55, pz: 0.3, tx: -0.2, ty: 1.45, tz: -2.4 },
  process: { px: 1.8, py: 2.0, pz: 0.5, tx: 1.0, ty: 2.05, tz: -2.9 },
  about: { px: 1.6, py: 2.4, pz: 0.6, tx: 1.3, ty: 2.45, tz: -2.9 },
  faq: { px: 2.0, py: 1.85, pz: 1.2, tx: 0.4, ty: 1.4, tz: -2.2 },
  contact: { px: 2.4, py: 1.45, pz: 0.8, tx: 0.7, ty: 1.2, tz: -2.1 },
}

/* Monitor UI themes rendered live on the 3D desk screen */
const SCREEN_THEMES = {
  clinic: {
    url: 'clinic.syedadmad.site',
    accent: '#5eead4',
    accentSoft: 'rgba(94, 234, 212, 0.16)',
    title: 'Modern Care Clinic',
    cta: 'Book Appointment',
    rows: ['Dental & General Care', 'Doctor Profiles & Timings', 'Instant WhatsApp Booking'],
  },
  restaurant: {
    url: 'menu.syedadmad.site',
    accent: '#fbbf24',
    accentSoft: 'rgba(251, 191, 36, 0.16)',
    title: 'Digital Menu & Tables',
    cta: 'Order on WhatsApp',
    rows: ['Signature Grill  Rs. 1,450', 'Chef Special Platter  Rs. 2,200', 'Fresh Drinks & Desserts'],
  },
  business: {
    url: 'syedadmad.site',
    accent: '#a78bfa',
    accentSoft: 'rgba(167, 139, 250, 0.16)',
    title: 'Digital Growth Studio',
    cta: 'Request Quote',
    rows: ['Web Design & Launch', 'Brand & Social Media', 'Local SEO Visibility'],
  },
}

const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0.05, ...o })
const rbox = (w, h, d, mat, r = 0.02) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), mat)

function canvasTex(w, h, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 8
  const redraw = (...a) => {
    draw(ctx, w, h, ...a)
    tex.needsUpdate = true
  }
  redraw()
  return { tex, redraw }
}

function rod(a, b, r, mat) {
  const dir = new THREE.Vector3().subVectors(b, a)
  const len = dir.length()
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), mat)
  m.position.copy(a).addScaledVector(dir, 0.5)
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
  return m
}

function rng(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}

function leaves(count, size, color) {
  const g = new THREE.Group()
  const r = rng(11)
  for (let i = 0; i < count; i++) {
    const l = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 8), std(color, { roughness: 0.7 }))
    l.scale.set(0.05 * size, 0.32 * size, 0.012 * size)
    const a = (i / count) * Math.PI * 2
    l.position.set(Math.cos(a) * 0.05 * size, 0.28 * size, Math.sin(a) * 0.05 * size)
    l.rotation.set(Math.sin(a) * 0.5, -a, Math.cos(a) * 0.5 + (r() - 0.5) * 0.3)
    g.add(l)
  }
  return g
}

export function createScene(canvas, { onHover, onSelect, onQuip, quips = [], photo = '' }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  const isMobile = window.innerWidth < 768
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.0 : 1.25))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#05060f')
  scene.fog = new THREE.Fog('#2a1a3a', 16, 70)
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200)

  const composer = new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene, camera))
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), isMobile ? 0.22 : 0.38, 0.6, 0.85)
  composer.addPass(bloom)
  composer.addPass(new OutputPass())

  const cam = { ...POSES.hero }
  const hot = []
  const register = (group, info) => {
    group.userData.hot = info
    group.traverse((o) => (o.userData.root = group))
    hot.push(group)
    return group
  }
  const animated = []

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight(0x7d8cff, 0x24122a, 0.78)
  scene.add(hemi)
  const dusk = new THREE.DirectionalLight(0xff9a5c, 3.2)
  dusk.position.set(-13.2, 8.6, -11)
  dusk.target.position.set(1, 0, -0.5)
  dusk.castShadow = true
  dusk.shadow.mapSize.set(1024, 1024)
  Object.assign(dusk.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 })
  dusk.shadow.bias = -0.0004
  dusk.shadow.normalBias = 0.03
  scene.add(dusk, dusk.target)
  const fill = new THREE.DirectionalLight(0x8aa0ff, 0.5)
  fill.position.set(3, 4, 8)
  scene.add(fill)
  const screenLight = new THREE.PointLight(0x6fb4ff, 3, 4.5, 1.6)
  screenLight.position.set(0.15, 1.5, -1.9)
  scene.add(screenLight)

  /* ---------- sky, stars, moon, city ---------- */
  const SKY_POS = [0, 0.38, 0.62, 0.82, 1]
  const skyStops = ['#02101a', '#0a3346', '#167072', '#6fd9c0', '#d6fff1'].map((c) => new THREE.Color(c))
  const sky = canvasTex(8, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h)
    skyStops.forEach((c, i) => g.addColorStop(SKY_POS[i], `#${c.getHexString()}`))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
  const skyMesh = new THREE.Mesh(new THREE.PlaneGeometry(260, 24), new THREE.MeshBasicMaterial({ map: sky.tex, fog: false, toneMapped: false }))
  skyMesh.position.set(0, 8, -48)
  scene.add(skyMesh)

  const starPos = []
  const sr = rng(5)
  for (let i = 0; i < 400; i++) starPos.push((sr() - 0.5) * 140, 4 + sr() * 14, -47.5)
  const starGeo = new THREE.BufferGeometry()
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3))
  scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.18, fog: false, transparent: true, opacity: 0.8 })))

  const moon = new THREE.Mesh(new THREE.CircleGeometry(1.7, 48), new THREE.MeshBasicMaterial({ color: '#fff0cf', fog: false, toneMapped: false }))
  moon.position.set(-11, 6.2, -46)
  scene.add(moon)

  const winTex = canvasTex(64, 128, (ctx, w, h) => {
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, w, h)
    const r = rng(77)
    const pal = ['#ffd98a', '#ffe9b8', '#ffb86b', '#9fd0ff']
    for (let y = 0; y < 12; y++)
      for (let x = 0; x < 8; x++)
        if (r() > 0.58) {
          ctx.fillStyle = pal[Math.floor(r() * pal.length)]
          ctx.fillRect(x * 8 + 2, y * 10.6 + 2.5, 4, 6)
        }
  })
  const city = new THREE.Group()
  const cityMats = []
  const cityTint = new THREE.Color('#c8f8ff')
  const cr = rng(31)
  for (let layer = 0; layer < 3; layer++) {
    for (let x = -46; x < 46;) {
      const w = 2 + cr() * 3.2
      const h = 4 + cr() * (layer === 0 ? 12 : 9)
      const t = winTex.tex.clone()
      t.needsUpdate = true
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      t.repeat.set(Math.max(1, Math.round(w / 3)), Math.max(1, Math.round(h / 6)))
      const m = new THREE.MeshStandardMaterial({ color: layer === 0 ? '#0c0d22' : '#14152e', roughness: 1, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 1.3 })
      cityMats.push(m)
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), m)
      b.position.set(x + w / 2, -4 + h / 2, -14 - layer * 9 - cr() * 3)
      city.add(b)
      x += w + cr() * 0.8
    }
  }
  scene.add(city)

  /* ---------- room shell ---------- */
  const wallShape = new THREE.Shape()
  wallShape.moveTo(-9, 0)
  wallShape.lineTo(9, 0)
  wallShape.lineTo(9, 6)
  wallShape.lineTo(-9, 6)
  wallShape.closePath()
  const hole = new THREE.Path()
  hole.moveTo(-3.3, 1.3)
  hole.lineTo(-1.5, 1.3)
  hole.lineTo(-1.5, 2.8)
  hole.lineTo(-3.3, 2.8)
  hole.closePath()
  wallShape.holes.push(hole)
  const wall = new THREE.Mesh(new THREE.ShapeGeometry(wallShape), std('#2a2347', { roughness: 0.95, side: THREE.DoubleSide }))
  wall.position.z = -3
  scene.add(wall)

  const wains = rbox(18, 1.0, 0.05, std('#1b1636', { roughness: 0.9 }), 0.01)
  wains.position.set(0, 0.5, -2.96)
  scene.add(wains)
  const base = rbox(18, 0.12, 0.07, std('#120f26'), 0.01)
  base.position.set(0, 0.06, -2.95)
  scene.add(base)

  const frameMat = std('#e8e0d0', { roughness: 0.5 })
  const fr = (w, h, x, y) => {
    const b = rbox(w, h, 0.12, frameMat, 0.01)
    b.position.set(x, y, -2.95)
    scene.add(b)
  }
  fr(1.9, 0.07, -2.4, 2.835)
  fr(1.9, 0.07, -2.4, 1.265)
  fr(0.07, 1.6, -3.335, 2.05)
  fr(0.07, 1.6, -1.465, 2.05)
  fr(0.04, 1.5, -2.4, 2.05)
  fr(1.8, 0.04, -2.4, 2.05)
  const sill = rbox(2.1, 0.06, 0.3, frameMat, 0.01)
  sill.position.set(-2.4, 1.27, -2.85)
  scene.add(sill)

  const floorTex = canvasTex(256, 256, (ctx, w) => {
    const r = rng(9)
    for (let i = 0; i < 8; i++) {
      const l = 22 + Math.floor(r() * 12)
      ctx.fillStyle = `rgb(${l + 10},${l},${l - 4})`
      ctx.fillRect(0, i * 32, w, 32)
      ctx.fillStyle = 'rgba(0,0,0,.45)'
      ctx.fillRect(0, i * 32, w, 2)
      ctx.fillRect(Math.floor(r() * w), i * 32, 2, 32)
    }
  })
  floorTex.tex.wrapS = floorTex.tex.wrapT = THREE.RepeatWrapping
  floorTex.tex.repeat.set(7, 5)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), std('#ffffff', { map: floorTex.tex, roughness: 0.42, metalness: 0.08 }))
  floor.rotation.x = -Math.PI / 2
  floor.position.set(0, 0, 4)
  scene.add(floor)
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 3), std('#2b2260', { roughness: 1 }))
  rug.rotation.x = -Math.PI / 2
  rug.position.set(0.3, 0.006, -0.6)
  scene.add(rug)
  const rug2 = new THREE.Mesh(new THREE.PlaneGeometry(4.7, 2.5), std('#3b2f86', { roughness: 1 }))
  rug2.rotation.x = -Math.PI / 2
  rug2.position.set(0.3, 0.008, -0.6)
  scene.add(rug2)

  /* neon sign */
  const neon = canvasTex(1024, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    // Primary line: Syed Ahmad (soft outer bloom + crisp sharp core)
    ctx.font = '700 88px "Manrope", sans-serif'
    ctx.shadowColor = '#ffffff'
    ctx.shadowBlur = 30
    ctx.fillStyle = '#ffffff'
    ctx.fillText('Syed Ahmad', w / 2, h * 0.4)
    ctx.shadowBlur = 6
    ctx.fillText('Syed Ahmad', w / 2, h * 0.4)

    // Secondary line: tracked DIGITAL SOLUTIONS with minimal side hairlines
    const sub = 'D I G I T A L   S O L U T I O N S'
    ctx.font = '600 26px "Inter", "Manrope", sans-serif'
    ctx.shadowColor = '#ffffff'
    ctx.shadowBlur = 16
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)'
    ctx.fillText(sub, w / 2, h * 0.74)
    ctx.shadowBlur = 3
    ctx.fillText(sub, w / 2, h * 0.74)

    // Delicate glowing accent bars flanking the subtitle
    const subW = ctx.measureText(sub).width
    const barGap = 24
    const barW = 58
    const barY = h * 0.74
    ctx.shadowBlur = 10
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)'
    ctx.fillRect(w / 2 - subW / 2 - barGap - barW, barY - 1, barW, 2)
    ctx.fillRect(w / 2 + subW / 2 + barGap, barY - 1, barW, 2)
  })
  const neonMat = new THREE.MeshBasicMaterial({ map: neon.tex, transparent: true, toneMapped: false, color: '#5eead4' })
  const neonMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.24, 0.56), neonMat)
  neonMesh.position.set(0.15, 2.66, -2.93)
  scene.add(neonMesh)
  document.fonts?.ready.then(() => neon.redraw())

  /* holographic orbital studio halo floating behind the desk */
  const halo = new THREE.Group()
  halo.position.set(0.15, 1.82, -2.84)
  const haloMatA = new THREE.MeshBasicMaterial({
    color: '#5eead4',
    transparent: true,
    opacity: 0.28,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  })
  const haloMatB = new THREE.MeshBasicMaterial({
    color: '#5eead4',
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  })
  const haloRingA = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.009, 10, 80), haloMatA)
  const haloRingB = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.006, 10, 80), haloMatB)
  haloRingA.rotation.set(0.32, 0.2, 0)
  haloRingB.rotation.set(-0.28, -0.35, 0.4)
  halo.add(haloRingA, haloRingB)
  scene.add(halo)
  animated.push((t) => {
    haloRingA.rotation.z = t * 0.22
    haloRingA.rotation.x = 0.32 + Math.sin(t * 0.5) * 0.08
    haloRingB.rotation.z = -t * 0.14
    haloRingB.rotation.y = -0.35 + Math.cos(t * 0.4) * 0.1
  })

  /* ---------- desk ---------- */
  const deskMat = std('#6b4a32', { roughness: 0.45 })
  const desk = rbox(5, 0.09, 1.3, deskMat, 0.02)
  desk.position.set(0.1, 0.76, -2.35)
  scene.add(desk)
  const legMat = std('#1a1424', { roughness: 0.5, metalness: 0.4 })
  for (const [x, z] of [[-2.3, -2.9], [2.5, -2.9], [-2.3, -1.85], [2.5, -1.85]]) {
    const l = rbox(0.07, 0.72, 0.07, legMat, 0.01)
    l.position.set(x, 0.36, z)
    scene.add(l)
  }
  const drawer = rbox(0.7, 0.6, 1.1, std('#1f1830'), 0.02)
  drawer.position.set(2.0, 0.4, -2.35)
  scene.add(drawer)
  const DESK = 0.805

  /* monitor -> work */
  const mon = new THREE.Group()
  mon.position.set(0.15, DESK, -2.55)
  const alu = std('#2a2d3e', { metalness: 0.6, roughness: 0.35 })
  const mBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.02, 32), alu)
  mBase.position.y = 0.01
  const mNeck = rbox(0.06, 0.34, 0.05, alu, 0.01)
  mNeck.position.set(0, 0.19, -0.03)
  const bezel = rbox(1.25, 0.74, 0.05, std('#10121c', { roughness: 0.4 }), 0.02)
  bezel.position.set(0, 0.74, 0)
  let currentMode = 'clinic'
  const screenUI = canvasTex(640, 360, (ctx, w, h, modeName = 'clinic', tick = 0) => {
    const th = SCREEN_THEMES[modeName] || SCREEN_THEMES.clinic
    ctx.fillStyle = '#070b18'
    ctx.fillRect(0, 0, w, h)

    // Subtle top ambient gradient
    const topGlow = ctx.createLinearGradient(0, 0, w, 140)
    topGlow.addColorStop(0, th.accentSoft)
    topGlow.addColorStop(1, 'rgba(7, 11, 24, 0)')
    ctx.fillStyle = topGlow
    ctx.fillRect(0, 38, w, 120)

    // Browser bar
    ctx.fillStyle = '#11162a'
    ctx.fillRect(0, 0, w, 38)
    ;['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, i) => {
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.arc(22 + i * 20, 19, 5.5, 0, 7)
      ctx.fill()
    })
    ctx.fillStyle = '#090d1a'
    ctx.fillRect(92, 9, 280, 20)
    ctx.font = '600 13px "JetBrains Mono", monospace'
    ctx.fillStyle = th.accent
    ctx.fillText(th.url, 106, 23)

    // Live indicator dot
    ctx.fillStyle = th.accent
    ctx.beginPath()
    ctx.arc(w - 28, 19, 4.5 + Math.sin(tick * 3) * 1.2, 0, 7)
    ctx.fill()

    // Hero block inside 3D monitor
    ctx.font = '600 25px "Manrope", sans-serif'
    ctx.fillStyle = '#ffffff'
    ctx.fillText(th.title, 34, 86)

    // CTA pill inside monitor
    ctx.fillStyle = th.accent
    ctx.fillRect(34, 104, 178, 32)
    ctx.font = '700 13px "Inter", sans-serif'
    ctx.fillStyle = '#05060f'
    ctx.fillText(th.cta, 52, 125)

    // Left feature rows with animated active highlight
    const activeRow = Math.floor(tick * 0.7) % 3
    th.rows.forEach((row, idx) => {
      const y = 160 + idx * 54
      ctx.fillStyle = idx === activeRow ? th.accentSoft : 'rgba(255,255,255,0.04)'
      ctx.fillRect(34, y, 332, 42)
      ctx.fillStyle = idx === activeRow ? th.accent : 'rgba(255,255,255,0.22)'
      ctx.fillRect(34, y, 4, 42)
      ctx.font = '600 14px "Inter", sans-serif'
      ctx.fillStyle = idx === activeRow ? '#ffffff' : '#cbd5e1'
      ctx.fillText(row, 52, y + 26)
    })

    // Right live visual widget (changes per business mode)
    ctx.fillStyle = 'rgba(255,255,255,0.04)'
    ctx.fillRect(390, 72, 216, 238)
    ctx.strokeStyle = th.accentSoft
    ctx.lineWidth = 1.5
    ctx.strokeRect(390, 72, 216, 238)

    if (modeName === 'clinic') {
      // Clinic live appointment pulse wave
      ctx.font = '600 12px "JetBrains Mono", monospace'
      ctx.fillStyle = th.accent
      ctx.fillText('APPOINTMENTS LIVE', 410, 102)
      ctx.strokeStyle = th.accent
      ctx.lineWidth = 2.5
      ctx.beginPath()
      for (let x = 0; x <= 176; x += 4) {
        const phase = (x / 22) - tick * 2.5
        const spike = Math.abs(Math.sin(phase * 0.5)) > 0.92 ? Math.sin(phase * 4) * 28 : Math.sin(phase) * 4
        const py = 185 + spike
        if (x === 0) ctx.moveTo(410 + x, py)
        else ctx.lineTo(410 + x, py)
      }
      ctx.stroke()
      ctx.fillStyle = '#94a3b8'
      ctx.font = '500 12px "Inter", sans-serif'
      ctx.fillText('Mobile-ready booking UI', 410, 276)
    } else if (modeName === 'restaurant') {
      // Restaurant featured dish spotlight card
      ctx.font = '600 12px "JetBrains Mono", monospace'
      ctx.fillStyle = th.accent
      ctx.fillText('FEATURED MENU', 410, 102)
      const cx = 498
      const cy = 182
      ctx.fillStyle = 'rgba(251,191,36,0.14)'
      ctx.beginPath()
      ctx.arc(cx, cy, 48 + Math.sin(tick * 2) * 3, 0, 7)
      ctx.fill()
      ctx.strokeStyle = th.accent
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(cx, cy, 34, 0, 7)
      ctx.stroke()
      ctx.fillStyle = '#ffffff'
      ctx.font = '700 13px "Inter", sans-serif'
      ctx.fillText('QR & Web Menu', 446, 274)
    } else {
      // Business rising SEO & growth bars
      ctx.font = '600 12px "JetBrains Mono", monospace'
      ctx.fillStyle = th.accent
      ctx.fillText('ONLINE VISIBILITY', 410, 102)
      const heights = [58, 86, 114, 138, 166]
      heights.forEach((bh, i) => {
        const wave = Math.sin(tick * 2.2 + i * 0.7) * 8
        const finalH = Math.max(24, bh + wave)
        ctx.fillStyle = i === 4 ? th.accent : 'rgba(167,139,250,0.45)'
        ctx.fillRect(412 + i * 35, 286 - finalH, 22, finalH)
      })
    }
  })
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.647), new THREE.MeshBasicMaterial({ map: screenUI.tex, toneMapped: false }))
  screen.position.set(0, 0.74, 0.027)
  mon.add(mBase, mNeck, bezel, screen)
  scene.add(register(mon, { id: 'monitor', label: 'Portfolio', section: 'portfolio' }))

  const kb = rbox(0.55, 0.02, 0.18, std('#171a2a', { roughness: 0.5 }), 0.008)
  kb.position.set(0.15, DESK + 0.01, -2.05)
  scene.add(kb)
  const keys = canvasTex(256, 80, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h)
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < 14; c++) {
        ctx.fillStyle = `hsl(${200 + c * 6},70%,${r === 3 ? 42 : 55}%)`
        if (r === 3 && c > 2 && c < 10) continue
        ctx.fillRect(6 + c * 17.5, 6 + r * 17, 14, 13)
      }
    ctx.fillStyle = 'hsl(220,70%,50%)'
    ctx.fillRect(58, 6 + 3 * 17, 110, 13)
  })
  const keyMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.156), new THREE.MeshBasicMaterial({ map: keys.tex, transparent: true, opacity: 0.9, toneMapped: false }))
  keyMesh.rotation.x = -Math.PI / 2
  keyMesh.position.set(0.15, DESK + 0.0215, -2.05)
  scene.add(keyMesh)
  const mouse3d = rbox(0.07, 0.03, 0.11, std('#171a2a'), 0.014)
  mouse3d.position.set(0.62, DESK + 0.015, -2.05)
  scene.add(mouse3d)

  /* lamp (toggle) */
  const lamp = new THREE.Group()
  lamp.position.set(-1.95, DESK, -2.4)
  const lampMat = std('#232536', { metalness: 0.7, roughness: 0.35 })
  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.035, 32), lampMat)
  lBase.position.y = 0.018
  const j1 = new THREE.Vector3(0.1, 0.52, 0)
  const j2 = new THREE.Vector3(0.45, 0.62, 0.05)
  const arm1 = rod(new THREE.Vector3(0, 0.03, 0), j1, 0.014, lampMat)
  const arm2 = rod(j1, j2, 0.012, lampMat)
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.17, 0.22, 32, 1, true), std('#e8743b', { side: THREE.DoubleSide, metalness: 0.3 }))
  shade.position.set(0.5, 0.58, 0.06)
  shade.rotation.z = -0.25
  const bulbMat = new THREE.MeshStandardMaterial({ color: '#fff3c4', emissive: '#ffd27a', emissiveIntensity: 3 })
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), bulbMat)
  bulb.position.set(0.5, 0.56, 0.06)
  lamp.add(lBase, arm1, arm2, shade, bulb)
  const spot = new THREE.SpotLight(0xffb86b, 28, 6, 0.75, 0.7, 1.4)
  spot.position.set(-1.45, DESK + 0.55, -2.34)
  spot.target.position.set(-0.6, DESK, -2.0)
  spot.castShadow = true
  spot.shadow.mapSize.set(1024, 1024)
  spot.shadow.bias = -0.0005
  scene.add(spot, spot.target)
  let lampOn = true
  const lampInfo = { id: 'lamp', label: 'Toggle lamp' }
  lampInfo.action = () => {
    lampOn = !lampOn
    gsap.to(spot, { intensity: lampOn ? 28 : 0, duration: 0.5 })
    gsap.to(bulbMat, { emissiveIntensity: lampOn ? 3 : 0, duration: 0.5 })
  }
  scene.add(register(lamp, lampInfo))

  /* Agency service cubes (Web, Design, Marketing, Social) -> services */
  const cubes = new THREE.Group()
  cubes.position.set(-0.95, DESK, -2.0)
  ;[['W', '#5eead4'], ['D', '#fbbf24'], ['M', '#a78bfa'], ['S', '#38bdf8']].forEach(([l, c], i) => {
    const t = canvasTex(128, 128, (ctx, w, h) => {
      ctx.fillStyle = '#0c1022'
      ctx.fillRect(0, 0, w, h)
      ctx.strokeStyle = c
      ctx.lineWidth = 10
      ctx.strokeRect(8, 8, w - 16, h - 16)
      ctx.fillStyle = c
      ctx.font = '700 72px "Manrope", sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(l, w / 2, h / 2 + 3)
    })
    document.fonts?.ready.then(() => t.redraw())
    const cube = rbox(0.24, 0.24, 0.24, std('#ffffff', { map: t.tex, roughness: 0.35 }), 0.035)
    cube.position.set(i * 0.29 - 0.43, 0.12, 0)
    cube.rotation.y = (i - 1.5) * 0.18
    cube.userData.y0 = 0.12
    cubes.add(cube)
  })
  scene.add(register(cubes, { id: 'cubes', label: 'Our services', section: 'services', hop: true }))

  /* mug -> contact */
  const mug = new THREE.Group()
  mug.position.set(0.86, DESK, -2.05)
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.1, 32, 1, true), std('#f4f1ea', { side: THREE.DoubleSide, roughness: 0.3 }))
  cup.position.y = 0.05
  const cupBot = new THREE.Mesh(new THREE.CircleGeometry(0.05, 32), std('#f4f1ea'))
  cupBot.rotation.x = -Math.PI / 2
  cupBot.position.y = 0.002
  const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.051, 32), std('#3a1f12', { roughness: 0.2 }))
  coffee.rotation.x = -Math.PI / 2
  coffee.position.y = 0.085
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 8, 20, Math.PI), std('#f4f1ea'))
  handle.position.set(0.055, 0.05, 0)
  handle.rotation.z = -Math.PI / 2
  mug.add(cup, cupBot, coffee, handle)
  const steamN = 16
  const steamPos = new Float32Array(steamN * 3)
  const steamCol = new Float32Array(steamN * 3)
  const steamLife = Array.from({ length: steamN }, (_, i) => i / steamN)
  const steamGeo = new THREE.BufferGeometry()
  steamGeo.setAttribute('position', new THREE.BufferAttribute(steamPos, 3))
  steamGeo.setAttribute('color', new THREE.BufferAttribute(steamCol, 3))
  const dot = canvasTex(32, 32, (ctx, w, h) => {
    const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
  const steam = new THREE.Points(steamGeo, new THREE.PointsMaterial({ map: dot.tex, size: 0.07, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }))
  mug.add(steam)
  scene.add(register(mug, { id: 'mug', label: 'Contact us', section: 'contact' }))
  animated.push((t, dt) => {
    for (let i = 0; i < steamN; i++) {
      steamLife[i] = (steamLife[i] + dt * 0.35) % 1
      const l = steamLife[i]
      steamPos[i * 3] = Math.sin(l * 6 + i) * 0.015 * (1 + l * 2)
      steamPos[i * 3 + 1] = 0.1 + l * 0.22
      steamPos[i * 3 + 2] = Math.cos(l * 5 + i * 2) * 0.012
      const a = Math.sin(l * Math.PI) * 0.22
      steamCol[i * 3] = steamCol[i * 3 + 1] = steamCol[i * 3 + 2] = a
    }
    steamGeo.attributes.position.needsUpdate = true
    steamGeo.attributes.color.needsUpdate = true
  })

  /* robot with a TV head (positioned cleanly beside monitor so far-right UI never covers it) */
  const robot = new THREE.Group()
  robot.position.set(1.34, DESK, -2.1)
  const rBody = rbox(0.38, 0.32, 0.26, std('#4a5a9c', { roughness: 0.4, metalness: 0.3 }), 0.05)
  rBody.position.y = 0.16
  const rBadge = rbox(0.16, 0.035, 0.01, std('#f2c14e', { emissive: '#f2c14e', emissiveIntensity: 0.4 }), 0.01)
  rBadge.position.set(0, 0.17, 0.135)
  const rNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.06, 16), alu)
  rNeck.position.y = 0.35
  const head = new THREE.Group()
  head.position.y = 0.38
  const rHead = rbox(0.56, 0.44, 0.4, std('#d4d8ea', { roughness: 0.35, metalness: 0.2 }), 0.06)
  rHead.position.y = 0.22
  const face = canvasTex(256, 192, (ctx, w, h, st = {}) => {
    const { ex = 0, ey = 0, blink = 0, happy = false } = st
    ctx.fillStyle = '#050c1c'
    ctx.fillRect(0, 0, w, h)
    ctx.shadowColor = '#7cf0ff'
    ctx.shadowBlur = 18
    ctx.strokeStyle = '#7cf0ff'
    ctx.fillStyle = '#7cf0ff'
    ctx.lineWidth = 12
    ctx.lineCap = 'round'
    for (const x of [78, 178]) {
      if (happy) {
        ctx.beginPath()
        ctx.arc(x + ex * 12, 84 + ey * 8, 20, Math.PI * 1.1, Math.PI * 1.9)
        ctx.stroke()
      } else {
        const hh = 46 * (1 - blink * 0.9)
        ctx.beginPath()
        ctx.roundRect(x - 13 + ex * 14, 84 + ey * 10 - hh / 2, 26, hh, 10)
        ctx.fill()
      }
    }
    ctx.lineWidth = 8
    ctx.beginPath()
    ctx.arc(128, happy ? 120 : 130, happy ? 30 : 22, 0.15 * Math.PI, 0.85 * Math.PI)
    ctx.stroke()
  })
  const faceMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.345), new THREE.MeshBasicMaterial({ map: face.tex, toneMapped: false }))
  faceMesh.position.set(0, 0.22, 0.2015)
  const earMat = std('#2a2d3e', { metalness: 0.6 })
  const earL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 16), earMat)
  earL.rotation.z = Math.PI / 2
  earL.position.set(-0.3, 0.22, 0)
  const earR = earL.clone()
  earR.position.x = 0.3
  const antA = rod(new THREE.Vector3(-0.1, 0.44, 0), new THREE.Vector3(-0.17, 0.62, 0), 0.01, alu)
  const antB = rod(new THREE.Vector3(0.1, 0.44, 0), new THREE.Vector3(0.18, 0.58, 0), 0.01, alu)
  const tipA = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 12), new THREE.MeshStandardMaterial({ color: '#ffb15c', emissive: '#ffb15c', emissiveIntensity: 2 }))
  tipA.position.set(-0.17, 0.63, 0)
  const tipB = new THREE.Mesh(new THREE.SphereGeometry(0.025, 12, 12), new THREE.MeshStandardMaterial({ color: '#7cf0ff', emissive: '#7cf0ff', emissiveIntensity: 2 }))
  tipB.position.set(0.18, 0.59, 0)
  head.add(rHead, faceMesh, earL, earR, antA, antB, tipA, tipB)
  const armL = rbox(0.07, 0.2, 0.08, std('#4a5a9c'), 0.03)
  armL.position.set(-0.23, 0.17, 0)
  const armR = armL.clone()
  armR.position.x = 0.23
  robot.add(rBody, rBadge, rNeck, head, armL, armR)
  let quip = 0
  let happyUntil = 0
  const robotInfo = { id: 'robot', label: 'Poke the robot' }
  robotInfo.action = () => {
    onQuip?.(quips[quip++ % quips.length] ?? 'Hello!')
    happyUntil = performance.now() + 1800
    gsap.fromTo(robot.position, { y: DESK }, { y: DESK + 0.12, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.out' })
    gsap.fromTo(armR.rotation, { z: 0 }, { z: -2.2, duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' })
  }
  scene.add(register(robot, robotInfo))

  /* shelves: books -> journey, polaroid -> about */
  const plank = std('#5a3f2c', { roughness: 0.55 })
  const sh1 = rbox(2.6, 0.05, 0.32, plank, 0.01)
  sh1.position.set(2.5, 2.0, -2.82)
  const sh2 = rbox(2.6, 0.05, 0.32, plank, 0.01)
  sh2.position.set(2.5, 2.75, -2.82)
  scene.add(sh1, sh2)

  const books = new THREE.Group()
  books.position.set(2.1, 2.025, -2.82)
  let bx = 0
    ;[['#e8743b', 0.07, 0.3], ['#2261e9', 0.09, 0.36], ['#f2c14e', 0.06, 0.28], ['#47a248', 0.08, 0.33], ['#a05ad8', 0.07, 0.31], ['#e8e2d4', 0.05, 0.27]].forEach(([c, w, h], i) => {
      const b = rbox(w, h, 0.22, std(c, { roughness: 0.6 }), 0.008)
      b.position.set(bx + w / 2, h / 2, 0)
      if (i === 5) {
        b.rotation.z = -0.28
        b.position.x += 0.04
      }
      bx += w + 0.004
      books.add(b)
    })
  const bookEnd = rbox(0.04, 0.3, 0.2, alu, 0.01)
  bookEnd.position.set(bx + 0.12, 0.15, 0)
  books.add(bookEnd)
  scene.add(register(books, { id: 'books', label: 'How we work', section: 'process' }))

  const pola = new THREE.Group()
  pola.position.set(1.95, 2.775, -2.8)
  const polaFrame = rbox(0.42, 0.5, 0.025, std('#faf5e8', { roughness: 0.6 }), 0.008)
  polaFrame.position.set(0, 0.25, 0)
  const photoTex = canvasTex(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h)
    g.addColorStop(0, '#2b3a8a')
    g.addColorStop(1, '#e8743b')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#f1c9a0'
    ctx.beginPath()
    ctx.arc(128, 100, 44, 0, 7)
    ctx.fill()
    ctx.fillStyle = '#1b1b2a'
    ctx.beginPath()
    ctx.ellipse(128, 255, 92, 82, 0, Math.PI, 0)
    ctx.fill()
  })
  const photoMat = new THREE.MeshBasicMaterial({ map: photoTex.tex, toneMapped: false })
  if (photo) {
    new THREE.TextureLoader().load(photo, (t) => {
      t.colorSpace = THREE.SRGBColorSpace
      photoMat.map = t
      photoMat.needsUpdate = true
    })
  }
  const photoMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.34), photoMat)
  photoMesh.position.set(0, 0.3, 0.014)
  pola.add(polaFrame, photoMesh)
  pola.rotation.set(-0.12, 0.25, -0.1)
  pola.userData.baseRot = pola.rotation.clone()
  scene.add(register(pola, { id: 'polaroid', label: 'About us', section: 'about' }))

  const globe = new THREE.Group()
  globe.position.set(3.25, 2.775, -2.8)
  const gSphere = new THREE.Mesh(new THREE.SphereGeometry(0.12, 32, 24), std('#2e6bd8', { roughness: 0.3, metalness: 0.3 }))
  gSphere.position.y = 0.2
  const gRing = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.008, 8, 48), alu)
  gRing.position.y = 0.2
  gRing.rotation.set(1.2, 0.3, 0)
  const gBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.03, 24), alu)
  gBase.position.y = 0.015
  globe.add(gSphere, gRing, gBase)
  scene.add(globe)
  animated.push((t) => {
    gSphere.rotation.y = t * 0.4
  })

  const potMat = std('#c8693f', { roughness: 0.8 })
  const plant1 = new THREE.Group()
  plant1.position.set(3.55, 2.025, -2.8)
  const pot1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.14, 20), potMat)
  pot1.position.y = 0.07
  const lv1 = leaves(7, 1, '#3fa764')
  lv1.position.y = 0.12
  plant1.add(pot1, lv1)
  scene.add(plant1)
  const plant2 = new THREE.Group()
  plant2.position.set(-4.2, 0, -2.5)
  const pot2 = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.19, 0.4, 24), std('#2a2d3e', { roughness: 0.6 }))
  pot2.position.y = 0.2
  const lv2 = leaves(14, 3.4, '#2f9c5a')
  lv2.position.y = 0.38
  plant2.add(pot2, lv2)
  scene.add(plant2)
  animated.push((t) => {
    lv1.rotation.z = Math.sin(t * 1.2) * 0.03
    lv2.rotation.z = Math.sin(t * 0.9 + 1) * 0.025
  })

  /* chair parked to the side */
  const chair = new THREE.Group()
  chair.position.set(3.2, 0, -1.0)
  chair.rotation.y = -0.8
  const cm = std('#14151f', { roughness: 0.7 })
  const seat = rbox(0.56, 0.1, 0.54, cm, 0.04)
  seat.position.y = 0.52
  const back = rbox(0.5, 0.62, 0.08, cm, 0.04)
  back.position.set(0, 0.9, 0.28)
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 12), alu)
  pole.position.y = 0.28
  chair.add(seat, back, pole)
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2
    chair.add(rod(new THREE.Vector3(0, 0.07, 0), new THREE.Vector3(Math.cos(a) * 0.3, 0.04, Math.sin(a) * 0.3), 0.017, alu))
  }
  scene.add(chair)

  /* floating glowing ambient particles drifting through the studio */
  const moteCount = isMobile ? 48 : 105
  const motePos = new Float32Array(moteCount * 3)
  const moteSpeed = new Float32Array(moteCount)
  const mr = rng(19)
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = -3.6 + mr() * 7.4
    motePos[i * 3 + 1] = 0.15 + mr() * 3.2
    motePos[i * 3 + 2] = -2.8 + mr() * 3.4
    moteSpeed[i] = 0.07 + mr() * 0.16
  }
  const moteGeo = new THREE.BufferGeometry()
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3))
  const dotTex = canvasTex(32, 32, (ctx, w, h) => {
    const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    g.addColorStop(0, 'rgba(255,255,255,1)')
    g.addColorStop(0.4, 'rgba(255,255,255,0.45)')
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  })
  const moteMat = new THREE.PointsMaterial({
    color: '#5eead4',
    size: 0.06,
    map: dotTex.tex,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
  })
  const motes = new THREE.Points(moteGeo, moteMat)
  scene.add(motes)
  animated.push((t, dt) => {
    for (let i = 0; i < moteCount; i++) {
      const k = i * 3
      motePos[k + 1] += moteSpeed[i] * dt
      motePos[k] += Math.sin(t * 0.65 + i) * 0.0014
      if (motePos[k + 1] > 3.4) motePos[k + 1] = 0.15
    }
    moteGeo.attributes.position.needsUpdate = true
  })

  /* shadows */
  const noShadow = new Set([skyMesh, moon, neonMesh, haloRingA, haloRingB, keyMesh, floor, rug, rug2])
  scene.traverse((o) => {
    if (o.isMesh && !noShadow.has(o) && !city.children.includes(o)) {
      o.castShadow = true
      o.receiveShadow = true
    }
  })
  wall.castShadow = true
  floor.receiveShadow = true
  rug.receiveShadow = rug2.receiveShadow = true

  /* ---------- interaction ---------- */
  const raycaster = new THREE.Raycaster()
  const ndc = new THREE.Vector2(9, 9)
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 }
  let overCanvas = false
  let hovered = null
  const clamp = (v) => Math.max(-1, Math.min(1, v))

  const onMove = (e) => {
    mouse.x = clamp((e.clientX / window.innerWidth) * 2 - 1)
    mouse.y = clamp((e.clientY / window.innerHeight) * 2 - 1)
    overCanvas = e.target === canvas
    ndc.set(mouse.x, -mouse.y)
  }
  const setHover = (g) => {
    if (g === hovered) return
    if (hovered) {
      gsap.to(hovered.scale, { x: 1, y: 1, z: 1, duration: 0.35, ease: 'power3.out' })
    }
    hovered = g
    if (g) {
      gsap.to(g.scale, { x: 1.07, y: 1.07, z: 1.07, duration: 0.35, ease: 'back.out(2)' })
      if (g.userData.hot.hop) {
        g.children.forEach((c, i) =>
          gsap.to(c.position, { y: c.userData.y0 + 0.2, duration: 0.16, yoyo: true, repeat: 1, delay: i * 0.07, ease: 'power2.out' }),
        )
      }
    }
    canvas.style.cursor = g ? 'pointer' : 'default'
    onHover?.(g ? g.userData.hot.label : null)
  }
  const onClick = (e) => {
    if (e.target !== canvas || !hovered) return
    const info = hovered.userData.hot
    if (info.action) info.action()
    else if (info.section) onSelect?.(info.section)
  }
  window.addEventListener('pointermove', onMove, { passive: true })
  canvas.addEventListener('click', onClick)
  canvas.addEventListener('pointerleave', () => {
    overCanvas = false
  })

  /* ---------- loop ---------- */
  const look = new THREE.Vector3()
  const target = new THREE.Vector3()
  const pos = new THREE.Vector3()
  let aspectFit = 1
  const clock = new THREE.Clock()
  let screenTick = 0
  let faceKey = ''
  let blinkAt = 2
  let blinkT = 0

  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth
    const h = canvas.clientHeight || window.innerHeight
    renderer.setSize(w, h, false)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.0 : 1.25))
    composer.setSize(w, h)
    camera.aspect = w / h
    const a = camera.aspect
    aspectFit = a >= 1.5 ? 1 : Math.min(2.2, 1 + (1.5 - a) * 0.9)
    camera.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)

  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05)
    const t = clock.elapsedTime
    mouse.sx += (mouse.x - mouse.sx) * 0.06
    mouse.sy += (mouse.y - mouse.sy) * 0.06

    target.set(cam.tx, cam.ty, cam.tz)
    pos.set(cam.px, cam.py, cam.pz).sub(target).multiplyScalar(aspectFit).add(target)
    pos.x += mouse.sx * 0.35
    pos.y -= mouse.sy * 0.15
    camera.position.copy(pos)
    camera.lookAt(look.copy(target))

    if (overCanvas) {
      raycaster.setFromCamera(ndc, camera)
      const hit = raycaster.intersectObjects(hot, true)[0]
      setHover(hit ? hit.object.userData.root : null)
    } else setHover(null)

    // live business mockup on 3D monitor (throttled for smooth 60fps)
    screenTick += dt
    if (screenTick > 0.14) {
      screenTick = 0
      screenUI.redraw(currentMode, t)
    }

    // robot face follows pointer
    blinkAt -= dt
    if (blinkAt < 0) {
      blinkT = 0.14
      blinkAt = 2.5 + Math.random() * 3
    }
    blinkT = Math.max(0, blinkT - dt)
    const happy = performance.now() < happyUntil
    const key = [Math.round(mouse.sx * 8) / 8, Math.round(mouse.sy * 8) / 8, blinkT > 0, happy].join()
    if (key !== faceKey) {
      faceKey = key
      face.redraw({ ex: mouse.sx, ey: mouse.sy, blink: blinkT > 0 ? 1 : 0, happy })
    }
    head.rotation.y = mouse.sx * 0.35
    head.rotation.x = mouse.sy * 0.12
    tipA.material.emissiveIntensity = 1.6 + Math.sin(t * 4) * 0.8

    animated.forEach((fn) => fn(t, dt))
    composer.render()
  })

  /* ---------- dynamic mood engine synced to Hero business switcher ---------- */
  const MOODS = {
    clinic: {
      sky: ['#02101a', '#0a3346', '#167072', '#6fd9c0', '#d6fff1'],
      dusk: '#8ff0dc',
      hemi: '#7de0ff',
      fog: '#0f2a33',
      screen: '#5eead4',
      neon: '#5eead4',
      halo: '#5eead4',
      mote: '#5eead4',
      city: '#c8f8ff',
    },
    restaurant: {
      sky: ['#140608', '#3d1420', '#8f3a28', '#ff8a3d', '#ffd27a'],
      dusk: '#ff9a4a',
      hemi: '#ffb080',
      fog: '#2e1a14',
      screen: '#ffb347',
      neon: '#fbbf24',
      halo: '#fbbf24',
      mote: '#ffc861',
      city: '#ffd9a0',
    },
    business: {
      sky: ['#04061a', '#1b1650', '#6a3a78', '#e8644f', '#ffb26b'],
      dusk: '#b494ff',
      hemi: '#8b9dff',
      fog: '#24183a',
      screen: '#a78bfa',
      neon: '#a78bfa',
      halo: '#a78bfa',
      mote: '#c4b5fd',
      city: '#e6dcff',
    },
  }
  let moodTween = null
  const setMood = (name) => {
    const m = MOODS[name]
    if (!m) return
    const changed = currentMode !== name
    currentMode = name
    screenUI.redraw(currentMode, clock.elapsedTime)

    // Wave-hop desk cubes + happy robot smile when visitor switches modes
    if (changed) {
      happyUntil = performance.now() + 1400
      cubes.children.forEach((c, i) => {
        gsap.to(c.position, {
          y: c.userData.y0 + 0.14,
          duration: 0.18,
          yoyo: true,
          repeat: 1,
          delay: i * 0.055,
          ease: 'power2.out',
        })
      })
    }

    const fromSky = skyStops.map((c) => c.clone())
    const toSky = m.sky.map((c) => new THREE.Color(c))
    const pairs = [
      [dusk.color, m.dusk],
      [hemi.color, m.hemi],
      [scene.fog.color, m.fog],
      [screenLight.color, m.screen],
      [neonMat.color, m.neon],
      [haloMatA.color, m.halo],
      [haloMatB.color, m.halo],
      [moteMat.color, m.mote],
      [cityTint, m.city],
    ].map(([c, to]) => ({ c, from: c.clone(), to: new THREE.Color(to) }))

    const p = { v: 0 }
    let frame = 0
    moodTween?.kill()
    moodTween = gsap.to(p, {
      v: 1,
      duration: 1.2,
      ease: 'power2.inOut',
      onUpdate() {
        skyStops.forEach((c, i) => c.copy(fromSky[i]).lerp(toSky[i], p.v))
        if ((frame++ & 1) === 0) sky.redraw()
        pairs.forEach(({ c, from, to }) => c.copy(from).lerp(to, p.v))
        cityMats.forEach((mat) => mat.emissive.copy(cityTint))
      },
      onComplete() {
        sky.redraw()
      },
    })
  }

  return {
    cam,
    setMood,
    toggleLamp: lampInfo.action,
    waveRobot: robotInfo.action,
    dispose() {
      moodTween?.kill()
      renderer.setAnimationLoop(null)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('click', onClick)
      composer.dispose?.()
      renderer.dispose()
    },
  }
}
