// init AOS (scroll animation)
AOS.init({ duration: 700, offset: 100 });

// mobile menu functions
function toggleMobile(){
  const m = document.getElementById('mobileMenu');
  if(!m) return;
  m.style.display = (m.style.display === 'block') ? 'none' : 'block';
}
function hideMobile(){ document.getElementById('mobileMenu').style.display = 'none'; }

// scroll to id helper
function scrollToId(id){
  const el = document.getElementById(id);
  if(!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// form handler (demo only)
function handleForm(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const msgBox = document.getElementById('formMsg');

  if(!name || !email){
    msgBox.style.color = 'crimson';
    msgBox.textContent = 'Mohon isi nama dan email.';
    return;
  }

  // demo feedback
  msgBox.style.color = 'green';
  msgBox.textContent = `Terima kasih ${name}! Pendaftaranmu telah terkirim (demo).`;

  // reset after 2.5s
  setTimeout(()=> {
    document.getElementById('joinForm').reset();
    msgBox.textContent = '';
  }, 2500);
}

// set copyright year
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
});