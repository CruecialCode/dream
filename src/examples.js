const $ = selector => document.querySelector(selector)
const dialog = $('dialog')
const feedback = $('.feedback')
const manual = $('#manual')
const starter = $('#starter')
const brief = $('#brief')
const copyBrief = $('#copy-brief')
const skillPath = 'skills/dream/SKILL.md'
const examples = {
  own: '',
  market: 'I’m starting a potting mix business for people with apartments. We get one table at a neighborhood market, one person and $90. Make it unusually good. Give me something I can use on Saturday.',
  recipe: 'I’m editing a cookbook for first-time bakers. The ingredients list says “60 g chopped walnuts.” Which line should we print? Give me a test I could use on the next recipe too. Keep the answer under 150 words.\n\nA. Fold in the walnuts, reserving half for the topping.\n\nB. Set aside half the walnuts for the topping. Fold the rest into the batter.',
  story: "I need to decide which version of this short story to print.\n\nAfter the funeral\n\nI rang Dad’s mobile to hear his voice. Somewhere in my coat, his phone started ringing.\n\nThe other draft has “the house” where this one has “my coat”.\n\nWhat should I print if I want the last line to make someone reread the first? And if the assignment is to make a room feel empty? Decide each on its own. Show me the thing I might miss and give me a test I can actually use on my next story. Keep the reply under 150 words.",
  photography: 'I’m choosing a cover. Compare the two framings in the picture I attach. If the story is about the height of the platform, which one earns the cover? Now make it about the diver’s composure. Would you change your pick? Give me a test I can use on another picture.',
  taste: 'I’ll show you a few things I picked, the alternatives and my reasons. What do I notice that another admirer might not? Make a prediction I can check against a choice I’ve kept back. Separate my taste from general craft.',
  code: 'I’m reviewing error messages for new programmers. Find a real case where two plausible fixes compile but only one preserves the intended behavior. Design a test that distinguishes a helpful message from a convincing shortcut.',
  coffee: 'We sell flat whites with a sweet bun. One espresso wins prizes, the other costs less. Give us a blind tasting we can run with ten regulars tomorrow. What would a score out of ten actually mean?'
}
let skill = ''

function show(panel, heading) {
  for (const item of document.querySelectorAll('.panel > div[id]')) item.hidden = item.id !== panel
  $('#heading').textContent = heading
  feedback.textContent = ''
  manual.hidden = true
  if (!dialog.open) dialog.showModal()
  $('#close').focus({preventScroll: true})
  dialog.scrollTop = 0
}

function changeExample(key) {
  for (const btn of document.querySelectorAll('[data-example]')) {
    const show = key === btn.dataset.example
    btn.setAttribute('aria-pressed', show)
    $('#' + btn.dataset.example).hidden = !show
  }
}

function story(coat) {
  const place = coat ? 'my coat' : 'the house'
  const other = coat ? 'the house' : 'my coat'
  $('#swap').textContent = place
  $('#swap').setAttribute('aria-label', 'Change ' + place + ' to ' + other)
  $('#meaning').textContent = coat
    ? '“The coat pulls you back one word further, to I. The caller has Dad’s end of the line, too.”'
    : '“In a coat, you wonder which pocket. In a house, you listen for footsteps going to answer.”'
  examples.writing = 'I’m considering this version of a story. Which ending would you print to make readers go back to the first line? Which would make the room feel empty? Give me a test I can use on the next story.\n\n' +
    'After the funeral\n\nI rang Dad’s mobile to hear his voice. Somewhere in ' + place +
    ', his phone started ringing.\n\nIn the other version, replace “' + place + '” with “' + other + '”.'
}

for (const selector of ['#change', '#swap']) {
  $(selector).addEventListener('click', () => story($('#swap').textContent !== 'my coat'))
}
story(true)

const people = 7
function stall(at) {
  const count = people - at
  for (const [i, btn] of Array.from($('.lineup').children).entries()) {
    btn.setAttribute('aria-pressed', i === at)
  }
  $('#lost').textContent = count * 5
  $('#why').textContent = count + (count === 1 ? ' person' : ' people') + ' × 5 extra seconds'
  examples.queue = 'Seven people are waiting at one scanner when the doors open. Each ticket takes ten seconds. Ticket ' +
    (at + 1) + ' takes five extra seconds. Move that stall to ticket ' + (at === 0 ? 7 : 1) +
    '. The last person gets through at the same time either way. Which line would you prefer? What would you measure and what could change your call?'
}
for (let i = 0; i < people; i++) {
  const button = document.createElement('button')
  button.setAttribute('aria-label', 'Stall at ticket ' + (i + 1))
  button.innerHTML = '<svg viewBox="0 0 24 36" aria-hidden="true"><circle cx="12" cy="6" r="5.5"/><path d="M2 24Q2 13 12 13T22 24V34H2Z"/></svg>' + (i + 1)
  button.addEventListener('click', () => stall(i))
  $('.lineup').append(button)
}
stall(0)

