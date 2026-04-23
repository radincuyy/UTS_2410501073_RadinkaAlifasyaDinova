const mysql = require('mysql2/promise');
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const config = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  port: process.env.DB_PORT || 3306
};

const DB_NAME = process.env.DB_NAME || 'resep_nusantara';

const resepData = [
  {
    nama: 'Nasi Goreng Kampung',
    kategori: 'Makanan Berat',
    tingkat_kesulitan: 'Mudah',
    deskripsi: 'Nasi goreng khas Indonesia dengan bumbu sederhana dan cita rasa kampung yang autentik.',
    waktu_masak: '20 menit',
    porsi: '2 porsi',
    gambar_url: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=600&fit=crop',
    bahan: [
      { nama_bahan: 'Nasi putih dingin', jumlah: '2 piring' },
      { nama_bahan: 'Bawang merah', jumlah: '5 siung' },
      { nama_bahan: 'Bawang putih', jumlah: '3 siung' },
      { nama_bahan: 'Cabai merah', jumlah: '3 buah' },
      { nama_bahan: 'Kecap manis', jumlah: '2 sdm' },
      { nama_bahan: 'Garam', jumlah: 'secukupnya' },
      { nama_bahan: 'Telur ayam', jumlah: '2 butir' },
      { nama_bahan: 'Minyak goreng', jumlah: '3 sdm' }
    ],
    langkah: [
      'Haluskan bawang merah, bawang putih, dan cabai merah.',
      'Panaskan minyak goreng di wajan besar dengan api sedang.',
      'Tumis bumbu halus hingga harum dan matang.',
      'Masukkan telur, orak-arik hingga matang.',
      'Masukkan nasi putih dingin, aduk rata dengan bumbu.',
      'Tambahkan kecap manis dan garam, aduk hingga merata.',
      'Masak hingga nasi kering dan bumbu meresap.',
      'Sajikan dengan pelengkap seperti kerupuk dan acar.'
    ]
  },
  {
    nama: 'Rendang Daging Sapi',
    kategori: 'Makanan Berat',
    tingkat_kesulitan: 'Sulit',
    deskripsi: 'Rendang adalah masakan khas Minangkabau dengan rempah yang kaya, dimasak hingga kering dan bumbu meresap sempurna.',
    waktu_masak: '4 jam',
    porsi: '8 porsi',
    gambar_url: 'https://www.frisianflag.com/storage/app/media/uploaded-files/rendang-padang.jpg',
    bahan: [
      { nama_bahan: 'Daging sapi', jumlah: '1 kg' },
      { nama_bahan: 'Santan kelapa', jumlah: '1 liter' },
      { nama_bahan: 'Bawang merah', jumlah: '10 siung' },
      { nama_bahan: 'Bawang putih', jumlah: '6 siung' },
      { nama_bahan: 'Cabai merah keriting', jumlah: '15 buah' },
      { nama_bahan: 'Lengkuas', jumlah: '3 cm' },
      { nama_bahan: 'Serai', jumlah: '3 batang' },
      { nama_bahan: 'Daun jeruk', jumlah: '5 lembar' },
      { nama_bahan: 'Daun kunyit', jumlah: '2 lembar' },
      { nama_bahan: 'Garam dan gula', jumlah: 'secukupnya' }
    ],
    langkah: [
      'Potong daging sapi menjadi potongan agak besar.',
      'Haluskan bawang merah, bawang putih, cabai, dan lengkuas.',
      'Geprek serai dan sobek daun jeruk.',
      'Masak santan dengan bumbu halus, serai, dan daun jeruk hingga mendidih.',
      'Masukkan daging sapi, masak dengan api kecil.',
      'Aduk sesekali agar tidak lengket dan bumbu merata.',
      'Masak hingga santan menyusut dan daging empuk (sekitar 3-4 jam).',
      'Rendang siap disajikan setelah bumbu kering dan berwarna cokelat kehitaman.'
    ]
  },
  {
    nama: 'Soto Ayam Lamongan',
    kategori: 'Makanan Berat',
    tingkat_kesulitan: 'Sedang',
    deskripsi: 'Soto ayam khas Lamongan dengan kuah kuning yang gurih dan segar, dilengkapi koya.',
    waktu_masak: '1 jam',
    porsi: '6 porsi',
    gambar_url: 'https://image.idntimes.com/post/20231128/img-20231129-075758-dedd399ca8b9dd63b98636b3b1ac0bf5.jpg',
    bahan: [
      { nama_bahan: 'Ayam kampung', jumlah: '1 ekor' },
      { nama_bahan: 'Kunyit', jumlah: '3 cm' },
      { nama_bahan: 'Bawang putih', jumlah: '5 siung' },
      { nama_bahan: 'Jahe', jumlah: '2 cm' },
      { nama_bahan: 'Serai', jumlah: '2 batang' },
      { nama_bahan: 'Daun salam', jumlah: '3 lembar' },
      { nama_bahan: 'Soun/bihun', jumlah: '100 gram' },
      { nama_bahan: 'Telur rebus', jumlah: '3 butir' },
      { nama_bahan: 'Garam', jumlah: 'secukupnya' }
    ],
    langkah: [
      'Rebus ayam hingga empuk, angkat dan suwir-suwir dagingnya.',
      'Saring kaldu ayam, sisihkan.',
      'Haluskan kunyit, bawang putih, dan jahe.',
      'Tumis bumbu halus dengan sedikit minyak hingga harum.',
      'Masukkan tumisan bumbu ke dalam kaldu ayam.',
      'Tambahkan serai dan daun salam, masak hingga mendidih.',
      'Siapkan mangkuk berisi soun, suwiran ayam, dan telur rebus.',
      'Siram dengan kuah soto panas, sajikan dengan sambal dan jeruk nipis.'
    ]
  },
  {
    nama: 'Gado-Gado Jakarta',
    kategori: 'Makanan Ringan',
    tingkat_kesulitan: 'Mudah',
    deskripsi: 'Salad khas Indonesia dengan sayuran segar dan bumbu kacang yang creamy dan lezat.',
    waktu_masak: '30 menit',
    porsi: '4 porsi',
    gambar_url: 'https://www.cookmeindonesian.com/wp-content/uploads/2022/06/gado-gado-jakarta2.jpg',
    bahan: [
      { nama_bahan: 'Kacang tanah goreng', jumlah: '200 gram' },
      { nama_bahan: 'Cabai merah', jumlah: '5 buah' },
      { nama_bahan: 'Bawang putih', jumlah: '2 siung' },
      { nama_bahan: 'Gula merah', jumlah: '50 gram' },
      { nama_bahan: 'Air asam jawa', jumlah: '2 sdm' },
      { nama_bahan: 'Tahu goreng', jumlah: '200 gram' },
      { nama_bahan: 'Kentang rebus', jumlah: '2 buah' },
      { nama_bahan: 'Tauge', jumlah: '100 gram' },
      { nama_bahan: 'Kol', jumlah: '100 gram' },
      { nama_bahan: 'Lontong', jumlah: '2 buah' }
    ],
    langkah: [
      'Haluskan kacang tanah goreng, cabai, bawang putih, dan gula merah.',
      'Tambahkan air asam jawa dan air secukupnya, aduk rata.',
      'Rebus tauge dan kol hingga setengah matang, tiriskan.',
      'Potong-potong tahu goreng, kentang, dan lontong.',
      'Tata sayuran dan lauk di piring saji.',
      'Siram dengan bumbu kacang secukupnya.',
      'Sajikan dengan kerupuk dan bawang goreng.'
    ]
  },
  {
    nama: 'Bakso Malang',
    kategori: 'Makanan Berat',
    tingkat_kesulitan: 'Sedang',
    deskripsi: 'Bakso daging sapi kenyal khas Malang dengan kuah kaldu sapi yang gurih.',
    waktu_masak: '2 jam',
    porsi: '6 porsi',
    gambar_url: 'https://d1vbn70lmn1nqe.cloudfront.net/prod/wp-content/uploads/2023/08/02034124/ini-resep-bakso-malang-lezat-yang-menggugah-selera-halodoc.jpg',
    bahan: [
      { nama_bahan: 'Daging sapi giling', jumlah: '500 gram' },
      { nama_bahan: 'Tepung tapioka', jumlah: '100 gram' },
      { nama_bahan: 'Bawang putih', jumlah: '5 siung' },
      { nama_bahan: 'Es batu', jumlah: '50 gram' },
      { nama_bahan: 'Garam dan merica', jumlah: 'secukupnya' },
      { nama_bahan: 'Tulang sapi', jumlah: '500 gram' },
      { nama_bahan: 'Mie kuning', jumlah: '200 gram' },
      { nama_bahan: 'Bihun', jumlah: '100 gram' }
    ],
    langkah: [
      'Blender daging sapi dengan es batu, bawang putih, garam, dan merica hingga halus.',
      'Campurkan adonan daging dengan tepung tapioka, uleni hingga kalis.',
      'Bentuk adonan menjadi bola-bola bakso.',
      'Rebus bakso dalam air mendidih hingga mengapung, angkat.',
      'Buat kaldu dari tulang sapi yang direbus 1-2 jam.',
      'Saring kaldu, tambahkan garam dan merica secukupnya.',
      'Sajikan bakso dengan mie, bihun, dan kuah kaldu panas.'
    ]
  },
  {
    nama: 'Sate Ayam Madura',
    kategori: 'Makanan Ringan',
    tingkat_kesulitan: 'Sedang',
    deskripsi: 'Sate ayam khas Madura dengan bumbu kacang manis dan lontong.',
    waktu_masak: '45 menit',
    porsi: '4 porsi',
    gambar_url: 'https://img.freepik.com/premium-photo/close-up-sate-ayam-madura-served-with-pressed-rice-cake-lontong_511235-14412.jpg?semt=ais_hybrid&w=740&q=80',
    bahan: [
      { nama_bahan: 'Dada ayam', jumlah: '500 gram' },
      { nama_bahan: 'Tusuk sate', jumlah: '20 buah' },
      { nama_bahan: 'Kacang tanah goreng', jumlah: '150 gram' },
      { nama_bahan: 'Kecap manis', jumlah: '3 sdm' },
      { nama_bahan: 'Bawang merah', jumlah: '5 siung' },
      { nama_bahan: 'Cabai rawit', jumlah: '5 buah' },
      { nama_bahan: 'Jeruk nipis', jumlah: '2 buah' },
      { nama_bahan: 'Lontong', jumlah: '4 buah' }
    ],
    langkah: [
      'Potong dada ayam menjadi dadu kecil.',
      'Tusuk potongan ayam ke tusuk sate, masing-masing 4-5 potong.',
      'Haluskan kacang tanah goreng, bawang merah, dan cabai rawit.',
      'Campurkan bumbu kacang dengan kecap manis dan air secukupnya.',
      'Bakar sate di atas arang sambil dibolak-balik.',
      'Olesi sate dengan kecap manis saat membakar.',
      'Sajikan sate dengan bumbu kacang, lontong, dan irisan bawang merah.'
    ]
  },
  {
    nama: 'Rawon Surabaya',
    kategori: 'Makanan Berat',
    tingkat_kesulitan: 'Sulit',
    deskripsi: 'Sup daging sapi hitam khas Surabaya dengan bumbu kluwek yang unik dan kaya rasa.',
    waktu_masak: '3 jam',
    porsi: '6 porsi',
    gambar_url: 'https://assets.promediateknologi.id/crop/0x0:0x0/1200x600/webp/photo/p1/52/2023/08/22/rawonsby-1-1022694711.jpg',
    bahan: [
      { nama_bahan: 'Daging sapi', jumlah: '750 gram' },
      { nama_bahan: 'Kluwek', jumlah: '5 buah' },
      { nama_bahan: 'Bawang merah', jumlah: '8 siung' },
      { nama_bahan: 'Bawang putih', jumlah: '5 siung' },
      { nama_bahan: 'Kunyit', jumlah: '3 cm' },
      { nama_bahan: 'Lengkuas', jumlah: '3 cm' },
      { nama_bahan: 'Serai', jumlah: '2 batang' },
      { nama_bahan: 'Daun jeruk', jumlah: '4 lembar' },
      { nama_bahan: 'Tauge pendek', jumlah: '100 gram' },
      { nama_bahan: 'Garam', jumlah: 'secukupnya' }
    ],
    langkah: [
      'Potong daging sapi, rebus hingga empuk (sekitar 1.5 jam).',
      'Keluarkan isi kluwek, haluskan bersama bawang merah, bawang putih, dan kunyit.',
      'Tumis bumbu halus hingga harum dan matang.',
      'Masukkan bumbu tumis ke dalam kaldu daging.',
      'Tambahkan serai, lengkuas, dan daun jeruk.',
      'Masak dengan api kecil hingga bumbu meresap (sekitar 1 jam).',
      'Koreksi rasa dengan garam.',
      'Sajikan dengan nasi putih, tauge, dan telur asin.'
    ]
  },
  {
    nama: 'Gudeg Jogja',
    kategori: 'Makanan Berat',
    tingkat_kesulitan: 'Sulit',
    deskripsi: 'Masakan khas Yogyakarta dari nangka muda yang dimasak dengan santan dan gula merah hingga berwarna cokelat.',
    waktu_masak: '5 jam',
    porsi: '8 porsi',
    gambar_url: 'https://assets.telkomsel.com/public/2024-12/gudeg-jogja.png',
    bahan: [
      { nama_bahan: 'Nangka muda', jumlah: '1 kg' },
      { nama_bahan: 'Santan kental', jumlah: '1 liter' },
      { nama_bahan: 'Gula merah', jumlah: '150 gram' },
      { nama_bahan: 'Bawang merah', jumlah: '8 siung' },
      { nama_bahan: 'Bawang putih', jumlah: '4 siung' },
      { nama_bahan: 'Daun salam', jumlah: '3 lembar' },
      { nama_bahan: 'Lengkuas', jumlah: '3 cm' },
      { nama_bahan: 'Daun jati (pewarna)', jumlah: '3 lembar' },
      { nama_bahan: 'Telur rebus', jumlah: '5 butir' }
    ],
    langkah: [
      'Potong nangka muda menjadi potongan sedang.',
      'Haluskan bawang merah, bawang putih, dan ketumbar.',
      'Sisir gula merah.',
      'Masukkan nangka muda ke dalam panci besar.',
      'Tuang santan, bumbu halus, gula merah, daun salam, dan lengkuas.',
      'Tambahkan daun jati untuk pewarna alami.',
      'Masukkan telur rebus utuh.',
      'Masak dengan api sangat kecil selama 4-5 jam hingga berwarna cokelat dan santan meresap.',
      'Aduk sesekali agar tidak gosong.'
    ]
  },
  {
    nama: 'Pempek Palembang',
    kategori: 'Makanan Ringan',
    tingkat_kesulitan: 'Sedang',
    deskripsi: 'Makanan khas Palembang dari ikan tenggiri dan sagu, disajikan dengan kuah cuko yang asam pedas.',
    waktu_masak: '1.5 jam',
    porsi: '6 porsi',
    gambar_url: 'https://rakyatsulsel.fajar.co.id/wp-content/uploads/2024/02/pempek-palembang.jpg',
    bahan: [
      { nama_bahan: 'Ikan tenggiri giling', jumlah: '500 gram' },
      { nama_bahan: 'Tepung sagu/tapioka', jumlah: '250 gram' },
      { nama_bahan: 'Air', jumlah: '150 ml' },
      { nama_bahan: 'Bawang putih', jumlah: '4 siung' },
      { nama_bahan: 'Garam', jumlah: '1 sdt' },
      { nama_bahan: 'Gula merah (cuko)', jumlah: '200 gram' },
      { nama_bahan: 'Cuka', jumlah: '3 sdm' },
      { nama_bahan: 'Cabai rawit', jumlah: '10 buah' },
      { nama_bahan: 'Ebi/udang kering', jumlah: '50 gram' }
    ],
    langkah: [
      'Campurkan ikan tenggiri giling dengan bawang putih halus dan garam.',
      'Masukkan air sedikit demi sedikit sambil diaduk.',
      'Tambahkan tepung sagu, uleni hingga adonan bisa dibentuk.',
      'Bentuk adonan menjadi pempek lenjer, kapal selam, atau bulat.',
      'Rebus pempek dalam air mendidih hingga mengapung.',
      'Buat cuko: rebus gula merah, air, cuka, cabai, dan ebi hingga larut.',
      'Goreng pempek yang sudah direbus hingga kecokelatan.',
      'Sajikan pempek dengan kuah cuko dan mie kuning.'
    ]
  },
  {
    nama: 'Es Cendol Dawet',
    kategori: 'Minuman',
    tingkat_kesulitan: 'Mudah',
    deskripsi: 'Minuman tradisional yang segar dengan cendol pandan, santan, dan gula merah cair.',
    waktu_masak: '30 menit',
    porsi: '4 gelas',
    gambar_url: 'https://assets.telkomsel.com/public/2024-07/3899.png',
    bahan: [
      { nama_bahan: 'Tepung hunkwe', jumlah: '100 gram' },
      { nama_bahan: 'Air daun pandan', jumlah: '500 ml' },
      { nama_bahan: 'Santan', jumlah: '400 ml' },
      { nama_bahan: 'Gula merah', jumlah: '200 gram' },
      { nama_bahan: 'Garam', jumlah: 'sejumput' },
      { nama_bahan: 'Es batu', jumlah: 'secukupnya' }
    ],
    langkah: [
      'Campurkan tepung hunkwe dengan air daun pandan, masak hingga mengental.',
      'Cetak adonan melalui saringan cendol ke dalam air es.',
      'Buat sirup gula merah: rebus gula merah dengan sedikit air hingga larut, saring.',
      'Tambahkan sejumput garam ke dalam santan.',
      'Siapkan gelas, masukkan cendol.',
      'Tuang santan dan sirup gula merah.',
      'Tambahkan es batu, aduk dan sajikan.'
    ]
  },
  {
    nama: 'Klepon',
    kategori: 'Dessert',
    tingkat_kesulitan: 'Mudah',
    deskripsi: 'Kue tradisional berbentuk bola hijau dari tepung ketan berisi gula merah, dilumuri kelapa parut.',
    waktu_masak: '45 menit',
    porsi: '20 buah',
    gambar_url: 'https://cdn-jpr.jawapos.com/images/43/2025/08/22/Desain-tanpa-judul-15-148619142.png',
    bahan: [
      { nama_bahan: 'Tepung ketan', jumlah: '250 gram' },
      { nama_bahan: 'Air daun suji/pandan', jumlah: '150 ml' },
      { nama_bahan: 'Gula merah (disisir)', jumlah: '100 gram' },
      { nama_bahan: 'Kelapa parut', jumlah: '100 gram' },
      { nama_bahan: 'Garam', jumlah: 'sejumput' }
    ],
    langkah: [
      'Campurkan tepung ketan dengan air daun suji/pandan, uleni hingga bisa dibentuk.',
      'Ambil sedikit adonan, pipihkan, isi dengan gula merah sisir.',
      'Bulatkan kembali adonan dan pastikan gula merah tertutup rapat.',
      'Rebus dalam air mendidih hingga klepon mengapung.',
      'Angkat dan gulingkan ke kelapa parut yang sudah dicampur sedikit garam.',
      'Sajikan klepon di atas piring atau daun pisang.'
    ]
  },
  {
    nama: 'Sambal Terasi',
    kategori: 'Sambal & Bumbu',
    tingkat_kesulitan: 'Mudah',
    deskripsi: 'Sambal khas Indonesia yang pedas dan aromatik dengan terasi bakar sebagai bumbu utama.',
    waktu_masak: '15 menit',
    porsi: '1 mangkuk',
    gambar_url: 'https://images.tokopedia.net/img/JFrBQq/2022/4/12/22ee5258-3ed9-4095-a793-5e3b53e3d08e.jpg',
    bahan: [
      { nama_bahan: 'Cabai merah keriting', jumlah: '15 buah' },
      { nama_bahan: 'Cabai rawit', jumlah: '10 buah' },
      { nama_bahan: 'Terasi', jumlah: '1 sdm' },
      { nama_bahan: 'Tomat merah', jumlah: '1 buah' },
      { nama_bahan: 'Bawang merah', jumlah: '3 siung' },
      { nama_bahan: 'Garam', jumlah: 'secukupnya' },
      { nama_bahan: 'Gula pasir', jumlah: '1 sdt' },
      { nama_bahan: 'Jeruk limau', jumlah: '1 buah' }
    ],
    langkah: [
      'Bakar terasi hingga harum dan kering.',
      'Goreng cabai merah, cabai rawit, bawang merah, dan tomat sebentar.',
      'Ulek semua bahan yang sudah digoreng bersama terasi bakar.',
      'Tambahkan garam dan gula pasir secukupnya.',
      'Peras jeruk limau di atasnya.',
      'Sambal terasi siap disajikan sebagai pelengkap.'
    ]
  }
];

