// Estado público del menú (agotados, insumos, promos) guardado en Supabase.
// Variables en Vercel: SUPABASE_URL, SUPABASE_SERVICE_KEY, ADMIN_PIN
const U = process.env.SUPABASE_URL, K = process.env.SUPABASE_SERVICE_KEY, PIN = process.env.ADMIN_PIN;
const H = {
  apikey: K,
  ...(K && !K.startsWith('sb_secret_') ? { Authorization: 'Bearer ' + K } : {}),
  'Content-Type': 'application/json'
};
const errorSupabase = async response => {
  let data = {};
  try { data = await response.json() || {}; } catch (e) {}
  const code = data && data.code || '';
  const message = data && typeof data.message === 'string' ? data.message.slice(0, 240) : '';
  if (code === '42501') {
    return {
      code,
      message: `Postgres rechazó la operación por permisos${message ? `: ${message}` : '.'} Verifica que SUPABASE_SERVICE_KEY sea una clave service_role/secret (no anon/publishable) y que Vercel tenga desplegada la versión actual.`
    };
  }
  if (response.status === 401 || response.status === 403) {
    return { code, message: 'Supabase rechazó la clave. Verifica SUPABASE_SERVICE_KEY en Vercel.' };
  }
  if (response.status === 404 || code === 'PGRST205' || code === '42P01') {
    return { code, message: 'No se encontró estado_menu. Ejecuta supabase.sql en el proyecto indicado por SUPABASE_URL.' };
  }
  return { code, message: message || 'Supabase rechazó la solicitud.' };
};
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
  const T = U.replace(/\/+$/, '') + '/rest/v1/estado_menu';
  try {
    if (req.method === 'GET') {
      res.setHeader('Cache-Control', 'no-store, private');
      res.setHeader('Vary', 'x-pin');
      const r = await fetch(T + '?id=eq.1&select=datos', { headers: H });
      if (!r.ok) {
        const error = await errorSupabase(r);
        console.error('Supabase estado_menu read failed', { status: r.status, code: error.code, message: error.message });
        return res.status(502).json({ error: error.message, code: error.code });
      }
      const [f] = await r.json();
      const d = f ? f.datos : {};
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
        if (!existing.ok) {
          const error = await errorSupabase(existing);
          console.error('Supabase estado_menu read failed', { status: existing.status, code: error.code, message: error.message });
          return res.status(502).json({ error: error.message, code: error.code });
        }
        const [row] = await existing.json();
        menu = row && row.datos ? row.datos.menu || null : null;
      }
      const datos = { agotados: b.agotados || {}, promos: (b.promos || []).slice(0, 20), insumos: (b.insumos || []).slice(0, 500), menu };
      const r = await fetch(T + '?on_conflict=id&select=id,datos,actualizado', {
        method: 'POST',
        headers: { ...H, Prefer: 'resolution=merge-duplicates,return=representation' },
        body: JSON.stringify({ id: 1, datos, actualizado: new Date().toISOString() })
      });
      if (!r.ok) {
        const error = await errorSupabase(r);
        console.error('Supabase estado_menu upsert failed', { status: r.status, code: error.code, message: error.message });
        return res.status(502).json({ error: error.message, code: error.code });
      }
      let savedRows;
      try { savedRows = await r.json(); } catch (e) {
        console.error('Supabase estado_menu upsert returned no confirmation');
        return res.status(502).json({ error: 'Supabase no confirmó el guardado. Intenta de nuevo.' });
      }
      if (!Array.isArray(savedRows) || !savedRows.some(row => row && Number(row.id) === 1)) {
        console.error('Supabase estado_menu upsert returned no matching row');
        return res.status(502).json({ error: 'Supabase no confirmó el guardado. Intenta de nuevo.' });
      }
      return res.status(200).json({ ok: true });
    }
    res.status(405).end();
  } catch (e) {
    console.error('estado_menu request failed', e);
    res.status(500).json({ error: 'Error interno al guardar el menú.' });
  }
};
