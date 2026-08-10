# NaikLevelAI

Practical AI knowledge platform dengan format editorial learning docs.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

## Route utama

- `/` — homepage dan learning paths
- `/kelas-openclaw` — alias menuju course reader
- `/learn/openclaw/getting-started` — contoh lesson interaktif

## Cek produksi

```bash
npm run lint
npm run build
```

Progress lesson dan bookmark pada prototype reader disimpan di `localStorage`.
