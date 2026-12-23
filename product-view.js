// Vista de producto estilo Mercado Libre: pantalla oscura, foto grande,
// galeria de miniaturas si hay varias fotos, descripcion, precio y acciones.
(function(){
  let current = null;      // producto normalizado para la vista
  let photos = [];         // lista de URLs (1 o varias)
  let idx = 0;             // foto activa
  let lastFocus = null;
  let sellerPhone = '';

  const $ = id => document.getElementById(id);
  const fmt = n => '$' + Number(n||0).toLocaleString('es-UY', {minimumFractionDigits:2, maximumFractionDigits:2});

  function collectPhotos(p){
    const out = [];
    const push = v => { if (v && !out.includes(v)) out.push(v); };
    if (Array.isArray(p.images)) p.images.forEach(push);
    if (typeof p.images === 'string') { try { const a = JSON.parse(p.images); if (Array.isArray(a)) a.forEach(push); } catch(e){} }
    if (Array.isArray(p.image_urls)) p.image_urls.forEach(push);
    if (Array.isArray(p.photos)) p.photos.forEach(push);
    push(p.imageUrl); push(p.imageBase64); push(p.image_url); push(p.image_base64); push(p.img); push(p.photo);
    return out.length ? out : ['https://placehold.co/900x700/e2e8f0/a0aec0?text=Sin+imagen'];
  }

  function priceHtml(p){
    const offer = (p.offerPrice ?? p.offer_price);
    if (offer != null && !isNaN(Number(offer)) && Number(offer) > 0 && Number(offer) < Number(p.price)) {
      return `<span class="price-old">${fmt(p.price)}</span> ${fmt(offer)}`;
    }
    return fmt(p.price);
  }

  function renderThumbs(){
    const box = $('pvThumbs'); if (!box) return;
    box.innerHTML = photos.map((src,i)=>
      `<button type="button" class="pv-thumb${i===idx?' active':''}" onclick="pvGo(${i})" onmouseenter="pvGo(${i})" aria-label="Foto ${i+1}"><img src="${src}" alt="Foto ${i+1} de ${current?current.name||'producto':''}" loading="lazy"></button>`
    ).join('');
    box.style.display = photos.length > 1 ? 'flex' : 'none';
    const c = $('pvCounter');
    if (c) c.textContent = photos.length > 1 ? `${idx+1} / ${photos.length}` : '';
    const prev = document.querySelector('.pv-prev'), next = document.querySelector('.pv-next');
    const show = photos.length > 1;
    if (prev) prev.style.display = show ? '' : 'none';
    if (next) next.style.display = show ? '' : 'none';
  }

  function renderMain(){
    const img = $('pvMainImg'); if (!img) return;
    img.src = photos[idx]; img.alt = current ? (current.name||'Producto') : 'Producto';
    renderThumbs();
  }

  function makeRelatedCard(product){
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'pv-related-card';
    card.addEventListener('click', () => window.openProductView(product));
    const img = document.createElement('img');
    img.src = product.imageUrl || product.imageBase64 || (Array.isArray(product.images) ? product.images[0] : '') || 'https://placehold.co/240x180/e2e8f0/a0aec0?text=Producto';
    img.alt = product.name || 'Producto del vendedor';
    img.loading = 'lazy';
    const name = document.createElement('span'); name.className = 'pv-related-name'; name.textContent = product.name || 'Producto';
    const price = document.createElement('b'); price.className = 'pv-related-price'; price.textContent = fmt(product.offerPrice || product.price);
    card.append(img, name, price);
    return card;
  }

  async function loadSellerProducts(product){
    const section = $('pvSellerSection'), grid = $('pvSellerProducts');
    const pageBtn = $('pvSellerPageBtn');
    if (!section || !grid || !pageBtn) return;
    const realSeller = product.vendorId && product.vendorId !== 'demo' && !product.isExample;
    const related = [];
    if (realSeller && typeof getSupabase === 'function') {
      try {
        const { data, error } = await getSupabase().from('products').select('*').eq('vendor_id', product.vendorId).eq('published', true).neq('id', product.id).limit(4);
        if (!error && Array.isArray(data) && typeof normalizeProductRow === 'function') related.push(...data.map(normalizeProductRow).filter(Boolean));
      } catch (e) { console.warn('No se pudieron cargar otros productos del vendedor.', e); }
    } else {
      (window.__demoList || []).filter(p => p.vendorId === (product.vendorId || 'demo') && p.id !== product.id).slice(0,4).forEach(p => related.push(p));
    }
    grid.replaceChildren(...related.map(makeRelatedCard));
    const hasSeller = !!(product.vendorId && product.vendorId !== 'demo' && !product.isExample);
    const hasDemoListings = !hasSeller && related.length > 0;
    section.style.display = related.length || hasSeller ? '' : 'none';
    const title = $('pvSellerProductsTitle');
    if (title) title.textContent = related.length ? `Más productos de ${product.vendorName || 'este vendedor'}` : 'Más productos del vendedor';
    pageBtn.style.display = hasSeller || hasDemoListings ? '' : 'none';
    pageBtn.onclick = () => {
      window.closeProductView();
      if (hasSeller && typeof window.showVendorPage === 'function') window.showVendorPage(product.vendorId, product.vendorName);
      else openDemoSellerPage(product.vendorName || 'Ejemplo');
    };
  }

  function openDemoSellerPage(name){
    if (typeof window.showSection === 'function') window.showSection('vendor-page');
    const title = $('vendorPageTitle'), desc = $('vendorDescription'), grid = $('vendorProductsGrid');
    if (title) title.textContent = name;
    if (desc) desc.textContent = 'Vendedor de ejemplo. Estos productos sirven para probar el catálogo; todavía no hay una cuenta real asociada.';
    const logo = $('vendorLogo'), placeholder = $('vendorLogoPlaceholder'), reviews = $('vendorReviews');
    if (logo) logo.style.display = 'none';
    if (placeholder) placeholder.style.display = 'inline-block';
    if (reviews) reviews.innerHTML = '';
    if (grid) {
      const demos = (window.__demoList || []).filter(p => p.vendorId === 'demo');
      grid.replaceChildren(...demos.map(makeRelatedCard));
    }
    if (typeof window.scrollTo === 'function') window.scrollTo({top:0, behavior:'smooth'});
  }

  window.pvGo = function(i){ idx = Math.max(0, Math.min(photos.length-1, i)); renderMain(); };
  window.pvStep = function(d){ if (photos.length<2) return; idx = (idx + d + photos.length) % photos.length; renderMain(); };
  window.pvAddToCart = function(btn){
    if (!current) return;
    const qty = Math.max(1, parseInt(($('pvQty')||{}).value || '1', 10) || 1);
    if (typeof window.addToCartWithAnimation === 'function') {
      const effectivePrice = current.offerPrice ?? current.offer_price ?? current.price;
      const item = {...current, price: effectivePrice, quantity: qty};
      // addToCartWithAnimation suma de a 1: replicamos la cantidad pedida
      for (let k=0;k<qty;k++) window.addToCartWithAnimation(btn, item);
    } else {
      showToast('El carrito todavía está cargando, probá de nuevo en un segundo.', 'error');
    }
  };

  window.openProductView = async function(product){
    if (!product) return;
    current = product;
    photos = collectPhotos(product);
    idx = 0;
    lastFocus = document.activeElement;

    $('pvName').textContent = product.name || 'Producto sin nombre';
    $('pvPrice').innerHTML = priceHtml(product);
    const cond = product.condition === 'usado' ? 'Usado' : product.condition === 'reacondicionado' ? 'Reacondicionado' : 'Nuevo';
    $('pvCondition').textContent = cond;
    const metaBits = [];
    if (product.vendorName) metaBits.push(product.vendorName);
    if (product.location) metaBits.push(product.location);
    if (product.category) metaBits.push(product.category);
    $('pvMeta').textContent = metaBits.join(' · ');
    $('pvDescription').textContent = product.description || 'Sin descripción.';
    const vn = $('pvVendorName'); if (vn) vn.textContent = product.vendorName || 'el vendedor';
    const crumb = $('pvCrumb'); if (crumb) crumb.textContent = [product.category, product.location].filter(Boolean).join(' › ');
    const qtySel = $('pvQty'); if (qtySel) qtySel.value = '1';
    const badge = $('pvExampleBadge');
    if (badge) badge.style.display = product.isExample ? '' : 'none';

    sellerPhone = '';
    loadSellerProducts(product);

    const whats = $('pvWhatsBtn');
    if (whats) {
      if (product.isExample || !product.vendorId || product.vendorId === 'demo') {
        whats.href = '#';
        whats.onclick = e => { e.preventDefault(); showToast('Es un producto de ejemplo, todavía no hay vendedor para contactar.', 'info'); };
      } else {
        whats.onclick = null;
        whats.href = '#';
        whats.innerHTML = '<i class="fab fa-whatsapp"></i> Contactar por WhatsApp';
        try {
          if (typeof getSupabase === 'function') {
            const { data: vendor } = await getSupabase().from('merchants').select('phone,business').eq('id', product.vendorId).single();
            if (vendor && vendor.phone) {
              const phone = String(vendor.phone).replace(/\D/g,'');
              sellerPhone = phone;
              const msg = `Hola, vi "${product.name}" en La Posta (${priceHtml(product).replace(/<[^>]+>/g,'')}). ¿Sigue disponible?`;
              whats.href = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
            } else {
              whats.onclick = e => { e.preventDefault(); showToast('Este vendedor no tiene WhatsApp registrado.', 'error'); };
            }
          }
        } catch(e) { /* queda deshabilitado con aviso al click */ }
      }
    }

    const questionForm = $('pvQuestionForm');
    if (questionForm) questionForm.onsubmit = e => {
      e.preventDefault();
      const input = $('pvQuestionInput'), question = (input && input.value || '').trim();
      if (!question) return;
      if (product.isExample || !sellerPhone) {
        if (typeof showToast === 'function') showToast('Este ejemplo no tiene un vendedor real para responder. Cuando publiques un producto, vas a poder preguntarle por WhatsApp.', 'info');
        return;
      }
      const message = `Hola, tengo una pregunta sobre "${product.name}": ${question}`;
      window.open(`https://wa.me/${sellerPhone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      input.value = '';
      if (typeof showToast === 'function') showToast('Se abrió WhatsApp con tu consulta lista para enviar.', 'success');
    };

    const view = $('productView');
    view.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    renderMain();
    const close = view.querySelector('.pv-close'); if (close) close.focus();
  };

  window.closeProductView = function(){
    const view = $('productView'); if (!view) return;
    view.style.display = 'none';
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  // Cerrar con Escape y con clic en el fondo oscuro (no en la tarjeta)
  document.addEventListener('keydown', e => {
    const view = $('productView');
    if (!view || view.style.display === 'none') return;
    if (e.key === 'Escape') closeProductView();
    if (e.key === 'ArrowRight') pvStep(1);
    if (e.key === 'ArrowLeft') pvStep(-1);
  });
  document.addEventListener('click', e => {
    const view = $('productView');
    if (view && e.target === view) closeProductView();
  });

  // Swipe en movil para cambiar de foto
  let touchX = null;
  document.addEventListener('touchstart', e => {
    const view = $('productView');
    if (view && view.style.display !== 'none' && e.target.closest('.pv-main')) touchX = e.touches[0].clientX;
  }, {passive:true});
  document.addEventListener('touchend', e => {
    if (touchX == null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) pvStep(dx < 0 ? 1 : -1);
    touchX = null;
  }, {passive:true});
})();
