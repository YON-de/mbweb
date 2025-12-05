(function(){
  const YEAR_EL = document.getElementById('year');
  if(YEAR_EL) YEAR_EL.textContent = new Date().getFullYear();

  // Load menu: seed from data/menu.json + overlay from localStorage additions
  async function loadMenu(){
    let seed=[];
    try{ const res = await fetch('data/menu.json'); if(res.ok) seed = await res.json(); }catch(e){}
    const added = JSON.parse(localStorage.getItem('mb_menu_additions')||'[]');
    const all = [...seed, ...added];
    return all;
  }

  async function renderHome(){
    const list = document.getElementById('menu-list');
    if(!list) return;
    const menu = await loadMenu();
    const daily = JSON.parse(localStorage.getItem('mb_menu_daily')||'{}');
    const today = menu.filter(m => daily[m.name] !== false);
    if(today.length===0){
      list.innerHTML = '<div class="notice">Belum ada menu hari ini. Cek lagi nanti ya!</div>';
      return;
    }
    list.innerHTML = today.map((m,i)=>{
      const img = m.image || 'assets/img/placeholder.svg';
      const price = m.price ? `Rp ${Number(m.price).toLocaleString('id-ID')}` : 'Rp 5.000';
      return `
        <article class="card fade-in">
          <div class="thumb"><img src="${img}" alt="${m.name}"></div>
          <div class="body">
            <h3 class="title">${m.name}</h3>
            <p class="desc">${m.description||''}</p>
            <div class="price">${price}</div>
          </div>
          <div class="actions">
            <a class="btn secondary" href="preorder.html?menu=${encodeURIComponent(m.name)}">Pre-Order</a>
          </div>
        </article>`;
    }).join('');
  }

  // expose for other pages
  window.MB = { loadMenu };

  renderHome();
})();
