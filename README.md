# AMS: Apartment Management System (React + Node.js + MongoDB)

## Sida loo shido (How to run)

**Hal meel (root) — client + server**
```bash
cp server/.env.example server/.env   # MONGO_URI iyo JWT_SECRET
cp client/.env.example client/.env
npm install
npm run install:all
npm run seed                         # admin@ams.com / admin123 + xog tijaabo ah
npm run dev                          # API :5000 · Portal :5173
```

Scripts kale: `npm run dev:server` · `npm run dev:client` · `npm run seed`

Haddii server-ku shaqayn waayo, client-ku wuxuu si toos ah ugu wareegayaa **Demo mode** (xogta waxay ku jirtaa memory-ga), sidaas darteed UI-ga marwalba wuu shaqeeyaa.

## Qaab-dhismeedka (Structure)
```
client/src/
  App.jsx                  routing (#/buildings) + 2 ilbiriqsi loader bog kasta
  styles.css               theme-ka oo dhan + animation-yada
  config/menu.js           sidebar menu
  config/resources.js      ⭐ bog CRUD kasta halkan ayaa laga sameeyaa (fields, columns, seed)
  components/
    Button.jsx             ripple, hover lift, shine, loading spinner
    Field.jsx              floating label input/textarea, icon, error
    Select.jsx             dropdown animation leh + search + keyboard
    DataTable.jsx          search, filter, sort, pagination, export CSV, double-click inline edit
    Modal.jsx              glass modal, blur backdrop
    UIProvider.jsx         toasts + success/error/confirm dialogs (animated)
    PageLoader.jsx         loader-ka 2 ilbiriqsi
    Sidebar.jsx, Topbar.jsx, Icon.jsx
  pages/                   Dashboard, CrudPage (generic), Login, ComingSoon
  utils/sound.js           codadka (Web Audio, file la'aan)
  utils/api.js             fetch + demo fallback
server/src/
  models/index.js          Mongoose schemas (28 resource)
  routes/crud.js           generic REST: GET/POST/PUT/DELETE
  routes/auth.js           JWT login
```

## Bog cusub sidee loogu daraa?
1. `client/src/config/resources.js`: ku dar config (fields + columns).
2. `client/src/config/menu.js`: ku dar menu item isla `key`-gaas leh.
3. `server/src/models/index.js`: ku dar schema isla magacaas leh.

Intaas ayaa ku filan: table, form, dialogs iyo API-ga si toos ah ayay u shaqeeyaan.

## Isticmaalka dialogs-ka
```js
const ui = useUI();
ui.success('Saved!', 'Tenant was added');
ui.error('Failed', 'Server not reachable');
ui.toast('Payment recorded', 'success');
const ok = await ui.confirm({ title: 'Delete?', danger: true });
```

## Waqtiga loader-ka
`App.jsx` → `const PAGE_LOADING_MS = 2000;`
