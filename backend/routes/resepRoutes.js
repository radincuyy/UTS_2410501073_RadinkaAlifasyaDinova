const express = require('express');
const router = express.Router();
const resepController = require('../controllers/resepController');
const validateResep = require('../middlewares/validateResep');

/**
 * Routes: resepRoutes
 * RESTful API endpoints for Resep UMKM
 */

// GET /api/resepUMKM/kategori/list — Daftar kategori (harus sebelum /:id)
router.get('/resepUMKM/kategori/list', resepController.getKategoriList);

// GET /api/resepUMKM — Semua resep (filter + pagination)
router.get('/resepUMKM', resepController.getAllResep);

// GET /api/resepUMKM/:id — Detail resep
router.get('/resepUMKM/:id', resepController.getResepById);

// POST /api/resepUMKM — Tambah resep baru (dengan middleware validasi)
router.post('/resepUMKM', validateResep, resepController.createResep);

module.exports = router;
