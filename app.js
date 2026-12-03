const WA = '5534999045980';
const googleReviewUrl = 'https://www.google.com/search?kgmid=/g/11spqzxjz_&hl=pt-BR&q=CLIMATEC+CLIMATIZA%C3%87%C3%83O+E+REFRIGERA%C3%87%C3%83O';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=R.+Oliveiros+Marqu%C3%AAs+de+Oliveira,+111,+Arax%C3%A1,+MG';
const waLink = (message = 'Olá! Vim pelo site da Climatec e gostaria de solicitar um orçamento.') => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;

const assets = {
  logo: '/assets/climatec-logo-round.png',
  logoTransparent: '/manus-storage/public/async-images/Fb8QO9muVmL9zEZ1JRgN90/image-1.webp',
  desktopHero: '/manus-storage/public/async-images/SLUG6TBKync4uZWkYpaphF/image-1.webp',
  gallery: {
    roof: '/assets/gallery/instalacao-telhado.jpg',
    industrial: '/assets/gallery/equipamento-industrial.jpg',
    residential: '/assets/gallery/climatizador-residencial.jpg',
    exhaust: '/assets/gallery/exaustao-comercial.jpg',
    ventilation: '/assets/gallery/ventilacao-comercial.jpg'
  }
};

const services = {
  climatizacao: {
    title: 'Climatização sob medida',
    short: 'Ambientes mais confortáveis, eficientes e prontos para a rotina.',
    description: 'Pensamos a climatização para o tamanho, o uso e o desempenho que cada ambiente realmente precisa. Ajudamos você a escolher, instalar e manter o equipamento certo.',
    image: '/manus-storage/public/async-images/XWCURyB86XpLNXguFGMeUL/image-1.webp',
    bullets: ['Climatizadores residenciais e comerciais', 'Dimensionamento conforme o ambiente', 'Instalação com acabamento cuidadoso', 'Peças e materiais para manutenção', 'Orientação de uso e conservação', 'Atendimento em Araxá e região']
  },
  'ar-condicionado': {
    title: 'Ar-condicionado com instalação impecável',
    short: 'Venda, instalação, limpeza, manutenção e recarga de gás.',
    description: 'Do primeiro equipamento à manutenção preventiva, cuidamos do seu ar-condicionado para entregar conforto, funcionamento estável e mais vida útil ao sistema.',
    image: '/manus-storage/public/async-images/XWCURyB86XpLNXguFGMeUL/image-2.webp',
    bullets: ['Instalação de aparelhos split', 'Limpeza técnica e higienização', 'Manutenção preventiva e corretiva', 'Recarga de gás refrigerante', 'Diagnóstico de falhas', 'Venda de materiais de instalação']
  },
  refrigeracao: {
    title: 'Refrigeração para operação contínua',
    short: 'Manutenção e reparo para equipamentos comerciais e residenciais.',
    description: 'Quando a temperatura precisa ser confiável, cada detalhe importa. Atuamos na manutenção de equipamentos de refrigeração com olhar técnico e resposta objetiva.',
    image: '/manus-storage/public/async-images/XWCURyB86XpLNXguFGMeUL/image-3.webp',
    bullets: ['Câmaras frias', 'Chopeiras e cervejeiras', 'Freezers e expositores', 'Máquinas de sorvete e refrigerante', 'Tanques de leite', 'Manutenção e reparos sob avaliação']
  },
  eletrica: {
    title: 'Elétrica residencial com segurança',
    short: 'Serviços elétricos complementares para instalações mais completas.',
    description: 'A parte elétrica é essencial para o desempenho e a segurança de qualquer equipamento. Unimos climatização, refrigeração e elétrica residencial para simplificar sua obra ou manutenção.',
    image: '/manus-storage/public/async-images/XWCURyB86XpLNXguFGMeUL/image-4.webp',
    bullets: ['Adequações para equipamentos', 'Instalação de pontos e circuitos', 'Organização e revisão de conexões', 'Apoio em instalações residenciais', 'Integração com ar-condicionado', 'Avaliação técnica antes do serviço']
  }
};

