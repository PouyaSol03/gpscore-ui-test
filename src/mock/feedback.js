import { leave } from '../lib/motion.js'

let host

export function toast(message, action) {
  if (!host?.isConnected) {
    host = document.createElement('div')
    host.className = 'toasts'
    host.setAttribute('role', 'status')
    document.body.append(host)
  }
  const item = document.createElement('div')
  item.append(message)
  if (action) {
    const button = document.createElement('button')
    button.textContent = action.label
    button.onclick = () => { action.run(); leave(item) }
    item.append(button)
  }
  host.replaceChildren(item)
  setTimeout(() => leave(item), action ? 6000 : 3000)
}

let closeMenu

export function openMenu(anchor, options, current, onPick) {
  closeMenu?.()
  const menu = document.createElement('div')
  menu.className = 'mock-menu'
  menu.setAttribute('role', 'menu')
  const close = () => {
    menu.removeAttribute('role')
    leave(menu, [{}, { opacity: 0 }])
    document.removeEventListener('pointerdown', outside, true)
    document.removeEventListener('keydown', escape, true)
    closeMenu = undefined
  }
  const outside = (e) => { if (!menu.contains(e.target)) close() }
  const escape = (e) => { if (e.key === 'Escape') { close(); anchor.focus() } }
  for (const label of options) {
    const item = document.createElement('button')
    item.setAttribute('role', 'menuitemradio')
    item.setAttribute('aria-checked', String(label === current))
    item.textContent = label
    item.onclick = () => { close(); onPick(label) }
    menu.append(item)
  }
  document.body.append(menu)
  const box = anchor.getBoundingClientRect()
  menu.style.minWidth = `${Math.max(180, box.width)}px`
  const top = box.bottom + 4 + menu.offsetHeight > innerHeight ? Math.max(8, box.top - 4 - menu.offsetHeight) : box.bottom + 4
  menu.style.top = `${scrollY + top}px`
  menu.style.left = `${scrollX + Math.max(8, Math.min(box.right - menu.offsetWidth, innerWidth - menu.offsetWidth - 8))}px`
  menu.querySelector('button')?.focus()
  document.addEventListener('pointerdown', outside, true)
  document.addEventListener('keydown', escape, true)
  closeMenu = close
}

export const dismissMenu = () => closeMenu?.()

export function download(name, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const a = Object.assign(document.createElement('a'), { href: url, download: name })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
