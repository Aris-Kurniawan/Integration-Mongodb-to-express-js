const express = require('express');
const router = express.Router();

const {
    getAllMatkul,
    createMatkul,
    editMatkul,
    updateMatkul,
    deleteMatkul
} = require('../controller/matkulController');

// Rute untuk menampilkan semua data dan form tambah data
router.route('/')
    .get(getAllMatkul)
    .post(createMatkul);

// Rute untuk menampilkan form edit
router.get('/edit/:id', editMatkul);

// Rute untuk memproses update data
router.post('/update/:id', updateMatkul);

// Rute untuk menghapus data (via POST karena form HTML biasa)
router.post('/delete/:id', deleteMatkul);

module.exports = router;