// Menu no celular
const menuBotao = document.getElementById('menuBotao');
const menu = document.getElementById('menu');

menuBotao.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  menuBotao.setAttribute('aria-expanded', String(aberto));
});

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('aberto');
    menuBotao.setAttribute('aria-expanded', 'false');
  });
});

// Filtro de projetos por tecnologia
const filtros = document.querySelectorAll('.filtro');
const projetos = document.querySelectorAll('.projeto');
const vazio = document.getElementById('vazio');

filtros.forEach((botao) => {
  botao.addEventListener('click', () => {
    const escolhido = botao.dataset.filtro;

    filtros.forEach((b) => {
      const ativo = b === botao;
      b.classList.toggle('ativo', ativo);
      b.setAttribute('aria-pressed', String(ativo));
    });

    let visiveis = 0;
    projetos.forEach((projeto) => {
      const tags = projeto.dataset.tags.split(' ');
      const mostrar = escolhido === 'todos' || tags.includes(escolhido);
      projeto.hidden = !mostrar;
      if (mostrar) visiveis++;
    });

    vazio.hidden = visiveis > 0;
  });
});

// Destaca no menu a seção que está na tela
const links = document.querySelectorAll('.menu a');
const secoes = [...links]
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          links.forEach((link) => {
            link.classList.toggle('atual', link.getAttribute('href') === '#' + entrada.target.id);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );
  secoes.forEach((secao) => observador.observe(secao));
}
