**VOL. 01**

# **AI-Native Setup**

## *Panduan Praktis Menyiapkan AI: 9Router, CLI, Skills, OpenClaw, Hermes, dan Multi-Agent*

**THE AI-NATIVE SERIES**

**Hammad Matt**

Fullstack Developer & Security Researcher

[hammad.biz.id](https://www.hammad.biz.id/)

*Kalau lo baru masuk dunia AI, masalah pertama biasanya bukan kekurangan tool. Justru kebalikannya: terlalu banyak model, provider, CLI, router, agent, dan istilah yang bikin bingung mau mulai dari mana.*

| CATATAN PENTINGBagian 'AI murah' di buku ini bukan berarti beli akun curian, cookie orang, atau credential hasil sharing ilegal. Maksudnya adalah menyusun kombinasi subscription, API, model murah, dan routing supaya biaya lebih efisien tanpa mengambil akses yang bukan hak kita. |
| :---- |

**PART 0**

# **Sebelum Install Apa Pun**

Mungkin lo pernah ada di fase ini: buka X, YouTube, atau Discord, lalu semua orang bilang tool yang mereka pakai paling bagus. Ada yang nyuruh langganan model A, ada yang bilang cukup API murah, ada yang pakai coding agent di terminal, ada yang bikin agent jalan 24 jam. Akhirnya bukannya mulai kerja, kita malah sibuk ngumpulin tool. Volume ini gue tulis buat ngerapihin kekacauan itu dari dasar.

| PEGANG PRINSIP INIAI dipakai untuk memperbesar kemampuan kita, bukan menghapus tanggung jawab. Kalau AI menghasilkan code atau keputusan yang salah, kita tetap orang yang harus mengecek dan memperbaikinya. |
| :---- |

# **01 — Gue Juga Pernah Bingung Mau Pakai Apa**

Nama gue Hammad. Saat buku ini gue tulis, gue masih 17 tahun dan kelas 3 SMA, tapi sehari-hari gue sudah ngerjain project sebagai fullstack developer dan belajar security research. Dalam proses itu gue cukup sering pindah-pindah model, nyobain coding agent, utak-atik API, bikin instruction file, dan nyari cara supaya AI yang gue pakai nggak cuma pintar di chat, tapi benar-benar enak dipakai kerja.

Sebagian project dan eksperimen gue bisa lo lihat di hammad.biz.id. Yang paling terasa buat gue bukan sekadar 'AI bikin coding lebih cepat', tapi bagaimana setup yang benar bikin satu orang bisa punya workflow yang dulu terasa seperti butuh beberapa alat dan beberapa orang sekaligus. Sebaliknya, setup yang berantakan bikin waktu habis buat login, ganti model, mindahin context, atau benerin config.

Gue juga pernah ada di fase pengin install semuanya. Lama-lama gue sadar: stack AI yang bagus bukan stack dengan logo terbanyak. Yang penting adalah kita tahu fungsi tiap bagian, tahu mana yang benar-benar dibutuhkan, dan bisa mengganti satu komponen tanpa merusak seluruh workflow. Itu mindset yang bakal kita pakai sepanjang buku ini.

*Tujuan Volume 01 bukan bikin laptop lo penuh tool. Tujuannya bikin lo punya satu meja kerja AI yang rapi, murah, fleksibel, dan benar-benar kepakai.*

# **02 — Kenapa Setup Itu Penting?**

Anggap aja lo punya tim kecil. Ada orang yang jago nulis, ada yang jago riset, ada yang jago coding, dan ada yang cuma dipanggil kalau masalahnya susah. Lo tentu nggak akan kasih semua pekerjaan ke orang yang paling mahal. AI juga begitu. Model yang mahal nggak harus dipakai untuk semua tugas, dan model yang murah nggak berarti nggak berguna.

Di sinilah konsep model, provider, router, agent, skill, dan MCP mulai berguna. Bukan supaya kedengarannya canggih, tapi supaya kita bisa membagi pekerjaan. Misalnya: satu model buat coding berat, model murah buat merangkum log, router buat memilih jalur, coding agent buat mengerjakan task di repository, dan skill buat menyimpan SOP supaya kita nggak mengulang instruksi dari nol setiap saat.

* Kalau cuma butuh ngobrol dan belajar, satu aplikasi AI saja mungkin sudah cukup.  
* Kalau mulai coding serius, coding agent dan instruction file mulai terasa gunanya.  
* Kalau pakai banyak model/provider, router membantu supaya pindah jalur nggak ribet.  
* Kalau ada tugas berulang, skill atau automation bisa menyimpan cara kerja kita.  
* Kalau prosesnya menyentuh data sensitif atau biaya besar, manusia tetap harus punya kontrol terakhir.

| BAYANGKAN BEGINIAI itu bukan mesin yang selalu benar. Perlakukan seperti rekan kerja yang sangat cepat dan banyak baca, tapi kadang salah paham, lupa konteks, atau terlalu yakin dengan jawabannya. |
| :---- |

# **03 — Bukan Soal Punya AI Paling Mahal**

AI sudah pelan-pelan berubah dari 'website buat nanya' menjadi bagian dari development environment. Sekarang coding agent bisa membaca repository, mengedit banyak file, menjalankan test, dan mengikuti petunjuk dari file seperti AGENTS.md atau CLAUDE.md. Jadi kemampuan pentingnya bukan cuma tahu model apa yang sedang hype, tapi tahu bagaimana menyusun lingkungan kerja supaya model dan agent bekerja sesuai kebutuhan kita.

Dunia kerja juga ikut berubah. Riset Stanford menunjukkan tekanan yang lebih besar pada sebagian pekerja muda di pekerjaan yang sangat terekspos generative AI. Ini bukan ramalan bahwa semua junior bakal hilang, tapi sinyal bahwa tugas rutin makin mudah dibantu mesin. Di titik ini, sekadar bisa membuka AI bukan lagi keunggulan. Cara kita mengoperasikan AI-lah yang mulai membedakan.

Di sisi lain, software development dan information security tetap termasuk bidang yang diproyeksikan tumbuh. Buat gue, pesan yang paling masuk akal sederhana: jangan berlomba melawan AI dalam hal mengetik cepat. Belajar memakainya sebagai alat kerja, lalu naikkan kemampuan di bagian yang masih butuh pemahaman, keputusan, dan tanggung jawab manusia.

*AI yang mahal belum tentu bikin workflow bagus. Workflow yang jelas justru bisa bikin model biasa terasa jauh lebih berguna.*

# **04 — Medvi: Yang Hebat Bukan Satu AI, tapi Sistem Kerjanya**

Cerita Medvi menurut gue pas banget buat Volume 01 karena yang menarik bukan cuma angka bisnisnya. Matthew Gallagher membangun bisnis telehealth itu dalam waktu sekitar dua bulan dengan US$20.000 untuk software dan bulan pertama marketing, lalu memakai lebih dari selusin tool AI untuk berbagai pekerjaan. Ada AI untuk coding, copy, gambar, video, customer service, analisis bisnis, sampai agent yang menghubungkan beberapa sistem.

Pada 2025, Medvi mencatat US$401 juta penjualan dan menurut laporan The New York Times pada April 2026 sedang menuju US$1,8 miliar penjualan. Tim intinya tetap sangat kecil, walaupun mereka memakai contractor, platform telehealth, agency, lawyer, accountant, dan partner eksternal. Jadi ceritanya bukan 'dua orang melakukan semuanya sendirian'. Justru pelajarannya adalah bagaimana tim kecil menggabungkan banyak layanan menjadi satu mesin kerja.

ANGKA PENTING DARI CASE STUDY: ±2 bulan untuk mulai • US$20.000 untuk software \+ bulan pertama marketing • US$401 juta penjualan pada 2025 • 250.000 customer di akhir 2025 • 16,2% net profit atau sekitar US$65 juta • menuju US$1,8 miliar penjualan pada 2026, berdasarkan laporan NYT.

Kalau kita lihat sebagai sebuah stack, pola Medvi gampang dipahami: mereka tidak mencari satu 'super AI'. Mereka menggabungkan beberapa model, generator media, voice tool, agent, software pihak ketiga, dan manusia. Masing-masing punya tugas. Ini mirip dengan apa yang akan kita bangun di buku ini, tentu dalam skala yang jauh lebih kecil dan cocok buat developer individual.

Dan setup yang kuat tetap bisa gagal. Bot Medvi pernah mengarang harga dan menyebut produk yang sebenarnya tidak dijual. Ketika customer ingin bicara ke manusia, sistem sempat melempar telepon ke nomor Gallagher sendiri sampai muncul lebih dari 1.000 panggilan. Ini contoh sederhana bahwa automation tanpa batas dan fallback yang jelas bisa berubah jadi masalah.

Saat bisnisnya makin besar, mereka menambah law firm, accounting firm, media agency, contractor engineer, dan human account manager. Buat gue ini penting: tujuan AI bukan menghapus manusia dari diagram. Tujuannya adalah menempatkan manusia di bagian yang paling membutuhkan judgment, sementara pekerjaan lain dibantu sistem.

*Stack yang bagus bukan yang paling ramai. Stack yang bagus adalah yang bikin lo tahu: tugas ini lewat mana, pakai model apa, biayanya berapa, dan siapa yang bertanggung jawab kalau hasilnya salah.*

Karena itu, setelah opening ini kita nggak langsung lompat ke install 15 aplikasi. Kita mulai dari mengenali komponennya, lalu bangun pelan-pelan: satu model, satu agent, baru tambah router, skill, MCP, OpenClaw, atau Hermes ketika memang ada masalah yang perlu diselesaikan.

# **05 — Apa yang Akan Kita Bangun di Volume Ini**

Target akhirnya sederhana: lo punya AI stack yang bisa dipakai belajar dan kerja tanpa bikin kepala penuh. Kita akan bahas model dan provider, cara memilih akses yang masuk akal, 9Router, coding CLI, instruction files, skills, MCP, OpenClaw, Hermes, multi-agent, biaya, keamanan credential, dan troubleshooting. Semua istilah teknis bakal kita terjemahkan dulu ke bahasa manusia sebelum dipakai.

Kalau lo pemula total, ikuti urutannya. Jangan install semua sekaligus. Satu tool yang lo pahami jauh lebih berguna daripada sepuluh tool yang cuma pernah lo screenshot dari tutorial.

| SEBELUM LANJUTMulai bagian ini kita berhenti debat soal perlu atau tidak perlu memakai AI. Fokus kita adalah membangun setup yang rapi: tool yang tepat, biaya yang masuk akal, dan batas akses yang jelas. |
| :---- |

**PART I**

# **Kenalan dengan Komponen AI Sebelum Install Apa Pun**

# **06 — Model, Provider, Router, Agent, Skill, dan MCP Itu Apa?**

Sebelum install macam-macam, kita perlu tahu siapa melakukan apa. Banyak pemula menyebut semuanya 'AI', padahal model, provider, router, dan agent itu beda fungsi. Kalau dibedakan dari awal, nanti jauh lebih gampang saat ada error atau saat mau menekan biaya.

KAMUS MINI — model \= 'otak' AI; provider \= layanan tempat kita mengakses model; router \= pengatur jalur request; agent \= AI yang bisa menjalankan langkah kerja; skill \= SOP/instruksi yang bisa dipakai ulang; MCP \= cara standar menghubungkan AI ke tool atau data lain.

| Bagian | Contoh | Bahasa gampangnya |
| :---- | :---- | :---- |
| Model | GPT / Claude / Gemini / Kimi / GLM | Mesin yang memproses prompt dan menghasilkan jawaban. |
| Provider | OpenAI / Anthropic / Google / OpenRouter | Layanan yang memberi akses, billing, kuota, dan endpoint. |
| Router / Gateway | 9Router / LiteLLM | Pengatur jalur: memilih request dikirim ke model/provider mana. |
| Coding Agent | Codex / Claude Code / Gemini CLI / OpenCode | AI yang bisa membaca project, mengubah file, dan menjalankan command. |
| Always-on Agent | OpenClaw / Hermes Agent | Agent yang bisa terus hidup, menerima tugas, memakai memory, dan menjalankan workflow. |
| Skill | SKILL.md / agent skill | SOP/instruksi yang bisa dipakai ulang untuk pekerjaan tertentu. |
| MCP / Tools | GitHub, DB, browser, internal tool | Jembatan yang memberi agent akses ke tool atau data luar. |

## **Kenapa Harus Dibedakan?**

Misalnya hasil Codex tiba-tiba jelek. Belum tentu model AI-nya yang jelek. Bisa jadi instruksi project-nya kurang jelas, agent membaca konteks yang salah, router mengarahkannya ke model yang kurang cocok, atau agent diberi akses terlalu luas. Kalau semua dianggap satu benda bernama 'AI', kita bakal susah mencari sumber masalahnya.

Keuntungan lain: kita bisa mengganti satu bagian tanpa membongkar semuanya. Ibarat komputer, lo bisa ganti monitor tanpa harus ganti motherboard. Coding agent yang sama bisa memakai model atau provider lain selama koneksinya kompatibel.

| YOU ↓Coding Agent / Always-on Agent ↓Router / Gateway ↓Provider ↓Model ↓Tools, Files, APIs, Browser, Terminal |
| :---- |

# 07 — Pilih Akses AI Sebelum Nyambung ke Router

Sebelum install 9Router atau coding agent, tentukan dulu AI-nya mau datang dari mana. Ini bagian yang sering bikin pemula bingung karena akun ChatGPT, API key, provider, dan marketplace kelihatannya seperti barang yang sama, padahal beda.

## Jalur yang Paling Gampang Dipahami

* API/provider resmi: cocok kalau lo butuh koneksi yang stabil, billing jelas, dan memang mau dipakai untuk automation atau coding agent.  
* Aggregator seperti OpenRouter: satu akun dan satu API bisa memberi akses ke banyak model. Ini salah satu jalur yang enak kalau tujuan lo memang mau routing beberapa model.  
* Provider/model lain seperti DeepSeek atau Xiaomi MiMo: bisa dipakai kalau endpoint dan model yang lo beli memang kompatibel dengan tool atau router yang digunakan.  
* Marketplace pihak ketiga: bisa lebih murah atau praktis, tapi kualitas, sumber akses, support, dan umur layanan bisa berbeda-beda. Anggap ini opsi eksperimen, bukan sesuatu yang otomatis aman hanya karena bisa login.

| SUBSCRIPTION BUKAN API KEYPunya ChatGPT Plus, Claude, atau Gemini berbayar tidak otomatis berarti lo punya API key untuk dipasang ke router. Kalau mau paling aman, gunakan login resmi di aplikasi/CLI yang memang mendukung subscription tersebut, atau gunakan API/provider endpoint yang memang didokumentasikan. Jangan mengubah cookie, session token, atau credential browser menjadi 'API' buatan sendiri. |
| :---- |

## Marketplace yang Kadang Gue Pakai

Ini bukan endorsement dan bukan jaminan bahwa aksesnya akan selalu aman atau selalu tersedia. Gue taruh sebagai referensi tempat yang kadang gue pakai. Cek produk, metode login, aturan, dan risikonya sendiri sebelum beli.

* **Marketku —** [https://marketku.id/](https://marketku.id/)  
* **Rifalos ID —** [https://rifalosid.com/](https://rifalosid.com/)  
* **Warung Rebahan —** [https://warungrebahan.com/](https://warungrebahan.com/)  
* **Appverse Marketplace —** [https://appverse.id/marketplace](https://appverse.id/marketplace)

| NO GARANSIKalau beli dari marketplace atau provider pihak ketiga, anggap risikonya ditanggung sendiri. Jangan serahkan password akun utama, cookie browser, recovery code, atau credential production. Kalau aksesnya terasa terlalu invasif, lebih baik cari jalur lain. |
| :---- |

## Kenapa Gue Lebih Suka API/Provider untuk 9Router?

Karena router paling enak dipakai ketika input-nya jelas: ada base URL, API key, model ID, dan aturan pemakaian yang kita pahami. Menghubungkan subscription consumer lewat metode yang tidak resmi bisa menambah risiko account restriction atau ban, apalagi kalau cara kerjanya bergantung pada session, interception, atau mekanisme yang tidak disediakan provider untuk penggunaan API.

**PART II**

# Router dan Tools di Terminal

# 08 — Checklist Sebelum Mulai

Untuk workflow di volume ini, minimal pastikan laptop lo sudah punya Node.js, npm, Git, dan terminal yang normal. Nggak perlu langsung install semua bahasa atau package manager.

## Cek Dulu, Jangan Langsung Install

| node \-vnpm \-vgit \--version |
| :---- |

* Kalau node dan npm menampilkan versi, bagian paling penting sudah aman.  
* Kalau Node.js belum ada, install versi LTS/modern dari sumber resminya. npm biasanya ikut terpasang bersama Node.js.  
* Di Windows, PowerShell sudah cukup untuk banyak command. WSL berguna kalau workflow lo sangat Unix-heavy, tapi bukan syarat wajib untuk seluruh buku ini.  
* Buat satu folder eksperimen supaya config baru tidak langsung menyentuh project atau credential penting.

# 09 — Setup 9Router dari Nol

9Router jadi pintu tengah antara coding agent dan provider/model. Jadi nanti Codex, Claude Code, OpenCode, atau tool lain cukup diarahkan ke satu endpoint lokal, sementara provider dan model bisa lo atur dari dashboard.

## Install Paling Singkat

| npm install \-g 9router9router |
| :---- |

Kalau berhasil, dashboard biasanya tersedia di http://localhost:20128. Dari menu launcher lo bisa buka Web UI atau memilih mode background/tray supaya 9Router tetap hidup tanpa terminal terus nongkrong di depan.

| JANGAN LUPA9Router lokal tetap harus berjalan ketika CLI mengirim request. Kalau prosesnya dimatikan, endpoint lokal ikut mati. Untuk pemula, jalankan di komputer sendiri dulu dan jangan buru-buru membuka dashboard/API ke internet. |
| :---- |

# 10 — Masukkan Provider ke 9Router

Setelah 9Router hidup, jangan langsung masuk ke CLI Tools. Isi dulu sumber model-nya di bagian Providers.

## Kalau Providernya Sudah Tersedia di 9Router

* Pilih provider yang sesuai.  
* Masukkan API key atau gunakan metode autentikasi yang memang disediakan dan didukung provider tersebut.  
* Pilih model yang mau dipakai.  
* Jalankan test model sebelum lanjut.

## Kalau Providernya Custom

* Base URL harus persis sesuai dokumentasi provider/seller.  
* API key jangan tertukar dengan password akun atau token session browser.  
* Model ID harus sama persis dengan model yang memang tersedia di endpoint itu.  
* Kalau satu dari tiga hal itu salah, koneksi bisa terlihat berhasil tetapi request tetap error.

| Base URL : https://provider-kamu.example/v1API Key  : sk-xxxxxxxxModel    : nama-model-persis-dari-provider |
| :---- |
| **TES SEBELUM LANJUT**Jangan debug Codex atau Claude Code kalau provider di 9Router sendiri belum lolos test. Urutan debug yang sehat: provider langsung \-\> test di 9Router \-\> baru CLI. |

# 11 — Buat Endpoint & API Key 9Router

Kalau provider sudah jalan, buka bagian Endpoint & API Key. Di sinilah lo membuat credential lokal yang nanti dipakai coding agent untuk berbicara ke 9Router.

* Buat API key baru untuk endpoint lokal.  
* Catat base endpoint 9Router. Default lokalnya biasanya http://localhost:20128/v1.  
* Kalau mau lebih rapi, buat key terpisah per tool supaya nanti gampang dicabut tanpa mengganggu tool lain.  
* Pilih model utama dan fallback hanya kalau memang dibutuhkan. Jangan bikin rantai model panjang sebelum setup dasar terbukti stabil.

| Endpoint : http://localhost:20128/v1API Key  : \[copy dari Endpoint & API Key\]Model    : \[model/alias yang sudah dites\] |
| :---- |

# 12 — Install Coding CLI yang Mau Dipakai

Nggak perlu install semua. Pilih satu dulu, pakai sampai ngerti workflow-nya, baru bandingkan dengan tool lain. Di bawah ini gue kasih jalur instalasi singkat yang paling kepakai.

## Claude Code

| \# macOS / Linux / WSLcurl \-fsSL https://claude.ai/install.sh | bash\# Windows PowerShellirm https://claude.ai/install.ps1 | iex\# cekclaude \--version |
| :---- |

Kalau lo pakai Claude subscription lewat login resmi, paling aman gunakan flow login yang memang disediakan Claude Code. Kalau mau lewat 9Router, gunakan endpoint/provider yang memang lo konfigurasi untuk itu.

## Codex

| \# macOS / Linuxcurl \-fsSL https://chatgpt.com/codex/install.sh | sh\# Windows PowerShellpowershell \-ExecutionPolicy ByPass \-c "irm https://chatgpt.com/codex/install.ps1 | iex"\# alternatif npmnpm install \-g @openai/codex\# cekcodex \--version |
| :---- |

Kalau lo memang punya akses Codex lewat akun ChatGPT, gunakan login resmi Codex. Kalau tool diarahkan ke 9Router, autentikasi model-nya datang dari endpoint/router yang lo set, bukan dengan menyalin cookie ChatGPT.

## OpenCode

| \# installercurl \-fsSL https://opencode.ai/install | bash\# atau npmnpm i \-g opencode-ai\# jalankanopencode |
| :---- |

OpenCode enak buat eksperimen karena relatif fleksibel soal provider. Di Windows, npm atau WSL biasanya jadi jalur paling sederhana.

## Kalau Produk yang Lo Beli Punya Tool Sendiri

Ikuti tool yang memang diberikan produk/provider tersebut. Misalnya akses MiMo tertentu bisa diarahkan ke MiMo Code; akses OpenAI/ChatGPT yang mendukung Codex dipakai lewat Codex; dan ekosistem Google bisa memakai tool Google seperti Gemini CLI atau Antigravity sesuai akses yang tersedia. Jangan maksa semua produk masuk ke satu CLI kalau providernya memang tidak kompatibel.

# 13 — Hubungkan 9Router ke CLI Tools

Ini bagian yang bikin setup tadi benar-benar nyambung. Balik ke dashboard 9Router, masuk ke bagian CLI Tools, lalu pilih coding agent yang barusan lo install.

* Pilih tool: Claude Code, Codex, OpenCode, atau tool lain yang tersedia.  
* Pilih endpoint/API key 9Router yang sudah dibuat.  
* Set model atau alias model yang sudah lolos test.  
* Review config yang akan dipasang, lalu Apply.  
* Buka terminal baru dan jalankan CLI tersebut dari folder project kecil.  
* Tes dengan prompt sederhana sebelum memberi task besar.

| YOU  ↓Claude Code / Codex / OpenCode  ↓http://localhost:20128/v1  ↓9Router  ↓Provider / Custom Provider  ↓Model |
| :---- |

## Tes Pertama yang Gue Sarankan

| Baca folder ini dulu. Jangan edit file.1\. Jelaskan project ini secara singkat.2\. Sebutkan entry point.3\. Sebutkan command build/test yang ditemukan.4\. Jangan membuat perubahan apa pun. |
| :---- |

Kalau prompt sederhana ini berhasil, routing dasarnya sudah beres. Baru setelah itu lo naik ke task yang butuh edit file, test, atau command.

# 14 — Kalau Nggak Mau Pakai 9Router

9Router itu opsi, bukan kewajiban. Kalau kebutuhan lo cuma satu AI dan satu coding agent, direct setup sering justru lebih simpel.

* Beli atau gunakan akses dari provider yang lo pilih.  
* Install CLI/app yang memang didukung akses tersebut.  
* Login atau masukkan API key lewat flow resmi tool/provider.  
* Kalau beli dari marketplace, ikuti dokumentasi produk yang lo terima dan pahami bahwa support/garansinya bergantung seller.

| KAPAN ROUTER BARU BERGUNA?Saat lo mulai punya beberapa provider, ingin fallback, ingin satu endpoint untuk beberapa coding agent, atau perlu pindah model tanpa mengubah config di banyak tempat. Kalau belum punya masalah itu, direct setup sudah cukup. |
| :---- |

**PART III**

# **Konteks dan Skills**

## **15 — Skills: Biar AI Nggak Mulai dari Nol Terus**

Setelah AI dan tools CLI udah berhasil jalan, menurut gue salah satu setup paling penting berikutnya adalah **skills**.

Gampangnya, skills itu kumpulan instruksi, workflow, knowledge, atau cara kerja yang bisa dipelajari AI supaya dia lebih ngerti bagaimana melakukan suatu tugas.

Misalnya kita mau AI lebih jago:

* bikin UI/UX  
* ngoding frontend  
* review security  
* debugging  
* bikin API  
* testing  
* research  
* planning  
* dokumentasi  
* dan masih banyak lagi

Daripada kita ngajarin semuanya dari nol lewat prompt panjang setiap kali mulai chat baru, kita bisa pakai skills yang sudah dibuat orang lain.

Dan enaknya sekarang kita nggak harus bikin semuanya sendiri.

---

## **Cara Gue Cari Skills**

Biasanya gue cari skills dari internet, GitHub, komunitas AI, atau sosial media.

Beberapa tempat yang bisa dipakai buat eksplorasi:

[https://www.skills.sh/](https://www.skills.sh/)

[https://skillsmp.com/](https://skillsmp.com/)

[https://mcpmarket.com/tools/skills](https://mcpmarket.com/tools/skills)

Selain itu gue juga sering nemu repository menarik langsung dari GitHub, X/Twitter, Discord, YouTube, atau rekomendasi orang lain.

Jadi menurut gue jangan terpaku sama satu tempat.

Kalau nemu skill yang kelihatannya berguna, buka repository atau dokumentasinya dan lihat kira-kira skill itu dibuat untuk apa.

---

## **Cara Install yang Paling Sering Gue Lakukan**

Kalau gue sudah nemu repository skill yang menarik, biasanya gue **nggak install manual satu-satu**.

Gue cukup copy link GitHub-nya.

Misalnya:

* https://github.com/affaan-m/ECC

Setelah itu gue buka coding agent yang lagi gue pakai, misalnya:

* Claude Code  
* Codex  
* OpenCode  
* Gemini  
* atau agent lain

Lalu gue kasih link repository tadi dan bilang kurang lebih:

* Pelajari repository ini:

* 

* https://github.com/affaan-m/ECC

* 

* Pahami cara kerjanya, struktur skills-nya, dan cara instalasinya.

* 

* Setelah itu install dan konfigurasi agar bisa digunakan di environment kamu.

* 

* Jangan asal install. Baca dokumentasinya terlebih dahulu dan jelaskan apa yang akan kamu ubah sebelum melakukan perubahan besar.

Udah.

Biasanya AI bisa membaca dokumentasi repository tersebut sendiri, mencari cara instalasinya, melihat struktur file yang dibutuhkan, lalu membantu memasangnya sesuai coding agent yang sedang kita gunakan.

Menurut gue ini jauh lebih enak dibanding kita harus membaca puluhan command dan konfigurasi secara manual.

---

## **Salah Satu Repository Skills Favorit Gue: ECC**

Salah satu repository yang menurut gue bagus banget adalah:

* https://github.com/affaan-m/ECC

ECC punya banyak sekali skills dan workflow yang bisa membantu pekerjaan development.

Daripada kita mencari dan memasang puluhan skill satu per satu, repository seperti ini bisa jadi starting point yang cukup lengkap.

Cara gue menggunakannya juga sama.

Copy link repository ECC, kasih ke AI, lalu suruh:

* Pelajari repository ini dan install skills yang relevan untuk coding agent yang sedang kamu gunakan.

* 

* Jangan install hal yang tidak diperlukan.

Setelah itu biarkan AI membaca dokumentasinya dan menyesuaikan instalasinya dengan environment kita.

Kalau ada beberapa pilihan instalasi, minta AI jelaskan dulu perbedaannya sebelum memilih.

---

## **Jangan Cuma Bergantung ke Satu Repository**

ECC memang salah satu yang menurut gue bagus, tapi jangan berpikir semua kebutuhan harus berasal dari sana.

Ekosistem skills sekarang gede banget.

Misalnya suatu saat kita lagi fokus ke:

* Next.js

Kita bisa cari skill khusus Next.js.

Kalau lagi belajar:

* Cyber Security

Cari skill yang relevan dengan security.

Kalau lagi bikin:

* UI/UX

Cari skill khusus frontend, accessibility, design system, atau visual review.

Kalau kerjaannya berubah, skills yang kita pakai juga bisa berubah.

Jadi workflow-nya simpel:

* Cari kebutuhan

* ↓

* Cari skill

* ↓

* Temukan repository

* ↓

* Copy link

* ↓

* Kasih ke AI

* ↓

* Suruh AI pelajari

* ↓

* Install

* ↓

* Coba di project

Menurut gue justru ini salah satu keuntungan menggunakan coding agent.

Kita nggak harus memahami setiap detail instalasi dari awal. Kita bisa menyuruh AI membaca dokumentasi teknisnya, sementara kita tetap mengawasi apa yang dipasang dan apa yang diubah.

---

## **AI Boleh Install, Tapi Jangan Sampai Kita Buta**

Walaupun gue sering menyuruh AI install sendiri, bukan berarti semua repository di internet harus dipercaya.

Sebelum memberi izin perubahan besar, minimal lihat:

* repository-nya dari siapa  
* README atau dokumentasinya masuk akal atau nggak  
* file apa yang mau ditambahkan  
* apakah ada script yang dijalankan  
* apakah meminta credential  
* apakah mengubah permission atau konfigurasi sensitif

Kalau AI mau menjalankan sesuatu yang terasa aneh, suruh dia jelaskan dulu.

Contoh:

* Sebelum menjalankan command itu, jelaskan:

* 1\. command ini melakukan apa

* 2\. file apa yang akan berubah

* 3\. apakah ada risiko ke credential atau system

Jadi konsepnya bukan:

> AI install semuanya, gue nggak perlu tahu apa-apa.

Tapi:

> AI yang mengerjakan pekerjaan teknisnya, gue yang tetap mengontrol keputusan akhirnya.

---

## **Eksperimen Sendiri**

Coba buka salah satu directory skills:

* https://www.skills.sh/

atau:

* https://skillsmp.com/

Cari satu skill yang sesuai dengan pekerjaan kalian.

Copy repository atau link dokumentasinya.

Setelah itu kasih ke coding agent kalian:

* Pelajari skill ini dan jelaskan apakah kompatibel dengan environment kamu.

* Kalau kompatibel, install dan konfigurasi skill tersebut.

* Setelah selesai, jelaskan apa yang berhasil dipasang dan bagaimana cara menggunakannya.

Dari sini kalian bakal mulai ngerti salah satu pola penting dalam workflow AI-native:

**kita nggak harus menghafal semua tools. Yang penting kita tahu apa yang kita butuhkan, tahu cara menemukannya, dan tahu cara membuat AI mempelajari serta memasangnya untuk kita.**

# 18 — MCP: Cara AI Terhubung ke Tool dan Data Lain

MCP bisa dibayangkan seperti colokan standar yang membuat agent dapat memakai tool atau membaca sumber data lain. Contohnya GitHub, database, browser, issue tracker, atau monitoring. Ini powerful, tapi risikonya ikut naik: AI yang tadinya cuma menghasilkan teks sekarang mungkin benar-benar bisa membaca atau mengubah sesuatu.

* Mulai dari akses read-only kalau memungkinkan.  
* Pisahkan koneksi development dan production.  
* Jangan sambungkan semua tool ke semua workflow. Beri akses sesuai kebutuhan.  
* Simpan log tindakan penting yang dilakukan agent.  
* Untuk tindakan berdampak besar, tetap minta persetujuan manusia sebelum dieksekusi.

| INGAT: TOOL \= AKSES NYATAKalau agent bisa membaca database, GitHub, browser, atau file, berarti akses itu benar-benar ada. MCP bukan sekadar prompt tambahan. Batasi koneksi sesuai tugas dan jangan sambungkan semua hal hanya karena kelihatan canggih. |
| :---- |

**PART IV**

# **AI Agent yang Bisa Hidup Terus**

# **19 — OpenClaw: Personal Agent Gateway**

OpenClaw adalah personal AI assistant yang bisa dijalankan sendiri dan dihubungkan ke channel seperti chat atau tool lain. Sederhananya, kalau coding agent biasanya lo panggil saat sedang bekerja di repository, OpenClaw lebih cocok untuk agent yang terus hidup dan bisa menerima tugas dari beberapa tempat.

## **Install Resmi (saat naskah ini ditulis)**

| npm install \-g openclaw@latestopenclaw onboard \--install-daemonopenclaw gateway status |
| :---- |

## **Architecture**

| WhatsApp / Telegram / Slack / WebChat              ↓         OpenClaw Gateway              ↓      Agent \+ Memory \+ Skills              ↓ Models / Tools / Files / APIs |
| :---- |

## **Pengamanan Minimum**

* Jangan membuka gateway ke internet tanpa login atau access control yang jelas.  
* Gunakan akun khusus untuk integrasi, jangan langsung akun utama.  
* Baca community skill sebelum install. Jangan menganggap semua skill aman hanya karena tersedia publik.  
* Jangan memberi akses luas ke wallet, password manager, SSH key, atau cloud production.  
* Pisahkan workspace eksperimen dari data pribadi dan sistem penting.

| RISIKO COMMUNITY SKILLSkill dari komunitas pada dasarnya adalah instruksi atau code dari pihak lain. Baca isinya, cek dependency, dan coba dulu di environment terisolasi sebelum memberi akses ke data penting. |
| :---- |

# **20 — Hermes Agent: Agent yang Bisa Jadi Koordinator**

Hermes Agent dari Nous Research adalah agent yang bisa memakai memory, skills, banyak provider, dan beberapa integrasi. Lo bisa memakainya sebagai koordinator yang menerima tugas lalu meneruskannya ke workflow lain. Karena kemampuannya luas, jangan langsung memberi semua izin. Mulai kecil, pahami alurnya, baru tambah capability jika memang dibutuhkan.

## **Install/Update**

| pip install \-U hermes-agenthermes setup\# existing installhermes update |
| :---- |

## **Contoh Penggunaan**

* Menjadi koordinator yang menerima task dari Telegram, WhatsApp, atau channel lain.  
* Meneruskan pekerjaan coding ke agent yang memang fokus mengurus repository.  
* Menjadwalkan atau meneruskan tugas rutin.  
* Menyimpan SOP berulang sebagai skill supaya workflow makin konsisten.

# **21 — Multi-Agent Tanpa Bikin Sistem Makin Ribet**

Punya banyak agent belum tentu lebih bagus. Kadang malah bikin biaya naik dan debugging makin susah. Multi-agent berguna ketika satu pekerjaan memang masuk akal dibagi: misalnya satu agent membuat rencana, satu mengerjakan, lalu satu lagi mengecek hasil secara independen.

| Role | Contoh Tugas | Permission |
| :---- | :---- | :---- |
| Planner | PRD, architecture, risk | Read-only |
| Builder | Implement code | Write repo, no prod |
| Reviewer | Inspect diff/test | Read-only |
| Researcher | Docs/web research | Web/read |
| Operator | Deploy/automation | Narrow write \+ approval |

| USER ↓Coordinator ├─ Planner (read-only) ├─ Builder (repo write) ├─ Reviewer (independent) └─ Operator (approval-gated) |
| :---- |

Kalau baru mulai, jangan bikin lima agent ngobrol bebas satu sama lain. Mulai dari satu agent utama dan satu reviewer. Kalau nanti memang ada bottleneck yang jelas, baru tambah peran lain.

# **22 — Tiga Contoh Setup yang Bisa Ditiru**

## **A. Setup Hemat untuk Pelajar**

* Gunakan Gemini CLI atau model gratis untuk tugas-tugas ringan.  
* Gunakan OpenCode kalau ingin mudah berganti provider.  
* Pakai API murah melalui router sebagai jalur cadangan.  
* Simpan model premium untuk pekerjaan yang benar-benar butuh reasoning lebih kuat.

## **B. Setup Harian untuk Fullstack Developer**

* Pakai Codex atau Claude Code sebagai agent utama untuk coding.  
* Simpan aturan project di AGENTS.md dan dokumentasi yang rapi.  
* Pakai router kalau butuh beberapa provider atau fallback.  
* Sediakan browser dan testing tools supaya hasil agent bisa benar-benar dicek.  
* Kerjakan task lewat Git branch supaya perubahan lebih mudah direview dan dibatalkan.

## **C. Setup Agent yang Selalu Aktif**

* Jalankan Hermes atau OpenClaw di mesin/VPS yang memang disiapkan untuk agent.  
* Gunakan akun layanan khusus, bukan akun utama pribadi.  
* Pasang batas biaya pada API atau router.  
* Hubungkan ke channel chat yang memang diperlukan.  
* Mulai integrasi dalam mode read-only.  
* Minta approval manusia untuk deploy, pembayaran, email massal, atau tindakan besar lainnya.

# **23 — Cara Berpikir Saat Ada Error**

| Gejala | Kemungkinan | Langkah |
| :---- | :---- | :---- |
| Agent bodoh setelah lama | Context penuh/basi | Ringkas, restart, rujuk docs |
| Tool tidak terbaca | Path/permission/config | Cek version, PATH, config directory |
| Biaya meledak | Loop / model premium | Budget cap, max turns, cheaper tier |
| Skill tidak muncul | Path agent berbeda | Cek directory skill agent |
| Router error | Provider/quota/auth | Tes provider langsung lalu router |
| Agent mengubah terlalu banyak | Task terlalu broad | Kecilkan scope \+ diff checkpoint |

# **24 — Tantangan 7 Hari: Bangun AI Stack Lo Sendiri**

Hari 1 — Cek Node.js, npm, Git, terminal, dan buat folder khusus eksperimen.

Hari 2 — Install 9Router, tambahkan satu provider, lalu pastikan test model berhasil.

Hari 3 — Install satu coding CLI dan hubungkan ke endpoint 9Router. Tes dengan task read-only.

Hari 4 — Buat AGENTS.md atau CLAUDE.md untuk satu project kecil.

Hari 5 — Buat satu skill sederhana atau coba ECC. Baca dulu file dan permission yang akan dipasang.

Hari 6 — Coba OpenClaw atau Hermes di environment terpisah dari data penting.

Hari 7 — Coba alur sederhana: koordinator → builder → reviewer. Catat bagian mana yang membantu dan bagian mana yang justru bikin ribet.

| KAPAN SETUP DIANGGAP SELESAI?Bukan ketika semua tool sudah ter-install. Setup dianggap matang ketika lo tahu data dikirim ke mana, siapa punya akses apa, berapa biayanya, dan bagaimana menghentikan agent kalau perilakunya tidak sesuai harapan. |
| :---- |

**REFERENSI**

# **Sumber & Bacaan Lanjutan**

Daftar di bawah ini adalah sumber yang gue pakai untuk mengecek fakta dan dokumentasi tool. Dunia AI berubah cepat, jadi sebelum mengikuti command, harga, atau metode login tertentu, cek lagi halaman resminya. Kalau ada perbedaan dengan buku ini, dokumentasi terbaru yang harus lo ikuti.

**\[1\] Hammad Matt — Personal Website** — portfolio dan positioning penulis

[https://www.hammad.biz.id/](https://www.hammad.biz.id/)

**\[2\] Stanford Digital Economy Lab — Canaries in the Coal Mine** — early-career employment & AI exposure

[https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/](https://digitaleconomy.stanford.edu/publication/canaries-in-the-coal-mine-six-facts-about-the-recent-employment-effects-of-artificial-intelligence/)

**\[3\] Stanford Canaries Dashboard** — update indikator Juli 2026

[https://digitaleconomy.stanford.edu/project/indicators/canaries-dashboard/](https://digitaleconomy.stanford.edu/project/indicators/canaries-dashboard/)

**\[4\] World Economic Forum — Future of Jobs Report 2025** — software & security job outlook

[https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/](https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/)

**\[5\] Microsoft Power Fx Repository** — contoh CLAUDE.md di repository besar

[https://github.com/microsoft/Power-Fx](https://github.com/microsoft/Power-Fx)

**\[6\] OpenAI — Introducing Codex** — AGENTS.md dan agent workflow

[https://openai.com/index/introducing-codex/](https://openai.com/index/introducing-codex/)

**\[7\] OpenAI — Harness Engineering** — repository knowledge & AGENTS.md

[https://openai.com/index/harness-engineering/](https://openai.com/index/harness-engineering/)

\[8\] Anthropic — Claude Code Quickstart — instalasi native dan autentikasi

https://code.claude.com/docs/en/quickstart

**\[9\] Anthropic — LLM Gateway Configuration** — gateway, budget, routing

[https://docs.anthropic.com/en/docs/claude-code/llm-gateway](https://docs.anthropic.com/en/docs/claude-code/llm-gateway)

\[10\] 9Router — npm package / quick start / endpoint lokal

https://www.npmjs.com/package/9router

**\[11\] OpenAI Codex GitHub** — instalasi CLI

[https://github.com/openai/codex](https://github.com/openai/codex)

**\[12\] Google Gemini CLI** — instalasi CLI

[https://github.com/google-gemini/gemini-cli](https://github.com/google-gemini/gemini-cli)

\[13\] OpenCode — dokumentasi instalasi dan provider

https://opencode.ai/docs

**\[14\] Vercel Labs Skills** — agent skills ecosystem

[https://github.com/vercel-labs/skills](https://github.com/vercel-labs/skills)

**\[15\] OpenClaw** — self-hosted personal agent

[https://github.com/openclaw/openclaw](https://github.com/openclaw/openclaw)

**\[16\] OpenClaw Skills** — SKILL.md dan loading order

[https://docs.openclaw.ai/skills](https://docs.openclaw.ai/skills)

**\[17\] Nous Research Hermes Agent** — Hermes Agent

[https://github.com/NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)

\[18\] The New York Times — How A.I. Helped One Man (and His Brother) Build a $1.8 Billion Company — Medvi case study (Erin Griffith, Apr 2026\)

https://www.nytimes.com/2026/04/02/technology/ai-billion-dollar-company-medvi.html

Dipakai untuk angka pertumbuhan, penggunaan tool AI, failure story, kebutuhan human support, serta catatan governance/regulasi pada case study Medvi.

\[19\] ECC — Everything Claude Code / engineering harness, skills, agents, dan guided installer

[https://github.com/affaan-m/ECC](https://github.com/affaan-m/ECC)

\[20\] Skills.sh — direktori community skills

[https://www.skills.sh/](https://www.skills.sh/)

\[21\] SkillsMP — marketplace/direktori community skills

[https://skillsmp.com/](https://skillsmp.com/)

\[22\] MCP Market — Skills directory

[https://mcpmarket.com/tools/skills](https://mcpmarket.com/tools/skills)

\[23\] OpenRouter — multi-model API provider/aggregator

[https://openrouter.ai/](https://openrouter.ai/)

**CATATAN MARKETPLACE PIHAK KETIGA**

Marketku, Rifalos ID, Warung Rebahan, dan Appverse Marketplace disebut sebagai pengalaman/referensi penulis, bukan sebagai provider resmi dari OpenAI, Anthropic, Google, atau project 9Router. Ketersediaan produk, metode akses, dan risikonya dapat berubah.