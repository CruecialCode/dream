// The photographed action lives in ordinary video. This transparent pass is live.
import {
  Color, InstancedMesh, Mesh, MeshBasicNodeMaterial, Object3D,
  PerspectiveCamera, PlaneGeometry, Scene, WebGPURenderer
} from 'three/webgpu'
import {abs, cos, exp, length, max, mix, pow, sin, smoothstep, uniform, uv, vec3} from 'three/tsl'
import {createText, loadFont, loadFontTexture} from 'lettra/three'

const tau = Math.PI * 2
const clamp = x => Math.min(1, Math.max(0, x))

// Broad haloes, a smaller hot core and two long diffraction spikes.
function dust(count) {
  const material = new MeshBasicNodeMaterial({transparent: true, depthWrite: false})
  const p = abs(uv().mul(2).sub(1))
  const r = length(p)
  const spike = exp(p.x.mul(p.y).mul(-130)).mul(pow(max(r.oneMinus(), 0), 3))
  material.opacityNode = exp(r.mul(-5)).mul(.58).add(spike.mul(.62))
  const cloud = new InstancedMesh(new PlaneGeometry(), material, count)
  cloud.frustumCulled = false
  const points = Array.from({length: count}, (_, i) => ({
    x: Math.random() - .5, y: Math.random(), z: Math.random(), seed: i * 2.4
  }))
  const transform = new Object3D()
  const shade = new Color()
  cloud.update = (t, x, y, w, h, zoom, depth, frame) => {
    const wet = clamp((frame - 104) / 48)
    for (const [i, p] of points.entries()) {
      const distance = .45 + p.z * 1.35
      const size = 5 + 14 * (1 - p.z)
      const flash = Math.pow(.5 + .5 * Math.sin(t * 1.6 + p.seed * 13), 12)
      const drift = Math.sin(t * .42 + p.seed) * 8
      const u = p.x * 1.2 + x * .037 / distance
      const v = ((p.y + (depth * 2.2 + t * .012) / distance) % 1) * 1.19 - .595
      transform.position.set((w * u + drift) * distance, (h * v + 22 * y) * distance, zoom * (1 - distance))
      transform.rotation.z = p.seed + t * .08
      transform.scale.setScalar((.33 + flash) * size)
      transform.updateMatrix()
      cloud.setMatrixAt(i, transform.matrix)
      const hue = .115 * (1 - wet) + (.48 + .36 * (i % 6) / 6) * wet
      shade.setHSL(hue, .92, .63 + .22 * flash)
      cloud.setColorAt(i, shade)
    }
    cloud.instanceColor.needsUpdate = true
    cloud.instanceMatrix.needsUpdate = true
  }
  return cloud
}

// A packet of concentric waves expands from a touch. Each wavelength bends
// a little differently, leaving a narrow band of spectral colour on the crest.
function ripple() {
  const age = uniform(0)
  const power = uniform(0)
  const p = uv().mul(2).sub(1)
  const r = length(p)
  const t = age
  const curl = sin(p.x.mul(28).add(t.mul(4))).mul(sin(p.y.mul(43).sub(t.mul(2))))
  const crest = r.add(curl.mul(.013)).sub(pow(t, .69).mul(.88))
  const phase = crest.mul(89)
  const colour = cos(vec3(0, 2.1, 4.2).add(phase.mul(.67)).add(p.x.mul(5))).mul(.44).add(.56)
  const rim = pow(cos(phase).mul(.5).add(.5), 7)
  const falloff = exp(crest.mul(crest).mul(-154)).mul(smoothstep(.79, .98, r).oneMinus())
  const material = new MeshBasicNodeMaterial({transparent: true, depthWrite: false})
  material.colorNode = mix(colour, vec3(1,.91,.74), pow(rim, 12).mul(.65))
  material.opacityNode = falloff.mul(rim.add(.042)).mul(t.oneMinus()).mul(power)
  const ring = new Mesh(new PlaneGeometry(), material)
  ring.visible = false
  ring.renderOrder = 1
  ring.pulse = (x, y, radius, strength, aspect, start) => {
    ring.visible = true
    ring.position.set(x, y, 0)
    ring.scale.set(radius, radius * aspect, 1)
    power.value = strength
    ring.born = start
  }
  ring.update = now => {
    if (!ring.visible) return
    age.value = clamp((now - ring.born) / 1.86)
    ring.visible = age.value < 1
  }
  return ring
}

export async function ocean(canvas, model) {
  const renderer = new WebGPURenderer({canvas, alpha: true, antialias: false, powerPreference: 'low-power'})
  const scene = new Scene()
  const camera = new PerspectiveCamera(50, 1, 1, 24000)
  const [font, map] = await Promise.all([
    loadFont('assets/depth-480.json'), loadFontTexture('assets/depth-480.png'), renderer.init()
  ])
  const counter = createText({
    font, map, text: '001 · 509', geometry: {anchor: 'ink-center'},
    material: {fill: '#fff2d4'}
  })
  const cloud = dust(innerWidth > 700 ? 410 : 190)
  const rings = [ripple(), ripple(), ripple()]
  scene.add(cloud, ...rings, counter.mesh)
  counter.mesh.renderOrder = 2

  let w, h, zoom, active = false
  function resize() {
    w = canvas.clientWidth
    h = canvas.clientHeight
    zoom = h / (2 * Math.tan(camera.fov * Math.PI / 360))
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    renderer.setSize(w,h,false)
    camera.aspect = w / h
    camera.position.z = zoom
    camera.updateProjectionMatrix()
  }
  resize()
  await counter.warmup(renderer, camera, scene)
  const pointer = {x:0,y:0}
  let x = 0, y = 0, cursor = 0, last = 0, prev = '', request
  function pointerMove(e) {
    pointer.x = e.clientX / w - .5
    pointer.y = e.clientY / h - .5
  }
  function disturb(e) {
    if (!active || model.playing || !e.target.closest('.stage') || e.target.closest('a, button, input')) return
    const ring = rings[cursor++ % rings.length]
    ring.pulse(e.clientX - w / 2, h / 2 - e.clientY, Math.min(w, h) * .84, .92,
      model.frame < 104 ? .49 : 1, performance.now() / 1000)
  }
  function draw(now) {
    if (!active) return
    request = requestAnimationFrame(draw)
    if (now - last < 30 && !model.playing) return
    last = now
    if (w !== canvas.clientWidth || h !== canvas.clientHeight) resize()
    x += (pointer.x - x) * .08
    y += (pointer.y - y) * .08
    const t = now / 1000
    cloud.visible = !model.playing
    if (cloud.visible) cloud.update(t, x, y, w, h, zoom, model.time, model.frame)
    for (const ring of rings) ring.update(t)
    const number = String(model.frame + 1).padStart(3, '0')
    counter.mesh.visible = model.playing || (model.frame > 0 && w > 780)
    if (counter.mesh.visible) {
      if (number !== prev) counter.setText(number + ' · 509')
      prev = number
      counter.mesh.scale.setScalar(Math.min(16, Math.max(11, w / 110)))
      counter.mesh.position.set(0, model.playing ? 68 - h / 2 : h / 2 - Math.max(38,h*.033+22), 1)
      counter.uniforms.opacity.value = model.playing ? .95 : .73
    }
    renderer.render(scene, camera)
  }
  addEventListener('pointermove', pointerMove, {passive:true})
  addEventListener('pointerdown', disturb, {passive:true})
  return {
    setActive(on) {
      if (active === on) return
      active = on
      canvas.hidden = !active
      if (active) request = requestAnimationFrame(draw)
      else cancelAnimationFrame(request)
    }
  }
}
