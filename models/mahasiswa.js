const mongoose = require('mongoose');

const MahasiswaSchema = new mongoose.Schema({
    NIM: {
        type: String,
        required: [true, 'NIM wajib diisi'],
        unique: true
    },
    nama: {
        type: String,
        required: [true, 'Nama wajib diisi']
    },
    jurusan: {
        type: String,
        required: [true, 'Jurusan wajib diisi']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('mahasiswa', MahasiswaSchema, 'mahasiswa');
