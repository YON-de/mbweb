(function(){
  const form = document.getElementById('po-form');
  const select = document.getElementById('menu');
  const checkout = document.getElementById('checkout');
  const waLink = document.getElementById('wa-link');

  // Prefill from query
  const params = new URLSearchParams(location.search);
  const preselect = params.get('menu');

  async function init(){
    const menu = await window.MB.loadMenu();
    window.MB_MENU = menu; // expose for later lookup
    menu.forEach(m=>{
      const opt = document.createElement('option');
      opt.value = m.name; opt.textContent = m.name;
      select.appendChild(opt);
    });
    if(preselect){ select.value = preselect; }
  }

  function error(id,msg){ const el = document.querySelector(`[data-err="${id}"]`); if(el) el.textContent = msg||''; }

  form?.addEventListener('submit', (e)=>{
    e.preventDefault();
    error('name',''); error('menu',''); error('origin',''); error('serlok',''); error('phone','');

    const name = document.getElementById('name').value.trim();
    const menu = document.getElementById('menu').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const origin = document.getElementById('origin').value.trim();
    const serlok = document.getElementById('serlok').value.trim();

    let ok=true;
    if(!name){ error('name','Nama wajib diisi'); ok=false; }
    if(!menu){ error('menu','Pilih menu dulu'); ok=false; }
    if(!phone){ error('phone','Nomor telepon wajib diisi'); ok=false; }
    if(!origin){ error('origin','Asal wajib diisi'); ok=false; }
    try{ if(!serlok || !new URL(serlok)) throw 0; }catch{ error('serlok','Link serlok tidak valid'); ok=false; }

    if(!ok) return;

    const text = `Halo MB Snack, saya mau pesan *${menu}*. Nama: ${name}. WhatsApp: ${phone}. Asal: ${origin}. Serlok: ${serlok}. Total: Rp ${Number(window.MB_MENU?.find(m=>m.name===menu)?.price||5000).toLocaleString('id-ID')}. Terima kasih!`;
    const url = 'https://wa.me/6285858646447?text=' + encodeURIComponent(text);
    waLink.href = url;
    checkout.classList.remove('hidden');
    checkout.scrollIntoView({behavior:'smooth', block:'center'});
    // Optional: log for testing
    console.log('WhatsApp URL:', url);
  });

  init();
})();