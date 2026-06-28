// Header solidifica ao rolar
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, {passive:true});

// Menu mobile
const toggle = document.getElementById('navToggle');
toggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
document.querySelectorAll('#navLinks a, .nav-cta').forEach(a =>
  a.addEventListener('click', () => document.body.classList.remove('menu-open'))
);

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:.12, rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Formulário de contato -> WhatsApp
// TROCAR: número da Nívea no formato DDI+DDD+número (ex.: 5521987654321)
const WHATSAPP = '55XXXXXXXXXXX';
document.getElementById('formSend').addEventListener('click', () => {
  const nome  = document.getElementById('nome').value.trim();
  const tel   = document.getElementById('tel').value.trim();
  const email = document.getElementById('email').value.trim();
  const msg   = document.getElementById('msg').value.trim();

  if (!nome && !msg) {
    document.getElementById('nome').focus();
    return;
  }

  const texto =
`Olá, Nívea! Vim pelo seu site.

Nome: ${nome || '—'}
Telefone: ${tel || '—'}
E-mail: ${email || '—'}
Mensagem: ${msg || '—'}`;

  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
});
