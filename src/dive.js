import './examples.js?v=0a1f35ab9f'

const $ = s => document.querySelector(s)
const stage = $('.stage')
const panel = $('dialog')
const cards = [...document.querySelectorAll('.story section')]
const dots = [...document.querySelectorAll('.meter button')]
const tide = $('#tide')
const film = $('#descent')
const still = $('#still')
const score = $('#score')
const notice = $('.notice')
const watch = $('#watch')
const next = $('#next')
const track = $('.seek input')
const swap = $('#substitution')
const near = $('#closeup')
const scale = $('#disappear')
const encounter = $('#transfer')
const impact = $('#impact')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const narrow = matchMedia('(max-aspect-ratio: 4/5), (max-width: 650px) and (orientation:portrait)')
const saveData = navigator.connection?.saveData
const asset = name => 'assets/film/' + name
const clamp = v => Math.min(1, Math.max(0, v))

// Map distance to frames. Equal frame numbers leave room for the reader to stop.
const reel = [
  [0, 0], [116, 0], [191, 51], [263, 105], [302, 134], [372, 134],
  [397, 156], [515, 244], [590, 244], [687, 328], [753, 388], [818, 388],
  [945, 494], [976, 508], [1000, 508],
]
const scenes = [
  // destination, fade in, fully visible, start fading, fade out, fallback frame
  [0, -1, 0, 22, 62, 'empress'],
  [91, 51, 83, 122, 171, 'empress'],
  [332, 265, 302, 368, 405, 'nova'],
  [548, 465, 509, 590, 639, 'medusa'],
  [781, 698, 749, 814, 856, 'abyss'],
  [1000, 912, 968, 1000, 1001, 'iris']
]
const camera = [
  [0, 62], [26, 62], [50, 58], [72, 68], [95, 74], [106, 73],
  [132, 60], [157, 55], [182, 76], [217, 66], [244, 68], [264, 61],
  [291, 50], [334, 35], [348, 39], [388, 47], [420, 49], [446, 69],
  [464, 69], [484, 58], [508, 50]
]
const fps = 24
const last = 508
const model = { frame: 0, time: 0, playing: false, scene: 0 }
let scene = -1
let mode = 'scroll'
let queued = false
let distance = 1
let target = 0
let position = 0
let previous = 0
let failed = false
let sound = false
let sea

function interpolate(points, x) {
  for (let i = 1; i < points.length; i++) {
    const [stop, to] = points[i]
    if (x <= stop) {
      const [start, from] = points[i - 1]
      return from + (to - from) * clamp((x - start) / (stop - start))
    }
  }
  return points.at(-1)[1]
}

function showScene(index) {
  if (scene === index) return
  if (swap.classList.contains('live')) revert()
  cards[scene]?.style.removeProperty('opacity')
  scene = index
  model.scene = index
  stage.dataset.scene = index
  cards.forEach((card, i) => {
    card.inert = i !== scene
    if (i === scene) dots[i].setAttribute('aria-current', 'step')
    else dots[i].removeAttribute('aria-current')
  })
  next.querySelector('span').textContent = ['Scroll to dive', 'Dive', 'Go deeper', 'Go deeper', 'Go deeper', 'Back up'][index]
}

function goTo(i) {
  if (mode !== 'scroll') stop()
  scrollTo({top: distance * ((reduced.matches || saveData) ? i / (cards.length - 1) : scenes[i][0] / 1000), behavior: reduced.matches ? 'instant' : 'smooth'})
}
for (const btn of document.querySelectorAll('[data-step]')) {
  btn.addEventListener('click', () => goTo(Number(btn.dataset.step)))
}
next.addEventListener('click', () => goTo((scene + 1) % cards.length))

