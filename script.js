const menuButton = document.querySelector('.menu-toggle')
const nav = document.querySelector('#primary-nav')

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true'
  menuButton.setAttribute('aria-expanded', String(!isOpen))
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu')
  nav?.classList.toggle('is-open', !isOpen)
})

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false')
    menuButton?.setAttribute('aria-label', 'Open menu')
    nav.classList.remove('is-open')
  })
})

const year = document.querySelector('#year')
if (year) year.textContent = new Date().getFullYear()

const form = document.querySelector('#inquiry-form')
const status = document.querySelector('#form-status')
const projectType = form?.elements['Project type']
const requestedType = new URLSearchParams(window.location.search).get('type')
if (projectType && requestedType) {
  const matchingOption = [...projectType.options].find((option) => option.textContent === requestedType)
  if (matchingOption) projectType.value = matchingOption.value
}

form?.addEventListener('submit', (event) => {
  event.preventDefault()
  if (!form.reportValidity()) return

  const fields = [...new FormData(form)].filter(([, value]) => String(value).trim())
  const subject = encodeURIComponent(`RCCS project inquiry — ${form.elements['Project type'].value}`)
  const body = encodeURIComponent(fields.map(([label, value]) => `${label}: ${String(value).trim()}`).join('\n\n'))
  const mailto = `mailto:info@rccs.build?subject=${subject}&body=${body}`
  if (mailto.length > 1800) {
    status.textContent = 'Your message is too long to open automatically. Email info@rccs.build and include your project details.'
    return
  }
  window.location.href = mailto
})
