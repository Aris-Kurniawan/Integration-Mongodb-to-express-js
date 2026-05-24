const Matkul = require('../models/matkul');

exports.getAllMatkul = async (req, res) => {
    try {
        const matkuls = await Matkul.find().lean();
        res.render('matkul/index', { matkuls, title: 'Kelola Data Mata Kuliah' });
    } catch (error) {
        res.status(500).send('Terjadi kesalahan server: ' + error.message);
    }
};

exports.createMatkul = async (req, res) => {
    try {
        await Matkul.create(req.body);
        res.redirect('/matkul');
    } catch (error) {
        res.status(400).send('Gagal menyimpan data: ' + error.message);
    }
};

exports.editMatkul = async (req, res) => {
    try {
        const matkul = await Matkul.findById(req.params.id).lean();
        if (!matkul) return res.status(404).send('Data tidak ditemukan');
        res.render('matkul/edit', { matkul, title: 'Edit Data Mata Kuliah' });
    } catch (error) {
        res.status(500).send('Terjadi kesalahan server: ' + error.message);
    }
};

exports.updateMatkul = async (req, res) => {
    try {
        await Matkul.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/matkul');
    } catch (error) {
        res.status(400).send('Gagal mengupdate data: ' + error.message);
    }
};

exports.deleteMatkul = async (req, res) => {
    try {
        await Matkul.findByIdAndDelete(req.params.id);
        res.redirect('/matkul');
    } catch (error) {
        res.status(500).send('Gagal menghapus data: ' + error.message);
    }
};