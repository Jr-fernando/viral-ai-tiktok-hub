(function(){
  if (window.__tgLeadBarLoaded) return;
  window.__tgLeadBarLoaded = true;

  var path = (location.pathname || '').toLowerCase();
  var lang = ((document.documentElement && document.documentElement.lang) || 'pt').toLowerCase();

  var cfg = {
    badge: '🎁 ISCA GRÁTIS',
    text: 'Baixe o Kit Prático no Bot ou entre grátis na Vitrine Oficial (305+ inscritos)',
    botLabel: '🤖 Abrir Bot Grátis',
    botUrl: 'https://t.me/DivulgaTurboBRBot?start=sticky_lead_hub',
    chanLabel: '📢 Canal Grátis (305+)',
    chanUrl: 'https://t.me/VitrineDivulgaTurbo',
    modalTitle: '⚡ Antes de sair: escolha seu acesso gratuito no Telegram!',
    modalDesc: 'Não perca os templates e alertas atualizados todos os dias. Você prefere testar o robô automático ou acompanhar nosso canal aberto gratuito?'
  };

  if (lang.indexOf('en') === 0 || path.indexOf('free-') !== -1 || path.indexOf('us-') !== -1 || path.indexOf('/en.html') !== -1 || path.indexOf('verified-us') !== -1 || path.indexOf('best-telegram') !== -1) {
    cfg = {
      badge: '🎁 FREE KIT',
      text: 'Unlock free AI prompts & promote across 155+ open Telegram chats',
      botLabel: '🤖 Open Free Bot',
      botUrl: (path.indexOf('veo') !== -1 || path.indexOf('tiktok') !== -1) ? 'https://t.me/AIPromptsIncomeBot?start=sticky_en_veo' : 'https://t.me/PromoBlastAdsBot?start=sticky_en_ads',
      chanLabel: '📢 Public Showcase',
      chanUrl: 'https://t.me/PromoBlastShowcase',
      modalTitle: '⚡ Wait! Grab Your Free AI & Telegram Growth Starter Kit',
      modalDesc: 'Open our 24/7 Telegram assistant for instant templates or join our free public showcase channel before closing this tab.'
    };
  } else if (lang.indexOf('es') === 0 || path.indexOf('canales-') !== -1 || path.indexOf('ganar-dinero') !== -1 || path.indexOf('/es.html') !== -1 || path.indexOf('/mx.html') !== -1 || path.indexOf('ingresos-') !== -1) {
    cfg = {
      badge: '🎁 GUÍA GRATIS',
      text: 'Recibe plantillas de IA sin rostro + canal gratis en Telegram',
      botLabel: '🤖 Abrir Bot Gratis',
      botUrl: path.indexOf('mexico') !== -1 || path.indexOf('mx') !== -1 ? 'https://t.me/IngresosAIHispanosBot?start=sticky_es_mx' : 'https://t.me/IngresosIAFacelessBot?start=sticky_es_eu',
      chanLabel: '📢 Vitrina Gratis',
      chanUrl: 'https://t.me/VitrineDivulgaTurbo',
      modalTitle: '⚡ Antes de salir: recibe tu Guía Gratis de Canales Faceless & IA',
      modalDesc: 'Accede en 1 clic a nuestro bot oficial 24/7 en Telegram o únete gratis al canal vitrina.'
    };
  } else if (path.indexOf('frutas') !== -1 || path.indexOf('historinhas') !== -1 || path.indexOf('anima') !== -1) {
    cfg.text = '🍊 Receba Prévia Historinhas 3D & Frutas IA + Canal Vitrine Grátis';
    cfg.botLabel = '🍊 Testar @AnimaHistoriasTVBot';
    cfg.botUrl = 'https://t.me/AnimaHistoriasTVBot?start=sticky_3d';
  } else if (path.indexOf('veo3') !== -1 || path.indexOf('veo-3') !== -1 || path.indexOf('dark') !== -1 || path.indexOf('ganchos') !== -1 || path.indexOf('22s') !== -1) {
    cfg.text = '🎬 Destrave Prompts Veo 3, Ganchos 3s & Canal Vitrine Grátis';
    cfg.botLabel = '🎬 Abrir @videosviraisiabot';
    cfg.botUrl = path.indexOf('ganchos') !== -1 || path.indexOf('22s') !== -1 ? 'https://t.me/Criativosviraisbot?start=sticky_hooks' : 'https://t.me/videosviraisiabot?start=sticky_veo3';
  } else if (path.indexOf('whatsapp') !== -1 || path.indexOf('secretaria') !== -1 || path.indexOf('micro-servicos') !== -1 || path.indexOf('b2b') !== -1) {
    cfg.text = '🤖 Receba Scripts Secretária IA 24h no WhatsApp + Canal Grátis';
    cfg.botLabel = '🤖 Abrir @AtendeBotB2BProBot';
    cfg.botUrl = 'https://t.me/AtendeBotB2BProBot?start=sticky_b2b';
  } else if (path.indexOf('bugs') !== -1 || path.indexOf('passagens') !== -1 || path.indexOf('radar-ofertas') !== -1) {
    cfg.text = '⚡ Ative Alertas de Bugs de Preço & Cupons Ocultos no Telegram';
    cfg.botLabel = '⚡ Abrir @RadarOfertasCuponsBot';
    cfg.botUrl = 'https://t.me/RadarOfertasCuponsBot?start=sticky_bugs';
  } else if (path.indexOf('concursos') !== -1) {
    cfg.text = '📚 Receba Flashcards & Revisão Ativa 80/20 com IA no Telegram';
    cfg.botLabel = '📚 Abrir @ConcursoFlashIABot';
    cfg.botUrl = 'https://t.me/ConcursoFlashIABot?start=sticky_edu';
  } else if (path.indexOf('macros') !== -1 || path.indexOf('calorias') !== -1) {
    cfg.text = '🥗 Estime Calorias por Foto do Prato com IA no Telegram';
    cfg.botLabel = '📸 Abrir @FitFotoCoachBRBot';
    cfg.botUrl = 'https://t.me/FitFotoCoachBRBot?start=sticky_fit';
  }

  var css = document.createElement('style');
  css.textContent =
    '#tg-lead-bar{position:fixed;left:12px;right:12px;bottom:12px;z-index:9998;max-width:920px;margin:0 auto;background:rgba(8,14,28,0.96);backdrop-filter:blur(12px);border:1.5px solid rgba(16,185,129,0.55);border-radius:16px;padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 14px 34px rgba(0,0,0,0.65);font-family:Inter,system-ui,sans-serif}' +
    '#tg-lead-bar .tl-left{display:flex;align-items:center;gap:9px;flex:1;min-width:210px}' +
    '#tg-lead-bar .tl-badge{background:rgba(16,185,129,0.2);border:1px solid #10b981;color:#6ee7b7;font-size:0.72rem;font-weight:900;padding:3px 8px;border-radius:999px;white-space:nowrap}' +
    '#tg-lead-bar .tl-txt{color:#f1f5f9;font-size:0.84rem;font-weight:700;line-height:1.3}' +
    '#tg-lead-bar .tl-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}' +
    '#tg-lead-bar a.tl-b1{background:linear-gradient(135deg,#10b981,#34d399);color:#03150c;text-decoration:none;font-weight:900;font-size:0.82rem;padding:9px 13px;border-radius:11px;white-space:nowrap}' +
    '#tg-lead-bar a.tl-b2{background:rgba(56,189,248,0.15);border:1px solid #38bdf8;color:#e0f2fe;text-decoration:none;font-weight:800;font-size:0.8rem;padding:8px 12px;border-radius:11px;white-space:nowrap}' +
    '#tg-lead-bar button.tl-x{background:transparent;border:none;color:#94a3b8;font-size:1.05rem;cursor:pointer;padding:2px 6px}' +
    'body{padding-bottom:92px !important}' +
    '#tg-exit-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,6,17,0.82);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,sans-serif}' +
    '#tg-exit-modal .em-card{max-width:470px;width:100%;background:#0d1527;border:1.5px solid rgba(56,189,248,0.5);border-radius:20px;padding:24px;box-shadow:0 20px 50px rgba(0,0,0,0.8);position:relative}' +
    '#tg-exit-modal h3{color:#f8fafc;font-size:1.18rem;margin:0 0 8px;line-height:1.25}' +
    '#tg-exit-modal p{color:#cbd5e1;font-size:0.9rem;margin:0 0 16px;line-height:1.5}' +
    '#tg-exit-modal .em-btns{display:grid;gap:10px}' +
    '#tg-exit-modal a{display:block;text-align:center;text-decoration:none;padding:13px 16px;border-radius:13px;font-weight:900;font-size:0.92rem}' +
    '#tg-exit-modal a.em1{background:linear-gradient(135deg,#10b981,#34d399);color:#03150c}' +
    '#tg-exit-modal a.em2{background:rgba(56,189,248,0.16);border:1.5px solid #38bdf8;color:#e0f2fe}' +
    '#tg-exit-modal button.em-close{position:absolute;top:12px;right:14px;background:transparent;border:none;color:#94a3b8;font-size:1.2rem;cursor:pointer}';
  document.head.appendChild(css);

  if (sessionStorage.getItem('tgLeadBarClosed') !== '1') {
    var bar = document.createElement('div');
    bar.id = 'tg-lead-bar';
    bar.innerHTML =
      '<div class="tl-left"><span class="tl-badge">' + cfg.badge + '</span><span class="tl-txt">' + cfg.text + '</span></div>' +
      '<div class="tl-actions">' +
      '<a class="tl-b1" href="' + cfg.botUrl + '" target="_blank" rel="noopener">' + cfg.botLabel + '</a>' +
      '<a class="tl-b2" href="' + cfg.chanUrl + '" target="_blank" rel="noopener">' + cfg.chanLabel + '</a>' +
      '<button class="tl-x" type="button" aria-label="Fechar">✕</button>' +
      '</div>';
    document.body.appendChild(bar);
    bar.querySelector('.tl-x').onclick = function(){
      sessionStorage.setItem('tgLeadBarClosed', '1');
      bar.remove();
    };
  }

  var modal = document.createElement('div');
  modal.id = 'tg-exit-modal';
  modal.innerHTML =
    '<div class="em-card">' +
    '<button class="em-close" type="button" aria-label="Fechar">✕</button>' +
    '<h3>' + cfg.modalTitle + '</h3>' +
    '<p>' + cfg.modalDesc + '</p>' +
    '<div class="em-btns">' +
    '<a class="em1" href="' + cfg.botUrl + '_exit" target="_blank" rel="noopener">' + cfg.botLabel + ' (Acesso Imediato)</a>' +
    '<a class="em2" href="' + cfg.chanUrl + '" target="_blank" rel="noopener">' + cfg.chanLabel + ' (100% Gratuito)</a>' +
    '</div></div>';
  document.body.appendChild(modal);

  function closeModal(){ modal.style.display = 'none'; }
  modal.querySelector('.em-close').onclick = closeModal;
  modal.onclick = function(e){ if (e.target === modal) closeModal(); };

  document.addEventListener('mouseout', function(e){
    if (e.clientY <= 4 && sessionStorage.getItem('tgExitShown') !== '1') {
      sessionStorage.setItem('tgExitShown', '1');
      modal.style.display = 'flex';
    }
  });
})();
