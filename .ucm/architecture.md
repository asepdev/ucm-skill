# Arsitektur UCM Skill Bundle

## Ringkasan
Repo ini adalah bundle DSH yang memasang agent preset `ucm` ke dalam profil DeepSeek Harness. Skill UCM adalah workflow instruksi (bukan kode runtime aktif) yang mengatur bagaimana agen AI menjaga memori proyek portable.

## Struktur berkas
| Berkas | Peran |
|---|---|
| `package.json` | Manifes bundle dengan `dsh.bundle.patch` → `cordis.patch.yml` |
| `cordis.patch.yml` | Patch Cordis: memasukkan agent preset `ucm` dengan persona UCM di `prefix` |
| `index.js` | Host entry point (tidak melakukan apa-apa runtime) |
| `locale/en.json` | Metadata tampilan: title, description, detail → `SKILL.md` |
| `icon.svg` | Ikon bundle |
| `SKILL.md` | Definisi skill UCM — siklus hidup lengkap (Awal Sesi → Akhir Sesi) |
| `README.md` | Dokumentasi pengguna + cara install via `plugin_manager install_bundle` |
| `.gitignore` | Mencegah `ghp.txt` (token) tercommit |
| `.ucm/` | Memori proyek yang dihasilkan oleh skill UCM saat digunakan |

## Alur data
1. User install bundle via `plugin_manager install_bundle`
2. Agent preset `ucm` tersedia di komposisi agent
3. Saat sesi agent dimulai dengan preset `ucm`, instruksi `SKILL.md` diikuti
4. Agens menulis ke `.ucm/*` di setiap sesi coding yang dihandle
