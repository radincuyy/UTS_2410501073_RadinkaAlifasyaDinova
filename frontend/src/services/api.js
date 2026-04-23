const API_BASE = 'http://localhost:3000/api';

export async function fetchResep(params = {}) {
  const query = new URLSearchParams();
  if (params.kategori) query.set('kategori', params.kategori);
  if (params.tingkat_kesulitan) query.set('tingkat_kesulitan', params.tingkat_kesulitan);
  if (params.page) query.set('page', params.page);
  if (params.limit) query.set('limit', params.limit);
  if (params.search) query.set('search', params.search);
  const res = await fetch(`${API_BASE}/resepUMKM?${query.toString()}`);
  if (!res.ok) throw new Error('Gagal memuat resep');
  return res.json();
}

export async function fetchResepById(id) {
  const res = await fetch(`${API_BASE}/resepUMKM/${id}`);
  if (!res.ok) throw new Error('Resep tidak ditemukan');
  return res.json();
}

export async function createResep(data) {
  const res = await fetch(`${API_BASE}/resepUMKM`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const json = await res.json();
  if (!res.ok) throw json;
  return json;
}

export async function fetchKategoriList() {
  const res = await fetch(`${API_BASE}/resepUMKM/kategori/list`);
  if (!res.ok) throw new Error('Gagal memuat kategori');
  return res.json();
}
