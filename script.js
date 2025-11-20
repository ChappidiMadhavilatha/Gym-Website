/* Basic interactivity: mobile nav toggle, billing toggle, contact form validation */
document.addEventListener('DOMContentLoaded', function(){
  // year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // mobile nav (toggle class for open state)
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('main-nav');
  if(navToggle && mainNav){
    navToggle.addEventListener('click', ()=>{
      mainNav.classList.toggle('open');
    });
  }

  // billing toggle
  const toggle = document.getElementById('toggleBilling');
  let monthly = true;
  function renderPrices(){
    document.querySelectorAll('.price').forEach(el=>{
      const m = el.getAttribute('data-month');
      const y = el.getAttribute('data-year');
      if(monthly){ el.innerHTML = `$${m}<span>/mo</span>` } else { el.innerHTML = `$${y}<span>/yr</span>` }
    });
    if(toggle) toggle.textContent = monthly ? 'Monthly' : 'Yearly';
  }
  if(toggle){
    toggle.addEventListener('click', ()=>{ monthly = !monthly; renderPrices(); });
  }
  renderPrices();

  // --- Realtime simulation (client-side only) ---
  const startBtn = document.getElementById('startSim');
  const stopBtn = document.getElementById('stopSim');
  const occEl = document.getElementById('occupancy');
  const feedEl = document.getElementById('classFeed');
  const trainersEl = document.getElementById('trainers');

  let simInterval = null;
  let occ = 12;
  const classes = ['Yoga (Beginner)', 'HIIT Blast', 'Spin Class', 'Core & Stability', 'Boxing Basics'];

  function pushFeed(text){
    const el = document.createElement('div');
    el.className = 'feed-item';
    el.textContent = `${new Date().toLocaleTimeString()} — ${text}`;
    if(feedEl){
      feedEl.prepend(el);
      while(feedEl.children.length>10) feedEl.removeChild(feedEl.lastChild);
    }
  }

  function randomTrainerFlip(){
    if(!trainersEl) return;
    const statuses = trainersEl.querySelectorAll('.status');
    statuses.forEach(s=>{
      // 20% chance to toggle status
      if(Math.random() < 0.2){
        s.classList.toggle('online');
        s.classList.toggle('offline');
      }
    });
  }

  function stepSim(){
    // occupancy fluctuates
    occ += Math.floor(Math.random()*5 - 2);
    if(occ < 0) occ = 0;
    if(occ > 120) occ = 120;
    if(occEl) occEl.textContent = occ;

    // occasionally announce a class
    if(Math.random() < 0.35){
      const c = classes[Math.floor(Math.random()*classes.length)];
      pushFeed(`Class started: ${c}`);
    } else if(Math.random() < 0.2){
      const c = classes[Math.floor(Math.random()*classes.length)];
      pushFeed(`Class ended: ${c}`);
    }

    // flip trainer availability sometimes
    if(Math.random() < 0.4) randomTrainerFlip();
  }

  function startSim(){
    if(simInterval) return;
    pushFeed('Simulation started');
    simInterval = setInterval(stepSim, 1800);
    startBtn.classList.add('primary');
  }
  function stopSim(){
    if(!simInterval) return;
    clearInterval(simInterval); simInterval = null;
    pushFeed('Simulation stopped');
    startBtn.classList.remove('primary');
  }

  if(startBtn) startBtn.addEventListener('click', startSim);
  if(stopBtn) stopBtn.addEventListener('click', stopSim);

  // contact form
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      if(!name || !email){
        formMsg.textContent = 'Please provide name and email.';
        return;
      }
      formMsg.textContent = 'Thanks — your request was received!';
      form.reset();
      setTimeout(()=>{ formMsg.textContent = ''; }, 4000);
    });
  }
});
