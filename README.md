# Menú digital · Los Antojos del Patrón

Sitio independiente del ERP. Archivos: `index.html` (menú público), `admin.html` (productos y precios, inventario, agotados, promociones y QR), `menu.js` (menú inicial), `api/estado.js`.

## Desplegar en Vercel
1. Sube este proyecto a un repositorio Git e impórtalo en Vercel con el directorio raíz y Framework Preset `Other`. No requiere comando de build ni dependencias de npm.
2. Crea un proyecto en Supabase y ejecuta `supabase.sql` en el SQL Editor. Si `estado_menu` ya existe, vuelve a ejecutar el archivo para aplicar los permisos del servidor; no hace falta crear otra tabla.
3. En Vercel configura para Production (y Preview si se usará) las variables del menú:
   - `SUPABASE_URL`: URL del proyecto Supabase.
   - `SUPABASE_SERVICE_KEY`: clave secreta `sb_secret_...` o clave heredada `service_role` de Supabase. Solo como variable privada del servidor; nunca la publiques en el repositorio ni en el navegador.
   - `ADMIN_PIN`: PIN privado para entrar al panel.
4. Vuelve a desplegar después de agregar o cambiar variables. Comprueba el menú público y `/api/estado`; para administrar, visita directamente `tudominio.com/admin.html` e inicia sesión con el PIN. El acceso al panel no aparece en la página pública del menú.
5. En el panel, pestaña «Código QR», genera e imprime el código usando la dirección final del sitio.

El menú público no incluye formulario de consultas. La gestión de prospectos, seguimientos y cotizaciones se realiza directamente en [BASE NOVA ERP](https://github.com/mozitl7-boop/base-nova-erp); el personal puede registrar prospectos y operar el flujo comercial desde sus módulos de CRM.

## Editar el menú
Entra a `tudominio.com/admin.html`, abre «Productos y precios» y selecciona una categoría. Ahí puedes cambiar nombres, precios y descripciones, agregar productos o quitarlos; pulsa «Guardar menú» para publicarlos. Los cambios en línea se guardan en Supabase. Si no está configurado el servidor, solo se guardan en ese navegador.

`menu.js` conserva el menú inicial y sirve como respaldo; los cambios hechos desde el panel no requieren volver a desplegar.
