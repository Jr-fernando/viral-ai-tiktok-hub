(function(){
  if (window.__tgLeadBarV3Loaded) return;
  window.__tgLeadBarV3Loaded = true;

  var hostPath = (location.href || '').toLowerCase();
  var titleTxt = ((document.title || '') + ' ' + hostPath).toLowerCase();
  var lang = ((document.documentElement && document.documentElement.lang) || 'pt').toLowerCase();
  var browserLang = ((navigator.language || '') + '').toLowerCase();
  var hubBase = 'https://jr-fernando.github.io/viral-ai-tiktok-hub';
  var quizUrl = hubBase + '/quiz-qual-bot-ideal-2027.html';
  var matrixUrl = hubBase + '/comparativo-21-bots-ia-telegram-precos-pix-usd-eur-mxn-2027.html';

  var TRACKED_LINKS = {
    'AtendeBotB2BProBot': 'https://paylume.fans/l/maps-secretaria-ia',
    'videosviraisiabot': 'https://paylume.fans/l/veo3-manual-gratis',
    'DivulgaTurboBRBot': 'https://paylume.fans/l/kit-divulga-gratis',
    'RadarOfertasCuponsBot': 'https://phantoms.group/l/ofertas-cupons-vip',
    'VagasHomeOfficeDolarBot': 'https://paylume.fans/l/vagas-remotas-vip',
    'PromoBlastAdsBot': 'https://paylume.fans/l/global-promoblast',
    'RemoteAIGigsUSDVIPBot': 'https://paylume.fans/l/remote-jobs-vip'
  };

  var BRIDGE_URLS = {
    'AtendeBotB2BProBot': hubBase + '/checkout-rapido-secretaria-ia-24h-google-maps-pix-990.html',
    'videosviraisiabot': hubBase + '/checkout-rapido-120-prompts-veo-3-4k-virais-pix-990.html',
    'DivulgaTurboBRBot': hubBase + '/checkout-rapido-divulga-turbo-anunciar-telegram-pix-990.html',
    'AIPromptsIncomeBot': hubBase + '/instant-access-global-veo3-prompts-telegram-growth-usd.html',
    'PromoBlastAdsBot': hubBase + '/instant-access-global-veo3-prompts-telegram-growth-usd.html'
  };

  function hasAny(str, arr){
    for (var i = 0; i < arr.length; i++) {
      if (str.indexOf(arr[i]) !== -1) return true;
    }
    return false;
  }

  // If a non-Portuguese browser lands on a PT page (like yash raj Kumar / Arabic visitor), route them to USD/ES bot!
  var isForeignOnPt = (lang.indexOf('pt') === 0 && browserLang && browserLang.indexOf('pt') !== 0);

  var cfg = {
    badge: '⚡ PIX R$ 9,90 • 5s',
    text: 'Kit Grátis na hora + Acesso VIP R$ 9,90 no PIX (abre no App ou direto no Navegador)',
    botHandle: 'DivulgaTurboBRBot',
    startParam: 'smart_v4_divulga',
    botLabel: '🟢 Abrir no Telegram (R$ 9,90)',
    webLabel: '💻 Abrir no Navegador (Sem App)',
    bridgeLabel: '📦 Ver O Que Inclui',
    quizLabel: '🎯 Quiz 15s',
    quizUrl: quizUrl,
    modalTitle: '🎁 Destrave Seu Acesso Completo Agora (App ou Navegador Web Sem Instalar!)',
    modalDesc: 'Toque no botão verde (App Telegram) ou no botão azul (Navegador PC sem baixar nada), clique em COMEÇAR e libere em 5 segundos via PIX R$ 9,90:'
  };

  if (lang.indexOf('en') === 0 || hasAny(hostPath, ['free-', 'us-', '/en.html', 'telegram-ad-network', 'async-ai-rater', 'reddit-quora', 'instant-access-global']) || (isForeignOnPt && browserLang.indexOf('es') !== 0)) {
    var enHandle = hasAny(titleTxt, ['remote', 'job', 'gig', 'rater', 'resume', 'upwork', 'freelance'])
      ? 'RemoteAIGigsUSDVIPBot'
      : hasAny(titleTxt, ['tiktok-shop', 'shop', 'affiliate'])
      ? 'FacelessTikTokShopBot'
      : hasAny(titleTxt, ['veo', 'video', 'prompt', 'asmr', 'drone', 'timelapse', 'miniature', 'unboxing', 'food', 'mascot', 'interview', 'pov', 'storyboard', 'podcast'])
      ? 'AIPromptsIncomeBot'
      : 'PromoBlastAdsBot';
    cfg = {
      badge: '🌎 $5 USD • INSTANT',
      text: 'Free Bonus Sample + $5 VIP Full Access (Open in App or Directly in Browser)',
      botHandle: enHandle,
      startParam: 'smart_v4_en',
      botLabel: '🟢 Open Telegram Bot ($5 VIP)',
      webLabel: '💻 Open in Browser (No App)',
      bridgeLabel: '📦 See Full Pack ($5)',
      quizLabel: '🎯 15s Bot Quiz',
      quizUrl: quizUrl + '?lang=en',
      modalTitle: '✅ Ready! Open Your 24/7 AI Bot (App or Browser — Zero Install Needed)',
      modalDesc: 'International USD access (no Brazilian PIX needed). Tap START in the Telegram App or directly inside your web browser to claim your free sample & $5 VIP pack:'
    };
  } else if (lang.indexOf('es') === 0 || hasAny(hostPath, ['generador-', 'constructor-', 'simulador-en-vivo', 'canales-', 'ganar-dinero', 'espanol', 'mexico', '/es.html', '/mx.html', 'calculadora-ventas-perdidas']) || (isForeignOnPt && browserLang.indexOf('es') === 0)) {
    var esHandle = hasAny(titleTxt, ['whatsapp', 'micro', 'negocio', 'clinica', 'restaurante', 'cobranza', 'secretaria', 'maps', 'ventas-perdidas', 'inmobiliaria', 'hotel', 'simulador'])
      ? 'NegociosIAMexicoBot'
      : hasAny(titleTxt, ['mexico', 'mx', 'tiktok'])
      ? 'IngresosTikTokMXBot'
      : 'CanalesFacelessESBot';
    cfg = {
      badge: '⚡ GRATIS + VIP 24H',
      text: 'Plantillas gratis al instante + Acceso VIP (en la App o directo en tu Navegador Web)',
      botHandle: esHandle,
      startParam: 'smart_v4_es',
      botLabel: '🟢 Abrir en Telegram',
      webLabel: '💻 Abrir en Navegador (Sin App)',
      bridgeLabel: '📊 Ver 21 Bots',
      quizLabel: '🎯 Test 15s',
      quizUrl: quizUrl + '?lang=es',
      modalTitle: '✅ ¡Listo! Abre Tu Asistente IA 24h (En la App o Directo en el Navegador)',
      modalDesc: 'Sin instalar nada si estás en PC: usa el botón verde (App Telegram) o el botón azul (Telegram Web en el navegador) y toca INICIAR:'
    };
  } else if (hasAny(titleTxt, ['maps', 'secretaria', 'clinica', 'medica', 'psicolog', 'nutri', 'odonto', 'imobiliaria', 'barbearia', 'salao', 'solar', 'marcenaria', 'escola', 'matricula', 'autoescola', 'assistencia', 'celular', 'ar-condicionado', 'contabilidade', 'cnpj', 'advocacia', 'pet', 'veterinaria', 'estetica', 'academia', 'pilates', 'oficina', 'hotel', 'pousada', 'restaurante', 'b2b', 'atendimento', 'orcamento', 'receita-perdida', 'simulador-ao-vivo'])) {
    cfg.badge = '🏆 Nº1 EMPRESAS • R$ 9,90';
    cfg.text = 'Secretária IA 24h p/ Google Maps & WhatsApp (abre no App ou no Navegador sem instalar!)';
    cfg.botHandle = 'AtendeBotB2BProBot';
    cfg.startParam = 'smart_v4_maps_b2b';
    cfg.botLabel = '🟢 Ativar Secretária IA (R$ 9,90)';
    cfg.modalTitle = '✅ Ative Sua Secretária IA 24h Agora (No Celular ou Direto no Navegador do PC!)';
    cfg.modalDesc = 'Não tem o Telegram instalado no computador? Clique no botão azul "Abrir no Navegador (Sem App)" ou no botão verde (App) -> toque em COMEÇAR e libere a partir de R$ 9,90 no PIX:';
  } else if (hasAny(titleTxt, ['frutas', 'historinhas', 'anima', 'pixar', 'mascote', 'biblico', 'biblicas', 'parabola', 'infantil', '3d'])) {
    cfg.badge = '🍊 3D • R$ 9,90 PIX';
    cfg.text = 'Cenas Ilustrativas 3D Grátis + Acervo Completo R$ 9,90 (App ou Navegador Web)';
    cfg.botHandle = 'AnimaHistoriasTVBot';
    cfg.startParam = 'smart_v4_anima3d';
    cfg.botLabel = '🟢 Ver Cenas Ilustrativas 3D';
  } else if (hasAny(titleTxt, ['veo-3', 'veo3', 'drone', 'timelapse', 'miniatura', 'mini-trabalhador', 'tilt-shift', 'unboxing', 'food', 'hamburgueria', 'pizzaria', 'asmr', 'luxo', 'entrevista', 'avatar', 'suno', 'pov', 'fogos', 'carro', 'storyboard', 'podcast'])) {
    cfg.badge = '🎬 120+ VEO 3 • R$ 9,90';
    cfg.text = 'Amostra Grátis + 120 Prompts JSON 4K Veo 3 por R$ 9,90 PIX (App ou Navegador Web)';
    cfg.botHandle = 'videosviraisiabot';
    cfg.startParam = 'smart_v4_veo3';
    cfg.botLabel = '🟢 Liberar 120 Prompts (R$ 9,90)';
    cfg.modalTitle = '🎬 Destrave +120 Prompts JSON 4K Testados do Google Veo 3 por R$ 9,90 PIX!';
    cfg.modalDesc = 'Abra pelo App Telegram (botão verde) ou direto no Navegador sem instalar nada (botão azul), toque em COMEÇAR e receba acesso vitalício em 5 segundos:';
  } else if (hasAny(titleTxt, ['dark', 'rpm', '1-minuto'])) {
    cfg.badge = '📈 DARK • R$ 9,90 PIX';
    cfg.text = 'Roteiros de Alta Retenção + Nichos Dark de Maior RPM (App ou Navegador)';
    cfg.botHandle = 'Rendaextratiktokbot';
    cfg.startParam = 'smart_v4_dark';
    cfg.botLabel = '🟢 Abrir Kit Canais Dark';
  } else if (hasAny(titleTxt, ['sacolinha', 'tiktok-shop'])) {
    cfg.badge = '🛍️ TIKTOK SHOP • PIX';
    cfg.text = 'Roteiros de 22s + Produtos Campeões TikTok Shop (App ou Navegador)';
    cfg.botHandle = 'CentralDivulgaTurboBot';
    cfg.startParam = 'smart_v4_shop';
    cfg.botLabel = '🟢 Abrir Bot TikTok Shop';
  } else if (hasAny(titleTxt, ['gancho', 'criativo', '22s', 'reels'])) {
    cfg.badge = '⚡ GANCHOS 3s • PIX';
    cfg.text = 'Ganchos Virais de 3 Segundos + Criativos que Vendem no PIX';
    cfg.botHandle = 'Criativosviraisbot';
    cfg.startParam = 'smart_v4_hooks';
    cfg.botLabel = '🟢 Abrir Ganchos Virais';
  } else if (hasAny(titleTxt, ['vaga', 'dolar', 'ats', 'avaliador', 'freelancer', 'workana', '99freelas', 'upwork', 'home-office', 'arbitragem'])) {
    cfg.badge = '💵 RENDA EM DÓLAR';
    cfg.text = 'Plataformas Pagando em USD + Currículo ATS no Bot (App ou Navegador)';
    cfg.botHandle = hasAny(titleTxt, ['arbitragem', 'euro']) ? 'ExxtraMoneyiabot' : 'VagasHomeOfficeDolarBot';
    cfg.startParam = 'smart_v4_dolar';
    cfg.botLabel = '🟢 Abrir Guia Dólar';
  } else if (hasAny(titleTxt, ['bug', 'passagen', 'cupom', 'cupons', 'achadinho', 'oferta', 'shopee', 'mercado-livre', 'caloria', 'macro'])) {
    cfg.badge = '🏷️ CUPONS & ACHADINHOS';
    cfg.text = 'Alertas de Achadinhos Shopee/ML e Cupons Reais (App ou Navegador)';
    cfg.botHandle = 'RadarOfertasCuponsBot';
    cfg.startParam = 'smart_v4_ofertas';
    cfg.botLabel = '🟢 Entrar no Radar VIP';
  } else if (hasAny(titleTxt, ['micro-servico', 'concurso', 'carrossel', 'linkedin'])) {
    cfg.badge = '💼 MICRO-SERVIÇOS IA';
    cfg.text = 'Feche Serviços Rápidos de R$ 150 a R$ 500 no PIX Usando IA Pronta';
    cfg.botHandle = 'rendacomiabot';
    cfg.startParam = 'smart_v4_rendaia';
    cfg.botLabel = '🟢 Abrir Kit Renda IA';
  }

  var botPrimaryUrl = TRACKED_LINKS[cfg.botHandle] || ('https://t.me/' + cfg.botHandle + '?start=' + cfg.startParam);
  var botWebFallbackUrl = 'https://web.telegram.org/k/#@' + cfg.botHandle;
  var botBridgeUrl = BRIDGE_URLS[cfg.botHandle] || matrixUrl;

  var css = document.createElement('style');
  css.textContent =
    '#tg-lead-bar{position:fixed;left:10px;right:10px;bottom:10px;z-index:9998;max-width:1020px;margin:0 auto;background:rgba(6,12,24,0.98);backdrop-filter:blur(12px);border:1.5px solid rgba(16,185,129,0.82);border-radius:16px;padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 16px 42px rgba(0,0,0,0.86);font-family:Inter,system-ui,sans-serif}' +
    '#tg-lead-bar .tl-left{display:flex;align-items:center;gap:8px;flex:1;min-width:210px}' +
    '#tg-lead-bar .tl-badge{background:rgba(16,185,129,0.22);border:1px solid #10b981;color:#6ee7b7;font-size:0.71rem;font-weight:900;padding:3px 9px;border-radius:999px;white-space:nowrap}' +
    '#tg-lead-bar .tl-txt{color:#f8fafc;font-size:0.82rem;font-weight:700;line-height:1.28}' +
    '#tg-lead-bar .tl-actions{display:flex;align-items:center;gap:6px;flex-wrap:wrap}' +
    '#tg-lead-bar a.tl-b1{background:linear-gradient(135deg,#10b981,#34d399);color:#02140b;text-decoration:none;font-weight:900;font-size:0.82rem;padding:9px 13px;border-radius:11px;white-space:nowrap;box-shadow:0 6px 18px rgba(16,185,129,0.35)}' +
    '#tg-lead-bar a.tl-bw{background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#e0f2fe;text-decoration:none;font-weight:800;font-size:0.77rem;padding:8px 11px;border-radius:11px;white-space:nowrap}' +
    '#tg-lead-bar a.tl-bs{background:rgba(245,158,11,0.2);border:1px solid #fbbf24;color:#fef08a;text-decoration:none;font-weight:800;font-size:0.77rem;padding:8px 10px;border-radius:11px;white-space:nowrap}' +
    '#tg-lead-bar button.tl-x{background:transparent;border:none;color:#94a3b8;font-size:1.05rem;cursor:pointer;padding:2px 5px}' +
    'body{padding-bottom:106px !important}' +
    '#tg-exit-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,6,17,0.87);backdrop-filter:blur(7px);display:none;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,sans-serif}' +
    '#tg-exit-modal .em-card{max-width:515px;width:100%;background:#0c1528;border:2px solid #10b981;border-radius:22px;padding:23px;box-shadow:0 24px 60px rgba(0,0,0,0.9);position:relative}' +
    '#tg-exit-modal .em-pill{display:inline-block;background:rgba(245,158,11,0.2);border:1px solid #f59e0b;color:#fde68a;font-size:0.73rem;font-weight:900;padding:4px 10px;border-radius:999px;margin-bottom:10px}' +
    '#tg-exit-modal h3{color:#f8fafc;font-size:1.17rem;margin:0 0 8px;line-height:1.25;font-weight:900}' +
    '#tg-exit-modal p{color:#cbd5e1;font-size:0.88rem;margin:0 0 14px;line-height:1.48}' +
    '#tg-exit-modal .em-btns{display:grid;gap:9px}' +
    '#tg-exit-modal a.em-btn{display:block;text-align:center;text-decoration:none;padding:12px 15px;border-radius:13px;font-weight:900;font-size:0.91rem}' +
    '#tg-exit-modal a.em1{background:linear-gradient(135deg,#10b981,#34d399);color:#03150c;box-shadow:0 8px 22px rgba(16,185,129,0.36)}' +
    '#tg-exit-modal a.emw{background:rgba(56,189,248,0.17);border:1.5px solid #38bdf8;color:#e0f2fe}' +
    '#tg-exit-modal a.em2{background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#1c0f00}' +
    '#tg-exit-modal .em-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;padding-top:11px;border-top:1px solid rgba(255,255,255,0.1)}' +
    '#tg-exit-modal .em-chips a{flex:1;min-width:108px;text-align:center;font-size:0.73rem;font-weight:800;color:#cbd5e1;background:#060c18;border:1px solid rgba(255,255,255,0.14);border-radius:8px;padding:6px 7px;text-decoration:none}' +
    '#tg-exit-modal button.em-close{position:absolute;top:12px;right:14px;background:transparent;border:none;color:#94a3b8;font-size:1.25rem;cursor:pointer}';
  document.head.appendChild(css);

  if (sessionStorage.getItem('tgLeadBarV3Closed') !== '1') {
    var bar = document.createElement('div');
    bar.id = 'tg-lead-bar';
    bar.innerHTML =
      '<div class="tl-left"><span class="tl-badge">' + cfg.badge + '</span><span class="tl-txt">' + cfg.text + '</span></div>' +
      '<div class="tl-actions">' +
      '<a class="tl-b1" href="' + botPrimaryUrl + '" target="_blank" rel="noopener">' + cfg.botLabel + '</a>' +
      '<a class="tl-bw" href="' + botWebFallbackUrl + '" target="_blank" rel="noopener">' + cfg.webLabel + '</a>' +
      '<a class="tl-bs" href="' + botBridgeUrl + '">' + cfg.bridgeLabel + '</a>' +
      '<button class="tl-x" type="button" aria-label="Fechar">✕</button>' +
      '</div>';
    document.body.appendChild(bar);
    bar.querySelector('.tl-x').onclick = function(){
      sessionStorage.setItem('tgLeadBarV3Closed', '1');
      bar.remove();
    };
  }

  var modal = document.createElement('div');
  modal.id = 'tg-exit-modal';
  modal.innerHTML =
    '<div class="em-card">' +
    '<button class="em-close" type="button" aria-label="Fechar">✕</button>' +
    '<span class="em-pill">' + cfg.badge + '</span>' +
    '<h3 id="tg-em-title">' + cfg.modalTitle + '</h3>' +
    '<p id="tg-em-desc">' + cfg.modalDesc + '</p>' +
    '<div class="em-btns">' +
    '<a class="em-btn em1" href="' + botPrimaryUrl + '" target="_blank" rel="noopener">' + cfg.botLabel + ' (@' + cfg.botHandle + ') →</a>' +
    '<a class="em-btn emw" href="' + botWebFallbackUrl + '" target="_blank" rel="noopener">' + cfg.webLabel + ' (@' + cfg.botHandle + ') →</a>' +
    '<a class="em-btn em2" href="' + botBridgeUrl + '">' + cfg.bridgeLabel + ' →</a>' +
    '</div>' +
    '<div class="em-chips">' +
    '<a href="' + BRIDGE_URLS['AtendeBotB2BProBot'] + '">🏢 Secretária IA R$ 9,90</a>' +
    '<a href="' + BRIDGE_URLS['videosviraisiabot'] + '">🎬 120 Prompts Veo 3</a>' +
    '<a href="' + BRIDGE_URLS['DivulgaTurboBRBot'] + '">🚀 Divulgar R$ 9,90</a>' +
    '<a href="' + BRIDGE_URLS['AIPromptsIncomeBot'] + '">🌎 USD ($5+) Access</a>' +
    '</div></div>';
  document.body.appendChild(modal);

  function showModal(){ modal.style.display = 'flex'; }
  function closeModal(){ modal.style.display = 'none'; }
  modal.querySelector('.em-close').onclick = closeModal;
  modal.onclick = function(e){ if (e.target === modal) closeModal(); };

  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t) return;
    var btn = t.closest ? t.closest('button') : (t.tagName === 'BUTTON' ? t : null);
    if (!btn || btn.classList.contains('tl-x') || btn.classList.contains('em-close')) return;
    var txt = (btn.textContent || '').toLowerCase();
    if (txt.indexOf('copiar') !== -1 || txt.indexOf('copiado') !== -1 || txt.indexOf('copy') !== -1 || txt.indexOf('copied') !== -1) {
      setTimeout(function(){
        if (sessionStorage.getItem('tgCopyModalShown') !== '1') {
          sessionStorage.setItem('tgCopyModalShown', '1');
          sessionStorage.setItem('tgExitShown', '1');
          showModal();
        }
      }, 650);
    }
  }, true);

  document.addEventListener('mouseout', function(e){
    if (e.clientY <= 4 && sessionStorage.getItem('tgExitShown') !== '1') {
      sessionStorage.setItem('tgExitShown', '1');
      showModal();
    }
  });

  var pageLoadedAt = Date.now();
  window.addEventListener('scroll', function(){
    if (sessionStorage.getItem('tgExitShown') === '1') return;
    if (Date.now() - pageLoadedAt < 15000) return;
    var sc = (window.scrollY + window.innerHeight) / Math.max(document.documentElement.scrollHeight, 1);
    if (sc >= 0.58) {
      sessionStorage.setItem('tgExitShown', '1');
      showModal();
    }
  }, { passive: true });

  document.addEventListener('visibilitychange', function(){
    if (document.visibilityState === 'visible' && sessionStorage.getItem('tgExitShown') !== '1') {
      if (Date.now() - pageLoadedAt >= 14000) {
        sessionStorage.setItem('tgExitShown', '1');
        showModal();
      }
    }
  });

  // v4.1 Inline Desktop Fallback Helper: injects a clean 1-click Telegram Web browser link below inline CTA blocks!
  try {
    var ctaBlocks = document.querySelectorAll('.btns, .cta-stack, .actions');
    for (var bi = 0; bi < ctaBlocks.length; bi++) {
      var blk = ctaBlocks[bi];
      if (blk.querySelector('a[href*="web.telegram.org"]')) continue;
      if (!blk.querySelector('a[href*="paylume.fans/l/"], a[href*="phantoms.group/l/"], a[href*="t.me/"]')) continue;
      var note = document.createElement('div');
      note.style.cssText = 'grid-column:1/-1;text-align:center;margin-top:6px;font-size:0.79rem;color:#94a3b8;';
      var webTxt = lang.indexOf('en') === 0
        ? '💻 On desktop without Telegram installed? <a href="' + botWebFallbackUrl + '" target="_blank" rel="noopener" style="color:#7dd3fc;font-weight:800;text-decoration:underline;">Open @' + cfg.botHandle + ' directly in your Web Browser →</a>'
        : lang.indexOf('es') === 0
        ? '💻 ¿En PC sin la app instalada? <a href="' + botWebFallbackUrl + '" target="_blank" rel="noopener" style="color:#7dd3fc;font-weight:800;text-decoration:underline;">Abrir @' + cfg.botHandle + ' directo en tu Navegador Web →</a>'
        : '💻 Está no computador sem o app Telegram? <a href="' + botWebFallbackUrl + '" target="_blank" rel="noopener" style="color:#7dd3fc;font-weight:800;text-decoration:underline;">Abrir @' + cfg.botHandle + ' direto no Navegador (Telegram Web) →</a>';
      note.innerHTML = webTxt;
      blk.appendChild(note);
    }
  } catch (err) {}
})();
