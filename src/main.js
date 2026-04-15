import './style.css'
import * as THREE from 'three'
import { inject } from '@vercel/analytics'

// ── Vercel Analytics ─────────────────────────────────────
inject()

// ── Lucide icons ─────────────────────────────────────────
// Must run after DOM is ready; Lucide is loaded as UMD (window.lucide)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) window.lucide.createIcons()
  })
} else {
  if (window.lucide) window.lucide.createIcons()
}

// ── Nav scroll effect ─────────────────────────────────────
const nav = document.getElementById('nav')
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20)
}, { passive: true })

// ── Mobile hamburger ──────────────────────────────────────
const hamburger = document.getElementById('hamburger')
const mobileMenu = document.getElementById('mobile-menu')

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open')
  hamburger.setAttribute('aria-expanded', String(isOpen))
})

window.closeMobileMenu = () => {
  mobileMenu.classList.remove('open')
  hamburger.setAttribute('aria-expanded', 'false')
}

// ── Scroll reveal (Intersection Observer) ─────────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('v')
      revealObs.unobserve(e.target)
    }
  })
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' })

document.querySelectorAll('.r').forEach(el => revealObs.observe(el))

// ── Count-up animation ────────────────────────────────────
function easeOut(t) { return 1 - Math.pow(1 - t, 3) }

function animateCounter(el) {
  const target = parseFloat(el.dataset.target)
  const prefix = el.dataset.prefix || ''
  const suffix = el.dataset.suffix || ''
  const duration = 1400
  const start = performance.now()

  function frame(now) {
    const elapsed = now - start
    const progress = Math.min(elapsed / duration, 1)
    const value = Math.round(easeOut(progress) * target)
    el.textContent = prefix + value + suffix
    if (progress < 1) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target)
      counterObs.unobserve(e.target)
    }
  })
}, { threshold: 0.5 })

document.querySelectorAll('[data-target]').forEach(el => counterObs.observe(el))

// ── Receipt lightbox ──────────────────────────────────────
const lightbox    = document.getElementById('lightbox')
const lightboxImg = document.getElementById('lightbox-img')
const lightboxClose = document.getElementById('lightbox-close')

document.querySelectorAll('.receipt-card').forEach(card => {
  card.addEventListener('click', () => {
    lightboxImg.src = card.dataset.img
    lightbox.classList.add('open')
    document.body.style.overflow = 'hidden'
  })
})

function closeLightbox() {
  lightbox.classList.remove('open')
  document.body.style.overflow = ''
}

lightboxClose.addEventListener('click', closeLightbox)
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox()
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox()
})

// ── Experience accordion ──────────────────────────────────
document.querySelectorAll('.exp-item').forEach(item => {
  item.querySelector('.exp-label').addEventListener('click', () => {
    const isOpen = item.classList.contains('open')
    document.querySelectorAll('.exp-item').forEach(i => i.classList.remove('open'))
    if (!isOpen) item.classList.add('open')
  })
})

// ── Three.js hero — animated particle network ─────────────
const canvas = document.getElementById('hero-canvas')

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false })
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))

const scene  = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000)
camera.position.z = 80

// Particles
const PARTICLE_COUNT = 120
const positions  = new Float32Array(PARTICLE_COUNT * 3)
const velocities = []

for (let i = 0; i < PARTICLE_COUNT; i++) {
  positions[i * 3]     = (Math.random() - 0.5) * 200
  positions[i * 3 + 1] = (Math.random() - 0.5) * 120
  positions[i * 3 + 2] = (Math.random() - 0.5) * 60
  velocities.push({
    x: (Math.random() - 0.5) * 0.06,
    y: (Math.random() - 0.5) * 0.06,
  })
}

const particleGeo = new THREE.BufferGeometry()
particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))

const dotMat = new THREE.PointsMaterial({
  color: 0x3b82f6,
  size: 1.2,
  transparent: true,
  opacity: 0.7,
  sizeAttenuation: true,
})
const dots = new THREE.Points(particleGeo, dotMat)
scene.add(dots)


// Mouse parallax
let mouseX = 0, mouseY = 0
document.addEventListener('mousemove', e => {
  mouseX = (e.clientX / window.innerWidth  - 0.5) * 0.4
  mouseY = (e.clientY / window.innerHeight - 0.5) * 0.3
}, { passive: true })

// Resize handler
function resizeRenderer() {
  const hero = document.getElementById('hero')
  const w = hero.clientWidth
  const h = hero.clientHeight
  renderer.setSize(w, h)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
}
resizeRenderer()
window.addEventListener('resize', resizeRenderer)

// Animation loop
function animate() {
  requestAnimationFrame(animate)

  // Drift particles
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    positions[i*3]   += velocities[i].x
    positions[i*3+1] += velocities[i].y

    // Wrap edges
    if (positions[i*3]   >  100) positions[i*3]   = -100
    if (positions[i*3]   < -100) positions[i*3]   =  100
    if (positions[i*3+1] >   60) positions[i*3+1] =  -60
    if (positions[i*3+1] <  -60) positions[i*3+1] =   60
  }
  particleGeo.attributes.position.needsUpdate = true

  // Smooth camera parallax
  camera.position.x += (mouseX * 20 - camera.position.x) * 0.04
  camera.position.y += (-mouseY * 12 - camera.position.y) * 0.04
  camera.lookAt(scene.position)

  renderer.render(scene, camera)
}
animate()
