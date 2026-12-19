(() => {
  const viewer = document.querySelector('#photoViewer')
  const strip = viewer.querySelector('.photo-strip')
  const canvas = viewer.querySelector('.photo-canvas')
  const shots = Array.from(document.querySelectorAll('.view-photo'), button => {
    const img = button.querySelector('img')
    return { button, id: button.dataset.photo, file: img.getAttribute('src'), caption: img.alt }
  })
  let index = 0
  const number = n => n.toLocaleString('mr-IN')
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

  function selectPhoto(i) {
    index = (i + shots.length) % shots.length
    const shot = shots[index]
    const photo = new Image()
    photo.alt = shot.caption
    photo.src = shot.file
    photo.draggable = false
    canvas.dataset.photo = shot.id
    canvas.replaceChildren(photo)
    viewer.querySelector('#photoLabel').textContent = shot.caption
    viewer.querySelector('#photoIndex').textContent = 'छायाचित्र ' + number(index + 1) + ' / ' + number(shots.length)
    const thumb = strip.children[index]
    for (const item of strip.children) item.setAttribute('aria-current', item === thumb)
    const delta = thumb.getBoundingClientRect().left - strip.getBoundingClientRect().left
    strip.scrollBy({ left: delta + (thumb.offsetWidth - strip.clientWidth) / 2, behavior: reduceMotion.matches ? 'instant' : 'smooth' })
  }
  function openPhoto(i) {
    viewer.showModal()
    selectPhoto(i)
  }
  shots.forEach(({button, id, file, caption}, i) => {
    button.insertAdjacentHTML('beforeend','<span class="expand" aria-hidden="true"><svg><use href="#maximize"/></svg></span>')
    button.addEventListener('click', () => openPhoto(i))
    const thumb = document.createElement('button')
    thumb.setAttribute('aria-label', caption)
    thumb.dataset.photo = id
    const img = new Image()
    img.alt = ''
    img.loading = 'lazy'
    img.src = file
    thumb.append(img)
    thumb.onclick = () => selectPhoto(i)
    strip.append(thumb)
  })
  document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => openPhoto(shots.findIndex(s => s.id === b.dataset.view)))
  const step = by => selectPhoto(index + by)
  viewer.querySelector('#exitPhoto').onclick = () => viewer.close()
  viewer.querySelector('.previous').onclick = () => step(-1)
  viewer.querySelector('.next').onclick = () => step(1)
  viewer.addEventListener('keydown', e => {
    const actions = {ArrowRight: () => step(1), ArrowLeft: () => step(-1), Home: () => selectPhoto(0), End: () => selectPhoto(-1)}
    if (Object.hasOwn(actions, e.key)) {
      e.preventDefault()
      actions[e.key]()
      if (strip.contains(e.target)) strip.children[index].focus({preventScroll:true})
    }
  })
  let start = null
  canvas.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null
  }, {passive:true})
  canvas.addEventListener('touchcancel', () => { start = null })
  canvas.addEventListener('touchend', e => {
    if (!start || e.touches.length) return
    const dx = e.changedTouches[0].clientX - start.clientX
    const dy = e.changedTouches[0].clientY - start.clientY
    start = null
    if (Math.abs(dx) > Math.max(42, Math.abs(dy)*1.5)) step(dx < 0 ? 1 : -1)
  }, {passive:true})
  document.querySelectorAll('[data-place]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('[data-place]').forEach(b => b.setAttribute('aria-pressed', b === button))
      document.querySelectorAll('.location-photos button').forEach(b => b.hidden = button.dataset.place !== b.dataset.photo)
    })
  })
})()
