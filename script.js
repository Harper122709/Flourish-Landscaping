// Shrinking navbar on scroll
(function () {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const onScroll = () => {
    if (window.scrollY > 60) nav.classList.add('shrink');
    else nav.classList.remove('shrink');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Highlight active nav link based on current page
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });
})();

// Modal for gallery / service images
function openModal(src) {
  const modal = document.getElementById('modal');
  const img = document.getElementById('modal-img');
  if (!modal || !img) return;
  img.src = src;
  modal.style.display = 'block';
}
function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) modal.style.display = 'none';
}
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// Contact form submission (front-end only demo)
function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('[name="name"]').value.trim();
  const status = document.getElementById('form-status');
  if (status) {
    status.textContent = `Thanks ${name || 'for reaching out'}! We've received your request and will respond with a quote within 1 business day.`;
    status.style.color = '#1b4d2e';
  }
  form.reset();
  const preview = document.getElementById('photo-preview');
  if (preview) preview.innerHTML = '';
}

// Photo preview on contact form
function handlePhotoChange(e) {
  const preview = document.getElementById('photo-preview');
  if (!preview) return;
  preview.innerHTML = '';
  const files = Array.from(e.target.files || []).slice(0, 6);
  files.forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = document.createElement('img');
      img.src = ev.target.result;
      img.style.cssText = 'width:90px;height:90px;object-fit:cover;border-radius:4px;margin:6px;border:2px solid #c9a227;';
      preview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}
