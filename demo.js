// Productos de ejemplo. Para volver a la base de datos, borrar este script en index.html.
const DEMO = [
 ['Ropero de dos puertas',3500,'La Unión','hogar'],
 ['Amplificador de guitarra 15 W',4200,'Cordón','tecnologia'],
 ['Heladera usada',6000,'Cerro','hogar'],
 ['Campera de cuero',2500,'Parque Rodó','moda'],
 ['Bicicleta rodado 26',3800,'Malvín','juguetes'],
 ['Pan casero',150,'Goes','alimentos']
];
function pintarDemo(cat='all', texto=''){
  const g=document.getElementById('productsGrid'); if(!g) return;
  const l=DEMO.filter(p=>(cat==='all'||p[3]===cat)&&p[0].toLowerCase().includes(texto));
  g.style.display=l.length?'grid':'none';
  g.innerHTML=l.map(p=>`<div class="product-card"><div class="demo-img">Ejemplo</div><div class="demo-info"><h3>${p[0]}</h3><b>$ ${p[1]}</b><p>${p[2]}</p><button class="btn btn-primary" onclick="showToast('Es un producto de ejemplo, todavía no se puede contactar')">Contactar por WhatsApp</button></div></div>`).join('');
  const n=document.getElementById('noResultsMessage'), c=document.getElementById('resultsCount');
  if(n) n.style.display=l.length?'none':'flex';
  if(c) c.textContent=`${l.length} productos de ejemplo`;
}
let demoVisto=false;
window.loadProducts=async()=>{pintarDemo(); if(!demoVisto){demoVisto=true; showRunnerOverlay(); setTimeout(hideRunnerOverlay,7000);}};
window.applyFilters=async()=>pintarDemo(currentCategory,(currentSearchText||'').toLowerCase());
