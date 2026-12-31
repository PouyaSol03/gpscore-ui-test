# GPS-CORE

Clickable GPS-CORE app built from the artboard: 200 screens on sample data, with one JSON file as the shared database.

    npm install
    npm run dev                    # development
    npm run build && npm start     # built app on http://127.0.0.1:3000

- `/` opens the login screen. `/screens` lists every screen by section, including the owner, driver and installer apps.
- `/screens-new` lists the nine redesigned desktop pages (`/new/...`). They live in `src/desk` and work on the same database and live positions as the other screens; `src/desk/data.js` holds what they work out from it.
- `src/pages`: one component per artboard frame. `src/routes.js` maps each one to its URL.
- `src/components`: sidebar, top bars, number plate and map layers.
- `src/styles/tokens.css`: every colour, with light (artboard) and dark values.
- `src/lib/useFrameState.js`: tabs, filters, fields and toggles used by most pages.
- `src/mock`: behaviour for buttons the artboard draws but does not wire up (`data-mock="..."`): search, menus, export, copy, map zoom.
- `src/mock/store.js`: the app's copy of the database. `useData()` reads it, `act()` and `run()` change it.
- `src/lib/records.js`: how records relate and how their status is worked out.
- `src/records`: live detail views (`/customer?id=...`). Without an id those routes show the artboard's sample record.

## Database

- `data/db.json` holds everything and is created from `server/seed.js` on first run. It is not committed. Delete it, or use the button on `/screens`, to go back to the sample data.
- You can edit the file by hand while the app runs; open pages pick it up within about a second.
- `server/actions.js` has the business rules (unique mobile, IMEI and plate; quote, order, payment, allocation, install). An action either fully applies or changes nothing.
- `server/api.js`: `GET /api/data?rev=N` and `POST /api/run`. Open pages check for changes every second.
- Run only one server on a file at a time. `PORT`, `HOST` and `DB_FILE` can be set for `npm start`.

There is no login or permission check: everyone who can reach the server can read and change everything. The server therefore listens on this computer only. Maps, reports, live positions, SMS and payment gateways are still samples.

## نقشه و موقعیت زنده

- نقشه با Leaflet و کاشی‌های OpenStreetMap است. نام منبع باید گوشه نقشه بماند. سرور عمومی آن برای استفاده کم است؛ پیش از عرضه، سرویس خودتان را بگذارید.
- تنظیم نقشه فقط در `src/map/provider.js` است. برای سرویسی با آدرس کاشی معمولی، `VITE_TILE_URL` و `VITE_TILE_CREDIT` را در فایل `.env` بگذارید. برای SDK (مثل نشان)، نقشه را در `createBase()` همان فایل بسازید.
- **موقعیت‌ها شبیه‌سازی‌اند.** ردیاب واقعی وصل نیست. `server/live.js` خودروها را طبق ساعت سرور روی خیابان‌های واقعی (`server/roads.json`) حرکت می‌دهد؛ همه کاربران یک چیز می‌بینند و بازپخش با حرکت زنده یکی است. برای ردیاب واقعی همین فایل عوض می‌شود.
- «مسیر تازه» مختصات نقطه‌ها را به سرویس مسیریابی عمومی OSRM می‌فرستد. با متغیر `ROUTER_URL` می‌توان سرور خودتان را گذاشت.
- ساخت دوباره مسیرهای نمونه: `node scripts/make-roads.mjs`

## حرکت و انیمیشن

- سرعت‌ها و حرکت‌های مشترک در `src/styles/motion.css` است. ردیف‌های تازه، تب‌ها و فهرست‌های فیلترشده را `src/lib/motion.js` حرکت می‌دهد؛ صفحهٔ تازه بدون کار اضافه همین‌ها را می‌گیرد.
- تصویر صفحهٔ ورود در `src/components/LoginScene.jsx` است.
- اگر کاربر در سیستمش «کاهش حرکت» را روشن کرده باشد، انیمیشن‌ها خاموش می‌شوند.


## آیکون‌ها

همه از Phosphor Icons (مجوز MIT) می‌آیند و فهرستشان در `src/components/Icon.jsx` است. استفاده: `<Icon name="truck" />`. برای آیکون تازه، یک خط به همان فهرست اضافه کنید.

## منوی کناری و حساب واردشده

منو و نام بالای صفحه به **حساب واردشده** بستگی دارد، نه به صفحه. نوع حساب‌ها در `src/lib/role.jsx` و گزینه‌های هر منو در `MENUS` در `src/components/Sidebar.jsx` است. حساب در «انتخاب سازمان» تعیین می‌شود. این فقط ظاهر منو است و هنوز دسترسی به صفحه‌ها را محدود نمی‌کند.
