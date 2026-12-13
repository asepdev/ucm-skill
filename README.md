# Universal Coding Memory (UCM) — Dokumentasi Pengguna

Skill **Universal Coding Memory (UCM)** adalah workflow skill untuk **semua AI coding agent** (DeepSeek Harness, Antigravity, Claude Code, Codex, Cursor, Cline, Gemini, Qwen, Kimi, dll) yang menjaga memori proyek portable, sehingga agen AI yang berbeda dapat melanjutkan pekerjaan tanpa terus-menerus menemukan kembali seluruh konteks proyek.

UCM adalah **workflow, bukan sumber kebenaran alternatif**. Kode sumber, konfigurasi, tes, dan perilaku runtime yang ada di repository tetap otoritatif.

---

## Fitur Baru: Bahasa User-Friendly

UCM sekarang menyertakan skill **`ucm-user-friendly`** yang memastikan output web/UI menggunakan bahasa awam, bukan jargon developer:

- Error messages: "Session expired. Please sign in again." (bukan "401 Unauthorized: expired JWT")
- Feature descriptions: "Lets you securely manage your data from anywhere" (bukan "RESTful CRUD API with JWT auth")
- Settings labels: "Use backup connection if main one fails" (bukan "Enable WebSocket fallback")
- Empty states: "No projects yet. Create your first project to get started." (bukan "No data found")

---

## Kapan mengaktifkan UCM

Aktifkan UCM saat:

- Memulai pekerjaan di repository yang sudah ada
- Berpindah model, IDE, harness, atau agen
- Melanjutkan pekerjaan setelah jeda
- Merencanakan implementasi yang substansial
- Mengubah arsitektur, dependensi, API, model data, atau konvensi
- Menyelesaikan bug yang penyebab atau triknya mungkin berguna nanti
- Mengakhiri sesi coding atau menyerahkan pekerjaan ke agen lain

---

## Aturan keamanan dan integritas (wajib)

1. Jangan mencari fakta proyek, tugas selesai, hasil tes, atau keputusan yang diimprovisasikan.
2. Periksa repository sebenarnya sebelum mengandalkan memori.
3. Asumsikan memori mungkin ketinggalan zaman. Verifikasi klaim yang relevan terhadap kode sumber, konfigurasi, tes, dan status Git.
4. Jangan masukkan rahasia, kredensial, API key, token, private key, data pribadi, atau data rahasia pelanggan ke dalam memori.
5. Jangan menimpa memori proyek yang ada saat inisialisasi. Cadangkan atau gabung hanya dengan persetujuan eksplisit pengguna.
6. Jangan secara diam-diam membatalkan keputusan yang telah diterima. Ajukan keputusan pengganti dengan rasional dan dampak.
7. Perbarikan secara ringkas dan relevan tugas. Jangan menyalin seluruh berkas kode atau log besar ke memori.
8. Jangan tandai pekerjaan selesai sampai implementasi ada dan verifikasi yang sesuai telah dilakukan. Label tes yang belum dijalankan.
9. Jangan menjalankan perintah destruktif, migrasi, deploy, atau efek samping eksternal hanya untuk memperbarui memori.
10. Jika proyek tidak memiliki direktori `.ucm/`, tawarkan atau lakukan inisialisasi hanya jika sesuai tugas; pertahankan instruksi dan berkas yang ada.

---

## Siklus hidup UCM

### A. Awal sesi — pulihkan konteks

1. Identifikasi root repository dan periksa struktur teratas.
2. Baca `.ucm/index.json` jika ada.
3. Baca `.ucm/project.json`, `.ucm/progress.json`, dan `.ucm/sessions/latest.md`.
4. Muat hanya arsitektur, keputusan, tugas, isu, dan pelajaran yang relevan dengan permintaan saat ini.
5. Periksa berkas sumber yang relevan, tes, paket manifes, dan status Git.
6. Bandingkan klaim memori dengan keadaan repository sebenarnya. Catat kontradiksi dan prioritaskan keadaan implementasi terverifikasi.
7. Ringkas:
   - keadaan proyek saat ini;
   - arsitektur dan batasan relevan;
   - keputusan yang diterima yang mempengaruhi tugas;
   - tugas saat ini dan dependensinya;
   - risiko atau isu yang belum terpecahkan;
   - verifikasi yang masih diperlukan.
8. Ajukan satu klarifikasi terfokus hanya jika fakta yang hilang memblokir progres yang aman. Sebaliknya, lanjutkan.

### B. Perencanaan

1. Uras hasil yang diminta dalam istilah implementasi.
2. Identifikasi modul, berkas, API, model data, dan tes yang terpengaruh.
3. Periksa pola yang ada sebelum mengusulkan dependensi atau abstrak baru.
4. Pertahankan arsitektur yang diterima kecuali perubahan diperlukan.
5. Tentukan kriteria penerimaan dan rencana verifikasi.
6. Untuk pekerjaan yang signifikan, catat atau perbarui `.ucm/tasks.json`.

