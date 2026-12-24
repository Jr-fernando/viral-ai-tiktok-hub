/*! Telegram 24/7 AI Receptionist Widget v1.1.0 | Dual App + Telegram Web (Zero-Install) | MIT */
(function(){
  if(window.__TG_AI_RECEPTIONIST_LOADED__)return;
  window.__TG_AI_RECEPTIONIST_LOADED__=true;
  var s=document.currentScript||document.querySelector('script[data-bot]');
  var bot=(s&&s.getAttribute('data-bot'))||'AtendeBotB2BProBot';
  bot=bot.replace(/^@/,'');
  var color=(s&&s.getAttribute('data-color'))||'#10b981';
  var lang=(s&&s.getAttribute('data-lang'))||((navigator.language||'pt').toLowerCase().indexOf('pt')===0?'pt':((navigator.language||'').toLowerCase().indexOf('es')===0?'es':'en'));
  var copy={
    pt:{btn:'💬 Atendimento IA 24h',title:'Secretária IA 24h Online',sub:'Escolha como prefere falar agora (responde em 3 segundos):',app:'📱 Abrir no App Telegram',web:'💻 Abrir no Navegador (Sem Instalar)',own:'⚡ Ter essa Secretária IA por R$ 9,90 PIX'},
    en:{btn:'💬 24/7 AI Assistant',title:'24/7 AI Receptionist Online',sub:'Choose how to start chatting right now (instant reply):',app:'📱 Open in Telegram App',web:'💻 Open in Browser (No Install)',own:'⚡ Get This AI Widget for Your Site'},
    es:{btn:'💬 Asistente IA 24/7',title:'Secretaria IA 24/7 en Línea',sub:'Elige cómo chatear ahora mismo (respuesta en 3 segundos):',app:'📱 Abrir en la App Telegram',web:'💻 Abrir en el Navegador (Sin Instalar)',own:'⚡ Activar Secretaria IA para Mi Negocio'}
  }[lang]||{};
  var fab=document.createElement('button');
  fab.type='button';
  fab.textContent=(s&&s.getAttribute('data-label'))||copy.btn;
  fab.style.cssText='position:fixed;right:18px;bottom:18px;z-index:2147483000;background:'+color+';color:#04130d;font:800 14px/1.2 system-ui,sans-serif;padding:13px 18px;border:none;border-radius:999px;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.38);';
  var box=document.createElement('div');
  box.style.cssText='display:none;position:fixed;right:18px;bottom:72px;z-index:2147483001;width:310px;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:18px;padding:16px;font:14px/1.45 system-ui,sans-serif;box-shadow:0 16px 40px rgba(0,0,0,.5);';
  var ownUrl=lang==='pt'?'https://jr-fernando.github.io/ativar-secretaria-ia-24h-google-maps-pix-990/':(lang==='es'?'https://jr-fernando.github.io/simulador-ao-vivo-secretaria-ia-24h-google-maps-2027/?lang=es':'https://jr-fernando.github.io/instant-500-google-veo-3-prompts-telegram-ads-usd/');
  box.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;"><strong style="font-size:15px;">'+copy.title+'</strong><button type="button" id="__tg_ai_x" style="background:none;border:none;color:#94a3b8;font-size:18px;cursor:pointer;">×</button></div>'
    +'<p style="margin:0 0 12px;color:#cbd5e1;font-size:13px;">'+copy.sub+'</p>'
    +'<a href="https://t.me/'+bot+'" target="_blank" rel="noopener" style="display:block;text-align:center;background:'+color+';color:#04130d;font-weight:800;padding:10px 12px;border-radius:10px;text-decoration:none;margin-bottom:8px;">'+copy.app+'</a>'
    +'<a href="https://web.telegram.org/k/#@'+bot+'" target="_blank" rel="noopener" style="display:block;text-align:center;background:#1e293b;color:#f1f5f9;border:1px solid #475569;font-weight:700;padding:9px 12px;border-radius:10px;text-decoration:none;margin-bottom:10px;">'+copy.web+'</a>'
    +'<a href="'+ownUrl+'" target="_blank" rel="noopener" style="display:block;text-align:center;color:#fbbf24;font-size:12px;font-weight:700;text-decoration:none;">'+copy.own+'</a>';
  fab.onclick=function(){box.style.display=box.style.display==='none'?'block':'none';};
  document.body.appendChild(fab);
  document.body.appendChild(box);
  var x=document.getElementById('__tg_ai_x');
  if(x)x.onclick=function(){box.style.display='none';};
})();
