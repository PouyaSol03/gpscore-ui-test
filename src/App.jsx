import { Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { routes } from './routes.js'
import Screens from './Screens.jsx'
import DeskScreens from './desk/DeskScreens.jsx'
import { deskRoutes } from './desk/routes.js'
import { RoleProvider } from './lib/role.jsx'

function Frame({ route }) {
  const { Page, title, phone } = route
  useEffect(() => {
    document.title = `${title} | GPS-CORE`
  }, [title])
  return phone ? <div className="phone-stage"><Page /></div> : <Page />
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <RoleProvider><Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/screens" element={<Screens />} />
          <Route path="/screens-new" element={<DeskScreens />} />
          {[...routes, ...deskRoutes].map((r) => <Route key={r.path} path={r.path} element={<Frame route={r} />} />)}
          <Route path="*" element={<Navigate to="/screens" replace />} />
        </Routes>
      </Suspense></RoleProvider>
    </>
  )
}
