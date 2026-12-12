const crop = document.querySelector('#crop')
const dive = document.querySelector('.dive')
const ticks = document.querySelector('.ticks')
const frame = document.querySelector('.frame')
const hint = document.querySelector('.hint')
const reading = document.querySelector('#crop-reading')
const reduce = matchMedia('(prefers-reduced-motion: reduce)')

for (let i = 0; i <= 40; i++) ticks.append(document.createElement('i'))

function reframe(value, animate) {
  const zoom = value / 100
  const transition = animate && !reduce.matches ? 'transform .65s var(--ease)' : 'none'
  dive.style.transition = transition
  dive.style.setProperty('--scale', 1 + zoom)
  dive.style.setProperty('--move', (zoom * 6) + '%')
  crop.value = value
  crop.setAttribute('aria-valuetext', (1 + zoom).toFixed(2) + ' times')
  ticks.classList.toggle('moving', animate && !reduce.matches)
  frame.setAttribute('aria-pressed', zoom >= .5)
  ticks.style.setProperty('--pos', value + '%')
  hint.textContent = zoom < .5 ? 'Try a tighter crop' : 'Try a wider crop'
  const text = zoom < .5 ? 'You feel the drop.' : 'You notice her toes.'
  if (reading.textContent !== text) reading.textContent = text
}
crop.addEventListener('input', () => reframe(crop.valueAsNumber, false))
document.querySelectorAll('[data-zoom]').forEach(button => {
  button.addEventListener('click', () => reframe(Number(button.dataset.zoom), true))
})
function toggleCrop() {
  reframe(crop.valueAsNumber < 50 ? 100 : 0, true)
}
hint.addEventListener('click', toggleCrop)
frame.addEventListener('click', toggleCrop)
reframe(crop.valueAsNumber, false)

// As the heading comes into view, bring each word into focus.
const reveal = document.querySelector('.reveal')
if (!reduce.matches && 'IntersectionObserver' in window) {
  const words = reveal.textContent.split(' ').map(word => {
    const element = document.createElement('span')
    element.textContent = word + ' '
    return element
  })
  reveal.replaceChildren(...words)
  function read() {
    const top = reveal.getBoundingClientRect().top
    const progress = (innerHeight - top) / (innerHeight * .42)
    words.forEach((word, i) => { word.style.opacity = progress * words.length > i ? 1 : .5 })
  }
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      read()
      addEventListener('scroll', read, { passive: true })
    } else removeEventListener('scroll', read)
  }).observe(reveal)
}

// Swap two words and preserve the line breaks.
const swap = document.querySelector('.swap')
const insight = document.querySelector('#story-insight')
function edit() {
  const [coat, house] = swap.children
  coat.hidden = !coat.hidden
  house.hidden = !coat.hidden
  swap.setAttribute('aria-label', coat.hidden ? 'Change the house to my coat' : 'Change my coat to the house')
  insight.children[0].hidden = coat.hidden
  insight.children[1].hidden = house.hidden
}
swap.addEventListener('click', edit)
document.querySelector('.swap-hint').addEventListener('click', edit)

// One line, one scanner. A pause holds up everyone still in line.
const lineup = document.querySelector('.lineup')
const people = 7
const delay = 5
for (let i = 0; i < people; i++) {
  const label = document.createElement('label')
  const input = document.createElement('input')
  input.type = 'radio'
  input.name = 'ticket'
  input.checked = i === 0
  input.setAttribute('aria-label', 'Ticket ' + (i + 1))
  input.addEventListener('change', () => {
    const count = people - i
    document.querySelector('#total').textContent = count * delay
    document.querySelector('#equation').textContent =
      count + (count === 1 ? ' person' : ' people') + ' × ' + delay + ' seconds'
  })
  label.append(input, document.querySelector('#passenger').content.cloneNode(true))
  lineup.append(label)
}

