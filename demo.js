// Productos de ejemplo. Para volver a la base de datos, borrar este script en index.html.
const DEMO = [
 ['Sofá de 3 cuerpos',18500,'Montevideo','hogar','https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',0],
 ['Bicicleta rodado 26',6800,'Canelones','juguetes','https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80'],
 ['Heladera exhibidora vertical',21000,'Montevideo','hogar','https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?auto=format&fit=crop&w=800&q=80'],
 ['Smart TV 43 pulgadas',15900,'Maldonado','tecnologia','https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=800&q=80',1],
 ['Zapatillas running N° 42',2490,'Montevideo','moda','https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'],
 ['Pan casero por kilo',150,'Montevideo','alimentos','https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80'],
 ['Auriculares Bluetooth',1290,'Salto','tecnologia','https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',2],
 ['Cámara instantánea',5400,'Montevideo','tecnologia','https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80'],
 ['Campera de cuero',3900,'Colonia','moda','https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80'],
 ['Lámpara de pie',1450,'Paysandú','hogar','https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80']
];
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
  g.innerHTML=l.map(p=>`<div class="product-card"><div class="demo-img"><img src="${p[4]}" alt="${p[0]}" loading="lazy"><span class="demo-badge">Ejemplo</span>${(p[5]!==undefined && p[5]<=2)?'<span class="demo-badge demo-badge-new">Nuevo</span>':''}</div><div class="demo-info"><h3>${p[0]}</h3><b>$ ${p[1]}</b><p>${p[2]}</p><button class="btn btn-primary" onclick="showToast('Es un producto de ejemplo, todavía no se puede contactar')">Contactar por WhatsApp</button></div></div>`).join('');
  const n=document.getElementById('noResultsMessage'), c=document.getElementById('resultsCount');
  if(n) n.style.display=l.length?'none':'flex';
  if(c) c.textContent=`${l.length} productos de ejemplo`;
}
let demoVisto=false;
window.loadProducts=async()=>{pintarDemo(); if(!demoVisto){demoVisto=true; showRunnerOverlay(); setTimeout(hideRunnerOverlay,7000);}};
window.applyFilters=async()=>pintarDemo(currentCategory,(currentSearchText||'').toLowerCase());
window.sortByPrice=function(order){ window.__demoSort=order; pintarDemo(currentCategory,(currentSearchText||'').toLowerCase()); };
window.applyPriceRange=function(){ pintarDemo(currentCategory,(currentSearchText||'').toLowerCase()); };
