# 🎸 Banda Mais Amor Por Favor — Site Institucional

Site premium desenvolvido com **HTML5 + CSS3 + Bootstrap 5 (CSS via CDN) + JavaScript puro**.
Sem React, sem Vue, sem Node, sem build. **Basta abrir o `index.html`.**

---

## ▶️ Como rodar

1. Abra a pasta `Projeto Banda Mais Amor` no **VS Code**;
2. Dê **duplo clique no `index.html`** (ou use a extensão *Live Server* → "Go Live");
3. Pronto. O site funciona imediatamente — inclusive **sem nenhuma imagem**: cada
   espaço mostra um placeholder elegante com o **nome exato do arquivo** que você
   precisa colocar e as dimensões recomendadas.

> Conforme você for salvando as imagens em `assets/`, os placeholders são
> substituídos automaticamente pelas suas fotos. Não é preciso mexer no código.

---

## 📁 Estrutura

```
Projeto Banda Mais Amor/
├── index.html
├── robots.txt
├── sitemap.xml
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/   ← suas fotos e logos (lista completa abaixo)
    ├── video/    ← hero-video.mp4
    └── icons/    ← favicon.png
```

---

## ✅ LISTA COMPLETA DE ARQUIVOS PARA VOCÊ COLOCAR

### 📂 `assets/images/`

| Arquivo | Uso | Tamanho recomendado |
|---|---|---|
| `logo-branca.png` | Logo no topo e no rodapé | ~480×160 px, fundo transparente |
| `logo-preta.png` | Reserva p/ fundos claros (não usada no tema escuro) | ~480×160 px, transparente |
| `hero-poster.jpg` | Imagem de capa enquanto o vídeo carrega | 1920×1080 px |
| `og-image.jpg` | Imagem ao compartilhar o link (WhatsApp/redes) | 1200×630 px |
| `sobre-01.jpg` | Foto grande da seção "A Banda" | 900×1100 px (retrato) |
| `sobre-02.jpg` | Foto menor sobreposta em "A Banda" | 700×500 px (paisagem) |
| `experiencia-01.jpg` | Foto grande da seção "Experiência" | 900×1150 px (retrato) |
| `experiencia-02.jpg` | Foto sobreposta em "Experiência" | 900×700 px |
| `evento-casamento.jpg` | Card Casamentos | 800×1000 px |
| `evento-corporativo.jpg` | Card Eventos Corporativos | 800×1000 px |
| `evento-formatura.jpg` | Card Formaturas | 800×1000 px |
| `evento-aniversario.jpg` | Card Aniversários | 800×1000 px |
| `evento-recepcao.jpg` | Card Recepções & Lounge | 800×1000 px |
| `evento-premium.jpg` | Card Eventos Privados | 800×1000 px |
| `galeria-01.jpg` … `galeria-24.jpg` | Galeria (masonry + lightbox) | ~800 px de largura, misture retrato e paisagem |
| `video-thumb-01.jpg` | Miniatura do vídeo 1 | 1280×720 px |
| `video-thumb-02.jpg` | Miniatura do vídeo 2 | 1280×720 px |
| `video-thumb-03.jpg` | Miniatura do vídeo 3 | 1280×720 px |
| `cliente-sicredi.png` | Logo Sicredi | logo branco, transparente, ~alt. 120 px |
| `cliente-panvel.png` | Logo Panvel | idem |
| `cliente-stihl.png` | Logo STIHL | idem |
| `cliente-barra.png` | Logo BarraShoppingSul | idem |
| `cliente-innova.png` | Logo Innova | idem |
| `cliente-imobi.png` | Logo Imobi | idem |
| `cliente-fruki.png` | Logo Fruki | idem |
| `cliente-taxco.png` | Logo Tax.co | idem |
| `cliente-tecnova.png` | Logo Tecnova | idem |
| `cliente-lebes.png` | Logo Lebes | idem |
| `cliente-cyrela.png` | Logo Cyrela | idem |
| `cliente-hoc.png` | Logo HOC | idem |
| `depoimento-01.jpg` … `depoimento-05.jpg` | Fotos dos clientes nos depoimentos | 200×200 px (quadradas) |
| `instagram-01.jpg` … `instagram-08.jpg` | Grid do Instagram | 600×600 px (quadradas) |

