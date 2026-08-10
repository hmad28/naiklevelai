# Build Your AI Stack

AI stack yang bagus bukan stack dengan logo paling banyak. Stack yang bagus membuat kamu tahu **tool mana yang dipakai, model mana yang bekerja, data dikirim ke mana, dan apa yang harus dicek ketika hasilnya salah**.

Guide ini akan membangun setup secara bertahap. Kita mulai dari satu jalur kerja yang stabil, lalu menambahkan router, context, Skills, MCP, dan always-on agent hanya ketika memang dibutuhkan.

> **Target akhir:** satu coding agent yang sudah terhubung ke model, memahami project, bisa mengikuti SOP, dan tetap berada di bawah kontrol kamu.

## 01 — Gambaran Stack yang Akan Dibangun

Kita akan memakai pola sederhana berikut:

```text
Kamu
  ↓
Coding CLI — Codex / Claude Code / OpenCode
  ↓
9Router — endpoint, routing, quota, fallback
  ↓
Provider — tempat akses model berada
  ↓
Model AI — mesin yang mengerjakan request
  ↓
Tools — file, terminal, browser, Git, dan MCP
```

Tidak semua orang membutuhkan seluruh lapisan itu. Kalau satu coding CLI yang login langsung ke provider resmi sudah cukup, gunakan setup tersebut. Tambahkan 9Router ketika kamu mulai memakai beberapa provider, butuh fallback, atau ingin satu endpoint untuk beberapa tool.

### Hasil yang Harus Kamu Punya

- Satu coding CLI yang benar-benar kamu pahami.
- Satu provider atau model yang sudah lolos pengujian.
- Satu folder eksperimen yang aman untuk latihan.
- Satu context file yang menjelaskan aturan project.
- Satu cara mengecek perubahan sebelum diterima.

> Jangan install semuanya sekaligus. Setup yang kecil tetapi bisa kamu debug jauh lebih berguna daripada sepuluh tool yang tidak kamu pahami.

## 02 — Kenali Enam Komponen Utama

Istilah AI sering tercampur, padahal setiap komponen mempunyai pekerjaan berbeda.

| Komponen | Contoh | Fungsi |
| --- | --- | --- |
| Model | GPT, Claude, Gemini, Kimi, GLM | Memproses instruksi dan menghasilkan respons. |
| Provider | OpenAI, Anthropic, Google, OpenRouter | Menyediakan akses, autentikasi, quota, dan billing. |
| Router | 9Router | Mengarahkan request ke provider atau model yang dipilih. |
| Coding agent | Codex, Claude Code, OpenCode | Membaca repository, mengedit file, dan menjalankan command. |
| Skill | `SKILL.md` atau SOP agent | Menyimpan cara kerja yang dapat dipakai ulang. |
| MCP | GitHub, database, browser, internal tools | Memberikan agent akses ke tool atau data eksternal. |

Pemisahan ini penting saat terjadi error. Kalau coding agent gagal, penyebabnya belum tentu model. Bisa saja provider sedang limit, endpoint router salah, context project kurang jelas, atau tool tidak mempunyai permission.

### Urutan Debug yang Benar

```text
Provider bisa dipakai?
  ↓ ya
Model lolos test di 9Router?
  ↓ ya
Endpoint dan API key benar?
  ↓ ya
Coding CLI bisa membaca project?
  ↓ ya
Baru cek prompt, context, Skills, dan tools.
```

## 03 — Pilih Jalur Akses AI

Sebelum menginstall router, tentukan dari mana akses model kamu berasal.

| Jalur | Cocok untuk | Catatan |
| --- | --- | --- |
| Login resmi CLI | Pemula yang memakai satu ekosistem | Paling sederhana karena autentikasi ditangani tool resmi. |
| API provider resmi | Workflow yang butuh kontrol billing dan automation | Biaya mengikuti pemakaian dan membutuhkan API key. |
| Aggregator | Orang yang ingin mengakses banyak model dari satu akun | Periksa harga, model ID, dan kebijakan providernya. |
| Router lokal | Beberapa provider, beberapa CLI, atau fallback | Menambah fleksibilitas sekaligus satu lapisan yang perlu dirawat. |

> **Subscription bukan API key.** ChatGPT Plus atau subscription AI lain tidak otomatis memberi API key yang boleh ditempel ke aplikasi mana pun. Gunakan login resmi yang disediakan tool, atau API yang memang didokumentasikan oleh provider.

Jangan pernah memakai cookie browser, session token, akun curian, atau credential sharing sebagai pengganti API. Selain berisiko terhadap akun, kamu juga tidak tahu siapa yang bisa melihat request dan data project.

## 04 — Siapkan Environment

Untuk setup 9Router dan coding CLI berbasis Node.js, siapkan:

