const KEY = 'gps-core-theme'
const root = document.documentElement

export function applySavedTheme() {
  if (localStorage.getItem(KEY) === 'dark') root.dataset.theme = 'dark'
}

export function toggleTheme() {
  const dark = root.dataset.theme !== 'dark'
  const apply = () => {
    if (dark) root.dataset.theme = 'dark'
    else delete root.dataset.theme
  }
  if (document.startViewTransition) document.startViewTransition(apply)
  else apply()
  localStorage.setItem(KEY, dark ? 'dark' : 'light')
}
