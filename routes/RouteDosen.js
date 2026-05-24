const express = require('express');
const router = express.Router();

const {
    getAllDosen,
    createDosen,
    editDosen,
    updateDosen,
    deleteDosen
} = require('../controller/dosenController');

// Rute untuk menampilkan semua data dan form tambah data
router.route('/')
    .get(getAllDosen)
    .post(createDosen);

// Rute untuk menampilkan form edit
router.get('/edit/:id', editDosen);

// Rute untuk memproses update data
router.post('/update/:id', updateDosen);

// Rute untuk menghapus data (via POST karena form HTML biasa)
router.post('/delete/:id', deleteDosen);

module.exports = router;