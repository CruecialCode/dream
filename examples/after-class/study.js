const byId = (id) => document.getElementById(id)
const conditions = byId('conditions')
const reveal = byId('reveal')

function render(open) {
  const { learner, change } = Object.fromEntries(new FormData(conditions))
  const state = publishCourse({ learner, change })
  const isNew = state.newCardState === 'incomplete'
  const percent = Math.round(state.progress * 100)

  byId('status').textContent = state.completed ? 'Complete' : 'In progress'
  byId('progress').textContent = percent + '%'
  byId('track').style.width = state.progress * 100 + '%'
  byId('consequence').textContent = isNew
    ? state.newCardRequired
      ? 'You’ve read two of four cards. The new card counts toward finishing.'
      : 'The new card shows as incomplete when you return. The course stays complete.'
    : state.completed
      ? 'The edit leaves your completion and progress intact.'
      : 'You’ve still read two of three cards. The edit leaves your progress intact.'

  byId('ticket-label').textContent = open ? 'Effective Monday' : isNew ? 'One new card' : 'One edited card'
  byId('headline').textContent = open ? 'Meet at Pier 9.' : 'Since Friday'
  byId('detail').textContent = open
    ? 'The night ferry has moved from Pier 6. It still leaves at 8 pm.'
    : state.completed
      ? 'You’re all done. One thing has changed since you finished.'
      : state.newCardRequired
        ? 'One of your two remaining cards covers the change.'
        : 'The directions you read have changed. One card left to go.'
  reveal.setAttribute('aria-pressed', String(open))
  reveal.firstChild.textContent = open ? 'Back to the notice ' : 'See what changed '
  reveal.lastElementChild.textContent = open ? '←' : '→'
}

conditions.addEventListener('change', () => render(false))
reveal.addEventListener('click', () => render(reveal.getAttribute('aria-pressed') !== 'true'))
render(false)
