const pool = require('../config/database');

// GET /api/resepUMKM - Ambil semua resep dengan filter dan pagination
const getAllResep = async (req, res, next) => {
  try {
    const { kategori, tingkat_kesulitan, page = 1, limit = 6, search } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);
    
    let whereClause = 'WHERE 1=1';
    const params = [];

    if (kategori && kategori !== '') {
      whereClause += ' AND r.kategori = ?';
      params.push(kategori);
    }

    if (tingkat_kesulitan && tingkat_kesulitan !== '') {
      whereClause += ' AND r.tingkat_kesulitan = ?';
      params.push(tingkat_kesulitan);
    }

    if (search && search.trim() !== '') {
      whereClause += ' AND r.nama LIKE ?';
      const escaped = search.trim().replace(/[%_]/g, '\\$&');
      params.push(`%${escaped}%`);
    }

    // Run count and data queries in parallel (saves ~50% query time)
    const [countResult, dataResult] = await Promise.all([
      pool.query(`SELECT COUNT(*) as total FROM resep r ${whereClause}`, params),
      pool.query(
        `SELECT r.* FROM resep r ${whereClause} ORDER BY r.created_at DESC LIMIT ? OFFSET ?`,
        [...params, parseInt(limit), offset]
      )
    ]);

    const total = countResult[0][0].total;
    const rows = dataResult[0];

    // Cache list responses for 30 seconds (stale-while-revalidate for 5 minutes)
    res.set('Cache-Control', 'public, max-age=30, stale-while-revalidate=300');

    res.json({
      success: true,
      data: rows,
      pagination: {
        currentPage: parseInt(page),
        perPage: parseInt(limit),
        totalItems: total,
        totalPages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/resepUMKM/:id — Ambil detail resep beserta bahan & langkah
// Optimized: 3 sequential queries → 3 parallel queries
const getResepById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Run all 3 queries in parallel (saves ~66% query time)
    const [resepResult, bahanResult, langkahResult] = await Promise.all([
      pool.query('SELECT * FROM resep WHERE id = ?', [id]),
      pool.query('SELECT * FROM bahan WHERE resep_id = ? ORDER BY id ASC', [id]),
      pool.query('SELECT * FROM langkah WHERE resep_id = ? ORDER BY nomor_langkah ASC', [id])
    ]);

    const resepRows = resepResult[0];

    if (resepRows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Resep tidak ditemukan'
      });
    }

    // Cache detail responses for 60 seconds
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');

    res.json({
      success: true,
      data: {
        ...resepRows[0],
        bahan: bahanResult[0],
        langkah: langkahResult[0]
      }
    });
  } catch (err) {
    next(err);
  }
};

const createResep = async (req, res, next) => {
  let connection;
  
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();

    const { nama, kategori, tingkat_kesulitan, deskripsi, waktu_masak, porsi, gambar_url, bahan, langkah } = req.body;

    // Insert resep
    const [resepResult] = await connection.query(
      `INSERT INTO resep (nama, kategori, tingkat_kesulitan, deskripsi, waktu_masak, porsi, gambar_url) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [nama, kategori, tingkat_kesulitan, deskripsi || '', waktu_masak || '', porsi || '', gambar_url || '']
    );

    const resepId = resepResult.insertId;

    // Batch insert bahan (single query instead of N queries)
    const validBahan = bahan.filter(b => b.nama_bahan && b.nama_bahan.trim() !== '');
    if (validBahan.length > 0) {
      const bahanValues = validBahan.map(b => [resepId, b.nama_bahan.trim(), b.jumlah || '']);
      await connection.query(
        'INSERT INTO bahan (resep_id, nama_bahan, jumlah) VALUES ?',
        [bahanValues]
      );
    }

    // Batch insert langkah (single query instead of N queries)
    const validLangkah = langkah.filter(l => l.instruksi && l.instruksi.trim() !== '');
    if (validLangkah.length > 0) {
      const langkahValues = validLangkah.map((l, i) => [resepId, i + 1, l.instruksi.trim()]);
      await connection.query(
        'INSERT INTO langkah (resep_id, nomor_langkah, instruksi) VALUES ?',
        [langkahValues]
      );
    }

    await connection.commit();

    // Fetch created recipe in parallel
    const [newResep, newBahan, newLangkah] = await Promise.all([
      pool.query('SELECT * FROM resep WHERE id = ?', [resepId]),
      pool.query('SELECT * FROM bahan WHERE resep_id = ?', [resepId]),
      pool.query('SELECT * FROM langkah WHERE resep_id = ? ORDER BY nomor_langkah', [resepId])
    ]);

    res.status(201).json({
      success: true,
      message: 'Resep berhasil ditambahkan!',
      data: {
        ...newResep[0][0],
        bahan: newBahan[0],
        langkah: newLangkah[0]
      }
    });
  } catch (err) {
    if (connection) await connection.rollback();
    next(err);
  } finally {
    if (connection) connection.release();
  }
};

// GET /api/resepUMKM/kategori/list - Ambil daftar kategori
const getKategoriList = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT DISTINCT kategori FROM resep ORDER BY kategori ASC');
    
    // Categories rarely change — cache for 5 minutes
    res.set('Cache-Control', 'public, max-age=300');

    res.json({
      success: true,
      data: rows.map(r => r.kategori)
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllResep,
  getResepById,
  createResep,
  getKategoriList
};
