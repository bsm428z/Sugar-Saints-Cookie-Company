// Full-width falling snowflakes
(function createSnowflakes() {
  const symbols = ['❄', '❅', '❆', '✻', '✼'];
  const count = 55;

  for (let i = 0; i < count; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const left = Math.random() * 100;
    const size = 0.7 + Math.random() * 1.4;
    const duration = 8 + Math.random() * 14;
    const delay = Math.random() * 12;
    const drift = (Math.random() * 120 - 60) + 'px';
    const opacity = 0.55 + Math.random() * 0.45;

    flake.style.left = left + 'vw';
    flake.style.fontSize = size + 'rem';
    flake.style.animationDuration = duration + 's';
    flake.style.animationDelay = delay + 's';
    flake.style.setProperty('--drift', drift);
    flake.style.opacity = opacity;

    document.body.appendChild(flake);
  }
})();

// Slideshow
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.querySelector('.slideshow-dots');

slides.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.className = 'dot';
  dot.addEventListener('click', () => currentSlide(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function showSlides() {
  slides.forEach(slide => slide.style.display = 'none');
  dots.forEach(dot => dot.classList.remove('active'));

  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;

  slides[slideIndex - 1].style.display = 'block';
  dots[slideIndex - 1].classList.add('active');
}

function currentSlide(n) {
  slideIndex = n;
  showSlides();
}

setInterval(showSlides, 4500);
showSlides();

// Lightbox
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const src = item.getAttribute('data-src');
    lightboxImg.src = src;
    lightbox.classList.add('active');
  });
});

closeBtn.addEventListener('click', () => {
  lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove('active');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) {
    lightbox.classList.remove('active');
  }
});
