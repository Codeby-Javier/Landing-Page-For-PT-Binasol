# Quick Test Instructions

## Langkah-Langkah Testing

### 1. Buka Browser Console
- Tekan `F12` atau `Ctrl+Shift+I`
- Buka tab "Console"
- Ini untuk melihat error atau debug info

### 2. Test Category Filtering

**Step 1: Buka Retail Catalog**
- Klik menu "Retail" di header
- Atau buka URL: `/retail`

**Step 2: Klik Kategori "Alat Medis"**
- Lihat di section "Browse by Category"
- Klik tombol "Alat Medis" (icon 🏥)
- Verifikasi: Hanya 6 produk medical yang ditampilkan

**Step 3: Klik Produk "Digital Blood Pressure Monitor"**
- Ini adalah produk pertama di kategori Alat Medis
- Klik pada card produk tersebut

**Step 4: Verifikasi Detail Page**
- Halaman harus menampilkan: "Digital Blood Pressure Monitor"
- BUKAN "Makeup Kit Basic"
- Lihat console untuk debug info

### 3. Test Image Zoom

**Di halaman detail produk:**
1. Lihat gambar produk di sebelah kiri
2. **Klik langsung pada gambar** (bukan tombol)
3. Gambar harus membesar (scale 150%)
4. Klik lagi untuk zoom out
5. Atau klik tombol "Zoom Out" di sudut kanan atas

### 4. Test Image Navigation (Slide)

**Di halaman detail produk:**
1. Lihat tombol panah di kiri dan kanan gambar
2. Klik tombol panah **kanan** (→)
3. Thumbnail di bawah harus berubah highlight
4. Klik tombol panah **kiri** (←)
5. Kembali ke gambar sebelumnya

### 5. Test Quantity Selector

**Di halaman detail produk:**
1. Lihat section "Quantity"
2. Klik tombol **"+"** beberapa kali
3. Angka harus bertambah (1, 2, 3, dst)
4. Klik tombol **"−"**
5. Angka harus berkurang
6. Minimum quantity adalah 1

### 6. Test Add to Cart

**Di halaman detail produk:**
1. Pilih quantity (misal: 3)
2. Klik tombol **"Add to Cart"** (biru)
3. Alert harus muncul: "✓ [Nama Produk] ditambahkan ke keranjang!"
4. Lihat header, cart icon harus menampilkan badge dengan angka **3**
5. Klik cart icon di header
6. Halaman `/cart` harus menampilkan produk yang ditambahkan

### 7. Test Order via WhatsApp

**Di halaman detail produk:**
1. Pilih:
   - Size (jika ada)
   - Aroma (jika ada)
   - Quantity (misal: 2)
2. Klik tombol **"Order via WhatsApp"** (hijau)
3. Browser harus membuka WhatsApp dengan pesan otomatis berisi:
   - Nama produk
   - Size/Aroma yang dipilih
   - Quantity: 2
   - Total harga dalam format Rupiah

### 8. Test Shopping Cart

**Di halaman `/cart`:**
1. Lihat semua produk yang ditambahkan
2. Klik tombol **"+"** untuk tambah quantity
3. Total harga harus berubah
4. Klik tombol **"−"** untuk kurangi quantity
5. Total harga harus berubah
6. Klik tombol **trash** untuk hapus item
7. Item harus dihapus dari cart
8. Klik **"Checkout via WhatsApp"**
9. WhatsApp harus membuka dengan daftar semua produk dan total harga

## Troubleshooting

### Jika produk yang ditampilkan salah:
1. Buka browser console (F12)
2. Lihat log: "Looking for product ID: X, Found: ..."
3. Verifikasi ID yang dicari sesuai dengan URL
4. Refresh halaman (Ctrl+R)

### Jika zoom tidak berfungsi:
1. Pastikan klik **pada gambar**, bukan tombol
2. Cek browser console untuk error
3. Coba browser lain

### Jika WhatsApp tidak membuka:
1. Pastikan browser tidak memblokir popup
2. Cek browser console untuk error
3. Verifikasi link: `https://wa.link/oiu0jb`

### Jika cart tidak update:
1. Buka browser console
2. Cek apakah ada error
3. Refresh halaman
4. Coba tambah produk lagi

## Product IDs untuk Testing

- **Alat Medis (9-14):**
  - 9: Digital Blood Pressure Monitor
  - 10: Thermometer Digital Infrared
  - 11: Pulse Oximeter Professional
  - 12: Glucose Meter Kit
  - 13: Nebulizer Portable
  - 14: Massage Gun Therapy

- **Usaha Kecantikan (21-26):**
  - 21: Facial Cleanser Luxury
  - 22: Moisturizer Cream Premium
  - 23: Serum Vitamin C
  - 24: Face Mask Sheet Set
  - 25: Lip Balm Organic
  - 26: Eye Cream Anti-Aging

## Debug Page

Untuk melihat semua produk dan test langsung:
- Buka URL: `/debug-products`
- Lihat semua 32 produk dengan ID mereka
- Klik "View Detail" untuk test setiap produk
