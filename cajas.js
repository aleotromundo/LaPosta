// El muñeco entra con una caja, la deja en la pila y vuelve sin nada.
(()=>{
const o=document.getElementById('runnerOverlay'); if(!o) return;
const r=o.querySelector('.runner-character');
const colores=['#b3161b','#1f5fbf','#e0a100','#2e7d32','#7b3fa0','#e8651a'];
const caja=c=>{const d=document.createElement('span');d.className='caja';d.style.background=c;return d;};
const pila=document.createElement('div'); pila.className='pila'; o.appendChild(pila);
let n=0, activo=false;
const esperar=a=>a.finished;
async function viaje(){
  const enMano=caja(colores[n++%colores.length]); r.appendChild(enMano);
  const meta=innerWidth/2-70;
  await esperar(r.animate([{transform:'translateX(-120px)'},{transform:`translateX(${meta}px)`}],{duration:1100,fill:'forwards'}));
  enMano.remove();
  if(pila.children.length>=6) pila.replaceChildren();
  pila.appendChild(caja(enMano.style.background));
  await esperar(r.animate([{transform:`translateX(${meta}px) scaleX(-1)`},{transform:'translateX(-120px) scaleX(-1)'}],{duration:900,fill:'forwards'}));
}
async function ciclo(){
  if(activo) return; activo=true;
  while(o.classList.contains('active')) await viaje();
  activo=false; pila.replaceChildren();
}
new MutationObserver(ciclo).observe(o,{attributes:true,attributeFilter:['class']});
ciclo();
})();