// One source for the installable skill and the text people paste into chat.
const briefs = {
  own: '',
  recipe: 'I’m editing a cookbook for first time bakers. The ingredients list says “60 g chopped walnuts.” Which line should we print? Give me a test I could use on the next recipe too. Keep the answer under 150 words.\n\nA. Fold in the walnuts, reserving half for the topping.\n\nB. Set aside half the walnuts for the topping. Fold the rest into the batter.',
  photography: 'I’m choosing a cover for a story about the scale of a place. Compare the crops I attach. What tells you how big the place is? Identify the smallest edit that would lose that feeling. What change to the assignment would reverse your choice?',
  writing: 'Read my short story twice. Which two words would you fight to keep? Replace them with an equally natural alternative. Show me what survives on a second reading and what disappears. Give me a test I can use on the next story.\n\nAfter the funeral\n\nI rang Dad’s mobile to hear his voice. Somewhere in my coat, his phone started ringing.',
  queue: 'Two versions of our ticket scanner get the last person through the door at the same time. How should I judge which one serves the line better? Show me what to record, how to count the cost of a stall and a case where the outcome changes.',
  taste: 'I’ll show you a few things I picked, the alternatives and my reasons. What do I notice that another admirer might not? Make a prediction I can check against a choice I’ve kept back. Separate my taste from general craft.',
  code: 'I’m reviewing error messages for new programmers. Find a real case where two plausible fixes compile but only one preserves the intended behavior. Design a test that distinguishes a helpful message from a convincing shortcut.',
  coffee: 'We sell flat whites with a sweet bun. One espresso wins prizes, the other costs less. Give us a blind tasting we can run with ten regulars tomorrow. What would a score out of ten actually mean?'
}

const dialog = document.querySelector('#try')
const starter = dialog.querySelector('#starter')
const brief = dialog.querySelector('#brief')
const instructions = dialog.querySelector('pre')
const copyBrief = dialog.querySelector('.copy-brief')
const feedback = dialog.querySelector('.feedback')
const manual = dialog.querySelector('.manual')
const command = document.querySelector('.command code')
const copyCommand = document.querySelector('.copy-command')
const statusLine = document.querySelector('.copy-status')
let skill = ''

function refreshBrief() {
  if (skill) feedback.textContent = ''
  manual.hidden = true
  copyBrief.firstChild.textContent = brief.value.trim() ? 'Copy Judge and brief ' : 'Copy Judge '
}

function chooseBrief(key) {
  starter.value = key
  brief.value = briefs[key]
  refreshBrief()
}

async function loadSkill() {
  if (skill) return
  copyBrief.disabled = true
  feedback.textContent = ''
  instructions.textContent = 'Loading Judge…'
  try {
    const response = await fetch('skills/judge/SKILL.md')
    if (!response.ok) throw Error()
    const markdown = (await response.text()).replace(/^---[\s\S]*?\n---\s*/, '').trim()
    if (!markdown.startsWith('# Judge')) throw Error()
    skill = markdown
    instructions.textContent = skill
    copyBrief.disabled = false
  } catch {
    instructions.textContent = 'The skill could not load.'
    feedback.innerHTML = 'Open <a href="skills/judge/SKILL.md">the skill file</a> to copy it by hand, or reopen this window to retry.'
  }
}

function openBrief(key) {
  chooseBrief(key)
  dialog.querySelector('details').open = false
  dialog.showModal()
  dialog.scrollTop = 0
  loadSkill()
}

for (const button of document.querySelectorAll('[data-brief]')) {
  button.addEventListener('click', () => openBrief(button.dataset.brief))
}
brief.addEventListener('input', () => {
  briefs[starter.value] = brief.value
  refreshBrief()
})
starter.addEventListener('change', () => chooseBrief(starter.value))
dialog.querySelector('.close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close()
})

copyBrief.addEventListener('click', async () => {
  const question = brief.value.trim()
  const text = question ? skill + '\n\n## My brief\n\n' + question : skill
  copyBrief.disabled = true
  try {
    await navigator.clipboard.writeText(text)
    feedback.textContent = 'Copied. Paste it into your chat.'
  } catch {
    feedback.textContent = 'Automatic copy is unavailable. Copy the selected text below.'
    manual.hidden = false
    manual.value = text
    manual.focus()
    manual.select()
  } finally {
    copyBrief.disabled = false
  }
})

let reset
copyCommand.addEventListener('click', async () => {
  copyCommand.disabled = true
  clearTimeout(reset)
  try {
    await navigator.clipboard.writeText(command.textContent)
    copyCommand.querySelector('use').setAttribute('href', '#i-check')
    statusLine.textContent = 'Copied'
    reset = setTimeout(() => {
      statusLine.textContent = ''
      copyCommand.querySelector('use').setAttribute('href', '#i-copy-simple')
    }, 2000)
  } catch {
    copyCommand.querySelector('use').setAttribute('href', '#i-copy-simple')
    getSelection().selectAllChildren(command)
    statusLine.textContent = 'Copy the selected command.'
  } finally {
    copyCommand.disabled = false
  }
})

function followLink() {
  if (location.hash === '#privacy') document.querySelector('#privacy').open = true
  if (location.hash === '#recipe') openBrief('recipe')
  if (location.hash === '#story') openBrief('writing')
}
addEventListener('hashchange', followLink)
followLink()
