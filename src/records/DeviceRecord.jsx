import { Link } from 'react-router-dom'
import { DeviceState, PlateCell, To } from '../components/cells.jsx'
import TopbarLive from '../components/TopbarLive.jsx'
import { customerName, find, freeVehicles, isNew, linkTo, plateOf } from '../lib/records.js'
import useFrameState from '../lib/useFrameState.js'
import { PROTOCOLS } from '../mock/devices.js'
import { date, dayTime, digits, maskPhone, number, plateText } from '../mock/format.js'
import { run, useData } from '../mock/store.js'
import { normalize } from '../mock/text.js'
import { useDetail, useVehicle } from '../map/live.js'
import MapView from '../map/MapView.jsx'
import { SpeedChart, VehicleMap } from '../map/parts.jsx'
import css from '../styles/group-commands.css?inline'
import { Card, Empty, FormButton, RemoveButton, Shell, Table } from './parts.jsx'

export default function DeviceRecord({ record: d }) {
  const v = useFrameState({ tabs: { t: [5, 0] } })
  const db = useData()
  const vehicle = find(db.vehicles, d.vehicleId)
  const order = find(db.orders, d.orderId)
  const plate = (width) => <PlateCell plate={plateOf(db, d)} width={width} none="بدون پلاک" />
  const attach = (values) => run('attachDevice', { deviceId: d.id, ...values })
  const { vehicle: live } = useVehicle(d.id)
  const more = useDetail(d.id)
  const speed = live?.speed ?? 0
  const hardware = [['سرعت', `${digits(speed)} km/h`], ['سوییچ', speed ? 'روشن' : 'خاموش'], ['باتری داخلی', `${digits(d.battery)}٪`], ['شارژ', 'در حال شارژ'], ['GSM', `${digits(d.signal)} از ۴`], ['ماهواره', live?.lat && more ? digits(more.satellites) : '—'], ['مکان', live?.place ?? d.place ?? '—'], ['امروز', live?.lat && more ? `${number(more.todayKm)} km` : '—']]
  return (
    <Shell css={css} active="devices" panel="live" topbar={<TopbarLive />}>
      <header className="sb wr">
        <div>
          <nav className="f s m" aria-label="مسیر صفحه" style={{ gap: '6px' }}>
            <Link to="/devices">دستگاه‌ها</Link>
            <span aria-hidden="true">/</span>
            <span>{d.project}</span>
          </nav>
          <h1>{d.name}</h1>
        </div>
        <div className="f wr">
          {plate(156)}
          <DeviceState state={d.state} />
          <span style={{ width: '12px' }} />
          {isNew(d) && <RemoveButton kind="devices" record={d} />}
          {vehicle
            ? <button className="b" onClick={() => attach({ vehicleId: '' })}>جداکردن از خودرو</button>
            : !d.plate && !order && freeVehicles(db).length > 0 && (
              <FormButton label="اتصال به خودرو" title="اتصال به خودرو" submit="اتصال" onSubmit={attach}
                fields={[{ name: 'vehicleId', label: 'خودروی بدون دستگاه', options: freeVehicles(db).map((x) => [x.id, `${plateText(x.plate)}، ${x.name}`]) }]} />
            )}
          <Link className="b" to="/commands">فرمان</Link>
          {live?.lat && <Link className="b" to={`/main?id=${d.id}`}>روی نقشه</Link>}
          {live?.lat && <Link className="b bp" to={`/replay?id=${d.id}`}>بازپخش مسیر</Link>}
        </div>
      </header>
      <div className="f">
        <div className="sgm" role="group">
          {['خلاصه', 'اتصال‌ها', 'فرمان‌ها', 'هشدارها', 'سابقه'].map((label, i) => (
            <button key={label} onClick={v[`t_${i}`]} aria-pressed={v[`t_a${i}`]}>{label}</button>
          ))}
        </div>
      </div>
      {v.t_w0 && (
        <div className="wr gp" style={{ display: 'flex', alignItems: 'stretch' }}>
          <div className="stk" style={{ flex: '1.7 1 560px' }}>
            <section className="map" style={{ height: '440px' }}>
              {live?.lat
                ? <VehicleMap id={d.id} trail />
                : <MapView controls="none"><p className="lm-note">این دستگاه هنوز موقعیتی نفرستاده است.</p></MapView>}
            </section>
            <Card title="سرعت امروز">{live?.lat ? <SpeedChart id={d.id} /> : <p className="m">دستگاه هنوز حرکت نکرده است.</p>}</Card>
          </div>
          <div className="stk" style={{ flex: '1 1 320px' }}>
            <Card title="وضعیت سخت‌افزار">
              <dl className="fx" style={{ gridTemplateColumns: '1fr 1fr', margin: '0 -16px' }}>
                {hardware.map(([k, value]) => <div key={k}><dt>{k}</dt><dd>{value}</dd></div>)}
              </dl>
            </Card>
            <Card title="دستگاه و خودرو">
              <dl className="kv">
                <dt>پلاک</dt><dd>{plate(130)}</dd>
                <dt>IMEI</dt><dd><span className="id">{d.imei}</span></dd>
                <dt>خودرو</dt><dd>{vehicle ? <To to={linkTo('vehicles', vehicle.id)}>{vehicle.name}</To> : '—'}</dd>
                <dt>مالک</dt><dd>{vehicle ? customerName(db, vehicle.customerId) : '—'}</dd>
                <dt>سفارش</dt><dd>{order ? <To to={linkTo('orders', order.id)}>{digits(order.id)}</To> : '—'}</dd>
                <dt>مدل</dt><dd>{d.model ?? '—'}</dd>
                <dt>پروتکل</dt><dd><bdi dir="ltr">{PROTOCOLS[d.model] ?? '—'}</bdi></dd>
                <dt>سیم‌کارت</dt><dd>{d.sim ? <bdi dir="ltr">{maskPhone(normalize(d.sim))}</bdi> : '—'}</dd>
                <dt>پروژه</dt><dd>{d.project}</dd>
                <dt>گروه</dt><dd>{db.groups.find((g) => g.devices?.includes(d.id))?.name ?? d.group ?? '—'}</dd>
                <dt>پذیرش داده</dt><dd><span className="g v">فعال</span></dd>
              </dl>
            </Card>
          </div>
        </div>
      )}
      {v.t_w1 && (
        <Card title="۲۴ ساعت گذشته" flush>
          <Table head={['شروع', 'پایان', 'علت قطع']}>
            <tr><th scope="row">{isNew(d) ? dayTime(d.createdAt) : d.seen ?? '—'}</th><td>اکنون</td><td><span className="g v">متصل</span></td></tr>
          </Table>
        </Card>
      )}
      {v.t_w2 && <Card title="آخرین فرمان‌ها" flush><Empty>هنوز فرمانی فرستاده نشده است.</Empty></Card>}
      {v.t_w3 && <Card title="هشدارهای این دستگاه" flush><Empty>هشداری ندارد.</Empty></Card>}
      {v.t_w4 && (
        <Card title="سابقه دستگاه">
          <div className="li">
            <span className="x1">
              <span>در سامانه ثبت شد</span>
              <span className="m s" style={{ display: 'block' }}>{`اولین پیام: ${digits(12)} ماهواره، GSM ۴ از ۴`}</span>
            </span>
            {isNew(d) ? date(d.createdAt) : ''}
          </div>
        </Card>
      )}
    </Shell>
  )
}
