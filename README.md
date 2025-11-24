# Kalkulator Interaktif Modern

Sebuah kalkulator interaktif modern dengan antarmuka yang elegan dan fitur lengkap, dibangun menggunakan teknologi web modern.

## ✨ Fitur Utama

### 🎯 Fungsi Dasar
- **Operasi Aritmatika**: Penambahan, pengurangan, perkalian, pembagian
- **Display Real-time**: Tampilan input dan hasil yang responsif
- **Keyboard Support**: Dukungan input dari keyboard
- **Error Handling**: Penanganan error untuk pembagian dengan nol

### 🧠 Fitur Memori
- **M+**: Menambah nilai ke memori
- **M-**: Mengurangi nilai dari memori
- **MR**: Memanggil nilai dari memori
- **MC**: Menghapus nilai memori

### 📊 Fitur Lanjutan
- **Riwayat Perhitungan**: Menyimpan 5 perhitungan terakhir
- **Tema Dinamis**: Toggle antara mode terang dan gelap
- **Desain Responsif**: Optimal di desktop dan mobile
- **Animasi Halus**: Transisi dan feedback visual yang smooth

## 🚀 Teknologi yang Digunakan

- **HTML5** - Struktur semantik modern
- **CSS3** - Variabel CSS, Grid, Flexbox, Animasi
- **JavaScript ES6+** - Modul, Event Handling, DOM Manipulation

## 🛠️ Karakteristik JavaScript yang Diimplementasikan

### 1. **Interpreted Language**
- Kode JavaScript dijalankan langsung oleh browser tanpa kompilasi
- Real-time execution dan debugging

### 2. **Dynamic Typing**
```javascript
let displayValue = '0'; // String
displayValue = 42;     // Number
displayValue = true;   // Boolean
```

### 3. **Event-Driven Architecture**
- Event listeners untuk interaksi pengguna
- Keyboard dan mouse events
- Dynamic event handling

### 4. **Object-Based Programming**
```javascript
const CalculatorOperations = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '×': (a, b) => a * b,
    '÷': (a, b) => a / b
};
```

### 5. **Cross-Platform Compatibility**
- Berjalan di semua browser modern (Chrome, Firefox, Safari, Edge)
- Responsive design untuk berbagai ukuran layar

## 📁 Struktur Project

```
kalkulator-interaktif/
│
├── index.html          # File utama (HTML + CSS)
├── calculator.js       # Logika aplikasi JavaScript
└── README.md          # Dokumentasi project
```

## 🎮 Cara Menggunakan

### Melalui Browser
1. Clone repository ini
2. Buka file `index.html` di browser
3. Kalkulator siap digunakan!

### Kontrol Mouse
- Klik tombol angka dan operator
- Gunakan tombol memori untuk fungsi penyimpanan
- Toggle tema dengan ikon bulan/matahari

### Kontrol Keyboard
- **Angka 0-9**: Input angka
- **Operator**: `+`, `-`, `*`, `/`
- **Enter/=`**: Hasil perhitungan
- **Escape/Delete**: Reset kalkulator
- **Backspace**: Hapus digit terakhir
- **Titik (.)**: Input desimal

## 💻 Demo

```bash
# Jalankan di localhost
python -m http.server 8000
# atau
npx serve .
```

Kunjungi: `http://localhost:8000`

## 🎨 Customization

### Mengubah Tema
Edit variabel CSS dalam `:root` di file `index.html`:

```css
:root {
    --primary: #6c63ff;
    --secondary: #ff6584;
    --dark: #2d2b55;
    /* Tambahkan variabel warna sesuai kebutuhan */
}
```

### Menambah Fungsi
Tambahkan operasi baru di `CalculatorOperations`:

```javascript
const CalculatorOperations = {
    // ... operasi existing
    '√': (a) => Math.sqrt(a),
    '%': (a, b) => (a * b) / 100
};
```

## 🧪 Testing

Browser yang Didukung:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🤝 Kontribusi

Kontribusi sangat diterima! Beberapa cara untuk berkontribusi:

1. Fork project ini
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 TODO List

- [ ] Tambahkan scientific calculator functions
- [ ] Implementasi unit tests
- [ ] Tambahkan konversi unit
- [ ] Support untuk touch gestures
- [ ] Export riwayat ke file

## 🐛 Melaporkan Bug

Jika menemukan bug, silakan buat issue dengan template berikut:

```markdown
## Deskripsi Bug
[Deskripsi jelas tentang bug]

## Steps to Reproduce
1. [Langkah pertama]
2. [Langkah kedua]
3. [Dan seterusnya]

## Expected Behavior
[Apa yang seharusnya terjadi]

## Actual Behavior
[Apa yang sebenarnya terjadi]

## Environment
- Browser: [e.g., Chrome 96]
- OS: [e.g., Windows 11]
```

## 📄 Lisensi

Distributed under the MIT License. Lihat `LICENSE` untuk detail lebih lanjut.

## 👨‍💻 Developer

**Nama Anda**
- GitHub: [@username](https://github.com/username)
- Email: your.email@example.com

## 🙏 Acknowledgments

- Icons by [Font Awesome](https://fontawesome.com)
- Color palette inspired by [Coolors](https://coolors.co)
- README template adapted from [Awesome README](https://github.com/matiassingers/awesome-readme)

---

<div align="center">

**⭐ Jangan lupa beri bintang jika project ini membantu! ⭐**

</div>