const crop = $('#crop')
const cropImage = $('#photography img')
const pivot = { x: .84, y: .23 }
const magnification = value => 1 + 1.25 * value / 100
cropImage.style.transformOrigin = pivot.x * 100 + '% ' + pivot.y * 100 + '%'
crop.addEventListener('input', () => {
  const zoom = magnification(crop.valueAsNumber)
  cropImage.style.transform = 'scale(' + zoom + ')'
  crop.style.setProperty('--percent', crop.value + '%')
  crop.setAttribute('aria-valuetext', zoom.toFixed(2) + ' times')
})

// Keep her crown and feet in the crop. Take the same view into the chat.
$('#save-frames').addEventListener('click', async () => {
  const image = cropImage
  try {
    await image.decode()
  } catch {
    feedback.textContent = 'Couldn’t load the picture. Try again when you’re online.'
    return
  }
  const zoom = magnification(crop.valueAsNumber || 100)
  const strip = document.createElement('canvas')
  const width = image.naturalWidth
  const height = image.naturalHeight
  strip.width = width
  strip.height = 2 * height
  const ctx = strip.getContext('2d')
  ctx.drawImage(image, 0, 0)
  ctx.drawImage(image, pivot.x * width * (1 - 1 / zoom), pivot.y * height * (1 - 1 / zoom),
    width / zoom, height / zoom, 0, height, width, height)
  const link = document.createElement('a')
  link.download = 'Dream — Two framings.jpg'
  link.href = strip.toDataURL('image/jpeg', .95)
  link.click()
})

const drafts = new Map()
function refresh() {
  manual.hidden = true
  feedback.textContent = ''
  $('#copy-brief span').textContent = brief.value.trim() ? 'Copy Dream + brief' : 'Copy Dream'
}
function choose(key) {
  starter.value = key
  $('#frames').hidden = key !== 'photography'
  $('#market-kit').hidden = key !== 'market'
  brief.value = drafts.get(key) ?? examples[key]
  refresh()
}
async function loadSkill() {
  if (skill) return
  $('#instructions').textContent = 'Loading Dream…'
  try {
    const response = await fetch(skillPath)
    const text = (await response.text()).replace(/^---[\s\S]*?\n---\s*/, '').trim()
    if (!response.ok || !text.startsWith('# Dream\n')) throw Error()
    // The pasted prompt lives outside the checkout.
    skill = text.replaceAll('](references/', '](https://github.com/CruecialCode/dream/blob/main/skills/dream/references/')
    $('#instructions').textContent = skill
    copyBrief.disabled = false
  } catch {
    $('#instructions').textContent = 'Couldn’t load Dream.'
    if (!$('#try').hidden) feedback.innerHTML = 'Open <a href="skills/dream/SKILL.md">the skill file</a> or reopen to retry.'
  }
}
function open(key) {
  if (key === 'install') show('install', 'Dream · Open source')
  else if (key === 'resume') open(starter.value)
  else if (key === 'privacy') show('privacy', 'Privacy')
  else if (key === 'examples') {
    show('examples', 'Dream at work')
    changeExample('film')
  } else {
    show('try', 'Dream · No install')
    choose(key)
    $('#try details').open = false
    loadSkill()
  }
}

async function copy(button, text, success) {
  button.disabled = true
  try {
    await navigator.clipboard.writeText(text)
    feedback.textContent = success
    manual.hidden = true
  } catch {
    feedback.textContent = 'Copy the selected text below.'
    manual.hidden = false
    manual.value = text
    manual.focus()
    manual.select()
  } finally {
    button.disabled = false
  }
}
$('#command').addEventListener('click', e => copy(e.currentTarget, $('#command code').textContent, 'Command copied.'))
copyBrief.addEventListener('click', () => {
  const request = brief.value.trim()
  copy(copyBrief, request ? skill + '\n\n## My brief\n\n' + request : skill, 'Copied. Paste into your chat.')
})
starter.addEventListener('change', () => choose(starter.value))
brief.addEventListener('input', () => {
  drafts.set(starter.value, brief.value)
  refresh()
})
for (const btn of document.querySelectorAll('[data-brief], [data-open], [data-example]')) {
  btn.addEventListener('click', () => {
    const {example, brief, open: panel} = btn.dataset
    if (example) changeExample(example)
    else open(brief ?? panel)
  })
}
$('#close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })

function followHash() {
  const key = location.hash.slice(1)
  if (['film', 'writing', 'photography', 'queue'].includes(key)) {
    open('examples')
    changeExample(key)
  } else if (key === 'try') open('own')
  else if (['examples', 'install', 'privacy', ...Object.keys(examples)].includes(key)) open(key)
}
addEventListener('hashchange', followHash)
followHash()