async function seed() {
  let connection;
  try {
    connection = await mysql.createConnection(config);
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
    await connection.query(`USE \`${DB_NAME}\``);
    console.log(`Database '${DB_NAME}' berhasil terhubung`);

    await connection.query('DROP TABLE IF EXISTS langkah');
    await connection.query('DROP TABLE IF EXISTS bahan');
    await connection.query('DROP TABLE IF EXISTS resep');

    await connection.query(`
      CREATE TABLE resep (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(255) NOT NULL,
        kategori ENUM('Makanan Berat','Makanan Ringan','Minuman','Dessert','Sambal & Bumbu') NOT NULL,
        tingkat_kesulitan ENUM('Mudah','Sedang','Sulit') NOT NULL,
        deskripsi TEXT,
        waktu_masak VARCHAR(50),
        porsi VARCHAR(50),
        gambar_url VARCHAR(500),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await connection.query(`
      CREATE TABLE bahan (
        id INT AUTO_INCREMENT PRIMARY KEY,
        resep_id INT NOT NULL,
        nama_bahan VARCHAR(255) NOT NULL,
        jumlah VARCHAR(100),
        FOREIGN KEY (resep_id) REFERENCES resep(id) ON DELETE CASCADE
      )
    `);

    await connection.query(`
      CREATE TABLE langkah (
        id INT AUTO_INCREMENT PRIMARY KEY,
        resep_id INT NOT NULL,
        nomor_langkah INT NOT NULL,
        instruksi TEXT NOT NULL,
        FOREIGN KEY (resep_id) REFERENCES resep(id) ON DELETE CASCADE
      )
    `);
    console.log('Tables berhasil dibuat');

    for (const resep of resepData) {
      const [result] = await connection.query(
        `INSERT INTO resep (nama, kategori, tingkat_kesulitan, deskripsi, waktu_masak, porsi, gambar_url) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [resep.nama, resep.kategori, resep.tingkat_kesulitan, resep.deskripsi, resep.waktu_masak, resep.porsi, resep.gambar_url || '']
      );
      const resepId = result.insertId;

      for (const b of resep.bahan) {
        await connection.query(
          'INSERT INTO bahan (resep_id, nama_bahan, jumlah) VALUES (?, ?, ?)',
          [resepId, b.nama_bahan, b.jumlah]
        );
      }

      for (let i = 0; i < resep.langkah.length; i++) {
        await connection.query(
          'INSERT INTO langkah (resep_id, nomor_langkah, instruksi) VALUES (?, ?, ?)',
          [resepId, i + 1, resep.langkah[i]]
        );
      }
      console.log(`Seeded: ${resep.nama}`);
    }

    console.log(`Seeding berhasil, ${resepData.length} resep ditambahkan`);
  } catch (err) {
    console.error('Seed error:', err.message);
  } finally {
    if (connection) await connection.end();
  }
}

seed();