// Use still frames when motion is disabled or a movie can't be decoded.
function photo(name) {
  const src = asset(name + '.webp')
  if (still.getAttribute('src') !== src) still.src = src
}
// A seek across a network boundary can skip an entire shot. Scrub one local copy.
// A direct request to play can stream immediately, even on a slow connection.
let download
function loadMovie(stream = false) {
  if (failed || film.hasAttribute('src')) return
  const src = asset(innerWidth > 1024 && !saveData ? 'descent.mp4' : 'travel.mp4')
  film.preload = 'auto'
  if (stream) {
    download?.abort()
    film.src = src
    return
  }
  if (download) return
  download = new XMLHttpRequest()
  download.open('GET', src)
  download.responseType = 'blob'
  download.onprogress = e => {
    if (e.lengthComputable) watch.style.setProperty('--loaded', 100 * e.loaded / e.total + '%')
  }
  download.onloadend = () => {
    watch.style.removeProperty('--loaded')
    download = null
  }
  download.onerror = unavailable
  download.onload = () => {
    if (download.status !== 200) return unavailable()
    film.src = URL.createObjectURL(download.response)
  }
  download.send()
}
function seek(frame) {
  if (film.readyState < 1 || film.seeking) return
  if (Math.floor(film.currentTime * fps) !== frame) film.currentTime = (frame + .3) / fps
}
function rest() {
  const idle = mode === 'scroll' && model.frame === 0 && !reduced.matches && !saveData
  if (idle && !tide.hasAttribute('src')) tide.src = asset('tide.mp4')
  if (idle && !document.hidden && !panel.open && !swap.classList.contains('live')) {
    if (tide.paused) tide.play().catch(() => {})
  } else if (!tide.paused) tide.pause()
  if (!idle) tide.classList.remove('live')
}

function schedule() {
  if (queued) return
  queued = true
  requestAnimationFrame(paint)
}
function paint(now) {
  queued = false
  if (mode !== 'scroll') return
  const stationary = reduced.matches || saveData
  const dt = Math.min(100, now - previous)
  previous = now
  if (stationary || Math.abs(target - position) < .12) position = target
  else position += (target - position) * (1 - Math.exp(-dt / 58))

  let index = 0, alpha = 1
  if (stationary) index = Math.round(position / 200)
  else {
    for (let i = 1; i < scenes.length; i++) {
      if (position >= (scenes[i - 1][4] + scenes[i][1]) / 2) index = i
    }
    const [, start, at, until, end] = scenes[index]
    alpha = clamp(Math.min((position - start) / (at - start), (end - position) / (end - until)))
  }
  const p = stationary ? scenes[index][0] : position
  const frame = Math.round(interpolate(reel, p))
  model.time = p / 1000
  model.frame = frame
  if (swap.classList.contains('live') && alpha < .65) revert()
  showScene(index)
  const card = cards[index]
  card.style.opacity = alpha
  card.style.transform = stationary ? '' : 'translateY(' + (1 - alpha) * (position > scenes[index][0] ? -20 : 20) + 'px)'
  card.inert = alpha < .4
  stage.style.setProperty('--veil', index === 0 ? .12 : alpha)
  const waiting = !film.hasAttribute('src') || film.readyState === 0
  frameCamera(failed || waiting ? interpolate(reel, scenes[index][0]) : frame)

  if (stationary || failed) {
    photo(scenes[index][5])
    film.classList.remove('live')
  } else {
    if (frame > 0) loadMovie()
    seek(frame)
    if (film.readyState >= 2 && frame > 0) {
      film.classList.add('live')
      notice.textContent = ''
    } else if (frame === 0 || !film.classList.contains('live')) {
      film.classList.remove('live')
      photo(scenes[index][5])
    }
  }
  rest()
  if (target !== position) schedule()
}

// Follow the action on narrow screens. Pull back to keep both pairs of eyes in frame.
const phone = [
  [0, 69], [26, 69], [50, 70], [63, 72], [77, 70], [95, 76], [106, 74],
  [130, 59], [157, 59], [182, 70], [217, 75], [244, 73], [264, 60],
  [291, 50], [334, 37], [349, 36], [383, 80], [401, 73], [421, 64], [438, 83], [445, 87],
  [463, 78], [485, 57], [508, 50]
]
function frameCamera(frame) {
  const ratio = innerWidth / innerHeight
  const screening = mode === 'cinema'
  const pan = (narrow.matches || screening) ? interpolate(phone, frame) : 50 + (interpolate(camera, frame) - 50) * clamp((1.8 - ratio) * 1.6)
  const t = clamp(Math.min((frame - 339) / 46, (456 - frame) / 39))
  const reveal = t * t * (3 - 2 * t)
  const portrait = screening
    ? interpolate([[0, 100], [25, 100], [51, 70], [78, 71], [100, 95], [117, 68], [153, 90],
        [208, 67], [245, 65], [296, 95], [448, 96], [508, 100]], frame)
    : interpolate([[0, 89], [93, 84], [125, 73], [244, 71], [296, 78], [380, 74], [454, 79], [508, 81]], frame)
  const pull = reveal * Math.max(0, portrait - ratio * 94)
  stage.style.setProperty('--height', (portrait - pull) + '%')
  stage.style.setProperty('--offset', (pull * .53) + '%')
  stage.style.setProperty('--pan', pan + '%')
  stage.style.setProperty('--tilt', (31 + clamp(frame / 80) * 19) + '%')
}

