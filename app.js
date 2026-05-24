const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const port = 3000;

// Import Routes
const routeDosen = require('./routes/RouteDosen');
const routeMahasiswa = require('./routes/RouteMahasiswa');
const routeMatkul = require('./routes/RouteMatkul');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// Untuk melayani file static jika nanti diperlukan (misalnya CSS)
// app.use(express.static(path.join(__dirname, 'public'))); 

// Setting View Engine ke EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Konfigurasi Database MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/kampus')
    .then(() => console.log('✅ Terhubung ke database MongoDB'))
    .catch(err => console.error('❌ Gagal terhubung ke database:', err));

// Mendaftarkan Routes
app.use('/dosen', routeDosen);
app.use('/mahasiswa', routeMahasiswa);
app.use('/matkul', routeMatkul);

// Route Utama (Tampilan Awal Dashboard)
app.get('/', (req, res) => {
    res.render('index', { title: 'Dashboard Utama' });
});

// Menjalankan server
app.listen(port, () => {
    console.log(`🚀 Server berjalan di http://localhost:${port}`);
});
