document.getElementById('year').textContent = new Date().getFullYear();

window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-M9YX4KK2PC');

const navButtons = document.querySelectorAll('.nav-links button');
const pages = document.querySelectorAll('.page');
const navLinks = document.getElementById('navLinks');
const navToggle = document.getElementById('navToggle');

navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.page;
    pages.forEach(p => p.classList.toggle('active', p.id === 'page-' + target));
    navButtons.forEach(b => b.classList.toggle('active', b === btn));
    navLinks.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Track tab switch as a page view in Google Analytics
    if (typeof gtag === 'function') {
      gtag('event', 'page_view', {
        page_title: btn.textContent.trim(),
        page_path: '/' + target
      });
    }
  });
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Track clicks on any "Call Now" / tel: links
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
  link.addEventListener('click', () => {
    if (typeof gtag === 'function') {
      gtag('event', 'phone_call_click', {
        phone_number: '402-875-2280'
      });
    }
  });
});