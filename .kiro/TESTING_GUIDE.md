# Testing Guide - PT Binasol Retail System

## Fitur yang Harus Ditest

### 1. Category Filtering (Retail Catalog)
**Steps:**
1. Buka `/retail`
2. Klik kategori "Alat Medis"
3. Verifikasi: Hanya produk medical (IDs 9-14) yang ditampilkan
4. Klik produk "Blood Pressure Monitor" (ID 9)
5. Verifikasi: Detail page menampilkan "Blood Pressure Monitor", bukan "Makeup Kit Basic"

**Expected Products per Category:**
- Fragrance (IDs 1-8): 8 produk
- Alat Medis (IDs 9-14): 6 produk (Digital Blood Pressure, Thermometer, Pulse Oximeter, Glucose Meter, Nebulizer, Massage Gun)
- Alat Kebugaran (IDs 15-20): 6 produk
- Usaha Kecantikan (IDs 21-26): 6 produk (Facial Cleanser, Moisturizer, Serum, Face Mask, Lip Balm, Eye Cream)

### 2. Product Detail Page
**Steps:**
1. Dari catalog, klik produk apapun
2. Verifikasi: Nama produk sesuai dengan yang diklik
3. Verifikasi: Harga, rating, deskripsi ditampilkan dengan benar
4. Verifikasi: Size dan Aroma options muncul (jika ada)

### 3. Image Zoom Feature
**Steps:**
1. Di product detail page, klik pada gambar produk
2. Verifikasi: Gambar membesar (scale 150%)
3. Klik tombol zoom out atau klik gambar lagi
4. Verifikasi: Gambar kembali normal

### 4. Image Navigation (Slide)
**Steps:**
1. Di product detail page, lihat tombol panah kiri/kanan
2. Klik tombol kanan (ChevronRight)
3. Verifikasi: Thumbnail di bawah berubah highlight
4. Klik tombol kiri (ChevronLeft)
5. Verifikasi: Kembali ke gambar sebelumnya

### 5. Quantity Selector
**Steps:**
1. Di product detail page, lihat section "Quantity"
2. Klik tombol "+" beberapa kali
3. Verifikasi: Angka bertambah
4. Klik tombol "−"
5. Verifikasi: Angka berkurang (minimum 1)

### 6. Add to Cart
**Steps:**
1. Pilih quantity (misal: 3)
2. Klik tombol "Add to Cart"
3. Verifikasi: Alert muncul "Produk ditambahkan ke keranjang!"
4. Lihat header, cart icon harus menampilkan badge dengan angka 3
5. Klik cart icon di header
6. Verifikasi: Halaman `/cart` menampilkan produk yang ditambahkan

### 7. Order via WhatsApp
**Steps:**
1. Di product detail page, pilih:
   - Size (jika ada)
   - Aroma (jika ada)
   - Quantity (misal: 2)
2. Klik tombol "Order via WhatsApp"
3. Verifikasi: Browser membuka WhatsApp dengan pesan otomatis berisi:
   - Nama produk
   - Size/Aroma yang dipilih
   - Quantity: 2
   - Total harga dalam format Rupiah

### 8. Shopping Cart Page
**Steps:**
1. Tambahkan beberapa produk ke cart
2. Buka halaman `/cart`
3. Verifikasi: Semua produk ditampilkan dengan benar
4. Klik tombol "+" untuk tambah quantity
5. Verifikasi: Total harga berubah
6. Klik tombol "−" untuk kurangi quantity
7. Verifikasi: Total harga berubah
8. Klik tombol trash untuk hapus item
9. Verifikasi: Item dihapus dari cart
10. Klik "Checkout via WhatsApp"
11. Verifikasi: WhatsApp membuka dengan daftar semua produk dan total harga

## Product ID Reference

### Fragrance (1-8)
- 1: Luxury Aromatherapy Essential Oil
- 2: Premium Rose Perfume
- 3: Lavender Body Mist
- 4: Eucalyptus Essential Oil
- 5: Citrus Fresh Cologne
- 6: Jasmine Night Essence
- 7: Sandalwood Luxury Oil
- 8: Vanilla Dream Perfume

### Alat Medis (9-14)
- 9: Digital Blood Pressure Monitor
- 10: Thermometer Digital Infrared
- 11: Pulse Oximeter Professional
- 12: Glucose Meter Kit
- 13: Nebulizer Portable
- 14: Massage Gun Therapy

### Alat Kebugaran (15-20)
- 15: Adjustable Dumbbell Set
- 16: Yoga Mat Premium
- 17: Resistance Band Set
- 18: Treadmill Electric
- 19: Kettlebell Iron Set
- 20: Jump Rope Professional

### Usaha Kecantikan (21-26)
- 21: Facial Cleanser Luxury
- 22: Moisturizer Cream Premium
- 23: Serum Vitamin C
- 24: Face Mask Sheet Set
- 25: Lip Balm Organic
- 26: Eye Cream Anti-Aging

### Konstruksi (27-28)
- 27: Shear Connector Type A
- 28: Structural Bolt Grade 8.8

### Jasa Foto Produk (29-30)
- 29: Product Photography - Basic
- 30: E-commerce Photo Bundle

### Perfilman (31-32)
- 31: Commercial Production
- 32: Event Documentation

## Troubleshooting

### Produk yang ditampilkan salah
- Cek di browser console apakah ada error
- Verifikasi product ID di URL match dengan data di products.ts
- Clear browser cache dan reload

### Zoom tidak berfungsi
- Pastikan klik pada gambar, bukan tombol zoom
- Cek apakah CSS transform berfungsi di browser

### WhatsApp tidak membuka
- Pastikan link `https://wa.link/oiu0jb` valid
- Cek apakah browser memblokir popup
- Verifikasi message encoding (URL encode)

### Cart tidak update
- Pastikan CartProvider wrap Root component
- Cek browser console untuk error
- Verifikasi localStorage jika menggunakan persistence
