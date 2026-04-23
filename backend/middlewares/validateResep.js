const validateResep = (req, res, next) => {
  const { nama, kategori, tingkat_kesulitan, bahan, langkah } = req.body;
  const errors = [];

  if (!nama || nama.trim() === '') {
    errors.push('Nama resep wajib diisi');
  }

  if (!kategori || kategori.trim() === '') {
    errors.push('Kategori wajib dipilih');
  }

  if (!tingkat_kesulitan || tingkat_kesulitan.trim() === '') {
    errors.push('Tingkat kesulitan wajib dipilih');
  }

  if (!bahan || !Array.isArray(bahan) || bahan.length === 0) {
    errors.push('Minimal harus ada 1 bahan');
  } else {
    const validBahan = bahan.filter(b => b.nama_bahan && b.nama_bahan.trim() !== '');
    if (validBahan.length === 0) {
      errors.push('Minimal harus ada 1 bahan yang valid (nama bahan tidak boleh kosong)');
    }
  }

  if (!langkah || !Array.isArray(langkah) || langkah.length === 0) {
    errors.push('Minimal harus ada 1 langkah');
  } else {
    const validLangkah = langkah.filter(l => l.instruksi && l.instruksi.trim() !== '');
    if (validLangkah.length === 0) {
      errors.push('Minimal harus ada 1 langkah yang valid (instruksi tidak boleh kosong)');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validasi gagal',
      errors
    });
  }

  next();
};

module.exports = validateResep;
