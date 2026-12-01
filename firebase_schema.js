// Konfigurasi awal Firebase & Skema Firestore untuk Califnco App
/*
Koleksi Firestore yang dibutuhkan:
1. 'users': Menyimpan data user (uid, email, role: 'customer' | 'dealer' | 'admin', name, phone)
2. 'products': Katalog produk (id, name, price, wholesalePrice, image, description, category)
3. 'orders': Transaksi (id, userId, items[], totalAmount, status: 'pending' | 'processing' | 'completed', createdAt)
4. 'service_requests': Permintaan servis (id, userId, issue, status, createdAt)
*/

export const firestoreSchemaNote = "Firestore schema successfully planned.";
