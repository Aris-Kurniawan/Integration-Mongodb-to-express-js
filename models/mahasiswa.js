// Mengimpor mongoose untuk membuat cetakan data (Schema)
const mongoose = require('mongoose');

// Membuat Blueprint (Cetakan) aturan data Mahasiswa
const MahasiswaSchema = new mongoose.Schema({
    nrp: {
        type: String,
        required: [true, 'NRP mahasiswa wajib diisi'],
        unique: true // NRP tidak boleh ada yang sama di database
    },
    nama: {
        type: String,
        required: [true, 'Nama mahasiswa wajib diisi']
    },
    matkul: {
        type: String,
        required: [true, 'Program Studi wajib diisi']
    }
}, {
    // Mongoose akan otomatis membuat field 'createdAt' dan 'updatedAt'
    timestamps: true
});

// Mengubah Schema menjadi Model yang bisa dieksekusi (CRUD) dan mengekspornya
module.exports = mongoose.model('Mahasiswa', MahasiswaSchema, 'mahasiswa');