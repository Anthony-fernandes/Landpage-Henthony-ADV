// ===== WhatsApp =====
// Os links já vêm prontos no HTML. Para trocar número ou mensagem, basta editar aqui
// (só dígitos, com DDI 55 + DDD) — o script atualiza todos os botões.
const WHATSAPP_NUMERO = '5583999310637';
const WHATSAPP_MENSAGEM = 'Olá, Dr. Henthony! Vim pelo seu site e gostaria de agendar uma consulta.';

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`;
document.querySelectorAll('a[href*="wa.me"]').forEach(a => { a.href = whatsappUrl; });

document.getElementById('year').textContent = new Date().getFullYear();
const header = document.querySelector('header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll); onScroll();

// Menu mobile em tela cheia
const menu = document.getElementById('menu');
const burger = document.getElementById('burger');
const setMenu = open => {
  menu.classList.toggle('open', open);
  header.classList.toggle('menu-open', open);
  document.body.classList.toggle('menu-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
