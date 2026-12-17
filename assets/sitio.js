/* Aviso de cookies y analítica sin cookies. Se carga en todas las páginas. */
(function(){
  /* Analítica: GoatCounter es gratis y no usa cookies. Para activarla, poné acá
     el código de tu cuenta (ej.: 'dcl' si la dirección es https://dcl.goatcounter.com). */
  var GOATCOUNTER='';
  if(GOATCOUNTER&&location.hostname==='7dcl.github.io'){
    var s=document.createElement('script');s.async=true;
    s.src='https://gc.zgo.at/count.js';
    s.setAttribute('data-goatcounter','https://'+GOATCOUNTER+'.goatcounter.com/count');
    document.head.appendChild(s);
  }

  /* Aviso informativo: no bloquea la página y se muestra una sola vez. */
  var KEY='dcl-aviso-cookies';
  try{if(localStorage.getItem(KEY))return}catch(_){return}
  var raiz=(document.currentScript&&document.currentScript.src.replace(/assets\/sitio\.js.*$/,''))||'/';
  var d=document.createElement('div');
  d.className='aviso-cookies';d.setAttribute('role','region');d.setAttribute('aria-label','Aviso de cookies');
  d.innerHTML='<p>Sin cookies de seguimiento: solo recordamos si elegiste modo claro u oscuro. <a href="'+raiz+'privacidad/#cookies">Más info</a></p><button type="button">Entendido</button>';
  var st=document.createElement('style');
  st.textContent='.aviso-cookies{position:fixed;left:max(16px,env(safe-area-inset-left,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:30;max-width:min(440px,calc(100% - 110px));display:flex;gap:12px;align-items:center;background:#241810;color:#f6e8d6;border:1px solid rgba(227,163,93,.35);border-radius:12px;padding:12px 14px;font:14px/1.45 "Instrument Sans","Segoe UI",system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35)}'+
    '.aviso-cookies p{margin:0}.aviso-cookies a{color:#e3a35d;font-weight:600}'+
    '.aviso-cookies button{flex:none;background:#e3a35d;color:#241810;border:0;border-radius:8px;padding:9px 12px;font:600 14px "Instrument Sans","Segoe UI",sans-serif;cursor:pointer}'+
    '@media (max-width:480px){.aviso-cookies{max-width:calc(100% - 92px);font-size:13px;padding:10px 12px;gap:10px}.aviso-cookies button{padding:8px 10px;font-size:13px}}';
  document.head.appendChild(st);
  d.querySelector('button').addEventListener('click',function(){try{localStorage.setItem(KEY,'1')}catch(_){}d.remove()});
  document.body.appendChild(d);
})();
