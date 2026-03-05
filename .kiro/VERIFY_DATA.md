# VERIFIKASI DATA PRODUK

## Data Produk di products.ts

### Alat Medis (Medical) - IDs 9-14:
- ID 9: Digital Blood Pressure Monitor (Rp 450.000)
- ID 10: Thermometer Digital Infrared (Rp 275.000)
- ID 11: Pulse Oximeter Professional (Rp 325.000)
- ID 12: Glucose Meter Kit (Rp 385.000)
- ID 13: Nebulizer Portable (Rp 550.000)
- ID 14: Massage Gun Therapy (Rp 425.000)

### Usaha Kecantikan (Consumer) - IDs 21-26:
- ID 21: Facial Cleanser Luxury (Rp 185.000)
- ID 22: Moisturizer Cream Premium (Rp 225.000)
- ID 23: Serum Vitamin C (Rp 275.000)
- ID 24: Face Mask Sheet Set (Rp 145.000)
- ID 25: Lip Balm Organic (Rp 95.000)
- ID 26: Eye Cream Anti-Aging (Rp 325.000)

## Cara Test:

### 1. Buka Browser Console (F12)

### 2. Test URL Langsung:
```
http://localhost:5174/retail/product/9
```
Harus menampilkan: "Digital Blood Pressure Monitor"

### 3. Lihat Console Log:
```
=== PRODUCT DETAIL DEBUG ===
URL ID: 9
Parsed ID: 9
Found Product: {id: 9, name: "Digital Blood Pressure Monitor", category: "medical", ...}
Total Products Available: 32
```

### 4. Lihat Banner Hijau di Halaman:
```
✅ PRODUK DITEMUKAN:
ID: 9 | Nama: Digital Blood Pressure Monitor | Kategori: Alat Medis
```

## Jika Masih Salah:

### Kemungkinan 1: Browser Cache
- Tekan Ctrl+F5 (Hard Refresh)
- Atau buka Incognito Mode (Ctrl+Shift+N)

### Kemungkinan 2: Service Worker
- Buka DevTools (F12)
- Tab "Application"
- Klik "Service Workers"
- Klik "Unregister" jika ada
- Refresh halaman

### Kemungkinan 3: Local Storage
- Buka DevTools (F12)
- Tab "Application"
- Klik "Local Storage"
- Klik kanan → "Clear"
- Refresh halaman

## Test Semua Fitur:

### ✅ Zoom:
1. Klik pada gambar produk
2. Gambar harus membesar (scale 150%)
3. Klik lagi untuk zoom out
4. Console log: "Zoom clicked, current state: false/true"

### ✅ Slide (Navigation):
1. Klik panah kanan (→)
2. Console log: "Next image clicked"
3. Thumbnail di bawah berubah highlight
4. Klik panah kiri (←)
5. Console log: "Previous image clicked"

### ✅ Add to Cart:
1. Pilih quantity (misal: 2)
2. Klik "Add to Cart"
3. Console log: "Add to cart clicked"
4. Alert muncul: "✅ Digital Blood Pressure Monitor ditambahkan ke keranjang!"
5. Badge di header menampilkan angka 2

### ✅ WhatsApp:
1. Klik "Order via WhatsApp"
2. Console log: "WhatsApp clicked"
3. Console log: "Opening WhatsApp: https://wa.link/oiu0jb?text=..."
4. WhatsApp terbuka di tab baru

## Jika Console Tidak Menampilkan Log:

Berarti browser masih menggunakan file lama. Lakukan:
1. Stop dev server (Ctrl+C)
2. Hapus cache: `Remove-Item -Recurse -Force node_modules\.vite`
3. Start dev server: `npm run dev`
4. Hard refresh browser: Ctrl+F5
5. Atau gunakan Incognito Mode
