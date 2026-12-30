import { createContext, useContext } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Who is signed in. The menu and the name in the top bar follow this, never the page,
 * so moving between pages cannot change the menu.
 */
export const ROLES = {
  company: { menu: 'company', name: 'سمیرا کاظمی', at: 'مدیر عملیات' },
  org: { menu: 'org', name: 'مجید سپهری', at: 'ترابری سپهر' },
  mehr: { menu: 'org', name: 'سمیرا کاظمی', at: 'پخش مهرآوران', home: '/fleet-dash' },
  reseller: { menu: 'reseller', name: 'حامد رستگار', at: 'نمایندگی اصفهان' },
  marketer: { menu: 'marketer', name: 'آرمان ربیعی', at: 'بازاریاب' },
}

/** Pages that exist in one panel only. Opening one signs you in to that panel. */
const OWNED = [
  [/^\/dashboard$/, 'company'],
  [/^\/org-(home|users|billing|tickets)$/, 'org'],
  [/^\/(reseller|reseller-cust|reseller-order|rs-[a-z]+)$/, 'reseller'],
  [/^\/mk-[a-z]+$/, 'marketer'],
]

const KEY = 'gps-role'
const visited = new Map() // history entry -> role, so Back also brings back the menu

function resolve({ pathname, key, state }) {
  if (pathname === '/login' || pathname === '/screens') return 'company'
  if (key !== 'default' && visited.has(key)) return visited.get(key)
  if (ROLES[state?.role]) return state.role
  const saved = sessionStorage.getItem(KEY)
  const now = ROLES[saved] ? saved : 'company'
  const owner = OWNED.find(([path]) => path.test(pathname))?.[1]
  if (!owner) return now
  const same = ROLES[now].menu === ROLES[owner].menu && pathname !== '/org-home'
  return same ? now : owner
}

const Role = createContext('company')

export function RoleProvider({ children }) {
  const location = useLocation()
  const role = resolve(location)
  visited.set(location.key, role)
  sessionStorage.setItem(KEY, role)
  return <Role.Provider value={role}>{children}</Role.Provider>
}

export const useRole = () => ROLES[useContext(Role)]
