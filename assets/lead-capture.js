(function(){
  if (window.__tgLeadBarV3Loaded) return;
  window.__tgLeadBarV3Loaded = true;

  var hostPath = (location.href || '').toLowerCase();
  var titleTxt = ((document.title || '') + ' ' + hostPath).toLowerCase();
  var lang = ((document.documentElement && document.documentElement.lang) || 'pt').toLowerCase();
  var hubBase = 'https://jr-fernando.github.io/viral-ai-tiktok-hub';
  var quizUrl = hubBase + '/quiz-qual-bot-ideal-2027.html';
  var flashUrl = hubBase + '/ofertas-relampago-pix-590-990-telegram-2027.html';
  var matrixUrl = hubBase + '/comparativo-21-bots-ia-telegram-precos-pix-usd-eur-mxn-2027.html';
  var roiUrl = hubBase + '/calculadora-receita-perdida-atendimento-noturno-google-maps-2027.html';

  var TRACKED_LINKS = {
    'AtendeBotB2BProBot': 'https://paylume.fans/l/maps-secretaria-ia',
    'videosviraisiabot': 'https://paylume.fans/l/veo3-manual-gratis',
    'DivulgaTurboBRBot': 'https://paylume.fans/l/kit-divulga-gratis',
    'RadarOfertasCuponsBot': 'https://phantoms.group/l/ofertas-cupons-vip',
    'VagasHomeOfficeDolarBot': 'https://paylume.fans/l/vagas-remotas-vip',
    'PromoBlastAdsBot': 'https://paylume.fans/l/global-promoblast',
    'RemoteAIGigsUSDVIPBot': 'https://paylume.fans/l/remote-jobs-vip'
  };

  var cfg = {
    badge: '⚡ TESTE GRÁTIS + PIX R$ 9,90',
    text: 'Receba o Kit Grátis em 2s ou destrave o Acesso VIP Vitalício direto no Telegram',
    botHandle: 'DivulgaTurboBRBot',
    startParam: 'smart_v35_divulga',
    botLabel: '🚀 Abrir Bot Oficial Grátis',
    quizLabel: '🎯 Quiz 15s: Melhor Bot',
    quizUrl: quizUrl,
    flashLabel: '📊 Comparar 21 Bots',
    flashUrl: matrixUrl,
    chanLabel: '🔥 Ofertas PIX R$ 5,90–9,90',
    chanUrl: flashUrl,
    modalTitle: '🎁 Pronto! Destrave o Pacote Completo + Amostra Grátis no Telegram',
    modalDesc: 'Sem cadastro e sem e-mail: toque em COMEÇAR no nosso robô oficial 24h (com tradução automática e liberação via PIX a partir de R$ 9,90):'
  };

  function hasAny(str, arr){
    for (var i = 0; i < arr.length; i++) {
      if (str.indexOf(arr[i]) !== -1) return true;
    }
    return false;
  }

  if (lang.indexOf('en') === 0 || hasAny(hostPath, ['free-', 'us-', '/en.html', 'telegram-ad-network', 'async-ai-rater', 'reddit-quora'])) {
    var enHandle = hasAny(titleTxt, ['remote', 'job', 'gig', 'rater', 'resume', 'upwork', 'freelance'])
      ? 'RemoteAIGigsUSDVIPBot'
      : hasAny(titleTxt, ['tiktok-shop', 'shop', 'affiliate'])
      ? 'FacelessTikTokShopBot'
      : hasAny(titleTxt, ['veo', 'video', 'prompt', 'asmr', 'drone', 'timelapse', 'miniature', 'unboxing', 'food', 'mascot', 'interview', 'pov'])
      ? 'AIPromptsIncomeBot'
      : 'PromoBlastAdsBot';
    cfg = {
      badge: '⚡ FREE KIT + $5 VIP',
      text: 'Unlock 500+ tested AI templates & automated growth tools inside our 24/7 Telegram Bot',
      botHandle: enHandle,
      startParam: 'smart_v35_en',
      botLabel: '🤖 Open Free Telegram Bot',
      quizLabel: '🎯 15s AI Bot Matcher',
      quizUrl: quizUrl + '?lang=en',
      flashLabel: '📊 Compare 21 Bots',
      flashUrl: matrixUrl,
      chanLabel: '📢 Free Showcase',
      chanUrl: 'https://t.me/PromoBlastShowcase',
      modalTitle: '✅ Ready! Unlock 500+ Production Prompts & 24/7 Automation on Telegram',
      modalDesc: 'Zero signup or email required. Tap START inside our official 24/7 Telegram bot to claim your free bonus pack and VIP access ($5+):'
    };
  } else if (lang.indexOf('es') === 0 || hasAny(hostPath, ['generador-', 'canales-', 'ganar-dinero', 'espanol', 'mexico', '/es.html', '/mx.html', 'calculadora-ventas-perdidas'])) {
    var esHandle = hasAny(titleTxt, ['whatsapp', 'micro', 'negocio', 'clinica', 'restaurante', 'cobranza', 'secretaria', 'maps', 'ventas-perdidas'])
      ? 'NegociosIAMexicoBot'
      : hasAny(titleTxt, ['mexico', 'mx', 'tiktok'])
      ? 'IngresosTikTokMXBot'
      : 'CanalesFacelessESBot';
    cfg = {
      badge: '⚡ KIT GRATIS + VIP',
      text: 'Recibe plantillas gratis en 2s y activa el paquete completo en nuestro Bot de Telegram',
      botHandle: esHandle,
      startParam: 'smart_v35_es',
      botLabel: '🤖 Abrir Bot Gratis',
      quizLabel: '🎯 Test 15s: Tu Bot Ideal',
      quizUrl: quizUrl + '?lang=es',
      flashLabel: '📊 Comparar 21 Bots',
      flashUrl: matrixUrl,
      chanLabel: '📢 Canal Gratis',
      chanUrl: 'https://t.me/PromoBlastShowcase',
      modalTitle: '✅ ¡Listo! Desbloquea el Paquete Completo + Guía Gratis en Telegram',
      modalDesc: 'Sin correo ni registro. Toca INICIAR en nuestro asistente oficial 24/7 en Telegram (auto-traducido al español):'
    };
  } else if (hasAny(titleTxt, ['maps', 'secretaria', 'clinica', 'medica', 'psicolog', 'nutri', 'odonto', 'imobiliaria', 'barbearia', 'salao', 'solar', 'marcenaria', 'escola', 'matricula', 'autoescola', 'assistencia', 'celular', 'ar-condicionado', 'contabilidade', 'cnpj', 'advocacia', 'pet', 'veterinaria', 'estetica', 'academia', 'pilates', 'oficina', 'b2b', 'atendimento', 'orcamento', 'receita-perdida'])) {
    cfg.badge = '🏆 Nº1 EM CLIQUES • IA 24H';
    cfg.text = 'Atenda clientes do Google Maps e WhatsApp em 5s 24h (1.005+ Empresas Auditadas • R$ 9,90 PIX)';
    cfg.botHandle = 'AtendeBotB2BProBot';
    cfg.startParam = 'smart_v35_maps_b2b';
    cfg.botLabel = '🤖 Ativar Secretária IA 24h';
    cfg.flashLabel = '📉 Simular Receita Perdida';
    cfg.flashUrl = roiUrl;
    cfg.modalTitle = '✅ Diagnóstico Pronto! Estanque a Perda de Clientes Noturnos Hoje';
    cfg.modalDesc = 'Responda orçamentos e agendamentos do Google Maps & WhatsApp em 5 segundos 24h por dia a partir de R$ 9,90 no PIX:';
  } else if (hasAny(titleTxt, ['frutas', 'historinhas', 'anima', 'pixar', 'mascote', 'biblico', 'biblicas', 'parabola', 'infantil', '3d'])) {
    cfg.badge = '🍊 ANIMAÇÃO 3D • R$ 9,90 PIX';
    cfg.text = 'Veja Cenas Ilustrativas 3D Grátis + Destrave o Acervo Completo no Bot Oficial';
    cfg.botHandle = 'AnimaHistoriasTVBot';
    cfg.startParam = 'smart_v35_anima3d';
    cfg.botLabel = '🎬 Ver Cenas Ilustrativas no Bot';
    cfg.modalTitle = '✅ Copiado! Veja Cenas Ilustrativas 3D & Roteiros Prontos no Bot';
  } else if (hasAny(titleTxt, ['veo-3', 'veo3', 'drone', 'timelapse', 'miniatura', 'mini-trabalhador', 'tilt-shift', 'unboxing', 'food', 'hamburgueria', 'pizzaria', 'asmr', 'luxo', 'entrevista', 'avatar', 'suno', 'pov'])) {
    cfg.badge = '🎬 VEO 3.1 4K • SÓ R$ 9,90 PIX';
    cfg.text = 'Baixe a Amostra Grátis ou Destrave 120+ Prompts JSON Testados do Google Veo 3';
    cfg.botHandle = 'videosviraisiabot';
    cfg.startParam = 'smart_v35_veo3';
    cfg.botLabel = '🎬 Liberar 120 Prompts Veo 3';
    cfg.modalTitle = '✅ Prompt JSON Copiado! Destrave +120 Prompts 4K Testados por R$ 9,90 PIX';
  } else if (hasAny(titleTxt, ['dark', 'rpm', '1-minuto'])) {
    cfg.badge = '📈 CANAIS DARK • R$ 9,90 PIX';
    cfg.text = 'Roteiros de Alta Retenção + Nichos Dark de Maior RPM direto no Bot';
    cfg.botHandle = 'Rendaextratiktokbot';
    cfg.startParam = 'smart_v35_dark';
    cfg.botLabel = '📈 Abrir Kit Canais Dark';
  } else if (hasAny(titleTxt, ['sacolinha', 'tiktok-shop'])) {
    cfg.badge = '🛍️ TIKTOK SHOP • SEM ESTOQUE';
    cfg.text = 'Roteiros de 22s + Produtos Campeões de Comissão no TikTok Shop';
    cfg.botHandle = 'CentralDivulgaTurboBot';
    cfg.startParam = 'smart_v35_shop';
    cfg.botLabel = '🛍️ Abrir Bot TikTok Shop';
  } else if (hasAny(titleTxt, ['gancho', 'criativo', '22s', 'reels'])) {
    cfg.badge = '⚡ GANCHOS 3s • ALTA RETENÇÃO';
    cfg.text = 'Destrave Ganchos Virais de 3 Segundos e Criativos que Vendem no PIX';
    cfg.botHandle = 'Criativosviraisbot';
    cfg.startParam = 'smart_v35_hooks';
    cfg.botLabel = '⚡ Abrir Ganchos Virais';
  } else if (hasAny(titleTxt, ['vaga', 'dolar', 'ats', 'avaliador', 'freelancer', 'workana', '99freelas', 'upwork', 'home-office', 'arbitragem'])) {
    cfg.badge = '💵 RENDA EM DÓLAR & HOME OFFICE';
    cfg.text = 'Plataformas Pagando em USD + Propostas e Currículo ATS Grátis no Bot';
    cfg.botHandle = hasAny(titleTxt, ['arbitragem', 'euro']) ? 'ExxtraMoneyiabot' : 'VagasHomeOfficeDolarBot';
    cfg.startParam = 'smart_v35_dolar';
    cfg.botLabel = '💵 Abrir Guia Dólar no Bot';
  } else if (hasAny(titleTxt, ['bug', 'passagen', 'cupom', 'cupons', 'achadinho', 'oferta', 'shopee', 'mercado-livre', 'caloria', 'macro'])) {
    cfg.badge = '🏷️ CUPONS, ACHADINHOS & VIP';
    cfg.text = 'Receba Alertas Instantâneos de Achadinhos Shopee/ML e Cupons Reais no Telegram';
    cfg.botHandle = 'RadarOfertasCuponsBot';
    cfg.startParam = 'smart_v35_ofertas';
    cfg.botLabel = '🏷️ Entrar no Radar Cupons';
  } else if (hasAny(titleTxt, ['micro-servico', 'concurso', 'carrossel', 'linkedin'])) {
    cfg.badge = '💼 MICRO-SERVIÇOS COM IA';
    cfg.text = 'Feche Serviços Rápidos de R$ 150 a R$ 500 no PIX Usando IA Pronta';
    cfg.botHandle = 'rendacomiabot';
    cfg.startParam = 'smart_v35_rendaia';
    cfg.botLabel = '💼 Abrir Kit Renda IA';
  }

  var botPrimaryUrl = TRACKED_LINKS[cfg.botHandle] || ('https://t.me/' + cfg.botHandle + '?start=' + cfg.startParam);

  var css = document.createElement('style');
  css.textContent =
    '#tg-lead-bar{position:fixed;left:10px;right:10px;bottom:10px;z-index:9998;max-width:990px;margin:0 auto;background:rgba(6,12,24,0.97);backdrop-filter:blur(12px);border:1.5px solid rgba(16,185,129,0.78);border-radius:16px;padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:9px;box-shadow:0 16px 40px rgba(0,0,0,0.84);font-family:Inter,system-ui,sans-serif}' +
    '#tg-lead-bar .tl-left{display:flex;align-items:center;gap:8px;flex:1;min-width:210px}' +
    '#tg-lead-bar .tl-badge{background:rgba(16,185,129,0.22);border:1px solid #10b981;color:#6ee7b7;font-size:0.71rem;font-weight:900;padding:3px 9px;border-radius:999px;white-space:nowrap}' +
    '#tg-lead-bar .tl-txt{color:#f8fafc;font-size:0.83rem;font-weight:700;line-height:1.3}' +
    '#tg-lead-bar .tl-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap}' +
    '#tg-lead-bar a.tl-b1{background:linear-gradient(135deg,#10b981,#34d399);color:#02140b;text-decoration:none;font-weight:900;font-size:0.83rem;padding:9px 14px;border-radius:11px;white-space:nowrap;box-shadow:0 6px 18px rgba(16,185,129,0.35)}' +
    '#tg-lead-bar a.tl-bs{background:rgba(245,158,11,0.2);border:1px solid #fbbf24;color:#fef08a;text-decoration:none;font-weight:800;font-size:0.78rem;padding:8px 11px;border-radius:11px;white-space:nowrap}' +
    '#tg-lead-bar a.tl-b2{background:rgba(56,189,248,0.15);border:1px solid #38bdf8;color:#e0f2fe;text-decoration:none;font-weight:800;font-size:0.78rem;padding:8px 11px;border-radius:11px;white-space:nowrap}' +
    '#tg-lead-bar button.tl-x{background:transparent;border:none;color:#94a3b8;font-size:1.05rem;cursor:pointer;padding:2px 5px}' +
    'body{padding-bottom:102px !important}' +
    '#tg-exit-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,6,17,0.86);backdrop-filter:blur(7px);display:none;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,sans-serif}' +
    '#tg-exit-modal .em-card{max-width:505px;width:100%;background:#0c1528;border:2px solid #10b981;border-radius:22px;padding:23px;box-shadow:0 24px 60px rgba(0,0,0,0.88);position:relative}' +
    '#tg-exit-modal .em-pill{display:inline-block;background:rgba(245,158,11,0.2);border:1px solid #f59e0b;color:#fde68a;font-size:0.73rem;font-weight:900;padding:4px 10px;border-radius:999px;margin-bottom:10px}' +
    '#tg-exit-modal h3{color:#f8fafc;font-size:1.18rem;margin:0 0 8px;line-height:1.25;font-weight:900}' +
    '#tg-exit-modal p{color:#cbd5e1;font-size:0.89rem;margin:0 0 14px;line-height:1.48}' +
    '#tg-exit-modal .em-btns{display:grid;gap:9px}' +
    '#tg-exit-modal a.em-btn{display:block;text-align:center;text-decoration:none;padding:12px 15px;border-radius:13px;font-weight:900;font-size:0.91rem}' +
    '#tg-exit-modal a.em1{background:linear-gradient(135deg,#10b981,#34d399);color:#03150c;box-shadow:0 8px 22px rgba(16,185,129,0.35)}' +
    '#tg-exit-modal a.em2{background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#1c0f00}' +
    '#tg-exit-modal a.em3{background:rgba(56,189,248,0.15);border:1.5px solid #38bdf8;color:#e0f2fe}' +
    '#tg-exit-modal .em-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;padding-top:11px;border-top:1px solid rgba(255,255,255,0.1)}' +
    '#tg-exit-modal .em-chips a{flex:1;min-width:105px;text-align:center;font-size:0.73rem;font-weight:800;color:#cbd5e1;background:#060c18;border:1px solid rgba(255,255,255,0.14);border-radius:8px;padding:6px 7px;text-decoration:none}' +
    '#tg-exit-modal button.em-close{position:absolute;top:12px;right:14px;background:transparent;border:none;color:#94a3b8;font-size:1.25rem;cursor:pointer}';
  document.head.appendChild(css);

  if (sessionStorage.getItem('tgLeadBarV3Closed') !== '1') {
    var bar = document.createElement('div');
    bar.id = 'tg-lead-bar';
    bar.innerHTML =
      '<div class="tl-left"><span class="tl-badge">' + cfg.badge + '</span><span class="tl-txt">' + cfg.text + '</span></div>' +
      '<div class="tl-actions">' +
      '<a class="tl-b1" href="' + botPrimaryUrl + '" target="_blank" rel="noopener">' + cfg.botLabel + ' (@' + cfg.botHandle + ')</a>' +
      '<a class="tl-bs" href="' + cfg.quizUrl + '">' + cfg.quizLabel + '</a>' +
      '<a class="tl-b2" href="' + cfg.flashUrl + '">' + cfg.flashLabel + '</a>' +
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
    '<a class="em-btn em2" href="' + cfg.quizUrl + '">' + cfg.quizLabel + ' →</a>' +
    '<a class="em-btn em3" href="' + cfg.chanUrl + '" target="_blank" rel="noopener">' + cfg.chanLabel + ' →</a>' +
    '</div>' +
    '<div class="em-chips">' +
    '<a href="https://paylume.fans/l/maps-secretaria-ia" target="_blank" rel="noopener">🏢 Secretária IA Maps</a>' +
    '<a href="https://paylume.fans/l/veo3-manual-gratis" target="_blank" rel="noopener">🎬 120 Prompts Veo 3</a>' +
    '<a href="https://paylume.fans/l/kit-divulga-gratis" target="_blank" rel="noopener">🚀 Divulgar R$ 9,90</a>' +
    '<a href="' + matrixUrl + '">📊 Ver 21 Bots</a>' +
    '</div></div>';
  document.body.appendChild(modal);

  function showModal(customTitle){
    if (customTitle) {
      var h = document.getElementById('tg-em-title');
      if (h) h.textContent = customTitle;
    }
    modal.style.display = 'flex';
  }
  function closeModal(){ modal.style.display = 'none'; }
  modal.querySelector('.em-close').onclick = closeModal;
  modal.onclick = function(e){ if (e.target === modal) closeModal(); };

  // Trigger 1: Post-Copy Peak Reciprocity Moment!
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

  // Trigger 2: Desktop Exit-Intent
  document.addEventListener('mouseout', function(e){
    if (e.clientY <= 4 && sessionStorage.getItem('tgExitShown') !== '1') {
      sessionStorage.setItem('tgExitShown', '1');
      showModal();
    }
  });

  // Trigger 3: Mobile Scroll >= 60% after 16 seconds on page
  var pageLoadedAt = Date.now();
  window.addEventListener('scroll', function(){
    if (sessionStorage.getItem('tgExitShown') === '1') return;
    if (Date.now() - pageLoadedAt < 16000) return;
    var sc = (window.scrollY + window.innerHeight) / Math.max(document.documentElement.scrollHeight, 1);
    if (sc >= 0.60) {
      sessionStorage.setItem('tgExitShown', '1');
      showModal();
    }
  }, { passive: true });

  // Trigger 4: Tab-Switch Return Intent (Mobile & Multi-Tab Users returning after >= 15s)
  document.addEventListener('visibilitychange', function(){
    if (document.visibilityState === 'visible' && sessionStorage.getItem('tgExitShown') !== '1') {
      if (Date.now() - pageLoadedAt >= 15000) {
        sessionStorage.setItem('tgExitShown', '1');
        showModal();
      }
    }
  });
})();