const page = document.body.dataset.page || 'home';
const isHome = page === 'home';
const service = services[page];

function header() {
  const links = [
    ['/', 'Início', 'home'],
    ['/servicos/climatizacao/', 'Serviços', 'services'],
    ['/contato/', 'Contato', 'contact']
  ];
  return `<header class="site-header" id="site-header"><div class="container nav">
    <a class="brand" href="/" aria-label="Climatec, início">
      <img src="${assets.logo}" alt="Logo Climatec" />
      <span class="brand-text"><strong>CLIMATEC</strong><span>Climatização & Refrigeração</span></span>
    </a>
    <nav class="nav-links" aria-label="Navegação principal">${links.map(([href, label, key]) => `<a href="${href}" ${((isHome && key === 'home') || (service && key === 'services') || (page === 'contact' && key === 'contact')) ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
    <a class="nav-cta" href="${waLink('Olá! Vim pelo site da Climatec e gostaria de falar com a equipe.')}" target="_blank" rel="noopener">WhatsApp </a>
    <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false"><span>MENU</span></button>
  </div></header>`;
}

function footer() {
  return `<footer class="site-footer"><div class="container footer-grid">
    <div class="footer-col footer-brand"><a class="brand" href="/"><img src="${assets.logo}" alt="Logo Climatec" /><span class="brand-text"><strong>CLIMATEC</strong><span>Climatização & Refrigeração</span></span></a><p>Conforto, desempenho e cuidado técnico para sua casa, comércio ou empresa em Araxá/MG.</p></div>
    <div class="footer-col"><h3 class="footer-heading">Serviços</h3><a href="/servicos/climatizacao/">Climatização</a><a href="/servicos/ar-condicionado/">Ar-condicionado</a><a href="/servicos/refrigeracao/">Refrigeração</a><a href="/servicos/eletrica/">Elétrica residencial</a></div>
    <div class="footer-col"><h3 class="footer-heading">Atendimento</h3><a href="tel:+5534999045980">+55 34 99904-5980</a><a href="mailto:velasaraxa@yahoo.com.br">velasaraxa@yahoo.com.br</a><p>Segunda a sexta, consulte a disponibilidade pelo WhatsApp.</p></div>
    <div class="footer-col"><h3 class="footer-heading">Onde estamos</h3><p>R. Oliveiros Marquês de Oliveira, 111<br>Vila Santa Terezinha<br>Araxá — MG, 38183-264</p><a href="https://www.google.com/maps/search/?api=1&query=R.+Oliveiros+Marqu%C3%AAs+de+Oliveira,+111,+Arax%C3%A1,+MG" target="_blank" rel="noopener">Abrir no mapa</a></div>
  </div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} Climatec. Todos os direitos reservados.</span><span>Site institucional — Araxá/MG</span></div></footer>`;
}

function floatingWhatsapp() { return `<a class="floating-wa" href="${waLink()}" target="_blank" rel="noopener" aria-label="Falar com a Climatec pelo WhatsApp">Falar no WhatsApp</a>`; }

function locationBlock() {
  return `<section class="location-section"><div class="container location-grid"><div class="location-copy"><span class="eyebrow">Onde estamos</span><h2>Atendimento em Araxá e região.</h2><p>Encontre a Climatec na R. Oliveiros Marquês de Oliveira, 111, Vila Santa Terezinha. Para confirmar disponibilidade, fale conosco antes de ir.</p><div class="location-actions"><a class="btn btn--primary" href="${mapUrl}" target="_blank" rel="noopener">Abrir no Google Maps</a><a class="btn btn--ghost" href="${googleReviewUrl}" target="_blank" rel="noopener">Avaliar no Google</a></div></div><div class="map-frame"><iframe title="Localização da Climatec em Araxá" loading="lazy" src="https://www.google.com/maps?q=R.+Oliveiros+Marqu%C3%AAs+de+Oliveira,+111,+Arax%C3%A1,+MG&output=embed"></iframe></div></div></section>`;
}

function serviceCards() {
  const entries = Object.entries(services);
  return entries.map(([key, item], i) => `<a class="service-card reveal" href="/servicos/${key}/"><div><span class="service-number">0${i + 1} / SERVIÇO</span><h3>${item.title.replace(' com instalação impecável','').replace(' para operação contínua','').replace(' com segurança','')}</h3><p>${item.short}</p></div><span class="card-arrow">Ver detalhes</span></a>`).join('');
}

function gallery() {
  return `<div class="gallery-grid"><figure class="gallery-item"><img src="${assets.gallery.roof}" alt="Instalação de equipamento de climatização em cobertura" loading="lazy"><figcaption class="gallery-label">Instalação de climatização</figcaption></figure><figure class="gallery-item"><img src="${assets.gallery.industrial}" alt="Equipamento industrial de refrigeração" loading="lazy"><figcaption class="gallery-label">Refrigeração comercial</figcaption></figure><figure class="gallery-item"><img src="${assets.gallery.residential}" alt="Climatizador residencial" loading="lazy"><figcaption class="gallery-label">Climatizadores</figcaption></figure><figure class="gallery-item"><img src="${assets.gallery.exhaust}" alt="Sistema de exaustão instalado" loading="lazy"><figcaption class="gallery-label">Ventilação e exaustão</figcaption></figure><figure class="gallery-item"><img src="${assets.gallery.ventilation}" alt="Ventilação em ambiente comercial" loading="lazy"><figcaption class="gallery-label">Ambientes comerciais</figcaption></figure></div>`;
}

function mediaBlock() {
  const items = [
    [assets.gallery.roof, 'Instalação em cobertura', 'Climatização'],
    [assets.gallery.industrial, 'Equipamento industrial', 'Refrigeração'],
    [assets.gallery.residential, 'Climatizador residencial', 'Conforto térmico'],
    [assets.gallery.exhaust, 'Sistema de exaustão', 'Ventilação'],
    [assets.gallery.ventilation, 'Ambiente comercial', 'Projeto técnico']
  ];
  return `<div class="media-feature media-feature--carousel"><div class="media-copy"><span class="eyebrow">Por dentro do trabalho</span><h2>Clima bom é resultado de cuidado técnico.</h2><p>Recortes reais dos serviços e equipamentos compartilhados pela Climatec. Deslize para conhecer diferentes ambientes atendidos.</p><a class="btn btn--ghost" href="/contato/">Falar sobre meu ambiente</a></div><div class="media-carousel" aria-label="Carrossel de registros Climatec — instalação e climatização"><div class="carousel-topline"><span>Registros Climatec — instalação e climatização</span><div class="carousel-controls"><button type="button" class="carousel-btn" data-carousel-dir="-1" aria-label="Registro anterior">Anterior</button><button type="button" class="carousel-btn" data-carousel-dir="1" aria-label="Próximo registro">Próximo</button></div></div><div class="carousel-track" data-carousel-track>${items.map(([src, title, label]) => `<figure class="carousel-card"><img src="${src}" alt="${title}" loading="lazy"><figcaption><strong>${title}</strong><span>${label}</span></figcaption></figure>`).join('')}</div></div></div>`;
}

function homePage() {
    return `<main>
    <section class="hero"><div class="container hero-grid"><div class="hero-copy reveal"><span class="eyebrow">Araxá — Minas Gerais</span><h1 class="display">O clima certo muda <em>tudo.</em></h1><p class="lede">Soluções em climatização, ar-condicionado e refrigeração para ambientes que precisam funcionar bem — e fazer você se sentir bem.</p><div class="actions"><a class="btn btn--primary" href="${waLink('Olá! Vim pelo site da Climatec. Quero solicitar um orçamento.')}" target="_blank" rel="noopener">Solicitar orçamento</a><a class="btn btn--ghost" href="#servicos">Conhecer serviços</a><a class="btn btn--ghost" href="${googleReviewUrl}" target="_blank" rel="noopener">Avaliar no Google</a></div></div><aside class="hero-aside reveal"><p>Atendimento local com olhar técnico e compromisso em cada detalhe.</p><strong>Conforto com método.</strong><span>Climatec — desde a escolha até a manutenção</span></aside></div></section>
    <div class="marquee"><div class="marquee-inner"><span>CLIMATIZAÇÃO <b></b></span><span>AR-CONDICIONADO <b></b></span><span>REFRIGERAÇÃO <b></b></span><span>ELÉTRICA RESIDENCIAL <b></b></span><span>CLIMATIZAÇÃO <b></b></span><span>AR-CONDICIONADO <b></b></span><span>REFRIGERAÇÃO <b></b></span></div></div>
    <section class="section section--light"><div class="container intro"><div><span class="eyebrow">Cuidamos do seu ambiente</span><h2>Do primeiro contato ao ar funcionando.</h2></div><div class="intro-content"><p>Atendemos Araxá e região com soluções para residências, comércios e operações que dependem de temperatura, ventilação e desempenho.</p><p>Você fala direto com a nossa equipe. Avaliamos a necessidade, mostramos o melhor caminho e executamos com cuidado — sem complicar o que pode ser simples.</p><div class="signature"><img src="${assets.logo}" alt="Climatec"><div><strong>Climatec Climatização e Refrigeração</strong><span>Araxá, MG — atendimento sob consulta</span></div></div></div></div></section>
    <section class="section section--tight" id="servicos"><div class="container"><div class="section-head"><div><span class="eyebrow">Soluções Climatec</span><h2>Serviços que resolvem.</h2></div><p>Escolha uma frente e veja como podemos ajudar seu ambiente a funcionar com mais conforto e segurança.</p></div><div class="service-grid">${serviceCards()}</div></div></section>
    <section class="split-band"><div class="container split-content"><div class="split-copy"><span class="eyebrow">Mais que instalar</span><h2>Desempenho começa no detalhe.</h2><p>Um equipamento bem dimensionado e instalado faz diferença no conforto, no consumo e na vida útil do sistema. A gente cuida da parte técnica para você aproveitar o resultado.</p><a class="btn btn--primary" href="/contato/">Falar com a equipe</a></div></div></section>
    <section class="section section--light"><div class="container process"><div class="process-title"><span class="eyebrow">Nosso jeito de trabalhar</span><h2>Atendimento claro, do começo ao fim.</h2><p>Sem promessa genérica. Começamos entendendo seu ambiente e terminamos com a solução mais coerente para sua necessidade.</p></div><div class="process-list"><div class="process-item"><span>01</span><div><h3>Você chama</h3><p>Envie uma mensagem no WhatsApp e conte o que precisa.</p></div></div><div class="process-item"><span>02</span><div><h3>Avaliamos o cenário</h3><p>Entendemos o equipamento, o ambiente e o tipo de atendimento.</p></div></div><div class="process-item"><span>03</span><div><h3>Mostramos o caminho</h3><p>Você recebe uma orientação objetiva para orçamento, instalação ou manutenção.</p></div></div><div class="process-item"><span>04</span><div><h3>Fazemos acontecer</h3><p>Executamos com atenção ao acabamento, à segurança e ao resultado.</p></div></div></div></div></section>
    <section class="section section--tight"><div class="container"><div class="section-head"><div><span class="eyebrow">Na prática</span><h2>Feito para durar.</h2></div><p>Alguns registros de serviços e equipamentos compartilhados pela Climatec.</p></div>${gallery()}${mediaBlock()}</div></section>
    <section class="section quote-band"><div class="container quote"><div class="quote-mark">“</div><div><blockquote>“Ótimo atendimento, agilidade no atendimento, super recomendo.”</blockquote><cite>Avaliação pública no Google — Climatec Climatização e Refrigeração</cite></div></div></section>
    <section class="cta-band"><div class="container cta-band-inner"><h2>Seu ambiente merece um atendimento à altura.</h2><a class="btn btn--primary" href="${waLink('Olá! Quero falar com a Climatec sobre meu ambiente.')}" target="_blank" rel="noopener">Chamar no WhatsApp</a></div></section>
  </main>`;
}

function servicePage() {
  const pageName = page === 'ar-condicionado' ? 'Ar-condicionado' : page === 'refrigeracao' ? 'Refrigeração' : page === 'eletrica' ? 'Elétrica residencial' : 'Climatização';
  return `<main><section class="page-hero" style="--page-image: url('${service.image}')"><div class="container"><span class="breadcrumb">Início / Serviços / ${pageName}</span><span class="eyebrow" style="margin-top:25px">Serviço Climatec</span><h1>${service.title}</h1><p class="lede">${service.short}</p></div></section><section class="section"><div class="container detail-layout"><div class="detail-copy"><h2>Uma solução pensada para o seu dia a dia.</h2><p>${service.description}</p><p>Antes de qualquer execução, a equipe entende o equipamento e o ambiente. O objetivo é orientar com clareza e entregar um serviço que faça sentido para a sua necessidade.</p><ul>${service.bullets.map(item => `<li>${item}</li>`).join('')}</ul><div class="actions"><a class="btn btn--primary" href="${waLink(`Olá! Vim pelo site e quero saber mais sobre ${pageName}.`)}" target="_blank" rel="noopener">Solicitar atendimento</a><a class="btn btn--ghost" href="/contato/">Ver contato</a></div></div><aside class="info-card"><span class="eyebrow">Atendimento direto</span><h3>Vamos entender o seu caso.</h3><p>Envie uma mensagem com o equipamento, o endereço e o que está acontecendo. A Climatec orienta o próximo passo.</p><div class="info-row"><b>WhatsApp</b><a href="${waLink()}" target="_blank" rel="noopener">+55 34 99904-5980</a></div><div class="info-row"><b>Região</b><span>Araxá e arredores</span></div><div class="info-row"><b>Horário</b><span>Confirme pelo WhatsApp</span></div><div class="actions"><a class="btn btn--primary" href="${waLink()}" target="_blank" rel="noopener">Falar agora</a></div></aside></div></section><section class="feature-strip"><div class="container feature-strip-grid"><div class="feature"><strong>Orientação antes da execução</strong><p>Mais clareza para escolher o melhor caminho.</p></div><div class="feature"><strong>Acabamento que importa</strong><p>Cuidado técnico e visual em cada instalação.</p></div><div class="feature"><strong>Contato sem intermediários</strong><p>Você fala direto com a equipe da Climatec.</p></div></div></section><section class="section section--tight"><div class="container"><div class="section-head"><div><span class="eyebrow">Veja também</span><h2>Outras soluções.</h2></div><p>Se sua necessidade atravessa mais de uma frente, a Climatec pode ajudar a conectar as etapas.</p></div><div class="service-grid">${serviceCards()}</div></div></section><section class="cta-band"><div class="container cta-band-inner"><h2>Quer resolver isso com mais tranquilidade?</h2><a class="btn btn--primary" href="${waLink()}" target="_blank" rel="noopener">Chamar no WhatsApp</a></div></section></main>`;
}

function contactPage() {
  return `<main><section class="page-hero"><div class="container"><span class="breadcrumb">Início / Contato</span><span class="eyebrow" style="margin-top:25px">Fale com a Climatec</span><h1>Vamos conversar sobre o seu ambiente.</h1><p class="lede">Conte o que você precisa e receba uma orientação direta da equipe.</p></div></section><section class="section"><div class="container contact-layout"><div class="contact-panel"><span class="eyebrow">Contato principal</span><h2>Seu próximo passo começa aqui.</h2><p class="lede">Para orçamento, instalação, manutenção ou dúvidas sobre seu equipamento, mande uma mensagem.</p><div class="contact-list"><div class="contact-item"><span>WhatsApp</span><a href="${waLink()}" target="_blank" rel="noopener">+55 34 99904-5980</a></div><div class="contact-item"><span>Telefone</span><a href="tel:+5534999045980">Ligar agora</a></div><div class="contact-item"><span>E-mail</span><a href="mailto:velasaraxa@yahoo.com.br">velasaraxa@yahoo.com.br</a></div><div class="contact-item"><span>Instagram</span><a href="https://instagram.com/marceloclimatec" target="_blank" rel="noopener">@marceloclimatec</a></div></div><a class="map-link" href="https://www.google.com/maps/search/?api=1&query=R.+Oliveiros+Marqu%C3%AAs+de+Oliveira,+111,+Arax%C3%A1,+MG" target="_blank" rel="noopener">Abrir endereço no Google Maps</a></div><div class="contact-visual" role="img" aria-label="Ventilação instalada em ambiente comercial"></div></div></section><section class="section section--tight"><div class="container intro"><div><span class="eyebrow">Onde estamos</span><h2>Araxá e região.</h2></div><div class="intro-content"><p><strong>R. Oliveiros Marquês de Oliveira, 111</strong><br>Vila Santa Terezinha<br>Araxá — MG, 38183-264, Brasil</p><p>O Google indica atendimento aberto até 18h. Para confirmar disponibilidade, agendar uma visita ou explicar o seu caso, fale diretamente pelo WhatsApp.</p><div class="actions"><a class="btn btn--primary" href="${waLink()}" target="_blank" rel="noopener">Enviar mensagem</a><a class="btn btn--ghost" href="/">Voltar ao início</a></div></div></div></section><section class="cta-band"><div class="container cta-band-inner"><h2>Climatize melhor. Viva melhor.</h2><a class="btn btn--primary" href="${waLink()}" target="_blank" rel="noopener">Falar com a Climatec</a></div></section>${locationBlock()}</main>`;
}

function boot() {
  document.title = isHome ? 'Climatec | Climatização e Refrigeração em Araxá' : service ? `${service.title} | Climatec` : 'Contato | Climatec';
  const content = isHome ? homePage() : service ? servicePage() : contactPage();
  document.querySelector('#site').innerHTML = `<div class="site-loader" id="site-loader" role="status" aria-label="Abrindo o site Climatec"><div class="loader-shade"></div><div class="loader-content"><img class="loader-logo-transparent" src="${assets.logoTransparent}" alt="Logo Climatec sem fundo" /><span class="loader-kicker">CLIMATEC — CLIMATIZAÇÃO & REFRIGERAÇÃO</span><div class="loader-track"><span id="loader-progress"></span></div><div class="loader-meta"><span>Preparando seu ambiente</span><strong id="loader-percent">0%</strong></div></div></div>${header()}${content}${footer()}${floatingWhatsapp()}`;
  const siteHeader = document.querySelector('#site-header');
  window.addEventListener('scroll', () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 18), { passive: true });
  const toggle = document.querySelector('.menu-toggle');
  toggle?.addEventListener('click', () => { const open = siteHeader.classList.toggle('menu-open'); toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); });
  const carousel = document.querySelector('[data-carousel-track]');
  document.querySelectorAll('[data-carousel-dir]').forEach(button => button.addEventListener('click', () => { const amount = carousel?.clientWidth ? carousel.clientWidth * .78 : 300; carousel?.scrollBy({ left: amount * Number(button.dataset.carouselDir), behavior: 'smooth' }); }));
  const loader = document.querySelector('#site-loader');
  const progress = document.querySelector('#loader-progress');
  const percent = document.querySelector('#loader-percent');
  let value = 0;
  const timer = window.setInterval(() => {
    value = Math.min(100, value + (value < 72 ? 8 : 4));
    progress.style.width = `${value}%`;
    percent.textContent = `${value}%`;
    if (value === 100) {
      window.clearInterval(timer);
      window.setTimeout(() => { loader.classList.add('is-complete'); window.setTimeout(() => loader.remove(), 520); }, 180);
    }
  }, 55);
}
boot();