- Node.js versi modern.
- npm.
- Git.
- PowerShell, Terminal, atau WSL.
- Folder project latihan yang tidak berisi credential production.

Cek environment:

```bash
node -v
npm -v
git --version
```

Kalau ketiganya menampilkan nomor versi, lanjutkan. Kalau belum, install Node.js versi LTS dan Git dari sumber resminya, lalu buka terminal baru.

### Buat Workspace Eksperimen

```powershell
mkdir ai-stack-lab
cd ai-stack-lab
git init
```

Gunakan workspace ini untuk test pertama. Jangan langsung mencoba agent di repository kerja yang besar atau berisi file sensitif.

> **Checkpoint:** terminal sudah mengenali Node.js, npm, dan Git; kamu juga sudah berada di folder eksperimen.

## 05 — Install dan Jalankan 9Router

9Router menjadi gateway lokal antara coding CLI dan provider. Tool cukup diarahkan ke satu endpoint, sementara model dan fallback dikelola dari dashboard.

Install secara global:

```bash
npm install -g 9router
```

Jalankan:

```bash
9router
```

Dashboard lokal tersedia di:

```text
http://localhost:20128
```

Endpoint OpenAI-compatible yang nanti dipakai tool adalah:

```text
http://localhost:20128/v1
```

### Hubungkan Provider

Di dashboard 9Router:

- Buka menu **Providers**.
- Pilih provider yang ingin digunakan.
- Login dengan metode resmi atau masukkan API key yang sesuai.
- Pilih satu model terlebih dahulu.
- Jalankan test dari dashboard.

Kalau menggunakan custom endpoint, pastikan tiga data berikut sama persis dengan dokumentasi provider:

```text
Base URL : https://provider.example/v1
API Key  : sk-xxxxxxxx
Model ID : nama-model-yang-tersedia
```

Jangan melanjutkan ke coding CLI sebelum model berhasil menjawab dari dashboard 9Router. Ini membuat troubleshooting jauh lebih singkat.

### Buat Endpoint untuk Tool

Masuk ke menu **Endpoint & API Key**, lalu:

- Buat API key lokal.
- Pilih model utama.
- Tambahkan satu fallback hanya jika diperlukan.
- Simpan endpoint, API key, dan model alias.

```text
Base URL : http://localhost:20128/v1
API Key  : key dari dashboard 9Router
Model    : model atau combo yang sudah dites
```

> **Checkpoint:** provider berstatus connected dan test model dari dashboard berhasil.

## 06 — Pilih Satu Coding CLI

Jangan install tiga coding agent hanya untuk membandingkan tampilannya. Pilih satu, gunakan selama beberapa hari, lalu nilai berdasarkan workflow nyata.

### Opsi A — Codex

Codex cocok jika kamu ingin coding agent terminal dengan integrasi kuat ke workflow repository.

Windows PowerShell:

```powershell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"
```

Alternatif npm:

```bash
npm install -g @openai/codex
```

Cek instalasi:

```bash
codex --version
```

### Opsi B — Claude Code

Windows PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

macOS, Linux, atau WSL:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Cek instalasi:

```bash
claude --version
```

### Opsi C — OpenCode

OpenCode cocok jika kamu menginginkan agent open-source yang fleksibel terhadap pilihan provider.

```bash
npm install -g opencode-ai
```

Jalankan:

```bash
opencode
```

Di Windows, dokumentasi OpenCode merekomendasikan WSL untuk pengalaman paling lengkap. Instalasi npm tetap tersedia untuk penggunaan native.

## 07 — Sambungkan CLI ke 9Router

Di dashboard 9Router, buka menu **CLI Tools**, lalu pilih coding CLI yang sudah kamu install.

- Pilih endpoint lokal yang sudah dibuat.
- Pilih model atau combo yang sudah lolos test.
- Review konfigurasi sebelum menekan apply.
- Tutup dan buka kembali terminal jika diminta.
- Jalankan CLI dari workspace eksperimen.

Tes pertama sebaiknya bersifat read-only:

```text
Baca repository ini tanpa mengubah file.

1. Jelaskan tujuan project secara singkat.
2. Temukan entry point utama.
3. Sebutkan command build dan test yang tersedia.
4. Tunjukkan file yang perlu dibaca lebih lanjut.
5. Jangan membuat perubahan apa pun.
```

Kalau agent dapat menjawab dengan merujuk file yang benar, koneksi dasarnya sudah bekerja. Setelah itu baru berikan task kecil yang boleh mengubah satu atau dua file.

> Mulai dari **read → plan → edit kecil → review diff → test**. Jangan langsung meminta agent “perbaiki seluruh project”.

## 08 — Beri Context yang Benar

Model yang kuat tetap bisa menghasilkan perubahan buruk jika context project tidak jelas. Simpan aturan penting di repository agar agent tidak memulai dari nol setiap sesi.

