const Dosen = require('../models/Dosen');

exports.getAllDosen = async (req, res) => {
    try {
        const dosens = await Dosen.find().lean();
        res.render('dosen/index', { dosens, title: 'Kelola Data Dosen' });
    } catch (error) {
        res.status(500).send('Terjadi kesalahan server: ' + error.message);
    }
};

exports.createDosen = async (req, res) => {
    try {
        await Dosen.create(req.body);
        res.redirect('/dosen');
    } catch (error) {
        res.status(400).send('Gagal menyimpan data: ' + error.message);
    }
};

exports.editDosen = async (req, res) => {
    try {
        const dosen = await Dosen.findById(req.params.id).lean();
        if (!dosen) return res.status(404).send('Data tidak ditemukan');
        res.render('dosen/edit', { dosen, title: 'Edit Data Dosen' });
    } catch (error) {
        res.status(500).send('Terjadi kesalahan server: ' + error.message);
    }
};

exports.updateDosen = async (req, res) => {
    try {
        await Dosen.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/dosen');
    } catch (error) {
        res.status(400).send('Gagal mengupdate data: ' + error.message);
    }
};

exports.deleteDosen = async (req, res) => {
    try {
        await Dosen.findByIdAndDelete(req.params.id);
        res.redirect('/dosen');
    } catch (error) {
        res.status(400).send('Gagal menghapus data: ' + error.message);
    }
};