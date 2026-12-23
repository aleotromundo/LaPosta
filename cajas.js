// El muneco trae las cajas de a una y las apila formando las letras LP.
(()=>{
const o=document.getElementById('runnerOverlay'); if(!o) return;
const r=o.querySelector('.runner-character');
const colores=['#b3161b','#1f5fbf','#e0a100','#2e7d32','#7b3fa0','#e8651a'];
const caja=c=>{const d=document.createElement('span');d.className='caja';d.style.background=c;return d;};
const pila=document.createElement('div'); pila.className='pila'; o.appendChild(pila);
// Mapa de las letras LP en una grilla de 9x4 (L = columnas 0-3, P = columnas 5-8, columna 4 vacia)
const L=[
'1000',
'1000',
'1000',
'1111'];
const P=[
'1110',
'1001',
'1110',
'1000'];
// Orden de armado: columna por columna, de abajo hacia arriba (una cajita sobre la otra)
const celdas=[];
for(let col=0;col<9;col++){
  for(let fila=3;fila>=0;fila--){
    const letra=col<4?L:P, c=col<4?col:col-5;
    if(col!==4 && letra[fila][c]==='1') celdas.push({col,fila});
  }
}
const PASO=32;
let n=0, activo=false, puesta=0;
const esperar=a=>a.finished;
async function viaje(){
  const color=colores[n++%colores.length];
  const enMano=caja(color); r.appendChild(enMano);
  const meta=Math.max(30, innerWidth/2-230);
  await esperar(r.animate([{transform:'translateX(-120px)'},{transform:`translateX(${meta}px)`}],{duration:420,fill:'forwards'}));
  enMano.remove();
  if(puesta>=celdas.length){ pila.replaceChildren(); puesta=0; }
  const {col,fila}=celdas[puesta++];
  const nueva=caja(color);
  nueva.style.left=(col*PASO)+'px';
  nueva.style.top=(fila*PASO)+'px';
  pila.appendChild(nueva);
  await esperar(r.animate([{transform:`translateX(${meta}px) scaleX(-1)`},{transform:'translateX(-120px) scaleX(-1)'}],{duration:320,fill:'forwards'}));
}
async function ciclo(){
  if(activo) return; activo=true;
  while(o.classList.contains('active')) await viaje();
  activo=false; puesta=0; pila.replaceChildren();
}
new MutationObserver(ciclo).observe(o,{attributes:true,attributeFilter:['class']});
ciclo();
})();
