// Estado público del menú (agotados, insumos, promos) guardado en Supabase.
// Variables en Vercel: SUPABASE_URL, SUPABASE_SERVICE_KEY, ADMIN_PIN
const U = process.env.SUPABASE_URL, K = process.env.SUPABASE_SERVICE_KEY, PIN = process.env.ADMIN_PIN;
const H = { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' };
const menuValido = menu => Array.isArray(menu) && menu.length <= 20 && menu.every(section =>
  section && typeof section.k === 'string' && section.k.length <= 80 &&
  typeof section.t === 'string' && section.t.length <= 120 &&
  typeof (section.nota || '') === 'string' && (section.nota || '').length <= 500 &&
  Array.isArray(section.items) && section.items.length <= 500 &&
  section.items.every(item => item && typeof item.n === 'string' && item.n.trim().length > 0 && item.n.length <= 120 &&
    (typeof item.p === 'number' || typeof item.p === 'string') && String(item.p).trim() !== '' && Number.isFinite(Number(item.p)) && Number(item.p) >= 0 &&
    typeof (item.d || '') === 'string' && (item.d || '').length <= 500)
);
module.exports = async (req, res) => {
  if (!U || !K || !PIN) return res.status(503).json({ error: 'Servidor sin configurar' });
  const T = U + '/rest/v1/estado_menu';
  try {
    if (req.method === 'GET') {
      const r = await fetch(T + '?id=eq.1&select=datos', { headers: H });
      const [f] = await r.json();
      const d = f ? f.datos : {};
      res.setHeader('Cache-Control', 's-maxage=15, stale-while-revalidate=60');
      // El inventario es privado; el menú, agotados y promociones son públicos.
      return res.json({ agotados: d.agotados || {}, promos: d.promos || [], menu: d.menu || null, ...(req.headers['x-pin'] === PIN ? { insumos: d.insumos || [] } : {}) });
    }
    if (req.method === 'POST') {
      if (req.headers['x-pin'] !== PIN) return res.status(401).json({ error: 'PIN incorrecto' });
      if (req.headers['x-verificar']) return res.json({ ok: true });
      const b = req.body || {};
      if (b.menu !== undefined && !menuValido(b.menu)) return res.status(400).json({ error: 'Menú inválido' });
      let menu = b.menu;
      if (menu === undefined) {
        const existing = await fetch(T + '?id=eq.1&select=datos', { headers: H });
        if (!existing.ok) return res.status(502).json({ error: 'No se pudo leer el menú guardado' });
        const [row] = await existing.json();
        menu = row && row.datos ? row.datos.menu || null : null;
      }
      const datos = { agotados: b.agotados || {}, promos: (b.promos || []).slice(0, 20), insumos: (b.insumos || []).slice(0, 500), menu };
      const r = await fetch(T, { method: 'POST', headers: { ...H, Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({ id: 1, datos, actualizado: new Date().toISOString() }) });
      return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
    }
    res.status(405).end();
  } catch (e) { res.status(500).json({ error: 'Error interno' }); }
};
