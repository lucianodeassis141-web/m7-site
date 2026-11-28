/* Carrinho das páginas de produto e categoria. Mesma chave do catálogo (m7-carrinho-v1):
   o que se adiciona aqui aparece no carrinho do catálogo, e o pedido sai de lá. */
(function(){
'use strict';
var CHAVE = 'm7-carrinho-v1', ZAP = '5537999134023';
function le(){ try{ return JSON.parse(localStorage.getItem(CHAVE) || '{}') || {}; }catch(e){ return {}; } }
function grava(c){ try{ localStorage.setItem(CHAVE, JSON.stringify(c)); }catch(e){} }
function conta(){
  var c = le(), v = 0;
  Object.keys(c).forEach(function(k){ v += parseInt(c[k],10) || 0; });
  var el = document.getElementById('carrinho-n'); if(el) el.textContent = v;
  Array.prototype.forEach.call(document.querySelectorAll('.card'), function(card){
    card.classList.toggle('no-carrinho', !!c[card.getAttribute('data-cod')]);
  });
}
var tT;
function toast(h){
  var el = document.getElementById('toast'); if(!el) return;
  el.innerHTML = h; el.classList.add('on'); clearTimeout(tT);
  tT = setTimeout(function(){ el.classList.remove('on'); }, 2600);
}
function esc(s){ return String(s).replace(/[&<>"]/g, function(x){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]; }); }
function qtdPerto(el){
  var cx = el.parentNode.querySelector('.qtd-i');
  return { campo: cx, q: Math.max(1, Math.min(9999, parseInt(cx && cx.value,10) || 1)) };
}
document.addEventListener('click', function(ev){
  var a = ev.target;
  var passo = a.closest && a.closest('[data-passo]');
  if(passo){
    var campo = passo.parentNode.querySelector('.qtd-i');
    campo.value = Math.max(1, Math.min(9999, (parseInt(campo.value,10) || 1) + (+passo.getAttribute('data-passo'))));
    return;
  }
  var add = a.closest && a.closest('[data-add-cod]');
  if(add){
    var x = qtdPerto(add), cod = add.getAttribute('data-add-cod'), c = le();
    c[cod] = Math.min(9999, (parseInt(c[cod],10) || 0) + x.q);
    grava(c); conta();
    if(x.campo) x.campo.value = 1;
    var nome = add.getAttribute('data-nome') || '';
    toast('<b>' + x.q + '×</b> ' + esc(nome.slice(0,44)) + (nome.length>44?'…':'') + ' no carrinho · <a href="/catalogo/#carrinho">ver</a>');
    var pr = parseFloat(add.getAttribute('data-preco')) || 0;
    if(window.m7evento) m7evento('add_to_cart', {currency:'BRL', value:Math.round(pr*x.q*100)/100,
      items:[{item_id:cod, item_name:nome, price:pr, quantity:x.q}]});
    var t = add.textContent; add.classList.add('ok'); add.textContent = 'Adicionado ✓';
    setTimeout(function(){ add.classList.remove('ok'); add.textContent = t; }, 1100);
    return;
  }
  var zap = a.closest && a.closest('[data-zap-cod]');
  if(zap){
    ev.preventDefault();
    var acao = document.querySelector('.md-acao .btn-add');
    var q = acao ? qtdPerto(acao).q : 1;
    var txt = 'Olá! Vi no catálogo online e quero pedir:\n' + q + 'x  CÓD. ' + zap.getAttribute('data-zap-cod') +
              '  ' + zap.getAttribute('data-nome') + '\nPodem confirmar se tem disponível?\n' + location.href;
    var pz = parseFloat(zap.getAttribute('data-preco')) || 0;
    if(window.m7evento) m7evento('generate_lead', {currency:'BRL', value:Math.round(pz*q*100)/100, origem:'pagina_produto',
      items:[{item_id:zap.getAttribute('data-zap-cod'), item_name:zap.getAttribute('data-nome'), price:pz, quantity:q}]});
    window.open('https://wa.me/' + ZAP + '?text=' + encodeURIComponent(txt), '_blank', 'noopener');
  }
});
document.addEventListener('change', function(ev){
  var c = ev.target;
  if(c.classList && c.classList.contains('qtd-i')) c.value = Math.max(1, Math.min(9999, parseInt(c.value,10) || 1));
});
window.addEventListener('storage', conta);
conta();
})();

(function(){ var b = document.querySelector('.busca input'); if(b) if(window.matchMedia('(max-width:720px)').matches) b.placeholder = 'Buscar'; })();
