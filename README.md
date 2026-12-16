# The Living Blueprint — Interactive 3D Web CV Starter Kit

Starter kit siap pakai untuk memulai pengembangan proyek Web CV 3D bertema **The Living Blueprint** dengan objek **Modular Precision Core** di **Antigravity IDE**.

## Isi Paket
- `docs/` — Dokumen spesifikasi lengkap (`PRD.md`, `DESIGN_SYSTEM.md`, `ARCHITECTURE.md`, `IMPLEMENTATION_PLAN.md`).
- `.agents/` — Aturan proyek (Clean Code/Architecture, Anti-AI-Slop Design, Execution Guardrails) dan skill lokal `blueprint-audit`.
- `src/data/cvData.ts` — Template sumber data CV bertipe ketat (TypeScript) siap diisi dengan data pribadimu.

## Cara Mulai di Antigravity
1. Ekstrak file ZIP ini ke folder proyek lokal (atau langsung ke repositori GitHub yang sudah di-clone).
2. Buka folder proyek di Antigravity IDE. *(Catatan: jika versi Antigravity milikmu membaca aturan dari `.agent/` bukan `.agents/`, ubah nama folder `.agents` menjadi `.agent`.)*
3. Jalankan **Phase 1** dengan menempel prompt berikut ke agen:

```text
Baca seluruh spesifikasi di folder /docs (PRD.md, DESIGN_SYSTEM.md, ARCHITECTURE.md, dan IMPLEMENTATION_PLAN.md) serta aturan di .agents/ terlebih dahulu.
Jangan langsung menulis seluruh fase sekaligus.

Jalankan HANYA Phase 1 dari IMPLEMENTATION_PLAN.md:
1. Inisialisasi proyek Vite + React + TypeScript + Tailwind CSS + lucide-react.
2. Atur vite.config.ts dengan base path '/<GANTI_NAMA_REPO>/' dan buat workflow GitHub Actions (.github/workflows/deploy.yml).
3. Implementasikan token desain dari DESIGN_SYSTEM.md dan pertahankan kontrak tipe di src/data/cvData.ts.
4. Bangun tata letak statis 6 babak (Hero, About, Skills, Experience, Projects, Contact) beserta TopBar dan BlueprintGridBg.

Setelah selesai, jalankan `npx tsc --noEmit` dan `npm run build`, laporkan hasil verifikasi Phase 1, lalu berhenti dan tunggu persetujuan saya sebelum masuk ke Phase 2.
```

4. Di akhir setiap fase, jalankan audit dengan prompt:
```text
Jalankan skill `blueprint-audit` secara read-only untuk memeriksa hasil fase ini, lalu tampilkan temuannya berdasarkan tingkat keparahan sebelum melakukan perbaikan.
```
