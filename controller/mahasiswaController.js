const Mahasiswa = require('../models/mahasiswa');

exports.getAllMahasiswa = async (req, res) => {
    try {
        const mahasiswas = await Mahasiswa.find().lean();
        res.render('mahasiswa/index', { mahasiswas, title: 'Kelola Data Mahasiswa' });
    } catch (error) {
        res.status(500).send('Terjadi kesalahan server: ' + error.message);
    }
};

exports.createMahasiswa = async (req, res) => {
    try {
        await Mahasiswa.create(req.body);
        res.redirect('/mahasiswa');
    } catch (error) {
        res.status(400).send('Gagal menyimpan data: ' + error.message);
    }
};

exports.editMahasiswa = async (req, res) => {
    try {
        const mahasiswa = await Mahasiswa.findById(req.params.id).lean();
        if (!mahasiswa) return res.status(404).send('Data tidak ditemukan');
        res.render('mahasiswa/edit', { mahasiswa, title: 'Edit Data Mahasiswa' });
    } catch (error) {
        res.status(500).send('Terjadi kesalahan server: ' + error.message);
    }
};

exports.updateMahasiswa = async (req, res) => {
    try {
        await Mahasiswa.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/mahasiswa');
    } catch (error) {
        res.status(400).send('Gagal mengupdate data: ' + error.message);
    }
};

exports.deleteMahasiswa = async (req, res) => {
    try {
        await Mahasiswa.findByIdAndDelete(req.params.id);
        res.redirect('/mahasiswa');
    } catch (error) {
        res.status(500).send('Gagal menghapus data: ' + error.message);
    }
};
