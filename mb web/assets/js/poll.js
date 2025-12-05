(function(){
  const listEl = document.getElementById('poll-list');
  const resultEl = document.getElementById('poll-result');
  const VOTE_KEY = 'mb_poll_voted';
  const COUNT_KEY = 'mb_poll_counts';
  const LAST_VOTE_KEY = 'mb_poll_last';

  function getCounts(){ return JSON.parse(localStorage.getItem(COUNT_KEY)||'{}'); }
  function setCounts(obj){ localStorage.setItem(COUNT_KEY, JSON.stringify(obj)); }

  function votedToday(){
    const today = new Date().toDateString();
    const last = localStorage.getItem(LAST_VOTE_KEY);
    return last === today;
  }
  function setVotedToday(){
    localStorage.setItem(LAST_VOTE_KEY, new Date().toDateString());
  }

  function renderResults(items){
    const counts = getCounts();
    const total = items.reduce((sum,i)=> sum + (counts[i.name]||0), 0) || 0;
    const rows = items.map(i=>{
      const c = counts[i.name]||0;
      const pct = total? Math.round(c*100/total):0;
      return `
        <div class="card" style="padding:10px">
          <div style="display:flex;align-items:center;gap:10px">
            <img src="${i.image||'assets/img/placeholder.svg'}" alt="${i.name}" style="width:48px;height:48px;border-radius:12px;object-fit:cover">
            <div style="flex:1">
              <div style="font-weight:900">${i.name}</div>
              <div class="muted">${c} vote • ${pct}%</div>
              <div style="height:8px;background:#f2f2f2;border-radius:999px;margin-top:6px;overflow:hidden">
                <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,var(--pink),var(--lav))"></div>
              </div>
            </div>
          </div>
        </div>`;
    }).join('');
    resultEl.innerHTML = `<h2 style="font-family:Fredoka">Hasil</h2>${rows}`;
  }

  async function init(){
    const items = await window.MB.loadMenu();
    if(items.length===0){ listEl.innerHTML = '<div class="notice">Belum ada menu untuk polling.</div>'; return; }

    const chosen = votedToday();
    listEl.innerHTML = items.map((m,idx)=>{
      const disabled = chosen ? 'disabled' : '';
      return `
        <article class="card">
          <div class="thumb"><img src="${m.image||'assets/img/placeholder.svg'}" alt="${m.name}"></div>
          <div class="body">
            <div class="title">${m.name}</div>
          </div>
          <div class="actions">
            <button class="btn primary" data-vote="${m.name}" ${disabled}>${chosen? 'Sudah vote' : 'Vote'}</button>
          </div>
        </article>`;
    }).join('');

    listEl.querySelectorAll('[data-vote]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        if(votedToday()) return;
        const id = btn.getAttribute('data-vote');
        const counts = getCounts();
        counts[id] = (counts[id]||0)+1; setCounts(counts); setVotedToday();
        init();
      })
    })

    renderResults(items);
  }

  init();
})();
