// DATA BUKU
const bukuData = [
    { judul: "Laskar Pelangi", penulis: "Andrea Hirata", genre: ["Fiksi", "Drama"], rating: 4.8, gambar: "https://cdn1-production-images-kly.akamaized.net/HQDBileo2AUmqyL-rXg0QFoWzdY=/1360x1812/smart/filters:quality(75):strip_icc():format(webp)/kly-media-production/medias/3455812/original/026174800_1620899775-Laskar_Pelangi_0.jpg", deskripsi: "Cerita inspiratif tentang sepuluh anak miskin." },
    { judul: "Perjalanan Menuju Pulang", penulis: "Lala Bohang & Lara Nuberg", genre: ["Memoar", "Sejarah", "Sastra"], rating: 4.0, gambar: "https://cdn.gramedia.com/uploads/items/WhatsApp_Image_2021-07-12_at_16.09.11.jpeg", deskripsi: "Dua perempuan menelusuri jejak sejarah kolonial." },
    { judul: "The God of High School", penulis: "SIU (Webtoon)", genre: ["Action", "Komik"], rating: 4.7, gambar: "https://www.forewordreviews.com/books/covers/the-god-of-high-school.w300.jpg", deskripsi: "Komik aksi turnamen bela diri sekolah tinggi." },
    { judul: "Pergi ke Sekolah", penulis: "Irmawan Wijaya", genre: ["Fiksi", "Komedi"], rating: 4.4, gambar: "https://down-id.img.susercontent.com/file/sg-11134201-22120-46vz2uaqralvc7", deskripsi: "Kisah lucu anak sekolah yang penuh tawa." },
    { judul: "Solo Leveling", penulis: "Chugong (Webtoon)", genre: ["Action", "Fantasy", "Komik"], rating: 4.9, gambar: "https://m.media-amazon.com/images/I/816hywlmu-L.jpg", deskripsi: "Petualangan hunter terlemah menjadi terkuat." },
    { judul: "Hujan", penulis: "Tere Liye", genre: ["Fiksi", "Romance", "Sci-Fi"], rating: 4.5, gambar: "https://scoopadm.apps-foundry.com/ebook-covers/42171/image_highres/ID_HU2018MTH04HU.jpg", deskripsi: "Lail berjuang bangkit dari bencana dan masa lalu." },
    { judul: "Bumi", penulis: "Tere Liye", genre: ["Fantasy", "Adventure", "Fiksi"], rating: 4.8, gambar: "https://cdn.gramedia.com/uploads/items/9786020332956_Bumi-New-Cover.jpg", deskripsi: "Petualangan tiga sekawan di dunia paralel." },
    { judul: "Rindu", penulis: "Tere Liye", genre: ["Drama", "Religi", "Fiksi"], rating: 4.7, gambar: "https://leksikabookstore.com/uploads/63c11d98617bc_20230113160008-1.jpg", deskripsi: "Kisah perjalanan haji yang penuh plot mendalam." },
    { judul: "Tentang Kamu", penulis: "Tere Liye", genre: ["Drama", "Misteri", "Fiksi"], rating: 4.9, gambar: "https://leksikabookstore.com/uploads/63c11d98617bc_20230113160008-1.jpg", deskripsi: "Pencarian kebenaran warisan rahasia Sri Ningsih." },
    { judul: "Pulang", penulis: "Tere Liye", genre: ["Action", "Drama", "Fiksi"], rating: 4.8, gambar: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1441194791i/26211806.jpg", deskripsi: "Kisah Bujang di dunia shadow economy." },
    { judul: "Pergi", penulis: "Tere Liye", genre: ["Action", "Adventure", "Fiksi"], rating: 4.8, gambar: "https://cdn.gramedia.com/uploads/items/pergi_tere_liye.jpeg", deskripsi: "Kelanjutan aksi Bujang mencari arti pulang." },
    { judul: "Daun yang Jatuh", penulis: "Tere Liye", genre: ["Romance", "Drama", "Fiksi"], rating: 4.7, gambar: "https://down-id.img.susercontent.com/file/6fb53a45c78464488cf4c91992e2b83a", deskripsi: "Kisah cinta tak biasa yang menyentuh hati." },
    { judul: "Sunset Bersama Rosie", penulis: "Tere Liye", genre: ["Romance", "Drama", "Fiksi"], rating: 4.6, gambar: "https://openlibrary.telkomuniversity.ac.id/uploads/book/cover/Sunset_Bersama_Rosie.jpg.jpg", deskripsi: "Keteguhan hati menghadapi takdir dan rasa sakit." }
];

// membuat kotak bernama genreTerpilih, dan saat ini diisi dengan teks kosong (""). Nanti, isinya bisa berubah-ubah,
let genreTerpilih = "";

// 1. MENAMPILKAN DAN MENYARING BUKU
function filterBuku() {
    // membuat kotak kataKunci dengan isi searchInput (teks yg di input pengguna, di index) 
    let kataKunci = document.getElementById('searchInput').value.toLowerCase();
    // // membuat kotak kataKunci dengan isi booksContainer
    let container = document.getElementById('booksContainer');
    // Mengosongkan dulu semua daftar buku yang sedang tampil, supaya kita bisa mengisi ulang dengan buku yang cocok saja.
    container.innerHTML = '';

    bukuData.forEach((buku, index) => {
        let cocokGenre = !genreTerpilih || buku.genre.includes(genreTerpilih);
        let cocokKeyword = buku.judul.toLowerCase().includes(kataKunci) || buku.penulis.toLowerCase().includes(kataKunci);

        // kalau kedua syarat cocok maka tampilan identitas dari const bukuData yang sesuai dengan syarat
        if (cocokGenre && cocokKeyword) {
            container.innerHTML += `
                <div class="book-card" onclick="bukaModal(${index})">
                    <div class="book-cover"><img src="${buku.gambar}"></div>
                    <div class="book-content">
                        <div class="book-title">${buku.judul}</div>
                        <div class="book-author">oleh ${buku.penulis}</div>
                        <div class="book-genres"><span class="genre-badge">${buku.genre.join(', ')}</span></div>
                        <div class="book-rating">⭐ ${buku.rating}</div>
                        <div class="book-description">${buku.deskripsi}</div>
                    </div>
                </div>`;
        }
    });

    // kalau tidak ada yang cocok akan menampilkan tulisan tidak ada buku yg cocok
    if (!container.innerHTML) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 40px;">Tidak ada buku yang cocok</p>';
    }
}

// 2. KETIKA TOMBOL FILTER DIKLIK
function filterGantiGenre(btn, genre) {
    genreTerpilih = genre;
    
    // Reset semua tombol filter agar tidak aktif, lalu aktifkan tombol yang diklik
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    filterBuku();
}

// 3. MODAL DETAIL
function bukaModal(index) {
    let buku = bukuData[index];
    document.getElementById('modalImage').src = buku.gambar;
    document.getElementById('modalTitle').textContent = buku.judul;
    document.getElementById('modalAuthor').textContent = 'oleh ' + buku.penulis;
    document.getElementById('modalRating').innerHTML = `⭐ ${buku.rating}`;
    document.getElementById('modalGenres').innerHTML = `<span class="modal-genre-badge">${buku.genre.join(', ')}</span>`;
    document.getElementById('modalDescription').textContent = buku.deskripsi;
    document.getElementById('bookModal').classList.add('active');
}

//fungsi menutup layar detail pop up
function closeModal() {
    document.getElementById('bookModal').classList.remove('active');
}

// Tutup modal jika klik area luar
document.getElementById('bookModal').onclick = function(e) {
    if (e.target === this) closeModal();
};

// Jalankan pencarian pertama kali saat halaman dibuka
filterBuku();