function measure() {
  distance = Math.max(1, document.documentElement.scrollHeight - innerHeight)
  if (mode === 'scroll') onScroll()
}
function onScroll() {
  if (mode !== 'scroll') stop()
  target = clamp(scrollY / distance) * 1000
  schedule()
}
addEventListener('resize', measure)
addEventListener('scroll', onScroll, {passive: true})
reduced.addEventListener('change', () => { revert(); visibility(); measure() })
film.addEventListener('seeked', () => {
  if (film.paused) reflect()
  if (mode === 'scroll' && model.frame > 0 && !reduced.matches && !saveData) film.classList.add('live')
  schedule()
})
film.addEventListener('loadeddata', schedule)
tide.addEventListener('playing', () => { if (mode === 'scroll' && model.frame === 0) tide.classList.add('live') })
film.addEventListener('error', unavailable)
function unavailable() {
  failed = true
  if (mode !== 'scroll') stop()
  notice.textContent = 'Stills only'
  notice.title = 'The film could not load.'
  notice.classList.add('offline')
  impact.hidden = true
  watch.hidden = true
  schedule()
}

// Keep each comparison on its original mark.
const portrait = document.createElement('video')
portrait.muted = true
portrait.loop = true
portrait.playsInline = true
portrait.poster = asset('near.webp')
portrait.addEventListener('error', () => { portrait.hidden = true })
portrait.disablePictureInPicture = true
swap.append(portrait)
function toggle(button, kind, active) {
  const card = button.parentElement
  const text = card.querySelector('p')
  const label = button.querySelector('span')
  text.dataset.original ??= text.textContent
  label.dataset.original ??= label.textContent
  button.setAttribute('aria-pressed', active)
  if (kind === 'portrait') {
    text.textContent = active ? 'Now you can read her face. You’ve lost the drop. Save this shot for the last inhale before she jumps.' : text.dataset.original
    label.textContent = active ? 'Step back' : label.dataset.original
    if (active && !reduced.matches && !saveData) {
      if (!portrait.src) portrait.src = asset('breath.mp4')
      portrait.play().catch(() => {})
    } else portrait.pause()
  } else {
    const result = kind === 'absent' ? 'A handspan? A house? The smallest figure in the picture was our ruler.'
      : 'The fish still tell you he’s huge. What vanished this time was the moment they met.'
    text.textContent = active ? result : text.dataset.original
    label.textContent = active ? 'Bring her back' : label.dataset.original
  }
  if (active) {
    portrait.hidden = kind !== 'portrait' || !!portrait.error
    swap.style.backgroundImage = 'url(' + asset({portrait: 'near.webp', absent: 'vanish.webp', alone: 'alone.webp'}[kind]) + ')'
    swap.className = kind + ' live'
  } else swap.classList.remove('live')
  rest()
}
function revert() {
  if (near.getAttribute('aria-pressed') === 'true') toggle(near, 'portrait', false)
  if (scale.getAttribute('aria-pressed') === 'true') toggle(scale, 'absent', false)
  if (encounter.getAttribute('aria-pressed') === 'true') toggle(encounter, 'alone', false)
}
near.addEventListener('click', () => toggle(near, 'portrait', near.getAttribute('aria-pressed') !== 'true'))
scale.addEventListener('click', () => toggle(scale, 'absent', scale.getAttribute('aria-pressed') !== 'true'))

encounter.addEventListener('click', () => toggle(encounter, 'alone', encounter.getAttribute('aria-pressed') !== 'true'))

