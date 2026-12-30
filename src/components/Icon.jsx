// Every icon in the app comes from here: Phosphor Icons (MIT licence), one family, one place to change.
import {
  ArrowsClockwise, ArrowsLeftRight, ArrowsOut, Bell, BellRinging, Briefcase, CalendarCheck, Camera, CaretDown, CaretLeft, CaretRight,
  ChartBar, ChartLineUp, ChatCircleDots, Check, Clock, Copy, Cpu, Crosshair, DownloadSimple, FileText, FunnelSimple, GearSix, HandCoins,
  Handshake, Headset, House, IdentificationCard, ListChecks, LockSimple, MagnifyingGlass, MapPin, MapPinArea, MapTrifold, Minus, Moon,
  Package, Path, Pause, PencilSimple, Phone, Play, Plus, Polygon, Pulse, CircleDashed, ShoppingCart, SignOut, SimCard, SkipBack, SkipForward,
  SquaresFour, StackSimple, SteeringWheel, Storefront, TerminalWindow, TreeStructure, Truck, UserGear, UserPlus, UsersThree, Wallet,
  Warehouse, Warning, Wrench, X,
} from '@phosphor-icons/react'

const ICONS = {
  area: MapPinArea, back: CaretLeft, bell: Bell, briefcase: Briefcase, camera: Camera, cart: ShoppingCart, chart: ChartBar, chat: ChatCircleDots,
  check: Check, circleArea: CircleDashed, clock: Clock, close: X, command: TerminalWindow, commission: HandCoins, copy: Copy, dashboard: SquaresFour,
  device: Cpu, down: CaretDown, download: DownloadSimple, driver: SteeringWheel, edit: PencilSimple, events: BellRinging, expand: ArrowsOut,
  filter: FunnelSimple, follow: Crosshair, groups: TreeStructure, handshake: Handshake, house: House, layers: StackSimple, lock: LockSimple,
  log: FileText, map: MapTrifold, minus: Minus, moon: Moon, next: CaretRight, package: Package, path: Path, pause: Pause, phone: Phone,
  pin: MapPin, play: Play, plus: Plus, polygon: Polygon, profile: IdentificationCard, pulse: Pulse, refresh: ArrowsClockwise, renew: CalendarCheck,
  report: ChartLineUp, search: MagnifyingGlass, settings: GearSix, signOut: SignOut, sim: SimCard, skipLeft: SkipBack, skipRight: SkipForward,
  store: Storefront, support: Headset, swap: ArrowsLeftRight, tasks: ListChecks, truck: Truck, userGear: UserGear, userPlus: UserPlus,
  users: UsersThree, wallet: Wallet, warehouse: Warehouse, warning: Warning, wrench: Wrench,
}

/** weight: regular (buttons), duotone (menus), fill (chosen item, play), bold */
export default function Icon({ name, size = 18, weight = 'regular', style }) {
  const Shape = ICONS[name]
  return <Shape className="ic" size={size} weight={weight} style={{ flex: 'none', ...style }} aria-hidden="true" />
}
