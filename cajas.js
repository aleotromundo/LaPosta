// El muneco trae las cajas de a una y las apila en una torre en el medio de la pantalla.
(()=>{
const o=document.getElementById('runnerOverlay'); if(!o) return;
const r=o.querySelector('.runner-character');
const colores=['#b3161b','#1f5fbf','#e0a100','#2e7d32','#7b3fa0','#e8651a'];
const caja=c=>{const d=document.createElement('span');d.className='caja';d.style.background=c;return d;};
const pila=document.createElement('div'); pila.className='pila'; o.appendChild(pila);
const ALTO=6, PASO=32;
let n=0, activo=false, puesta=0;
const esperar=a=>a.finished;
async function viaje(){
  const color=colores[n++%colores.length];
  const enMano=caja(color); r.appendChild(enMano);
  const meta=Math.max(30, innerWidth/2-120);
  await esperar(r.animate([{transform:'translateX(-120px)'},{transform:`translateX(${meta}px)`}],{duration:1100,fill:'forwards'}));
  enMano.remove();
  if(puesta>=ALTO){ pila.replaceChildren(); puesta=0; }
  const nueva=caja(color);
  nueva.style.left='0px';
  nueva.style.top=((ALTO-1-puesta)*PASO)+'px';
  pila.appendChild(nueva); puesta++;
  await esperar(r.animate([{transform:`translateX(${meta}px) scaleX(-1)`},{transform:'translateX(-120px) scaleX(-1)'}],{duration:900,fill:'forwards'}));
}
async function ciclo(){
  if(activo) return; activo=true;
  while(o.classList.contains('active')) await viaje();
  activo=false; puesta=0; pila.replaceChildren();
}
new MutationObserver(ciclo).observe(o,{attributes:true,attributeFilter:['class']});
ciclo();
})();
