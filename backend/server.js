const express = require('express');
const cors = require('cors');
const compression = require('compression');
require('dotenv').config();

const resepRoutes = require('./routes/resepRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(compression());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', resepRoutes);
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Resep Nusantara API',
    version: '1.0.0',
    endpoints: {
      getAllResep: 'GET /api/resepUMKM',
      getResepById: 'GET /api/resepUMKM/:id',
      createResep: 'POST /api/resepUMKM',
      getKategoriList: 'GET /api/resepUMKM/kategori/list'
    }
  });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`API Base: http://localhost:${PORT}/api`);
});