> 💡 Enquanto os logos de clientes não existirem, o site mostra o **nome da
> empresa em tipografia elegante** — o carrossel já funciona mesmo sem os PNGs.

### 📂 `assets/video/`

| Arquivo | Uso | Especificação |
|---|---|---|
| `hero-video.mp4` | Vídeo de fundo da abertura | MP4/H.264, **sem áudio**, 1920×1080, 30–60 s, ideal **< 15 MB** |

### 📂 `assets/icons/`

| Arquivo | Uso | Tamanho |
|---|---|---|
| `favicon.png` | Ícone da aba do navegador | 512×512 px |

---

## 🎬 Sobre o vídeo do hero (importante)

Por performance, o site **não usa iframe do YouTube no carregamento**. O fundo do
hero usa um `<video>` local com `autoplay muted loop playsinline` + lazy/fade e
pôster de fallback — exatamente a solução profissional para nota alta no Lighthouse.

Como o vídeo de referência é seu ([youtube.com/watch?v=nFEuorswiuk](https://www.youtube.com/watch?v=nFEuorswiuk)),
baixe o **arquivo original** que deu origem a ele e converta para MP4 otimizado:

```bash
ffmpeg -i original.mp4 -an -vcodec libx264 -crf 28 -preset slow -vf "scale=1920:-2" -movflags +faststart assets/video/hero-video.mp4
```

- `-an` remove o áudio (obrigatório para autoplay);
- `-movflags +faststart` faz o vídeo começar antes de baixar por completo;
- Se ficar acima de ~15 MB, aumente o `-crf` para 30 ou reduza para `scale=1600:-2`.

O **botão "Assistir ao Vídeo"** e os **cards da seção Vídeos** abrem o YouTube em
um modal, carregado **somente ao clicar** (domínio `youtube-nocookie.com`). Todos
apontam para `nFEuorswiuk` — para trocar, edite o atributo `data-video-id` nos
botões dentro do `index.html`.

---

## ✏️ Personalizações rápidas

| O quê | Onde |
|---|---|
| WhatsApp (já configurado: 51 99513-1511) | `js/script.js` → `WHATSAPP_NUMERO` e links `wa.me` no `index.html` |
| E-mail (placeholder: contato@bandamaisamor.com.br) | Buscar e substituir no `index.html` |
| Domínio (placeholder: www.bandamaisamor.com.br) | `index.html` (canonical/OG/Schema), `robots.txt`, `sitemap.xml` |
| Depoimentos (textos de exemplo, editáveis) | Seção `#depoimentos` no `index.html` |
| Cores da identidade | Variáveis em `:root` no topo do `css/style.css` |

---

## ⚙️ O que já está pronto

- **Design premium** escuro com magenta da identidade (#d21872), Bebas Neue +
  Montserrat + Great Vibes, marca-d'água tipográfica, selo giratório "10 anos",
  véu magenta no hero (eco da identidade visual da banda) e granulação de filme;
- **Animações**: preloader com coração, reveals com stagger, parallax suave,
  contadores, equalizer, navbar que muda ao rolar, microinterações em botões;
- **Seções**: Hero em vídeo, A Banda, Pilares (Amor/Alegria/Energia/Responsabilidade),
  Experiência + números, Eventos, Repertório, Formatos (Pocket/Standard/Premium/
  Receptivo), Diferenciais, Galeria masonry com lightbox, Vídeos, Clientes com
  carrossel infinito, Depoimentos com slider, Instagram, Contato com formulário
  que abre o WhatsApp preenchido, mapa escuro, footer completo;
- **Extras**: botão flutuante de WhatsApp com pulso, voltar ao topo, menu mobile
  em tela cheia;
- **Performance**: Bootstrap somente CSS (sem JS do framework), lazy loading em
  todas as imagens, `width/height` para evitar layout shift, YouTube sob demanda,
  fontes com `display=swap`;
- **SEO**: meta tags completas, Open Graph, Twitter Cards, Schema.org (MusicGroup),
  `robots.txt`, `sitemap.xml`, favicon;
- **Acessibilidade**: `alt` em todas as imagens, ARIA labels, navegação por
  teclado (menus, lightbox e modais com ESC/setas), link "pular para o conteúdo",
  contraste adequado e respeito a `prefers-reduced-motion`.

Feito com 🩷 e muita música.
