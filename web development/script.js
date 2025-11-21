// Login Validation
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorMsg = document.getElementById('errorMsg');

    if (username === '' || password === '') {
      errorMsg.textContent = 'All fields are required.';
      return;
    }
    if (username.length < 4) {
      errorMsg.textContent = 'Username must be at least 4 characters.';
      return;
    }
    if (password.length < 6) {
      errorMsg.textContent = 'Password must be at least 6 characters.';
      return;
    }

    // Simulate login success
    errorMsg.textContent = 'Login successful!';
    errorMsg.style.color = '#4ade80';
      errorMsg.style.fontSize = '1.3em';
      errorMsg.style.fontWeight = 'bold';
      errorMsg.style.display = 'block';
    loginForm.style.display = 'none';
    
    // Redirect after 2 seconds
    setTimeout(() => {
      window.location.href = 'home.html';
    }, 2000);
  });
}

// Logout Confirmation
const logoutLink = document.getElementById('logoutLink');
if (logoutLink) {
  logoutLink.addEventListener('click', function(e) {
    e.preventDefault();
    if (confirm('Are you sure you want to log out?')) {
      window.location.href = 'index.html';
    }
  });
}

// Slideshow (simple auto-advance + manual controls)
let slideIndex = 1;
function showSlides(n) {
  const slides = document.getElementsByClassName('slides');
  const dots = document.getElementsByClassName('dot');
  if (!slides || slides.length === 0) return;
  if (n > slides.length) slideIndex = 1;
  if (n < 1) slideIndex = slides.length;
  for (let i = 0; i < slides.length; i++) slides[i].style.display = 'none';
  for (let i = 0; i < dots.length; i++) dots[i].className = dots[i].className.replace(' active', '');
  slides[slideIndex - 1].style.display = 'block';
  if (dots[slideIndex - 1]) dots[slideIndex - 1].className += ' active';
}

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

// initialize and auto-advance
document.addEventListener('DOMContentLoaded', function() {
  showSlides(slideIndex);
  setInterval(() => { plusSlides(1); }, 3500);
  // Top-left time display (weekday, day month year — The time is HH:MM:SS)
  function updateTopTime() {
    const top = document.getElementById('topTime');
    const now = new Date();
    const dateOpts = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    const dateStr = now.toLocaleDateString(undefined, dateOpts);
    const timeStr = now.toLocaleTimeString(undefined, { hour12: false });
    const text = `${dateStr} — The time is ${timeStr}`;
    if (top) top.textContent = text;
  }

  // initialize and update every second
  updateTopTime();
  setInterval(updateTopTime, 1000);
});

// Accordion behaviour for semester sections
(function(){
  const buttons = Array.from(document.querySelectorAll('.acc-btn'));
  buttons.forEach((btn, idx)=>{
    const panel = btn.nextElementSibling;
    btn.addEventListener('click', ()=>{
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.classList.toggle('open', !expanded);
      if(!expanded) {
        // set max-height for transition
        panel.style.maxHeight = panel.scrollHeight + 'px';
      } else {
        panel.style.maxHeight = null;
      }
    });
  });
})();

// Rugby gallery lightbox
(function(){
  const gallery = document.getElementById('rugbyGallery');
  const thumbs = gallery ? Array.from(gallery.querySelectorAll('img.thumb')) : [];
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  const lightboxImg = document.getElementById('lightboxImg');
  const closeBtn = lightbox.querySelector('.close');
  const prevBtn = lightbox.querySelector('.prev');
  const nextBtn = lightbox.querySelector('.next');
  let current = -1;
  let inGallery = false;

  function openAt(idx){
    if (!thumbs || thumbs.length === 0) return;
    inGallery = true;
    current = idx;
    const full = thumbs[current].dataset.full || thumbs[current].src;
    lightboxImg.src = full;
    // show nav when in gallery
    prevBtn.style.display = '';
    nextBtn.style.display = '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
  }
  function openWithSrc(src){
    inGallery = false;
    current = -1;
    lightboxImg.src = src;
    // hide nav when opening a single image
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden','false');
  }
  function close(){
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden','true');
    lightboxImg.src = '';
    // reset nav visibility
    prevBtn.style.display = '';
    nextBtn.style.display = '';
  }
  function prev(){ if (!inGallery || thumbs.length === 0) return; current = (current - 1 + thumbs.length) % thumbs.length; openAt(current); }
  function next(){ if (!inGallery || thumbs.length === 0) return; current = (current + 1) % thumbs.length; openAt(current); }

  thumbs.forEach((t, i)=> t.addEventListener('click', ()=> openAt(i)));
  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  lightbox.addEventListener('click', function(e){ if (e.target === lightbox) close(); });
  document.addEventListener('keydown', function(e){ if (!lightbox.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next(); });

  // make the swimming photo (if present) open the same lightbox to fill the screen
  const swim = document.querySelector('.small-photo');
  if (swim) {
    swim.style.cursor = 'pointer';
    swim.addEventListener('click', function(){
      openWithSrc(swim.src);
    });
  }
})();