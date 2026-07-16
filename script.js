/* ==========================================================================
   BANDA MAIS AMOR POR FAVOR — script.js
   JavaScript puro (sem frameworks e sem dependências)
   --------------------------------------------------------------------------
   Módulos:
   01. Utilidades                      08. Contadores animados
   02. Placeholders inteligentes      10. Vídeo do hero
   03. Preloader                      11. Modal de vídeo (YouTube sob demanda)
   04. Header + topo + parallax       12. Lightbox da galeria
   05. Menu mobile                    13. Slider de depoimentos
   06. Scrollspy                      14. Formulário → WhatsApp / Ano do rodapé
   07. Reveal ao rolar
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     01. UTILIDADES
     ======================================================================== */
  const $  = (sel, esc) => (esc || document).querySelector(sel);
  const $$ = (sel, esc) => Array.from((esc || document).querySelectorAll(sel));

  const MOVIMENTO_REDUZIDO = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const WHATSAPP_NUMERO = '5551995131511';

  /* ========================================================================
     02. PLACEHOLDERS INTELIGENTES
     ------------------------------------------------------------------------
     Enquanto as imagens reais não forem adicionadas em /assets, cada <img>
     ausente é substituída por um placeholder SVG elegante que mostra o NOME
     EXATO do arquivo esperado e suas dimensões recomendadas.
     Modos (atributo data-ph):
       - (padrão)  foto: gradiente escuro + coração + nome do arquivo
       - "hero"    versão discreta para o fundo do hero
       - "avatar"  círculo pequeno com coração (depoimentos)
       - "logo"    vira o nome da marca em texto (carrossel de clientes)
       - "marca"   esconde a imagem e revela o logotipo tipográfico
     ======================================================================== */

  const CORACAO_PATH = 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z';

  function svgPlaceholder(largura, altura, nomeArquivo, modo) {
    const w = Math.max(largura, 80);
    const h = Math.max(altura, 80);
    const cx = w / 2;
    const cy = h / 2;
    const escala = Math.min(w, h) * (modo === 'avatar' ? 0.03 : 0.012);
    const meia = 12 * escala; // metade do coração (viewBox 24)
    const fonte = Math.max(11, Math.min(w, h) * 0.035);

    let textos = '';
    if (modo !== 'avatar') {
      textos =
        '<text x="' + cx + '" y="' + (cy + meia + fonte * 2.1) + '" text-anchor="middle" ' +
        'font-family="Arial, Helvetica, sans-serif" font-size="' + fonte + '" font-weight="600" ' +
        'letter-spacing="2" fill="#8d8e9b">' + nomeArquivo + '</text>' +
        '<text x="' + cx + '" y="' + (cy + meia + fonte * 3.6) + '" text-anchor="middle" ' +
        'font-family="Arial, Helvetica, sans-serif" font-size="' + (fonte * 0.72) + '" ' +
        'letter-spacing="3" fill="#5b5c68">' + largura + ' x ' + altura + '</text>';
    }

    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<defs>' +
      '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#15151d"/><stop offset="1" stop-color="#0a0a0f"/>' +
      '</linearGradient>' +
      '<radialGradient id="r" cx="0.5" cy="0.42" r="0.75">' +
      '<stop offset="0" stop-color="#d21872" stop-opacity="0.16"/>' +
      '<stop offset="1" stop-color="#d21872" stop-opacity="0"/>' +
      '</radialGradient>' +
      '</defs>' +
      '<rect width="100%" height="100%" fill="url(#g)"/>' +
      '<rect width="100%" height="100%" fill="url(#r)"/>' +
      '<rect x="1.5" y="1.5" width="' + (w - 3) + '" height="' + (h - 3) + '" fill="none" ' +
      'stroke="#ffffff" stroke-opacity="0.07" stroke-width="3" stroke-dasharray="10 8"/>' +
      '<g transform="translate(' + (cx - meia) + ',' + (cy - meia - (modo === 'avatar' ? 0 : fonte)) + ') scale(' + escala + ')">' +
      '<path d="' + CORACAO_PATH + '" fill="none" stroke="#f2549e" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>' +
      '</g>' +
      textos +
      '</svg>';

    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function aplicarPlaceholder(img) {
    if (img.dataset.phAplicado) return;
    img.dataset.phAplicado = '1';

    const modo = img.dataset.ph || 'foto';
    const nome = (img.getAttribute('src') || '').split('/').pop() || 'imagem.jpg';
    const w = parseInt(img.getAttribute('width'), 10) || 800;
    const h = parseInt(img.getAttribute('height'), 10) || 600;

    // Logotipo do topo/rodapé: revela a versão tipográfica da marca
    if (modo === 'marca') {
      const marca = img.closest('.marca');
      const texto = marca ? marca.querySelector('.marca-texto') : null;
      img.hidden = true;
      if (texto) texto.hidden = false;
      return;
    }

    // Logos de clientes: vira o nome da empresa em texto elegante
    if (modo === 'logo') {
      const span = document.createElement('span');
      span.className = 'marca-texto-logo';
      span.textContent = img.dataset.label || nome.replace(/\.[a-z]+$/i, '');
      img.replaceWith(span);
      return;
    }

    img.src = svgPlaceholder(w, h, nome, modo);
    img.removeAttribute('srcset');
  }

  function prepararImagem(img) {
    if (img.complete && img.naturalWidth === 0) {
      aplicarPlaceholder(img);
    } else {
      img.addEventListener('error', function () { aplicarPlaceholder(img); }, { once: true });
    }
  }

  $$('img').forEach(prepararImagem);

  /* ========================================================================
     03. PRELOADER
     ======================================================================== */
  const preloader = $('#preloader');

  function esconderPreloader() {
    if (preloader) preloader.classList.add('is-oculto');
  }
  window.addEventListener('load', esconderPreloader);
  setTimeout(esconderPreloader, 2500); // segurança: nunca prende o usuário

  /* ========================================================================
     04. HEADER (fundo ao rolar) + BOTÃO VOLTAR AO TOPO + PARALLAX
     ======================================================================== */
  const topo = $('#topo');
  const btnTopo = $('#btnTopo');
  const elementosParallax = MOVIMENTO_REDUZIDO ? [] : $$('[data-parallax]');
  let aguardandoFrame = false;

  function aoRolar() {
    const y = window.scrollY;

    if (topo) topo.classList.toggle('is-rolado', y > 40);
    if (btnTopo) btnTopo.classList.toggle('is-visivel', y > 600);

    // Parallax: desloca sutilmente pela variável CSS --par
    if (elementosParallax.length) {
      const vh = window.innerHeight;
      for (const el of elementosParallax) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        const centro = r.top + r.height / 2 - vh / 2;
        const forca = parseFloat(el.dataset.parallax) || 0.05;
        let desloc = -centro * forca;
        desloc = Math.max(-44, Math.min(44, desloc));
        el.style.setProperty('--par', desloc.toFixed(1) + 'px');
      }
    }

    aguardandoFrame = false;
  }

  window.addEventListener('scroll', function () {
    if (!aguardandoFrame) {
      aguardandoFrame = true;
      requestAnimationFrame(aoRolar);
    }
  }, { passive: true });
  aoRolar();

  if (btnTopo) {
    btnTopo.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: MOVIMENTO_REDUZIDO ? 'auto' : 'smooth' });
    });
  }

  /* ========================================================================
     05. MENU MOBILE
     ======================================================================== */
  const btnMenu = $('#btnMenu');
  const menuMobile = $('#menuMobile');

  function alternarMenu(abrir) {
    const estado = typeof abrir === 'boolean' ? abrir : !document.body.classList.contains('menu-aberto');
    document.body.classList.toggle('menu-aberto', estado);
    if (menuMobile) {
      menuMobile.classList.toggle('is-aberto', estado);
      menuMobile.setAttribute('aria-hidden', String(!estado));
    }
    if (btnMenu) {
      btnMenu.setAttribute('aria-expanded', String(estado));
      btnMenu.setAttribute('aria-label', estado ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
    }
  }

  if (btnMenu) btnMenu.addEventListener('click', function () { alternarMenu(); });
  if (menuMobile) {
    $$('a', menuMobile).forEach(function (a) {
      a.addEventListener('click', function () { alternarMenu(false); });
    });
    $('.menu-mobile-fundo', menuMobile).addEventListener('click', function () { alternarMenu(false); });
  }

  /* ========================================================================
     06. SCROLLSPY — destaca o item ativo do menu
     ======================================================================== */
  const linksMenu = $$('.menu-link');
  const mapaLinks = {};
  linksMenu.forEach(function (l) { mapaLinks[l.getAttribute('href')] = l; });

  const secoesSpy = linksMenu
    .map(function (l) { return $(l.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && secoesSpy.length) {
    const spy = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        linksMenu.forEach(function (l) { l.classList.remove('is-ativo'); });
        const link = mapaLinks['#' + e.target.id];
        if (link) link.classList.add('is-ativo');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoesSpy.forEach(function (s) { spy.observe(s); });
  }

  /* ========================================================================
     07. REVEAL AO ROLAR
     ======================================================================== */
  const revelaveis = $$('.revela');

  if (MOVIMENTO_REDUZIDO || !('IntersectionObserver' in window)) {
    revelaveis.forEach(function (el) { el.classList.add('is-visivel'); });
  } else {
    const obsRevela = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add('is-visivel');
        obs.unobserve(el);
        // Após a entrada, zera o atraso para o parallax responder na hora
        const atraso = (parseFloat(getComputedStyle(el).transitionDelay) || 0) * 1000;
        setTimeout(function () { el.style.transitionDelay = '0s'; }, atraso + 950);
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -8% 0px' });
    revelaveis.forEach(function (el) { obsRevela.observe(el); });
  }

  /* ========================================================================
     08. CONTADORES ANIMADOS
     ======================================================================== */
  const contadores = $$('[data-contar]');

  function animarContador(el) {
    const alvo = parseInt(el.dataset.contar, 10) || 0;
    if (MOVIMENTO_REDUZIDO) { el.textContent = alvo; return; }
    const duracao = 1400;
    const inicio = performance.now();

    function passo(agora) {
      const p = Math.min((agora - inicio) / duracao, 1);
      const suave = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = Math.round(alvo * suave);
      if (p < 1) requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  if ('IntersectionObserver' in window && contadores.length) {
    const obsContar = new IntersectionObserver(function (entradas, obs) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        animarContador(e.target);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    contadores.forEach(function (el) { obsContar.observe(el); });
  } else {
    contadores.forEach(function (el) { el.textContent = el.dataset.contar; });
  }

  /* ========================================================================
     10. VÍDEO DO HERO
     ------------------------------------------------------------------------
     O vídeo local (assets/video/hero-video.mp4) entra em fade sobre o pôster
     assim que começa a tocar. Se o arquivo não existir, o pôster permanece.
     ======================================================================== */
  const heroVideo = $('#heroVideo');

  if (heroVideo) {
    if (MOVIMENTO_REDUZIDO) {
      heroVideo.remove();
    } else {
      heroVideo.addEventListener('playing', function () {
        heroVideo.classList.add('is-tocando');
      });
      // Captura erros do <source> (arquivo ausente) e remove o vídeo
      heroVideo.addEventListener('error', function () { heroVideo.remove(); }, true);
      const tentativa = heroVideo.play();
      if (tentativa && typeof tentativa.catch === 'function') tentativa.catch(function () {});
    }
  }

  /* ========================================================================
     11. MODAL DE VÍDEO — YouTube carregado apenas ao clicar (performance)
     ======================================================================== */
  const modalVideo = $('#modalVideo');
  const videoMount = $('#videoMount');
  let focoAnterior = null;

  function abrirVideo(id, origem) {
    if (!modalVideo || !videoMount) return;
    focoAnterior = origem || null;
    modalVideo.hidden = false;
    requestAnimationFrame(function () { modalVideo.classList.add('is-aberto'); });

    const iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    iframe.title = 'Vídeo — Banda Mais Amor Por Favor';
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    videoMount.innerHTML = '';
    videoMount.appendChild(iframe);

    document.body.style.overflow = 'hidden';
    const fechar = $('.modal-fechar', modalVideo);
    if (fechar) fechar.focus();
  }

  function fecharVideo() {
    if (!modalVideo || modalVideo.hidden) return;
    modalVideo.classList.remove('is-aberto');
    setTimeout(function () {
      modalVideo.hidden = true;
      if (videoMount) videoMount.innerHTML = '';
    }, 320);
    document.body.style.overflow = '';
    if (focoAnterior) focoAnterior.focus();
  }

  $$('[data-video-id]').forEach(function (botao) {
    botao.addEventListener('click', function () {
      abrirVideo(botao.dataset.videoId, botao);
    });
  });
  $$('[data-fechar-video]').forEach(function (el) {
    el.addEventListener('click', fecharVideo);
  });

  /* ========================================================================
     12. LIGHTBOX DA GALERIA
     ======================================================================== */
  const itensGaleria = $$('#galeriaGrid .masonry-item');
  let lb = null, lbImg = null, lbLegenda = null, indiceLb = 0, focoGaleria = null;

  function construirLightbox() {
    lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Galeria de fotos ampliada');

    lbImg = document.createElement('img');
    lbImg.className = 'lightbox-img';
    lbImg.alt = '';

    lbLegenda = document.createElement('p');
    lbLegenda.className = 'lightbox-legenda';

    const btnFechar = criarBotaoLb('lightbox-fechar', 'Fechar galeria', '#i-fechar', fecharLightbox);
    const btnAnt = criarBotaoLb('lightbox-ant', 'Foto anterior', '#i-chevron-esq', function () { moverLightbox(-1); });
    const btnProx = criarBotaoLb('lightbox-prox', 'Próxima foto', '#i-chevron-dir', function () { moverLightbox(1); });

    lb.appendChild(lbImg);
    lb.appendChild(lbLegenda);
    lb.appendChild(btnFechar);
    lb.appendChild(btnAnt);
    lb.appendChild(btnProx);
    lb.addEventListener('click', function (e) { if (e.target === lb) fecharLightbox(); });
    document.body.appendChild(lb);
  }

  function criarBotaoLb(classe, rotulo, icone, acao) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lightbox-btn ' + classe;
    b.setAttribute('aria-label', rotulo);
    b.innerHTML = '<svg aria-hidden="true"><use href="' + icone + '"/></svg>';
    b.addEventListener('click', acao);
    return b;
  }

  function atualizarLightbox() {
    const item = itensGaleria[indiceLb];
    const img = $('img', item);
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || '';
    const nome = (item.getAttribute('href') || '').split('/').pop();
    lbLegenda.textContent = nome + '  \u2022  ' + (indiceLb + 1) + ' / ' + itensGaleria.length;
  }

  function abrirLightbox(i, origem) {
    if (!lb) construirLightbox();
    indiceLb = i;
    focoGaleria = origem || null;
    atualizarLightbox();
    lb.classList.add('is-aberto');
    document.body.style.overflow = 'hidden';
    $('.lightbox-fechar', lb).focus();
  }

  function fecharLightbox() {
    if (!lb) return;
    lb.classList.remove('is-aberto');
    document.body.style.overflow = '';
    if (focoGaleria) focoGaleria.focus();
  }

  function moverLightbox(passo) {
    indiceLb = (indiceLb + passo + itensGaleria.length) % itensGaleria.length;
    atualizarLightbox();
  }

  itensGaleria.forEach(function (item, i) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      abrirLightbox(i, item);
    });
  });

  /* Teclado global: fecha modais / navega no lightbox */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      fecharVideo();
      fecharLightbox();
      alternarMenu(false);
    }
    if (lb && lb.classList.contains('is-aberto')) {
      if (e.key === 'ArrowRight') moverLightbox(1);
      if (e.key === 'ArrowLeft') moverLightbox(-1);
    }
  });

  /* ========================================================================
     13. SLIDER DE DEPOIMENTOS
     ======================================================================== */
  const slider = $('#sliderDepo');

  if (slider) {
    const trilha = $('.depo-track', slider);
    const slides = $$('.depo', slider);
    const dotsWrap = $('#depoDots');
    const btnAnt = $('#depoAnterior');
    const btnProx = $('#depoProximo');
    let indice = 0;
    let autoplay = null;

    slides.forEach(function (_, i) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'depo-dot' + (i === 0 ? ' is-ativo' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Ver depoimento ' + (i + 1));
      dot.addEventListener('click', function () { irPara(i, true); });
      dotsWrap.appendChild(dot);
    });
    const dots = $$('.depo-dot', dotsWrap);

    function irPara(i, interacao) {
      indice = (i + slides.length) % slides.length;
      trilha.style.transform = 'translateX(-' + indice * 100 + '%)';
      dots.forEach(function (d, j) {
        d.classList.toggle('is-ativo', j === indice);
        d.setAttribute('aria-selected', String(j === indice));
      });
      if (interacao) reiniciarAutoplay();
    }

    function reiniciarAutoplay() {
      if (MOVIMENTO_REDUZIDO) return;
      clearInterval(autoplay);
      autoplay = setInterval(function () { irPara(indice + 1); }, 6000);
    }

    btnAnt.addEventListener('click', function () { irPara(indice - 1, true); });
    btnProx.addEventListener('click', function () { irPara(indice + 1, true); });
    slider.addEventListener('mouseenter', function () { clearInterval(autoplay); });
    slider.addEventListener('mouseleave', reiniciarAutoplay);
    slider.addEventListener('focusin', function () { clearInterval(autoplay); });
    slider.addEventListener('focusout', reiniciarAutoplay);

    // Swipe no celular
    let inicioX = null;
    slider.addEventListener('pointerdown', function (e) { inicioX = e.clientX; }, { passive: true });
    slider.addEventListener('pointerup', function (e) {
      if (inicioX === null) return;
      const delta = e.clientX - inicioX;
      if (Math.abs(delta) > 45) irPara(indice + (delta < 0 ? 1 : -1), true);
      inicioX = null;
    }, { passive: true });

    reiniciarAutoplay();
  }

  /* ========================================================================
     14. FORMULÁRIO → WHATSAPP + ANO DO RODAPÉ
     ======================================================================== */
  const form = $('#formOrcamento');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const v = function (id) { return ($(id) && $(id).value.trim()) || ''; };
      const linhas = [
        'Ol\u00e1! Quero um or\u00e7amento com a Banda Mais Amor Por Favor \uD83C\uDFB6',
        '',
        '*Nome:* ' + v('#fNome'),
        '*WhatsApp:* ' + v('#fWhats'),
        v('#fEmail') ? '*E-mail:* ' + v('#fEmail') : '',
        '*Tipo de evento:* ' + v('#fTipo'),
        v('#fData') ? '*Data prevista:* ' + v('#fData') : '',
        v('#fCidade') ? '*Cidade:* ' + v('#fCidade') : '',
        v('#fMensagem') ? '' : '',
        v('#fMensagem') ? '*Detalhes:* ' + v('#fMensagem') : ''
      ].filter(function (l, i) { return l !== '' || i === 1; });

      const url = 'https://wa.me/' + WHATSAPP_NUMERO + '?text=' + encodeURIComponent(linhas.join('\n'));
      window.open(url, '_blank', 'noopener');
    });
  }

  const anoAtual = $('#anoAtual');
  if (anoAtual) anoAtual.textContent = new Date().getFullYear();

})();
