// Theme persistence
(function(){
  const saved = localStorage.getItem('theme');
  const prefers = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.body.setAttribute('data-theme', saved || (prefers ? 'dark' : 'light'));
})();

function toggleTheme(){
  const next = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

// Mobile menu toggle
function toggleMenu(){ document.querySelector('.nav-links').classList.toggle('open'); }

// Active link highlight
(function(){ const path = location.pathname.split('/').pop() || 'index.html'; document.querySelectorAll('.nav-links a').forEach(a=>{ if(a.getAttribute('href')===path) a.classList.add('active'); }); })();

// Scroll to top visibility & function
const toTop = document.getElementById('to-top');
window.addEventListener('scroll', ()=>{ if(window.scrollY>250) toTop.classList.add('show'); else toTop.classList.remove('show'); });
function scrollToTop(){ window.scrollTo({top:0, behavior:'smooth'}); }

// IntersectionObserver for reveal animations
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('visible'); });
},{threshold:0.12});
document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.reveal').forEach(el=> io.observe(el));
});

// Gallery slideshow simple implementation
let slideIndex=0, slideTimer=null;
function startSlideshow(){
  const slides = document.querySelectorAll('.slideshow img');
  if(!slides.length) return;
  slides.forEach((s,i)=> s.style.opacity = i===0 ? '1' : '0');
  slideIndex = 0;
  slideTimer = setInterval(()=>{ showSlide(slideIndex+1); }, 3500);
}
function showSlide(n){
  const slides = document.querySelectorAll('.slideshow img');
  if(!slides.length) return;
  slideIndex = (n + slides.length) % slides.length;
  slides.forEach((s,i)=> s.style.opacity = i===slideIndex ? '1' : '0');
}
function prevSlide(){ showSlide(slideIndex-1); clearInterval(slideTimer); slideTimer=setInterval(()=>showSlide(slideIndex+1),3500); }
function nextSlide(){ showSlide(slideIndex+1); clearInterval(slideTimer); slideTimer=setInterval(()=>showSlide(slideIndex+1),3500); }
document.addEventListener('DOMContentLoaded', startSlideshow);

// Contact form validation
function validateContact(e){
  e.preventDefault();
  const form = e.target;
  const name = form.name.value.trim(); const email = form.email.value.trim(); const message = form.message.value.trim();
  if(name.length<3){ alert('Please enter your full name.'); return; }
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ alert('Please enter a valid email address.'); return; }
  if(message.length<10){ alert('Message should be at least 10 characters.'); return; }
  alert('Thank you — your message has been received (demo).');
  form.reset();
}

// Login UI (demo)
function submitLogin(e){
  e.preventDefault();
  const u = e.target.username.value.trim(); const p = e.target.password.value.trim();
  if(!u||!p){ alert('Enter username & password'); return; }
  alert('Login successful (UI only). Connect to backend for production.');
}

// Print timetable
function printTimetable(){ window.print(); }