Gunakan `AGENTS.md`, `CLAUDE.md`, atau context file yang didukung tool kamu.

```text
# Project Guide

## Tujuan
Aplikasi dashboard internal untuk tim support.

## Stack
- Next.js
- TypeScript
- PostgreSQL

## Command
- npm run dev
- npm run lint
- npm run test

## Aturan
- Jangan mengubah schema database tanpa approval.
- Gunakan komponen yang sudah ada.
- Jalankan lint dan test sebelum selesai.
- Jangan membaca atau menampilkan isi file .env.
```

Context file yang baik berisi informasi yang sulit ditebak dari source code: command validasi, batas permission, konvensi project, serta bagian yang tidak boleh disentuh.

Hindari menulis instruksi umum seperti “buat code yang bagus”. Tulis aturan yang bisa diverifikasi.

## 09 — Tambahkan Skills Secukupnya

Skill adalah SOP yang dapat dipakai ulang oleh agent. Contohnya: cara review frontend, cara membuat changelog, cara mengaudit keamanan, atau langkah deploy project tertentu.

Skill berguna jika pekerjaan tersebut:

- Dilakukan berulang kali.
- Memiliki urutan yang konsisten.
- Membutuhkan checklist khusus.
- Sering gagal ketika hanya dijelaskan lewat prompt singkat.

### Cara Memilih Skill

- Cari skill berdasarkan masalah, bukan berdasarkan popularitas.
- Baca `SKILL.md` dan script yang akan dijalankan.
- Periksa file apa yang dibuat atau diubah.
- Hindari skill yang meminta credential tanpa alasan jelas.
- Install hanya skill yang benar-benar akan dipakai.

Direktori yang bisa dipakai untuk eksplorasi:

