// Estado público del menú (agotados, insumos, promos) guardado en Supabase.
// Variables en Vercel: SUPABASE_URL, SUPABASE_SERVICE_KEY, ADMIN_PIN
const U = process.env.SUPABASE_URL, K = process.env.SUPABASE_SERVICE_KEY, PIN = process.env.ADMIN_PIN;
const H = { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' };
module.exports = async (req, res) => {
  if (!U || !K || !PIN) return res.status(503).json({ error: 'Servidor sin configurar' });
  const T = U + '/rest/v1/estado_menu';
  try {
    if (req.method === 'GET') {
      const r = await fetch(T + '?id=eq.1&select=datos', { headers: H });
      const [f] = await r.json();
      const d = f ? f.datos : {};
      res.setHeader('Cache-Control', 's-maxage=15, stale-while-revalidate=60');
      // El público solo ve agotados y promociones; el inventario es privado
      return res.json({ agotados: d.agotados || {}, promos: d.promos || [], ...(req.headers['x-pin'] === PIN ? { insumos: d.insumos || [] } : {}) });
    }
    if (req.method === 'POST') {
      if (req.headers['x-pin'] !== PIN) return res.status(401).json({ error: 'PIN incorrecto' });
      if (req.headers['x-verificar']) return res.json({ ok: true });
      const b = req.body || {};
      const datos = { agotados: b.agotados || {}, promos: (b.promos || []).slice(0, 20), insumos: (b.insumos || []).slice(0, 500) };
      const r = await fetch(T, { method: 'POST', headers: { ...H, Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({ id: 1, datos, actualizado: new Date().toISOString() }) });
      return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
    }
    res.status(405).end();
  } catch (e) { res.status(500).json({ error: 'Error interno' }); }
};
