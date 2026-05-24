const express = require('express');
const router = express.Router();

const {
    getAllMahasiswa,
    createMahasiswa,
    editMahasiswa,
    updateMahasiswa,
    deleteMahasiswa
} = require('../controller/mahasiswaController');

// Rute untuk menampilkan semua data dan form tambah data
router.route('/')
    .get(getAllMahasiswa)
    .post(createMahasiswa);

// Rute untuk menampilkan form edit
router.get('/edit/:id', editMahasiswa);

// Rute untuk memproses update data
router.post('/update/:id', updateMahasiswa);

// Rute untuk menghapus data (via POST karena form HTML biasa)
router.post('/delete/:id', deleteMahasiswa);

module.exports = router;