### C. Implementasi

1. Lakukan perubahan terkecil yang kohesif untuk memenuhi permintaan.
2. Ikuti gaya kode, arsitektur, dan konvensi proyek yang ada.
3. Hindari refaktor yang tidak terkait.
4. Perbarui tes dan dokumentasi saat perilaku berubah.
5. Catat penemuan hanya ketika tahan lama dan berguna untuk sesi mendatang.

### D. Verifikasi

1. Jalankan tes, linter, pemeriksaan tipe, dan perintah build yang paling relevan yang tersedia.
2. Laporkan perintah dan hasil yang tepat.
3. Jika verifikasi tidak dapat dijalankan, sebutkan alasannya dan tandai sebagai belum dijalankan.
4. Periksa diff untuk perubahan sengaja, rahasia, berkas yang dihasilkan, dan modifikasi yang tidak terkait.

### E. Sinkronisasi memori

Perbarui hanya berkas yang terpengaruh oleh perubahan terverifikasi:

| Berkas | Isi |
|---|---|
| `project.json` | Identitas proyek stabil, stack, tujuan, dan status. |
| `architecture.md` | Arsitektur dan hubungan modul. |
| `decisions.json` | Keputusan yang diterima, diajukan, atau digantikan. |
| `progress.json` | Fase saat ini dan progres terverifikasi. |
| `tasks.json` | Status tugas, langkah berikutnya, penghalang, dan kriteria penerimaan. |
| `known-issues.json` | Isu yang dapat direproduksi, dampak, solusi sementara, dan status. |
| `lessons.md` | Pelajaran tahan lama yang mencegah kesalahan berulang. |
| `sessions/latest.md` | Checkpoint singkat untuk serah terima. |
| `index.json` | Inventaris memori dan metadata pembaruan terakhir. |

Jangan memperbarui setiap berkas secara mekanis. Jaga memori tetap minimal dan akurat.

### F. Akhir sesi — checkpoint

Buat serah terima yang mencakup:

- Tujuan yang dikerjakan;
- Berkas yang diubah;
- Ringkasan implementasi;
- Tes/perintah yang dijalankan dan hasilnya;
- Keputusan yang dibuat atau diajukan;
- Pekerjaan yang belum selesai dan penghalang;
- Langkah berikutnya yang direkomendasikan secara tepat.

Agen berikutnya harus dapat melanjutkan dari checkpoint tanpa mengasumsikan pekerjaan yang belum diverifikasi sudah selesai.

---

## Prioritas memori

Saat sumber bentrok, gunakan urutan ini:

1. Perilaku runtime saat ini dan tes terverifikasi.
2. Kode sumber dan konfigurasi saat ini.
3. Diff Git saat ini dan riwayat commit.
4. Dokumentasi proyek saat ini.
5. Memori `.ucm/`.
6. Ingatan percakapan atau asumsi.

Ini adalah prioritas verifikasi, bukan izin untuk mengabaikan persyaratan eksplisit pengguna.

---

## Serah terima lintas agen

Saat pindah ke alat lain:

1. Pastikan `.ucm/` dicommited atau dipindahkan bersama repository.
2. Pasang/aktifkan UCM di agen tujuan.
3. Minta agen tujuan untuk menjalankan alur Awal Sesi.
4. Minta verifikasi checkpoint terhadap checkout saat ini sebelum melanjutkan.
5. Jangan mengasumsikan lingkungan lokal, keadaan terminal, kredensial, atau berkas yang tidak di-commit dari agen sebelumnya ditransfer.

---

## Format keluaran

Pada awal sesi, berikan ringkasan **Pemulihan Konteks** singkat.

Pada akhir sesi, berikan ringkasan **Checkpoint** singkat dengan:

- Status: lengkap / parsial / terhalang;
- Perubahan;
- Verifikasi;
- Memori diperbarui;
- Langkah berikutnya.

Gunakan bahasa sederhana. Jangan membuang seluruh berkas memori kecuali diminta.

---

## Instalasi

### Metode 1: npm Installer (Direkomendasikan — Multi-Agent)

Satu perintah menginstall UCM ke semua agent yang terdeteksi:

```bash
npx ucm-ai
```

Installer akan:
1. Mendeteksi agent terinstall (DSH, Antigravity, Claude Code, Codex, Cursor, Cline, Gemini, Qwen, Kimi, dll)
2. Menanyakan agent mana yang ingin diinstall
3. Menyalin skill folders ke lokasi config masing-masing agent
4. Menambahkan pointer block ke entry file (CLAUDE.md, AGENTS.md, GEMINI.md, dll)

**Update:** `npx ucm-ai --update`  
**Hapus:** `npx ucm-ai --remove`

### Metode 2: Skills Directory (Generic)

```bash
npx skills add asepdev/ucm-skill
```

### Metode 3: Plugin Doors (Per-Agent)

