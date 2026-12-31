// The redesigned desktop pages, beside the original ones in src/routes.js.
import { lazy } from 'react'

export const deskRoutes = [
  { path: '/new/day', title: 'روز کاری', Page: lazy(() => import('./pages/Day.jsx')) },
  { path: '/new/map', title: 'نقشه زنده', Page: lazy(() => import('./pages/LiveMap.jsx')) },
  { path: '/new/alert', title: 'رسیدگی به هشدار', Page: lazy(() => import('./pages/Alert.jsx')) },
  { path: '/new/vehicle', title: 'پرونده خودرو', Page: lazy(() => import('./pages/Vehicle.jsx')) },
  { path: '/new/replay', title: 'بازپخش مسیر', Page: lazy(() => import('./pages/Replay.jsx')) },
  { path: '/new/devices', title: 'دستگاه‌ها', Page: lazy(() => import('./pages/Devices.jsx')) },
  { path: '/new/installs', title: 'تقویم نصب', Page: lazy(() => import('./pages/Installs.jsx')) },
  { path: '/new/sales', title: 'خط فروش', Page: lazy(() => import('./pages/Sales.jsx')) },
  { path: '/new/renewals', title: 'اشتراک و تمدید', Page: lazy(() => import('./pages/Renewals.jsx')) },
]
