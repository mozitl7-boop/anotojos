// Datos del menú. Formato por línea: nombre|precio|descripción. Edita aquí para cambiar el menú base.
const L = s => s.trim().split('\n').map(l => { const [n,p,d] = l.split('|'); return {n:n.trim(), p:p.trim(), d:(d||'').trim()}; });
const MENU = [
 {k:'desayunos', t:'Desayunos', nota:'Guarnición: frijoles y aguacate', items:L(`
Huevos al gusto|55|Con jamón, frijoles, salsa verde, salsa roja, champiñones, quesillo, tocino, salchicha, rajas o rancheros
Omelettes|75|Atún, champiñones, quesillo, a la mexicana, hawaiano o con jamón
Chilaquiles verdes o rojos con pollo o bistec|85|Queso crema, aguacate y cebolla
Chilaquiles verdes o rojos con arrachera o costilla|120|Queso crema, aguacate y cebolla
Ensalada|85|Lechuga, jitomate, queso, aguacate, cebolla y arándanos`)},
 {k:'tacos', t:'Tacos placeros', nota:'Llevan cebolla, arroz, frijoles, papas, nopal, quesillo y picante al gusto', items:L(`
Taco placero|75
Taco placero especial|88
Taco placero con pollo|98`)},
 {k:'sopas', t:'Sopas', items:L(`
Consomé de pollo|74|Queso, jitomate, cebolla, aguacate, chile y limón
Sopa de fideo (aguada o seca)|74|Chipotle, crema, queso y aguacate
Sopa de tortilla|74|Crema, queso, aguacate y chipotle`)},
 {k:'fuertes', t:'Platos fuertes', items:L(`
Pollo poblano (pierna y muslo)|128|Incluye arroz
Pollo en pipián (pierna y muslo)|128|Incluye arroz
Pollo en adobo (pierna y muslo)|128|Incluye arroz
Pollo frito (pierna y muslo)|110|Incluye arroz, frijoles y ensalada
Milanesa de pollo|110|Incluye arroz, frijoles y ensalada
Milanesa de res|140|Incluye arroz, frijoles y ensalada
Milanesa de pollo rellena de jamón y queso (Cordon Blue)|140|Incluye arroz, frijoles y ensalada
Hígado encebollado|98|Incluye arroz, frijoles y ensalada
Costilla de res|140|Incluye arroz, frijoles y ensalada
Bistec encebollado|110|Incluye arroz, frijoles y ensalada`)},
 {k:'plancha', t:'Plancha y molcajetes', nota:'Los molcajetes incluyen nopales, cebollitas, cilantro, aguacate, salsa y rebanada de queso', items:L(`
Tacos orden|140|Chuleta con tocino, alambre de res o alambre estrella
Pastor especial|140|Con guacamole, frijoles charros y cebollitas
Molcajete de arrachera|228
Molcajete mixiote|180
Molcajete mixto|220
Molcajete de chuletón de res|220
Parrillada familiar (4 a 6 personas)|1280|1 kg de arrachera, ½ kg de pechuga de pollo, ½ kg de longaniza, nopales, cebollitas, aguacate, queso, frijoles refritos, tortillas y salsa`)},
 {k:'antojitos', t:'Hot dogs y sincronizadas', nota:'Agrega tocino por $20 extra', items:L(`
Hot dog tradicional|38
Hot dog hawaiano|43
Hot dog de champiñones|55
Hot dog del Patrón|88
Sincronizada de pastor|88
Sincronizada de mixiote|155
Sincronizada de alambre|88`)},
 {k:'tortas', t:'Tortas, cemitas y sándwiches', items:L(`
Torta especial|45|Lechuga, milanesa, salchicha, quesillo, cebolla, jitomate y picante
Torta de carne enchilada|58|Lechuga, quesillo, cebolla, jitomate y picante
Torta de milanesa de pollo|65|Lechuga, quesillo, cebolla, jitomate y picante
Torta del Patrón|118|Lechuga, milanesas, salchicha, huevo, jamón, quesillo, cebolla, jitomate, aguacate y picante
Cemita poblana|70
Cemita de jamón|70
Cemita de salchicha|70
Cemita de carne enchilada|78
Cemita de pollo|88
Cemita de res|118
Cemita futbolera|98|Papas fritas, jamón, quesillo, aguacate y picante
Cemita del Patrón|148|2 milanesas, 3 salchichas, 3 rebanadas de jamón, longaniza, huevo, quesillo, jitomate, cebolla, aguacate y picante
Sándwich de pollo|88
Sándwich de jamón y quesillo|78
Club sándwich con papas|115`)},
 {k:'hamburguesas', t:'Hamburguesas de res', nota:'Agrega tocino por $20 extra a cualquier hamburguesa o hot dog', items:L(`
Tradicional|88|Carne de res, lechuga, verduras, queso amarillo, mostaza y catsup
Hawaiana|98|Carne de res, lechuga, piña, jamón, quesillo, queso amarillo, verduras, mostaza y catsup
Champiñones|115|Carne de res, quesillo, queso amarillo, champiñones, mostaza y catsup
Del Patrón|168|2 piezas de carne, lechuga, piña, jamón, quesillo, queso amarillo, verduras, tocino, mostaza y catsup`)},
 {k:'botanas', t:'Chalupas, alitas y papas', nota:'Salsas de chalupa: habanero, ranch habanero, frutos rojos, mango habanero y tamarindo habanero', items:L(`
Chalupas poblanas|58
Alitas|88
Boneless|98
Papas a la francesa|68
Salchipapas|78
Papas gajo|70`)},
 {k:'postres', t:'Postres', items:L(`
Hot cakes|68
Helado|68
Banana split|68
Waffles|88
Plátanos fritos|98
Plátanos con crema|55
Pan francés|48`)},
 {k:'bebidas', t:'Bebidas', items:L(`
Capuchino tradicional|65
Capuchino vainilla|68
Capuchino caramelo|68
Capuchino moka|78
Chocolate caliente|78
Té (manzanilla, manzana o tila)|38
Agua para Nescafé|38
Café americano|65
Café descafeinado|65
Capuchino café|88
Frappé Gansito|88
Frappé Oreo|88
Frappé Mazapán|88
Frappé Snickers|98
Malteada (fresa, chocolate o vainilla)|88
Refresco|35
Agua de fruta natural|48
Jarra de agua|88
Botella de agua|25`)},
];
const NEGOCIO = { nombre:'Los Antojos del Patrón', sub:'Chalupas Poblanas', tel:'2221050793', tel2:'2218381966',
  maps:'https://maps.app.goo.gl/2DZF3NqC922XCCN36?g_st=aw', correo:'el.secreto.eventos@gmail.com' };
const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-');
const ESTADO0 = { agotados:{}, insumos:[], promos:[], menu:null };
async function cargarEstado(pin){
  try{ const r = await fetch('/api/estado', {cache:'no-store', ...(pin ? {headers:{'x-pin':pin}} : {})}); if(r.ok){ const j = await r.json(); return {...ESTADO0, ...j}; } }catch(e){}
  try{ return {...ESTADO0, ...JSON.parse(localStorage.getItem('antojos_estado')||'{}')}; }catch(e){ return {...ESTADO0}; }
}
