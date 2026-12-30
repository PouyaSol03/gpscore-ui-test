import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/vazirmatn/400.css'
import '@fontsource/vazirmatn/500.css'
import '@fontsource/vazirmatn/600.css'
import './styles/tokens.css'
import './styles/app.css'
import './styles/motion.css'
import { applySavedTheme } from './mock/theme.js'
import { installMockActions } from './mock/actions.js'
import { installMotion } from './lib/motion.js'
import { load } from './mock/store.js'
import App from './App.jsx'

applySavedTheme()
installMockActions()
installMotion(document.getElementById('root'))

const root = createRoot(document.getElementById('root'))
try {
  await load()
  root.render(<BrowserRouter><App /></BrowserRouter>)
} catch (error) {
  root.render(<p className="no-server" role="alert">{error.message}. برنامه را با npm run dev یا npm start اجرا کنید و صفحه را تازه کنید.</p>)
}
