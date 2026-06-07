# 📱 CryptoTracker — Ionic + Vue + Axios

Aplikasi mobile untuk menampilkan data harga cryptocurrency secara real-time dari API CoinLore.

---

## 👤 Identitas Mahasiswa

| | |
|---|---|
| **Nama** | [Sopian Pahmi] |
| **NIM** | [053159904] |
| **Mata Kuliah** | [Pemrograman Berbasis Perangkat Bergerak] |
| **Program Studi** | [Sistem Informasi] |
| **Universitas** | [Universitas Terbuka] |

---

## 🚀 Cara Menjalankan Proyek

### 1. Prasyarat

Pastikan sudah terpasang:
- **Node.js** v18+ → https://nodejs.org
- **npm** v9+
- **Ionic CLI** (opsional, untuk jalankan di emulator/device)

```bash
npm install -g @ionic/cli
```

---

### 2. Install Dependencies

```bash
cd crypto-app
npm install
```

---

### 3. Jalankan di Browser (Development)

```bash
npm run dev
```

Buka browser di: `http://localhost:5173`

---

### 4. Jalankan sebagai Aplikasi Ionic (dengan Ionic CLI)

```bash
ionic serve
```

---

### 5. Build untuk Production

```bash
npm run build
```

---

### 6. Jalankan di Android / iOS (dengan Capacitor)

```bash
# Install Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android

# Init Capacitor
npx cap init

# Add Android platform
npx cap add android

# Build dan sync
npm run build
npx cap sync

# Buka di Android Studio
npx cap open android
```

---

## 📁 Struktur Proyek

```
crypto-app/
├── src/
│   ├── main.ts                    # Entry point, setup Ionic + Router
│   ├── App.vue                    # Root component
│   ├── views/
│   │   └── HomePage.vue           # Halaman utama (daftar crypto)
│   └── services/
│       └── cryptoService.ts       # Axios service untuk API CoinLore
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## 🌐 API yang Digunakan

**CoinLore Tickers API**
```
GET https://api.coinlore.net/api/tickers/
```

**Response fields yang ditampilkan:**
| Field         | Keterangan              |
|---------------|-------------------------|
| `rank`        | Peringkat cryptocurrency |
| `name`        | Nama lengkap (Bitcoin)  |
| `symbol`      | Simbol ticker (BTC)     |
| `price_usd`   | Harga dalam USD         |

---

## 📦 Dependencies

| Package          | Versi  | Fungsi                         |
|------------------|--------|--------------------------------|
| `@ionic/vue`     | ^7.0   | Framework UI mobile            |
| `vue`            | ^3.3   | Framework JavaScript           |
| `vue-router`     | ^4.2   | Routing antar halaman          |
| `axios`          | ^1.6   | HTTP client untuk API calls    |
| `ionicons`       | ^7.0   | Icon pack dari Ionic           |

---

## 🎨 Fitur Tampilan

- ✅ Tombol **Refresh** untuk memuat ulang data
- ✅ Tampilan tabel mirip aplikasi di gambar referensi
- ✅ Warna latar **krem/kuning muda** per baris
- ✅ Kolom: Rank | Name + Symbol | USD + Price
- ✅ Badge **▲ hijau / ▼ merah** untuk perubahan harga 24 jam
- ✅ **Skeleton loading** saat data sedang dimuat
- ✅ Pesan error jika koneksi gagal
- ✅ Desain bingkai phone seperti gambar referensi

---

## 👨‍💻 Dibuat dengan

Ionic Framework + Vue 3 + TypeScript + Axios
