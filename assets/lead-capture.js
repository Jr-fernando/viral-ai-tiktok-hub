(function(){
  if (window.__tgLeadBarLoaded) return;
  window.__tgLeadBarLoaded = true;

  var path = (location.pathname || '').toLowerCase();
  var hostPath = (location.href || '').toLowerCase();
  var lang = ((document.documentElement && document.documentElement.lang) || 'pt').toLowerCase();
  var hubBase = 'https://jr-fernando.github.io/viral-ai-tiktok-hub';

  var cfg = {
    badge: '🆓 TESTE GRÁTIS',
    text: 'Libere sua Prévia Grátis em 2s direto no Bot Oficial do Telegram (sem cadastro)',
    botLabel: '🤖 Testar Grátis no Bot',
    botUrl: 'https://t.me/DivulgaTurboBRBot?start=free_sticky_v2',
    shareLabel: '🔓 Cofre Bônus',
    shareUrl: hubBase + '/desbloquear-bonus-gratis-telegram.html',
    chanLabel: '📢 Canal Grátis (306+)',
    chanUrl: 'https://t.me/VitrineDivulgaTurbo',
    modalTitle: '🎁 Espere! Pegue Sua Amostra Grátis no Telegram em 1 Clique',
    modalDesc: 'Toque em COMEÇAR dentro do nosso robô 24h para receber o material gratuito instantaneamente (zero e-mail, zero cartão):'
  };

  if (lang.indexOf('en') === 0 || hostPath.indexOf('free-') !== -1 || hostPath.indexOf('us-') !== -1 || path.indexOf('/en.html') !== -1 || hostPath.indexOf('telegram-ad-network') !== -1) {
    var enBot = (hostPath.indexOf('remote') !== -1 || hostPath.indexOf('job') !== -1 || hostPath.indexOf('gig') !== -1 || hostPath.indexOf('rater') !== -1) ? 'https://t.me/RemoteAIGigsUSDVIPBot?start=free_en_jobs' : (hostPath.indexOf('shop') !== -1) ? 'https://t.me/FacelessTikTokShopBot?start=free_en_shop' : (hostPath.indexOf('veo') !== -1 || hostPath.indexOf('tiktok') !== -1) ? 'https://t.me/AIPromptsIncomeBot?start=free_en_veo' : 'https://t.me/PromoBlastAdsBot?start=free_en_ads';
    cfg = {
      badge: '🆓 FREE BOT ACCESS',
      text: 'Tap START inside our 24/7 Telegram Bot to unlock free AI templates instantly',
      botLabel: '🤖 Start Free Bot',
      botUrl: enBot,
      shareLabel: '📤 Share on TG',
      shareUrl: 'https://t.me/share/url?url=' + encodeURIComponent(enBot) + '&text=' + encodeURIComponent('🎁 Free AI Video Prompts & Telegram Growth Bot — tap START to test for free:'),
      chanLabel: '📢 Free Channel',
      chanUrl: 'https://t.me/PromoBlastShowcase',
      modalTitle: '🎁 Before You Leave: Unlock Your Free Starter Kit on Telegram!',
      modalDesc: 'No email or signup needed. Tap START inside our automated Telegram assistant to claim your free sample right now:'
    };
  } else if (lang.indexOf('es') === 0 || hostPath.indexOf('canales-') !== -1 || hostPath.indexOf('ganar-dinero') !== -1 || path.indexOf('/es.html') !== -1 || path.indexOf('/mx.html') !== -1) {
    var esBot = (hostPath.indexOf('whatsapp') !== -1 || hostPath.indexOf('micro') !== -1 || hostPath.indexOf('negocio') !== -1) ? 'https://t.me/NegociosIAMexicoBot?start=free_es_b2b' : (hostPath.indexOf('mexico') !== -1 || path.indexOf('mx') !== -1) ? 'https://t.me/IngresosTikTokMXBot?start=free_es_mx' : 'https://t.me/CanalesFacelessESBot?start=free_es_eu';
    cfg = {
      badge: '🆓 PRUEBA GRATIS',
      text: 'Toca INICIAR en nuestro Bot de Telegram y recibe la guía gratis al instante',
      botLabel: '🤖 Abrir Bot Gratis',
      botUrl: esBot,
      shareLabel: '📤 Compartir',
      shareUrl: 'https://t.me/share/url?url=' + encodeURIComponent(esBot) + '&text=' + encodeURIComponent('🎁 Bot gratis de Canales Sin Rostro e IA en Telegram — pruébalo aquí:'),
      chanLabel: '📢 Canal Gratis',
      chanUrl: 'https://t.me/VitrineDivulgaTurbo',
      modalTitle: '🎁 Antes de salir: descarga tu Guía Gratis en Telegram (1 Clic)',
      modalDesc: 'Sin correo ni registro. Abre nuestro asistente 24/7 o únete al canal gratuito:'
    };
  } else if (hostPath.indexOf('frutas') !== -1 || hostPath.indexOf('historinhas') !== -1 || hostPath.indexOf('anima') !== -1) {
    cfg.text = '🍊 Veja Cenas Ilustrativas 3D Grátis em 2s dentro do Bot no Telegram';
    cfg.botLabel = '🍊 Testar Grátis no Bot';
    cfg.botUrl = 'https://t.me/AnimaHistoriasTVBot?start=free_3d_v2';
  } else if (hostPath.indexOf('veo3') !== -1 || hostPath.indexOf('veo-3') !== -1 || hostPath.indexOf('dark') !== -1 || hostPath.indexOf('rpm') !== -1) {
    cfg.text = '🎬 Receba o Manual Ilustrado Veo 3 & Nichos Dark Grátis no Bot';
    cfg.botLabel = '🎬 Receber Grátis no Bot';
    cfg.botUrl = hostPath.indexOf('rpm') !== -1 || hostPath.indexOf('dark') !== -1 ? 'https://t.me/Rendaextratiktokbot?start=free_dark_v2' : 'https://t.me/videosviraisiabot?start=free_veo3_v2';
  } else if (hostPath.indexOf('sacolinha') !== -1 || hostPath.indexOf('tiktok-shop') !== -1) {
    cfg.text = '🛍️ Destrave Roteiros 22s & Amostras Grátis do TikTok Shop direto no Bot';
    cfg.botLabel = '🛍️ Testar Grátis no Bot';
    cfg.botUrl = 'https://t.me/CentralDivulgaTurboBot?start=free_shop_v2';
  } else if (hostPath.indexOf('shopee') !== -1 || hostPath.indexOf('22s') !== -1 || hostPath.indexOf('ganchos') !== -1) {
    cfg.text = '🛍️ Destrave Roteiros Shopee & Mídia Kit de Divulgação Grátis no Bot';
    cfg.botLabel = '⚡ Abrir Grátis no Bot';
    cfg.botUrl = (hostPath.indexOf('22s') !== -1 || hostPath.indexOf('ganchos') !== -1) ? 'https://t.me/Criativosviraisbot?start=free_hooks_v2' : 'https://t.me/DivulgaTurboBRBot?start=free_shopee_v2';
  } else if (hostPath.indexOf('whatsapp') !== -1 || hostPath.indexOf('secretaria') !== -1 || hostPath.indexOf('micro-servicos') !== -1) {
    cfg.text = '🤖 Receba Demonstração Grátis de Secretária IA 24h direto no Bot';
    cfg.botLabel = '🤖 Testar Grátis no Bot';
    cfg.botUrl = 'https://t.me/AtendeBotB2BProBot?start=free_b2b_v2';
  } else if (hostPath.indexOf('bugs') !== -1 || hostPath.indexOf('passagens') !== -1 || hostPath.indexOf('cupons') !== -1) {
    cfg.text = '⚡ Ative Alertas Grátis de Cupons, Passagens & Bugs no Telegram';
    cfg.botLabel = '⚡ Ativar Grátis no Bot';
    cfg.botUrl = 'https://t.me/RadarOfertasCuponsBot?start=free_bugs_v2';
  } else if (hostPath.indexOf('vagas') !== -1 || hostPath.indexOf('ats') !== -1 || hostPath.indexOf('avaliador') !== -1) {
    cfg.text = '💵 Receba Grátis o Guia de Avaliador de IA em Dólar + Teste ATS no Bot';
    cfg.botLabel = '💵 Testar Grátis no Bot';
    cfg.botUrl = 'https://t.me/VagasHomeOfficeDolarBot?start=free_vagas_v2';
  } else if (hostPath.indexOf('concursos') !== -1) {
    cfg.text = '📚 Gere Flashcards & Revisão 80/20 Grátis com IA no Telegram';
    cfg.botLabel = '📚 Testar Grátis no Bot';
    cfg.botUrl = 'https://t.me/rendacomiabot?start=free_edu_v2';
  } else if (hostPath.indexOf('macros') !== -1 || hostPath.indexOf('calorias') !== -1) {
    cfg.text = '🥗 Teste Grátis o Coach de Calorias & Macros por Foto IA no Telegram';
    cfg.botLabel = '📸 Testar Grátis no Bot';
    cfg.botUrl = 'https://t.me/RadarOfertasCuponsBot?start=free_fit_v2';
  }

  var css = document.createElement('style');
  css.textContent =
    '#tg-lead-bar{position:fixed;left:10px;right:10px;bottom:10px;z-index:9998;max-width:960px;margin:0 auto;background:rgba(7,13,26,0.97);backdrop-filter:blur(12px);border:1.5px solid rgba(16,185,129,0.65);border-radius:16px;padding:10px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:9px;box-shadow:0 16px 38px rgba(0,0,0,0.72);font-family:Inter,system-ui,sans-serif}' +
    '#tg-lead-bar .tl-left{display:flex;align-items:center;gap:8px;flex:1;min-width:210px}' +
    '#tg-lead-bar .tl-badge{background:rgba(16,185,129,0.22);border:1px solid #10b981;color:#6ee7b7;font-size:0.71rem;font-weight:900;padding:3px 8px;border-radius:999px;white-space:nowrap}' +
    '#tg-lead-bar .tl-txt{color:#f8fafc;font-size:0.84rem;font-weight:700;line-height:1.3}' +
    '#tg-lead-bar .tl-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap}' +
    '#tg-lead-bar a.tl-b1{background:linear-gradient(135deg,#10b981,#34d399);color:#02140b;text-decoration:none;font-weight:900;font-size:0.83rem;padding:9px 14px;border-radius:11px;white-space:nowrap;box-shadow:0 6px 18px rgba(16,185,129,0.3)}' +
    '#tg-lead-bar a.tl-bs{background:rgba(245,158,11,0.18);border:1px solid #fbbf24;color:#fef08a;text-decoration:none;font-weight:800;font-size:0.79rem;padding:8px 11px;border-radius:11px;white-space:nowrap}' +
    '#tg-lead-bar a.tl-b2{background:rgba(56,189,248,0.14);border:1px solid #38bdf8;color:#e0f2fe;text-decoration:none;font-weight:800;font-size:0.79rem;padding:8px 11px;border-radius:11px;white-space:nowrap}' +
    '#tg-lead-bar button.tl-x{background:transparent;border:none;color:#94a3b8;font-size:1.05rem;cursor:pointer;padding:2px 5px}' +
    'body{padding-bottom:94px !important}' +
    '#tg-exit-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,6,17,0.84);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,sans-serif}' +
    '#tg-exit-modal .em-card{max-width:480px;width:100%;background:#0d1527;border:1.5px solid rgba(16,185,129,0.6);border-radius:20px;padding:24px;box-shadow:0 22px 54px rgba(0,0,0,0.85);position:relative}' +
    '#tg-exit-modal h3{color:#f8fafc;font-size:1.18rem;margin:0 0 8px;line-height:1.25}' +
    '#tg-exit-modal p{color:#cbd5e1;font-size:0.9rem;margin:0 0 16px;line-height:1.5}' +
    '#tg-exit-modal .em-btns{display:grid;gap:10px}' +
    '#tg-exit-modal a{display:block;text-align:center;text-decoration:none;padding:13px 16px;border-radius:13px;font-weight:900;font-size:0.92rem}' +
    '#tg-exit-modal a.em1{background:linear-gradient(135deg,#10b981,#34d399);color:#03150c}' +
    '#tg-exit-modal a.em2{background:rgba(245,158,11,0.18);border:1.5px solid #fbbf24;color:#fef08a}' +
    '#tg-exit-modal a.em3{background:rgba(56,189,248,0.14);border:1.5px solid #38bdf8;color:#e0f2fe}' +
    '#tg-exit-modal button.em-close{position:absolute;top:12px;right:14px;background:transparent;border:none;color:#94a3b8;font-size:1.2rem;cursor:pointer}';
  document.head.appendChild(css);

  if (sessionStorage.getItem('tgLeadBarClosed') !== '1') {
    var bar = document.createElement('div');
    bar.id = 'tg-lead-bar';
    bar.innerHTML =
      '<div class="tl-left"><span class="tl-badge">' + cfg.badge + '</span><span class="tl-txt">' + cfg.text + '</span></div>' +
      '<div class="tl-actions">' +
      '<a class="tl-b1" href="' + cfg.botUrl + '" target="_blank" rel="noopener">' + cfg.botLabel + '</a>' +
      '<a class="tl-bs" href="' + cfg.shareUrl + '" target="_blank" rel="noopener">' + cfg.shareLabel + '</a>' +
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
    '<a class="em1" href="' + cfg.botUrl + '_exit" target="_blank" rel="noopener">' + cfg.botLabel + ' (100% Grátis)</a>' +
    '<a class="em2" href="' + cfg.shareUrl + '" target="_blank" rel="noopener">' + cfg.shareLabel + ' (+50 Prompts & PDFs)</a>' +
    '<a class="em3" href="' + cfg.chanUrl + '" target="_blank" rel="noopener">' + cfg.chanLabel + '</a>' +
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