| Agent | Command |
|---|---|
| **DeepSeek Harness (DSH)** | `dsh plugin --profile desktop add ucm-ai` atau UI: Plugins → Add plugin → `ucm-ai` |
| **Antigravity (agy)** | `agy plugin install https://github.com/asepdev/ucm-skill` |
| **Claude Code** | `/plugin marketplace add https://github.com/asepdev/ucm-skill` lalu `/plugin install ucm@ucm-skill` |
| **Codex** | `codex plugin marketplace add asepdev/ucm-skill` lalu `codex plugin add ucm@ucm-skill` |
| **Cursor** | `agent plugin marketplace add https://github.com/asepdev/ucm-skill` lalu Customize → Install |
| **Cline** | `cline plugin install https://github.com/asepdev/ucm-skill.git` |
| **Gemini CLI** | `gemini plugin add ucm-ai` |
| **Qwen Code** | Via installer: `npx ucm-ai` (menulis ke `.qwen/skills/`) |
| **Kimi Code** | `/plugins install https://github.com/asepdev/ucm-skill` |
| **OpenCode** | `opencode plugin add ucm-ai` |
| **Pi** | `pi install git:github.com/asepdev/ucm-skill` |

### Metode 4: Single File (No Install)

Copy `UCM.md` ke project Anda, tambahkan pointer block ke entry file (CLAUDE.md/AGENTS.md/GEMINI.md/QWEN.md):

```md
<!-- ucm:start -->
## Universal Coding Memory (UCM)
For portable project memory across AI coding sessions:
- Core: `skills/ucm-core/SKILL.md`
- User-Friendly Output: `skills/ucm-user-friendly/SKILL.md`
Before starting a coding session, follow the core's "Session Start" section: recover context from `.ucm/`, verify against source, then proceed.
To update UCM later: run `npx ucm-ai --update` or download `UCM.md` again.
<!-- ucm:end -->
```

---

### Instalasi di DSH (Bundle Method)

UCM juga dikemas sebagai **bundle DSH** untuk instalasi via `plugin_manager`:

1. **Clone repository ini**
   ```powershell
   git clone https://github.com/asepdev/ucm-skill.git
   cd ucm-skill
   ```

2. **Install bundle melalui DSH**
   ```powershell
   plugin_manager action: install_bundle, target: "<path-ke-folder-ucm-skill>"
   ```
   Atau UI: **Plugins > Add plugin** → pilih folder repo ini.

3. **Verifikasi** — Bundle `@asepdev/ucm-skill` muncul di **Plugins**, preset `ucm` tersedia.

---

### Struktur Project

| Berkas | Fungsi |
|---|---|
| `package.json` | npm package manifest dengan CLI entry `bin/ucm-ai.js` |
| `bin/ucm-ai.js` | CLI installer multi-agent |
| `UCM.md` | Core workflow single-file (fallback tanpa install) |
| `VERSION` | Versi rilis |
| `skills/ucm-core/SKILL.md` | Core workflow skill |
| `skills/ucm-user-friendly/SKILL.md` | User-friendly language skill |
| `.agents/skills/ucm-core/SKILL.md` | Skill entry untuk skill-filesystem (DSH) |
| `.agents/skills/ucm-user-friendly/SKILL.md` | Skill entry untuk skill-filesystem (DSH) |
| `cordis.patch.yml` | DSH bundle patch (agent preset `ucm`) |
| `index.js` | DSH bundle host entry |
| `locale/en.json` | DSH bundle metadata |
| `icon.svg` | DSH bundle icon |

---

## Penggunaan dengan Antigravity IDE (agy)

Antigravity CLI (`agy`) terhubung ke DSH melalui **ACP (Agent Client Protocol)**. Agar skill UCM tersedia saat menggunakan Antigravity IDE:

1. **Pastikan bundle terinstall di profil DSH** yang menjalankan ACP server
2. **Buka workspace/repo ini** di Antigravity IDE (atau `cd` ke folder ini lalu jalankan `agy`)
3. **Skill otomatis terdeteksi** karena skill-filesystem memindai `.agents/skills/` di root project
4. **Load skill di session ACP** dengan perintah:
   ```
   skill universal-coding-memory
   ```
   Atau via tool call dari agent yang berjalan melalui ACP.

### Alur kerja dengan Antigravity

```bash
# 1. Install bundle di DSH (sekali saja)
plugin_manager action: install_bundle, target: "/path/ke/ucm-skill"

# 2. Jalankan DSH dengan ACP enabled (profil desktop sudah include ACP)
dsh --profile desktop

# 3. Di terminal lain, connect dengan Antigravity
agy acp --port <port-acp-dsh>

# 4. Di Antigravity IDE, load skill
skill universal-coding-memory
```

> **Catatan:** Skill UCM bersifat **workspace-local**. Skill hanya terdeteksi saat session DSH dibuka di workspace yang berisi `.agents/skills/ucm-skill/`. Untuk project lain, copy folder `.agents/skills/ucm-skill/` ke root project tersebut.

---

## Lisensi

Tidak ditentukan. Tambahkan berkas `LICENSE` jika ingin mengatur hak penggunaan.
