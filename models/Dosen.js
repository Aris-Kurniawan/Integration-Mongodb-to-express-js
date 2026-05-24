// Mengimpor mongoose untuk membuat cetakan data (Schema)
const mongoose = require('mongoose');

// Membuat Blueprint (Cetakan) aturan data Dosen
const DosenSchema = new mongoose.Schema({
    NIDN: {
        type: String,
        required: [true, 'NIP dosen wajib diisi'],
        unique: true // NRP tidak boleh ada yang sama di database
    },
    nama: {
        type: String,
        required: [true, 'Nama dosen wajib diisi']
    },
    prodi: {
        type: String,
        required: [true, 'Matkul wajib diisi']
    }
}, {
    // Mongoose akan otomatis membuat field 'createdAt' dan 'updatedAt'
    timestamps: true
});

// Mengubah Schema menjadi Model yang bisa dieksekusi (CRUD) dan mengekspornya
module.exports = mongoose.model('dosen', DosenSchema, 'dosen');