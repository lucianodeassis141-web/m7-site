/* Aviso de cookies e Google Analytics da M7. Sem "Aceitar", nada vai para o Google. */
(function(){
'use strict';
var ID = 'G-XH9J90PRBL', CHAVE = 'm7-cookies-v1', ligado = false;
function le(){ try{ return localStorage.getItem(CHAVE); }catch(e){ return null; } }
function grava(v){ try{ localStorage.setItem(CHAVE, v); }catch(e){} }
window.dataLayer = window.dataLayer || [];
function gtag(){ window.dataLayer.push(arguments); }
function liga(){
  window['ga-disable-' + ID] = false;
  if(ligado) return;
  ligado = true;
  var s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', ID);
}
function desliga(){
  window['ga-disable-' + ID] = true;
  document.cookie.split(';').forEach(function(c){
    var n = c.split('=')[0].trim();
    if(n.indexOf('_ga') === 0){
      ['', location.hostname, '.' + location.hostname.replace(/^www\./, '')].forEach(function(d){
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    }
  });
}
window.m7evento = function(nome, params){
  if(ligado && le() === 'sim') gtag('event', nome, params || {});
};

var css = '.m7-ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:560px;margin:0 auto;' +
  'background:#111;color:#E9E9E6;border:1.5px solid #2C2C2C;border-radius:16px;padding:14px 16px;' +
  'display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;font-size:14px;line-height:1.45;' +
  'box-shadow:0 10px 30px rgba(0,0,0,.35)}' +
  '.m7-ck p{margin:0;flex:1 1 260px}' +
  '.m7-ck div{display:flex;gap:8px;margin-left:auto}' +
  '.m7-ck button{font:inherit;font-weight:700;min-height:44px;padding:0 16px;border-radius:10px;cursor:pointer}' +
  '.m7-ck .ck-nao{background:transparent;color:#E9E9E6;border:1.5px solid #4A4A48}' +
  '.m7-ck .ck-sim{background:var(--verde,#7ED957);color:#000;border:0}' +
  '.m7-ck a{color:#fff;text-decoration:underline}' +
  '.link-cookies{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}' +
  '@media(max-width:720px){.m7-ck{left:8px;right:8px;bottom:8px;padding:12px 14px;font-size:13px;gap:8px}.m7-ck p{flex-basis:100%}.m7-ck div{width:100%;margin-left:0}.m7-ck button{flex:1}}' +
  'body:has(.m7-ck){padding-bottom:170px}';
var aviso = null;
function mostra(){
  if(aviso) return;
  if(!document.getElementById('m7-ck-css')){
    var st = document.createElement('style'); st.id = 'm7-ck-css'; st.textContent = css; document.head.appendChild(st);
  }
  aviso = document.createElement('div');
  aviso.className = 'm7-ck'; aviso.setAttribute('role', 'dialog'); aviso.setAttribute('aria-label', 'Aviso de cookies');
  aviso.innerHTML = '<p>Usamos cookies para agilizar a sua experiência de compra. ' +
    '<a href="/privacidade/">Saiba mais</a></p>' +
    '<div><button type="button" class="ck-nao">Recusar</button><button type="button" class="ck-sim">Aceitar</button></div>';
  aviso.querySelector('.ck-sim').onclick = function(){ grava('sim'); fecha(); liga(); };
  aviso.querySelector('.ck-nao').onclick = function(){ grava('nao'); fecha(); desliga(); };
  document.body.appendChild(aviso);
}
function fecha(){ if(aviso){ aviso.remove(); aviso = null; } }

document.addEventListener('click', function(ev){
  var b = ev.target.closest && ev.target.closest('[data-cookies]');
  if(b){ ev.preventDefault(); mostra(); }
});
var escolha = le();
if(escolha === 'sim') liga();
else if(escolha !== 'nao'){
  if(document.body) mostra(); else document.addEventListener('DOMContentLoaded', mostra);
}
if(!document.getElementById('m7-ck-css')){
  var st0 = document.createElement('style'); st0.id = 'm7-ck-css'; st0.textContent = css; document.head.appendChild(st0);
}
})();
