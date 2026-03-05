# INSTRUKSI PENTING - HAPUS CACHE BROWSER

## Masalah: Browser masih menggunakan kode lama

Perubahan sudah dibuat di kode, tapi browser Anda masih menyimpan versi lama. Ikuti langkah ini:

## LANGKAH 1: Stop Dev Server
```
Ctrl+C di terminal
```

## LANGKAH 2: Jalankan Dev Server Lagi
```
npm run dev
```

## LANGKAH 3: HARD REFRESH Browser (PENTING!)

### Chrome/Edge:
1. Buka halaman retail (http://localhost:5174/retail)
2. Tekan **Ctrl+Shift+Delete**
3. Pilih "Cached images and files"
4. Klik "Clear data"
5. Atau langsung tekan **Ctrl+F5** (Hard Refresh)

### Atau Gunakan Incognito Mode:
1. Tekan **Ctrl+Shift+N** (Chrome/Edge)
2. Buka http://localhost:5174/retail
3. Test di sini (tidak ada cache)

## LANGKAH 4: Verifikasi Perubahan

### Buka Browser Console (F12)
Anda harus melihat log seperti ini:
```
=== PRODUCT DETAIL DEBUG ===
URL ID: 9
Parsed ID: 9
Found Product: {id: 9, name: "Digital Blood Pressure Monitor", ...}
Total Products Available: 32
```

### Test Alat Medis:
1. Klik kategori "Alat Medis" 
2. Klik "Digital Blood Pressure Monitor"
3. Halaman harus menampilkan:
   - ✅ Banner hijau: "PRODUK DITEMUKAN: ID: 9 | Nama: Digital Blood Pressure Monitor"
   - Nama produk: "Digital Blood Pressure Monitor"
   - Kategori: "Alat Medis"
   - Harga: Rp 450.000

### Test Tombol:
1. **Zoom**: Klik gambar produk → gambar harus membesar
2. **Slide**: Klik panah kiri/kanan → thumbnail harus berubah
3. **Cart**: Klik "Add to Cart" → alert muncul + badge di header bertambah
4. **WhatsApp**: Klik "Order via WhatsApp" → WhatsApp terbuka dengan pesan

## Jika Masih Tidak Berubah:

### Cek File Yang Digunakan:
1. Buka DevTools (F12)
2. Tab "Sources"
3. Cari file: `product-detail.tsx`
4. Pastikan ada kode: `console.log("=== PRODUCT DETAIL DEBUG ===")`

### Cek Routes:
1. Buka DevTools Console
2. Ketik: `window.location.pathname`
3. Saat di detail produk harus: `/retail/product/9`

## Perubahan Yang Sudah Dibuat:

1. ✅ Routes.ts sekarang menggunakan `ProductDetail` component (bukan `Retail`)
2. ✅ ProductDetail.tsx memiliki debug logging lengkap
3. ✅ Semua tombol (zoom, slide, cart, WhatsApp) sudah diperbaiki
4. ✅ Product data sudah benar di products.ts (ID 9 = Blood Pressure Monitor)
5. ✅ Cache Vite sudah dihapus
6. ✅ File retail-detail.tsx lama sudah dihapus

## URL Test Langsung:

- Alat Medis - Blood Pressure: http://localhost:5174/retail/product/9
- Alat Medis - Thermometer: http://localhost:5174/retail/product/10
- Usaha Kecantikan - Facial Cleanser: http://localhost:5174/retail/product/21
- Fragrance - Luxury Oil: http://localhost:5174/retail/product/1

Jika Anda buka URL di atas dan masih melihat produk yang salah, berarti browser cache belum terhapus.
