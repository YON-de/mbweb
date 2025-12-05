(function(){
  const ADMIN_PASS = 'mb2025';
  const authScreen = document.getElementById('auth-screen');
  const adminPanel = document.getElementById('admin-panel');
  const welcome = document.getElementById('welcome');
  const loginBtn = document.getElementById('login-btn');
  const passInput = document.getElementById('admin-pass');
  const form = document.getElementById('admin-form');
  const list = document.getElementById('admin-list');

  function error(id,msg){ const el = document.querySelector(`[data-err="${id}"]`); if(el) el.textContent = msg||''; }

  loginBtn?.addEventListener('click', ()=>{
    error('pass','');
    const val = passInput.value.trim();
    if(val === ADMIN_PASS){
      authScreen.classList.add('hidden');
      adminPanel.classList.remove('hidden');
      welcome.textContent = 'Selamat datang, Admin! 🎉';
      welcome.classList.remove('hidden');
      welcome.classList.add('bounce');
      setTimeout(()=>welcome.classList.add('hidden'), 2000);
      localStorage.setItem('mb_admin_logged', 'true');
      init();
    }else{
      error('pass','Kata sandi salah');
    }
  });

  passInput?.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter') loginBtn.click();
  });

  function getAdditions(){ return JSON.parse(localStorage.getItem('mb_menu_additions')||'[]'); }
  function setAdditions(arr){ localStorage.setItem('mb_menu_additions', JSON.stringify(arr)); }

  function getDaily(){ return JSON.parse(localStorage.getItem('mb_menu_daily')||'{}'); }
  function setDaily(obj){ localStorage.setItem('mb_menu_daily', JSON.stringify(obj)); }

  function render(){
    const items = getAdditions();
    const daily = getDaily();
    if(items.length===0){ list.innerHTML = '<div class="notice">Belum ada menu tambahan.</div>'; return; }
    list.innerHTML = items.map((m,idx)=>`
      <article class="card">
        <div class="thumb"><img src="${m.image||'assets/img/placeholder.svg'}" alt="${m.name}"></div>
        <div class="body">
          <h3 class="title">${m.name}</h3>
          <p class="desc">${m.description||''}</p>
          <div class="price">Rp ${Number(m.price||0).toLocaleString('id-ID')}</div>
        </div>
        <div class="actions">
          <label style="display:flex;align-items:center;gap:6px;cursor:pointer">
            <input type="checkbox" data-daily="${m.name}" ${daily[m.name]?'checked':''} />
            <span>Tampil Hari Ini</span>
          </label>
          <button class="btn secondary" data-del="${idx}">Hapus</button>
        </div>
      </article>
    `).join('');
    list.querySelectorAll('[data-daily]').forEach(cb=>{
      cb.addEventListener('change', ()=>{
        const obj = getDaily();
        obj[cb.dataset.daily] = cb.checked;
        setDaily(obj);
      });
    });
    list.querySelectorAll('[data-del]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const idx = +btn.getAttribute('data-del');
        const arr = getAdditions();
        const menuName = arr[idx].name;
        
        if(confirm(`Apakah Anda yakin ingin menghapus menu "${menuName}"?`)){
          arr.splice(idx,1); 
          setAdditions(arr); 
          render();
          alert(`Menu "${menuName}" berhasil dihapus!`);
        }
      })
    })
  }

  function readFile(file){
    return new Promise((resolve)=>{
      if(!file) return resolve(null);
      const reader = new FileReader();
      reader.onload = ()=> resolve(reader.result);
      reader.readAsDataURL(file);
    })
  }

  form?.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const mname = document.getElementById('mname').value.trim();
    const mdesc = document.getElementById('mdesc').value.trim();
    const mprice = Number(document.getElementById('mprice').value||0);
    const imgFile = document.getElementById('img').files[0];
    const imgData = await readFile(imgFile);

    document.querySelector('[data-err="mname"]').textContent='';
    document.querySelector('[data-err="mprice"]').textContent='';

    let ok=true;
    if(!mname){ document.querySelector('[data-err="mname"]').textContent='Nama wajib diisi'; ok=false; }
    if(!(mprice>=0)){ document.querySelector('[data-err="mprice"]').textContent='Harga tidak valid'; ok=false; }
    if(!ok) return;

    const arr = getAdditions();
    arr.push({name:mname, description:mdesc, price:mprice, image: imgData});
    setAdditions(arr);
    (e.target).reset();
    render();
    const dailyNotice = document.getElementById('daily-notice');
    dailyNotice.style.display = 'block';
    setTimeout(() => dailyNotice.style.display = 'none', 3000);
    alert('Menu tersimpan. Centang checkbox "Tampil Hari Ini" untuk muncul di Home.');
  });

  function init(){
    if(localStorage.getItem('mb_admin_logged') === 'true'){
      authScreen.classList.add('hidden');
      adminPanel.classList.remove('hidden');
    }
    render();
  }
})();
