// Mengimpor mongoose untuk membuat cetakan data (Schema)
const mongoose = require('mongoose');


// Membuat Blueprint (Cetakan) aturan data Dosen
const matkulSchema = new mongoose.Schema({
    nama_mk: {
        type: String,
        required: [true, 'Nama Matkul wajib diisi'],
        unique: true // NRP tidak boleh ada yang sama di database
    },
    dosen: {
        type: String,
        required: [true, 'Nama dosen wajib diisi']
    }
},
    {
        // Mongoose akan otomatis membuat field 'createdAt' dan 'updatedAt'
        timestamps: true
    });

// Mengubah Schema menjadi Model yang bisa dieksekusi (CRUD) dan mengekspornya
module.exports = mongoose.model('matkul', matkulSchema, 'matkul');