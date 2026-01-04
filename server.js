const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ================= STATIC =================
app.use(express.static(path.join(__dirname, 'public')));

// ================= PAGES =================
const views = path.join(__dirname, 'views');

app.get('/', (req, res) => {
  res.sendFile(path.join(views, 'index.html'));
});

app.get('/paket-standar', (req, res) => {
  res.sendFile(path.join(views, 'paket-standar.html'));
});

app.get('/paket-bestseller', (req, res) => {
  res.sendFile(path.join(views, 'paket-bestseller.html'));
});

app.get('/paket-premium', (req, res) => {
  res.sendFile(path.join(views, 'paket-premium.html'));
});

// ================= HTML REDIRECT (ANTI 404) =================
app.get('/paket-standar.html', (req, res) => {
  res.redirect('/paket-standar');
});

app.get('/paket-bestseller.html', (req, res) => {
  res.redirect('/paket-bestseller');
});

app.get('/paket-premium.html', (req, res) => {
  res.redirect('/paket-premium');
});

// ================= WHATSAPP =================
app.get('/whatsapp', (req, res) => {
  const { paket = 'default', nama = '-', luas = '-' } = req.query;

  const phoneNumber = '6285165593317';

  const paketText = {
    eksterior: 'Saya memilih Paket Eksterior',
    'best-seller': 'Saya memilih Paket Best Seller',
    premium: 'Saya memilih Paket Premium',
    default: 'Saya ingin konsultasi desain rumah'
  };

  const message = `Halo AMINDESIGN, saya ingin konsultasi jasa desain rumah.

Nama: ${nama}
${paketText[paket] || paketText.default}
Luas bangunan: ${luas} m²`;

  res.redirect(
    `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
  );
});

// ================= 404 =================
app.use((req, res) => {
  res.status(404).send('404 | Halaman tidak ditemukan');
});

// ================= SERVER =================
app.listen(PORT, () => {
  console.log(`🚀 Server jalan di port ${PORT}`);
});
