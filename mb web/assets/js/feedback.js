(function(){
  const form = document.getElementById('feedback-form');
  const sent = document.getElementById('sent');

  function error(id,msg){ const el = document.querySelector(`[data-err="${id}"]`); if(el) el.textContent = msg||''; }

  form?.addEventListener('submit', (e)=>{
    e.preventDefault();
    error('name',''); error('email',''); error('message','');

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    let ok=true;
    if(!name){ error('name','Nama wajib diisi'); ok=false; }
    if(email && !/^[^\s@]+@[^\s@]+\.[^\s]+$/.test(email)){ error('email','Email tidak valid'); ok=false; }
    if(!message){ error('message','Pesan wajib diisi'); ok=false; }

    if(!ok) return;

    const subject = encodeURIComponent(`Saran dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email || '-'}\n\n${message}`);
    const mailto = `mailto:tugaskhusus234@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailto;

    sent.classList.remove('hidden');
    sent.classList.add('bounce');
    setTimeout(()=>sent.classList.add('hidden'), 4000);
    form.reset();
  });
})();
