# Panduan Menulis Artikel Baru — TAZRM Blog

Semua artikel disimpan sebagai file **`.md`** di dalam folder `src/content/blog/`.  
Semua file media (foto, video, audio) disimpan di dalam folder **`public/`** agar mudah dipanggil dengan path `/images/...`, `/videos/...`, dan `/audio/...`.

---

## 1. Struktur File & Frontmatter (Wajib di Paling Atas)

Buat file baru di `src/content/blog/`, misalnya `src/content/blog/judul-artikel.md`.  
Nama file otomatis menjadi URL artikel: `/blog/judul-artikel`.

```markdown
---
title: "Judul Artikel Anda"
description: "Ringkasan singkat satu kalimat untuk kartu pratinjau."
pubDate: 2026-12-31
category: "Refleksi" # Pilih: Refleksi | Belajar | Catatan | Teknologi
tags: ["ielts", "catatan"]
featured: false      # true jika ingin ditandai unggulan
draft: false         # true jika ingin disembunyikan dulu
---

Mulai isi artikel di bawah baris --- ini...
```

---

## 2. Format Teks Dasar (Markdown & HTML)

```markdown
## Subjudul Besar (H2)
### Subjudul Kecil (H3)

**Teks tebal (bold)**
*Teks miring (italic)*
***Tebal dan miring***
~~Teks dicoret (strikethrough)~~
<u>Teks bergaris bawah (underline)</u>
<mark>Teks disorot (highlight)</mark>
<mark style="background:#ddd6fe; color:#0a0a0a; padding:0 4px; border-radius:4px;">Highlight ungu lembut</mark>

> Ini adalah kutipan (blockquote).

Teks dengan `kode singkat` di dalamnya.

---

[Teks Link](https://contoh.com)
```

### Daftar & Tabel

```markdown
- Poin satu
- Poin dua
  - Sub-poin

1. Langkah pertama
2. Langkah kedua

| Kolom 1 | Kolom 2 |
| :--- | :--- |
| Isi A | Isi B |
```

---

## 3. Menambahkan Foto / Gambar

Taruh file foto di **`public/images/`**, misalnya `public/images/foto-1.jpg`.

### Cara simpel (Markdown)

```markdown
![Keterangan foto](/images/foto-1.jpg)
```

### Cara rapi dengan caption dan sudut membulat (HTML)

```html
<figure class="my-6">
  <img src="/images/foto-1.jpg" alt="Keterangan foto" class="w-full rounded-xl shadow-sm" />
  <figcaption class="mt-2 text-center text-sm text-neutral-500">
    Caption foto di sini.
  </figcaption>
</figure>
```

---

## 4. Menambahkan Video

### Video lokal (`.mp4`)

Taruh file di **`public/videos/`**, misalnya `public/videos/klip.mp4`:

```html
<video controls playsinline class="my-6 w-full rounded-xl shadow-sm">
  <source src="/videos/klip.mp4" type="video/mp4" />
  Browser Anda tidak mendukung pemutar video.
</video>
```

### Embed YouTube

Gunakan ID video dari URL YouTube (`youtube.com/watch?v=ID_VIDEO`):

```html
<div class="my-6 aspect-video w-full overflow-hidden rounded-xl shadow-sm">
  <iframe
    class="h-full w-full"
    src="https://www.youtube.com/embed/ID_VIDEO"
    title="Video YouTube"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>
</div>
```

---

## 5. Menambahkan Musik / Suara (Audio)

### File audio lokal (`.mp3` / `.wav` / `.ogg`)

Taruh file di **`public/audio/`**, misalnya `public/audio/rekaman.mp3`:

```html
<div class="my-6 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
  <p class="mb-2 text-sm font-medium text-neutral-700">🎧 Judul Audio / Musik</p>
  <audio controls class="w-full">
    <source src="/audio/rekaman.mp3" type="audio/mpeg" />
    Browser Anda tidak mendukung pemutar audio.
  </audio>
</div>
```

### Embed Spotify

Buka lagu di Spotify → **Share → Embed track → Copy**, lalu tempel tag `<iframe ...></iframe>` langsung di dalam file `.md`.

---

## 6. Tips Singkat

- Beri **1 baris kosong** di antara paragraf Markdown dan blok HTML (`<figure>`, `<video>`, `<audio>`, dll.) agar formatnya rapi.
- Hindari spasi di nama file media; gunakan tanda hubung (contoh: `catatan-malam.jpg`).
- Simpan (`Ctrl + S`) dan cek hasilnya secara langsung dengan `npm run dev`.
- Saat siap deploy, jalankan `npm run build`.