function playLabel(paused) {
  const label = mode === 'scroll' ? 'Play film' : paused ? 'Resume film' : 'Pause film'
  watch.setAttribute('aria-label', label)
  watch.querySelector('span').textContent = label
  watch.querySelector('use').setAttribute('href', paused ? '#play' : '#pause')
}
const light = $('#reflected').getContext('2d', {alpha:false})
// Blend the light of successive frames into the margin around the film.
function reflect() {
  if (!light || mode !== 'cinema' || innerHeight < innerWidth || film.readyState < 2) return
  light.globalAlpha = film.paused ? 1 : .18
  light.drawImage(film, 0, 0, 4, 4)
}
let playback
function advance() {
  cancelAnimationFrame(playback)
  if (mode === 'scroll') return
  const frame = Math.min(last, Math.floor(film.currentTime * fps))
  if (mode === 'slow') {
    if (frame >= 140) return stop()
    frameCamera(frame)
  }
  if (frame !== model.frame) reflect()
  model.frame = frame
  if (mode === 'cinema') {
    if (innerHeight >= innerWidth) frameCamera(frame)
    track.value = frame
    track.style.setProperty('--percent', frame / last * 100 + '%')
  }
  if (!film.paused) playback = requestAnimationFrame(advance)
}
function stop(end = false) {
  const wasWatching = mode === 'cinema'
  mode = 'scroll'
  model.playing = false
  film.pause()
  setSound(sound)
  film.playbackRate = 1
  stage.classList.remove('cinema')
  $('.seek').hidden = $('#leave').hidden = true
  playLabel(true)
  impact.disabled = false
  notice.textContent = ''
  if (wasWatching && end) {
    position = target = 1000
    scrollTo(0, distance)
  }
  schedule()
}
function start(kind) {
  if (mode === 'slow') stop()
  if (mode === 'cinema') {
    if (film.paused) film.play().catch(() => stop())
    else film.pause()
    return
  }
  revert()
  loadMovie(true)
  mode = kind
  setSound(sound)
  model.playing = true
  rest()
  if (kind === 'cinema') {
    stage.classList.add('cinema')
    frameCamera(0)
    $('.seek').hidden = $('#leave').hidden = false
  } else impact.disabled = true
  film.playbackRate = kind === 'slow' ? .35 : 1
  film.currentTime = kind === 'slow' ? 90 / fps : 0
  film.play().catch(error => {
    if (error.name === 'AbortError') return
    stop()
    notice.textContent = 'Couldn’t play the film. Scroll through the frames.'
  })
}
film.addEventListener('playing', () => {
  notice.textContent = ''
  film.classList.add('live')
  if (mode === 'cinema') playLabel(false)
  advance()
})
film.addEventListener('waiting', () => {
  if (mode !== 'scroll') notice.textContent = 'Loading film…'
})
film.addEventListener('pause', () => { if (mode === 'cinema') playLabel(true) })
film.addEventListener('ended', () => stop(true))
impact.addEventListener('click', () => start('slow'))
watch.addEventListener('click', () => start('cinema'))
$('#wide').addEventListener('click', event => {
  event.currentTarget.setAttribute('aria-pressed', stage.classList.toggle('wide'))
})
$('#leave').addEventListener('click', () => stop())
track.addEventListener('input', () => {
  film.currentTime = track.valueAsNumber / fps
  if (film.paused) advance()
})
addEventListener('keydown', e => {
  if (panel.open) return
  if (e.key === 'Escape') mode === 'scroll' ? revert() : stop()
  if (mode === 'cinema' && e.code === 'Space' && e.target.tagName !== 'BUTTON') {
    e.preventDefault()
    start('cinema')
  }
})
function setSound(enabled) {
  sound = enabled
  $('#sound').setAttribute('aria-pressed', enabled)
  const label = enabled ? 'Sound on' : 'Sound off'
  $('#sound').setAttribute('aria-label', label)
  $('#sound span:last-child').textContent = label
  score.volume = .55
  film.muted = !enabled || mode !== 'cinema'
  if (!enabled || document.hidden || mode === 'cinema') score.pause()
  else if (score.paused) score.play().catch(error => {
    if (error.name !== 'AbortError') setSound(false)
  })
}
$('#sound').addEventListener('click', () => setSound(!sound))
function visibility() {
  if (document.hidden || panel.open) {
    if (mode === 'slow') stop()
    film.pause()
    portrait.pause()
  } else if (portrait.src && near.getAttribute('aria-pressed') === 'true' && !reduced.matches) {
    portrait.play().catch(() => {})
  }
  rest()
  sea?.setActive(!reduced.matches && !document.hidden && !panel.open)
}
document.addEventListener('visibilitychange', () => { visibility(); setSound(sound) })
new MutationObserver(visibility).observe(panel, {attributes:true, attributeFilter:['open']})

measure()
if (!reduced.matches && !saveData) {
  still.decode().catch(() => {}).then(() => {
    if (!panel.open) loadMovie()
    import('../assets/sea.bundle.js').then(async ({ocean}) => {
      sea = await ocean($('#sea'), model)
      visibility()
    }).catch(() => { $('#sea').hidden = true })
  })
}
