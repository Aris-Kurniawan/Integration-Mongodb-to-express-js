// Mengimpor library mongoose (Petugas Gudang)
const mongoose = require('mongoose');

// Fungsi asinkron untuk menyambungkan Express ke MongoDB
const connectDB = async () => {
    try {
       
        const conn = await mongoose.connect('mongodb://localhost:27017/kampus');
        
        console.log(`[DB SUCCESS] MongoDB Terhubung di Host: ${conn.connection.host}`);
    } catch (error) {
        console.error(`[DB ERROR] Gagal Terhubung: ${error.message}`);
        // Hentikan paksa aplikasi jika database gagal terhubung (Cegah kerusakan data)
        process.exit(1); 
    }
};

// Mengekspor fungsi ini agar bisa dipanggil di file app.js
module.exports = connectDB;