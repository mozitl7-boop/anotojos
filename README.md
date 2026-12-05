# Menú digital · Los Antojos del Patrón

Sitio independiente del ERP. Archivos: `index.html` (menú público), `admin.html` (inventario, agotados, promociones, QR), `menu.js` (platillos y precios), `api/estado.js`.

## Desplegar en Vercel
1. Sube este proyecto a un repositorio Git e impórtalo en Vercel con el directorio raíz y Framework Preset `Other`. No requiere comando de build ni dependencias de npm.
2. Crea un proyecto en Supabase y ejecuta `supabase.sql` en el SQL Editor.
3. En Vercel configura para Production (y Preview si se usará) las variables del menú:
   - `SUPABASE_URL`: URL del proyecto Supabase.
   - `SUPABASE_SERVICE_KEY`: clave `service_role` de Supabase. Solo como variable privada del servidor; nunca la publiques en el repositorio ni en el navegador.
   - `ADMIN_PIN`: PIN privado para entrar al panel.
4. Vuelve a desplegar después de agregar o cambiar variables. Comprueba el menú público y `/api/estado`; después abre `/admin.html` e inicia sesión con el PIN.
5. En el panel, pestaña «Código QR», genera e imprime el código usando la dirección final del sitio.

El menú público no incluye formulario de consultas. La gestión de prospectos, seguimientos y cotizaciones se realiza directamente en [BASE NOVA ERP](https://github.com/mozitl7-boop/base-nova-erp); el personal puede registrar prospectos y operar el flujo comercial desde sus módulos de CRM.

## Cambiar precios o platillos
Edita `menu.js` (una línea por platillo: `nombre|precio|descripción`) y vuelve a desplegar.