- [Skills.sh](https://www.skills.sh/)
- [SkillsMP](https://skillsmp.com/)
- [MCP Market](https://mcpmarket.com/tools/skills)
- [ECC](https://github.com/affaan-m/ECC)

Kalau ingin meminta coding agent mempelajari sebuah repository skill, gunakan instruksi yang aman:

```text
Pelajari repository ini terlebih dahulu.

1. Jelaskan fungsi dan struktur skill-nya.
2. Sebutkan file, script, dan permission yang dibutuhkan.
3. Nilai apakah kompatibel dengan environment ini.
4. Jangan install sebelum menjelaskan perubahan yang akan dilakukan.
5. Setelah disetujui, install hanya komponen yang relevan.
```

> AI boleh membantu instalasi, tetapi keputusan akhir tetap milik kamu. Jangan menyetujui command yang tidak kamu pahami dampaknya.

## 10 — Gunakan MCP dengan Batas yang Jelas

MCP menghubungkan agent ke tool atau data eksternal. Setelah MCP aktif, agent mungkin tidak hanya menghasilkan teks—ia bisa membaca issue, menjalankan browser, mengakses database, atau memanggil layanan lain.

Mulai dengan prinsip permission minimum:

| Kebutuhan | Akses awal yang disarankan |
| --- | --- |
| Membaca dokumentasi | Read-only |
| Memeriksa issue GitHub | Read-only repository tertentu |
| Menguji aplikasi | Browser pada environment development |
| Membaca database | Database development, query read-only |
| Deploy | Approval manusia dan scope environment yang sempit |

Jangan menyambungkan database production, wallet, password manager, email utama, dan cloud admin hanya karena integrasinya tersedia.

### Checklist Sebelum Mengaktifkan MCP

- Tool berasal dari sumber yang dipercaya.
- Scope akses sesuai kebutuhan.
- Credential disimpan di tempat yang benar.
- Ada log untuk tindakan penting.
- Tindakan berisiko tetap membutuhkan approval.
- Koneksi bisa dicabut dengan cepat.

## 11 — Kapan Memakai OpenClaw atau Hermes?

Coding CLI dipakai ketika kamu sedang bekerja di repository. OpenClaw dan Hermes masuk ketika kamu membutuhkan agent yang dapat terus hidup, menerima tugas dari channel lain, memakai memory, atau menjalankan workflow berulang.

| Pilih | Ketika kamu membutuhkan |
| --- | --- |
| OpenClaw | Personal assistant self-hosted dengan gateway dan banyak channel chat. |
| Hermes Agent | Agent dengan memory, Skills, tools, dan workflow yang dapat berkembang dari pengalaman. |
| Tidak keduanya | Kamu hanya perlu bantuan coding saat terminal sedang dibuka. |

Kalau ingin memasangnya, gunakan guide khusus agar materi ini tetap fokus:

- [Instalasi & Setup OpenClaw](/learn/openclaw)
- [Instalasi & Setup Hermes Agent](/learn/hermes)

Jalankan always-on agent di environment terpisah dari data penting. Gunakan akun layanan khusus, batasi biaya API, dan jangan membuka gateway ke internet tanpa authentication.

> Tambahkan always-on agent setelah coding workflow dasar stabil. Agent yang hidup 24 jam tidak akan memperbaiki konfigurasi yang dari awal sudah berantakan.

## 12 — Tiga Stack yang Bisa Ditiru

### Stack Hemat untuk Belajar

```text
OpenCode atau satu coding CLI
  ↓
Satu provider yang terjangkau
  ↓
AGENTS.md sederhana
  ↓
Git diff sebelum menerima perubahan
```

Gunakan router hanya setelah benar-benar membutuhkan model kedua atau fallback.

### Stack Harian untuk Developer

```text
Codex atau Claude Code
  ↓
9Router
  ↓
Provider utama + satu fallback
  ↓
AGENTS.md + testing tools + Skills terpilih
```

Kerjakan task di branch terpisah, review diff, dan jalankan validasi sebelum commit.

### Stack Agent yang Selalu Aktif

```text
Telegram / WhatsApp / Dashboard
  ↓
OpenClaw atau Hermes
  ↓
9Router atau provider langsung
  ↓
Tools dengan permission terbatas
  ↓
Approval manusia untuk tindakan besar
```

Gunakan VPS atau mesin khusus hanya jika kamu memahami authentication, update, log, backup, dan cara menghentikan servicenya.

## 13 — Troubleshooting Tanpa Panik

| Gejala | Kemungkinan | Langkah pertama |
| --- | --- | --- |
| `9router` tidak ditemukan | PATH terminal belum diperbarui | Buka terminal baru dan cek global npm package. |
| Dashboard tidak terbuka | Proses 9Router berhenti | Jalankan `9router` dan baca error terminal. |
| Provider connected tetapi request gagal | Model ID, quota, atau credential salah | Jalankan test model langsung di dashboard. |
| CLI tidak bisa terhubung | Endpoint atau API key salah | Cocokkan Base URL dengan `http://localhost:20128/v1`. |
| Agent mengubah terlalu banyak file | Scope task terlalu luas | Hentikan, revert perubahan, lalu pecah task. |
| Hasil makin buruk setelah percakapan panjang | Context penuh atau basi | Mulai sesi baru dan rujuk context file. |
| Biaya meningkat tidak wajar | Loop, model mahal, atau task terlalu panjang | Hentikan proses dan cek usage log. |
| Skill tidak terbaca | Lokasi atau format skill salah | Cek dokumentasi agent dan path instalasi. |

### Port 20128 Sudah Dipakai

Windows:

```powershell
netstat -ano | findstr :20128
```

Linux:

```bash
ss -ltnp | grep 20128
```

Pastikan tidak ada dua instance 9Router yang berjalan bersamaan.

### Urutan Pemulihan

```text
Hentikan task
  ↓
Simpan error dan log yang relevan
  ↓
Perkecil masalah ke satu komponen
  ↓
Tes provider → router → CLI → context
  ↓
Ulangi dengan task kecil
```

## 14 — Challenge 7 Hari

- **Hari 1:** cek Node.js, npm, Git, terminal, dan buat workspace eksperimen.
- **Hari 2:** install 9Router, hubungkan satu provider, dan selesaikan test model.
- **Hari 3:** install satu coding CLI dan jalankan prompt read-only.
- **Hari 4:** buat context file yang berisi stack, command, dan batas perubahan.
- **Hari 5:** kerjakan satu perubahan kecil dengan alur plan, edit, diff, dan test.
- **Hari 6:** audit satu Skill atau MCP tanpa langsung menginstallnya.
- **Hari 7:** evaluasi setup; hapus komponen yang tidak memberi manfaat nyata.

### Setup Dianggap Berhasil Jika

- Kamu tahu model dan provider yang sedang dipakai.
- Kamu tahu data request dikirim ke mana.
- Coding CLI dapat membaca project dengan benar.
- Perubahan dapat direview dan dibatalkan.
- Credential tidak disimpan di repository.
- Biaya dan quota dapat dipantau.
- Agent bisa dihentikan ketika perilakunya tidak sesuai.

> Tujuan akhirnya bukan membuat AI bekerja tanpa manusia. Tujuannya membuat pekerjaan berulang lebih cepat tanpa kehilangan kontrol, pemahaman, dan tanggung jawab.

## Referensi Resmi

Command dan fitur AI tools dapat berubah. Gunakan halaman berikut untuk mengecek versi terbaru:

- [9Router README](https://github.com/decolua/9router#readme)
- [Codex CLI](https://github.com/openai/codex)
- [Claude Code Quickstart](https://code.claude.com/docs/en/quickstart)
- [OpenCode Docs](https://opencode.ai/docs)
- [OpenClaw Docs](https://docs.openclaw.ai/)
- [Hermes Agent Docs](https://hermes-agent.nousresearch.com/docs)
