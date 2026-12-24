// Productos de ejemplo (con foto principal y fotos extra para probar la galeria).
const DEMO = [
 ['Sofá de 3 cuerpos',18500,'Montevideo','hogar','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',0,'Sofá amplio de 3 cuerpos, tapizado gris, muy cómodo y en excelente estado. Una opción práctica para sumar asientos al living y compartir momentos en familia. Se entrega desarmado si lo preferís; consultá para coordinar la entrega.','https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80|https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=1000&q=80'],
 ['Bicicleta rodado 26',6800,'Canelones','juguetes','https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1000&q=80',undefined,'Bicicleta rodado 26 con 21 velocidades y frenos nuevos. Está lista para andar y puede acompañarte en paseos o traslados cotidianos. Consultá por su estado y coordiná para verla antes de comprar.','https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1000&q=80'],
 ['Heladera exhibidora vertical',21000,'Montevideo','hogar','https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=1000&q=80',undefined,'Heladera exhibidora vertical con puerta de vidrio que permite mantener los productos a la vista y enfría perfectamente. Una alternativa práctica para almacenes, kioscos u otros comercios que necesitan exhibir mercadería refrigerada. Consultá por medidas, funcionamiento y coordinación de entrega.',''],
 ['Smart TV 43 pulgadas',15900,'Maldonado','tecnologia','https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1000&q=80',1,'Smart TV de 43 pulgadas con resolución 4K. Incluye control y soporte de pared; tiene poco uso y está en impecable estado. Consultá por su funcionamiento y coordiná la entrega.','https://images.unsplash.com/photo-1467293622093-9f15c96be70f?auto=format&fit=crop&w=1000&q=80'],
 ['Zapatillas running N° 42',2490,'Montevideo','moda','https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=80',undefined,'Zapatillas de running talle 42, muy livianas y con la suela nueva. Una opción para salir a correr o sumar comodidad a tus actividades diarias. Consultá por el calce y coordiná para verlas.','https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80|https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=1000&q=80'],
 ['Pan casero por kilo',150,'Montevideo','alimentos','https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=80',undefined,'Pan casero recién horneado, disponible por kilo y preparado por encargo. Una opción para acompañar tus comidas o compartir en casa. Consultá con el vendedor la disponibilidad, el plazo del pedido y cómo coordinar el retiro.',''],
 ['Auriculares Bluetooth',1290,'Salto','tecnologia','https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',2,'Auriculares Bluetooth con estuche de carga y hasta 20 horas de batería. Prácticos para escuchar audio en casa o mientras estás en movimiento, sin depender de un cable. Consultá por su estado, compatibilidad y coordinación de entrega.','https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1000&q=80'],
 ['Cámara instantánea',5400,'Montevideo','tecnologia','https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=80',undefined,'Cámara instantánea con 10 fotos incluidas y funcionamiento confirmado. Permite capturar momentos y obtener fotografías impresas al instante. Consultá por el tipo de película compatible y coordiná la entrega.',''],
 ['Campera de cuero',3900,'Colonia','moda','https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1000&q=80',undefined,'Campera de cuero talle M, forrada y sin detalles. Una prenda versátil para completar distintos conjuntos y usar en días frescos. Consultá por las medidas, el calce y cómo coordinar la entrega.','https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1000&q=80'],
 ['Lámpara de pie',1450,'Paysandú','hogar','https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',undefined,'Lámpara de pie con pantalla de tela y luz cálida regulable. Puede sumar iluminación ambiental a un living, dormitorio o espacio de lectura. Consultá por las medidas y coordiná la entrega.','']
];
function demoProduct(p){
  const extras = (p[7]||'').split('|').filter(Boolean);
  return { id:'demo-'+p[0].toLowerCase().replace(/[^a-z0-9]+/g,'-'), name:p[0], price:p[1], location:p[2], category:p[3],
    imageUrl:p[4], images:[p[4],...extras], description:p[6]||'', condition:(p[5]!==undefined && p[5]<=2)?'nuevo':'usado',
    vendorId:'demo', vendorName:'Ejemplo', isExample:true };
}
function pintarDemo(cat='all', texto=''){
  const g=document.getElementById('productsGrid'); if(!g) return;
  let l=DEMO.filter(p=>(cat==='all'||p[3]===cat)&&p[0].toLowerCase().includes(texto));
  const mn=parseFloat(document.getElementById('priceMin')?.value), mx=parseFloat(document.getElementById('priceMax')?.value);
  if(!isNaN(mn)) l=l.filter(p=>p[1]>=mn);
  if(!isNaN(mx)) l=l.filter(p=>p[1]<=mx);
  const ord=window.__demoSort;
  if(ord==='asc') l=[...l].sort((a,b)=>a[1]-b[1]);
  else if(ord==='desc') l=[...l].sort((a,b)=>b[1]-a[1]);
  else if(ord==='name') l=[...l].sort((a,b)=>a[0].localeCompare(b[0]));
  g.style.display=l.length?'grid':'none';
  g.innerHTML=l.map((p,i)=>{ const dp=demoProduct(p); const extraCount=dp.images.length-1;
    return `<div class="product-card" onclick="openProductView(window.__demoList[${i}])" style="cursor:pointer"><div class="demo-img"><img src="${p[4]}" alt="${p[0]}" loading="lazy"><span class="demo-badge">Ejemplo</span>${(p[5]!==undefined && p[5]<=2)?'<span class="demo-badge demo-badge-new">Nuevo</span>':''}${extraCount?`<span class="demo-badge" style="top:auto;bottom:8px;left:8px;"><i class="fas fa-camera"></i> ${dp.images.length}</span>`:''}</div><div class="demo-info"><h3>${p[0]}</h3><b>$ ${p[1]}</b><p>${p[2]}</p><button class="btn btn-primary" onclick="event.stopPropagation(); addToCartWithAnimation(this, window.__demoList[${i}])"><i class="fas fa-cart-plus"></i> Agregar al carrito</button></div></div>`;}).join('');
  window.__demoList = l.map(demoProduct);
  const n=document.getElementById('noResultsMessage'), c=document.getElementById('resultsCount');
  if(n) n.style.display=l.length?'none':'flex';
  if(c) c.textContent=`${l.length} productos de ejemplo`;
}
let demoVisto=false;
window.loadProducts=async()=>{pintarDemo(); if(!demoVisto){demoVisto=true; if(typeof showRunnerOverlay==='function') showRunnerOverlay(); setTimeout(()=>{ if(typeof hideRunnerOverlay==='function') hideRunnerOverlay(); },7000);}};
window.applyFilters=async()=>pintarDemo(currentCategory,(currentSearchText||'').toLowerCase());
window.sortByPrice=function(order){ window.__demoSort=order; pintarDemo(currentCategory,(currentSearchText||'').toLowerCase()); };
window.applyPriceRange=function(){ pintarDemo(currentCategory,(currentSearchText||'').toLowerCase()); };
