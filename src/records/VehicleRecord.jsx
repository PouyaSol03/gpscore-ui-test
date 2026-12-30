import { Link } from 'react-router-dom'
import { Chip, PlateCell, To } from '../components/cells.jsx'
import { customerName, deviceOf, driverOf, find, freeDevices, linkTo, vehicleState } from '../lib/records.js'
import { date, plateText } from '../mock/format.js'
import { run, useData } from '../mock/store.js'
import { Card, Columns, Empty, Facts, FormButton, RemoveButton, Shell } from './parts.jsx'

export default function VehicleRecord({ record: x }) {
  const db = useData()
  const state = vehicleState(db, x)
  const device = deviceOf(db, x)
  const driver = db.drivers.find((d) => d.vehicleId === x.id)
  const customer = find(db.customers, x.customerId)
  return (
    <Shell
      active="vehicle" current="/vehicles" title={`${x.name}، ${x.year}`}
      sub={`مالک: ${customerName(db, x.customerId)}، راننده: ${driverOf(db, x)}`}
      actions={<>
        <PlateCell plate={x.plate} width={156} />
        <Chip tone={state.statusTone}>{state.status}</Chip>
        <RemoveButton kind="vehicles" record={x} name={plateText(x.plate)} />
        <FormButton
          label="ویرایش" title="ویرایش خودرو" submit="ذخیره" onSubmit={(patch) => run('edit', { kind: 'vehicles', id: x.id, patch })}
          fields={[{ name: 'name', label: 'مدل', value: x.name }, { name: 'year', label: 'سال ساخت', value: x.year }, { name: 'group', label: 'گروه', value: x.group }]}
        />
      </>}
    >
      <Columns
        main={<>
          <Card
            title="راننده"
            action={<FormButton
              label={driver ? 'تغییر راننده' : 'تخصیص راننده'} title="تخصیص راننده" submit="تخصیص" onSubmit={(values) => run('assignDriver', { ...values, vehicleId: x.id })}
              fields={[{ name: 'driverId', label: 'راننده', value: driver?.id, options: db.drivers.map((d) => [d.id, d.name]) }]}
            />}
          >
            <p>{driverOf(db, x)}</p>
          </Card>
          <Card
            title="دستگاه نصب‌شده" flush={!device && !x.deviceModel}
            action={device
              ? <button className="b" onClick={() => run('attachDevice', { deviceId: device.id, vehicleId: '' })}>جداکردن</button>
              : !x.deviceModel && freeDevices(db).length > 0 && <FormButton
                label="اتصال دستگاه" title="اتصال دستگاه" submit="اتصال" onSubmit={(values) => run('attachDevice', { ...values, vehicleId: x.id })}
                fields={[{ name: 'deviceId', label: 'دستگاه آزاد', options: freeDevices(db).map((d) => [d.id, `${d.name}، ${d.model}`]) }]}
              />}
          >
            {device
              ? <Facts rows={[['نام', <To to={linkTo('devices', device.id)}>{device.name}</To>], ['مدل', device.model], ['IMEI', <span className="id">{device.imei}</span>], ['پروژه', device.project]]} />
              : x.deviceModel ? <p>{x.deviceModel}</p> : <Empty>دستگاهی ندارد. <Link to="/new-device">ثبت دستگاه تازه</Link></Empty>}
          </Card>
        </>}
        aside={
          <Card title="مشخصات">
            <Facts rows={[['مالک', customer && <To to={linkTo('customers', customer.id)}>{customer.name}</To>], ['گروه', x.group], ['سوخت', x.fuel], ['شماره شاسی', x.chassis], ['کیلومتر اولیه', x.odometer], ['اشتراک', x.subscriptionEnd ? `تا ${date(x.subscriptionEnd)}` : state.subscription]]} />
          </Card>
        }
      />
    </Shell>
  )
}
