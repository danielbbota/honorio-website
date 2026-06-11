/* ============================================================
   Apartamentos Honório — shared site behaviour
   ============================================================ */
(function(){
  "use strict";

  /* ---------- sticky nav ---------- */
  var nav = document.querySelector('.nav');
  function onScroll(){
    if(!nav) return;
    if(window.scrollY > 40) nav.classList.add('solid');
    else nav.classList.remove('solid');
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  /* ---------- mobile drawer ---------- */
  var drawer = document.getElementById('drawer');
  function openDrawer(){ if(drawer){ drawer.classList.add('open'); document.body.style.overflow='hidden'; } }
  function closeDrawer(){ if(drawer){ drawer.classList.remove('open'); document.body.style.overflow=''; } }
  document.querySelectorAll('[data-open-drawer]').forEach(function(b){ b.addEventListener('click', openDrawer); });
  document.querySelectorAll('[data-close-drawer]').forEach(function(b){ b.addEventListener('click', closeDrawer); });

  /* ---------- language switcher ---------- */
  var I18N = {
    en:{
      'nav.home':'Home','nav.rooms':'Rooms','nav.restaurant':'Restaurant','nav.promotions':'Promotions','nav.about':'About','nav.contact':'Contact',
      'cta.book':'Book Now','cta.reserve':'Reserve a Table',
      'lang.label':'EN'
    },
    fr:{
      'nav.home':'Accueil','nav.rooms':'Chambres','nav.restaurant':'Restaurant','nav.promotions':'Promotions','nav.about':'À propos','nav.contact':'Contact',
      'cta.book':'Réserver','cta.reserve':'Réserver une table',
      'lang.label':'FR'
    },
    pt:{
      'nav.home':'Início','nav.rooms':'Apartamentos','nav.restaurant':'Restaurante','nav.promotions':'Promoções','nav.about':'Sobre Nós','nav.contact':'Contacto',
      'cta.book':'Reservar','cta.reserve':'Reservar Mesa',
      'lang.label':'PT'
    }
  };
  var FLAGS = { en:'🇬🇧', fr:'🇫🇷', pt:'🇵🇹' };

  function applyLang(code){
    var dict = I18N[code] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var key = el.getAttribute('data-i18n');
      if(dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('.lang-current').forEach(function(el){ el.textContent = code.toUpperCase(); });
    document.querySelectorAll('[data-lang-opt]').forEach(function(b){
      b.classList.toggle('sel', b.getAttribute('data-lang-opt') === code);
    });
    document.documentElement.setAttribute('lang', code);
    try{ localStorage.setItem('honorio-lang', code); }catch(e){}
  }
  var savedLang = 'en';
  try{ savedLang = localStorage.getItem('honorio-lang') || 'en'; }catch(e){}

  document.querySelectorAll('[data-lang-opt]').forEach(function(b){
    b.addEventListener('click', function(){
      applyLang(b.getAttribute('data-lang-opt'));
      document.querySelectorAll('.lang').forEach(function(l){ l.classList.remove('open'); });
    });
  });

  var langWrap = document.querySelector('.lang');
  var langBtn = document.querySelector('.lang-btn');
  if(langBtn){
    langBtn.addEventListener('click', function(e){ e.stopPropagation(); langWrap.classList.toggle('open'); });
    document.addEventListener('click', function(){ langWrap.classList.remove('open'); });
  }
  applyLang(savedLang);

  /* ---------- carousels ---------- */
  document.querySelectorAll('[data-carousel]').forEach(function(car){
    var track = car.querySelector('.carousel-track');
    var prev = car.querySelector('[data-prev]');
    var next = car.querySelector('[data-next]');
    if(!track) return;
    function step(){
      var card = track.querySelector(':scope > *');
      if(!card) return 360;
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 22) || 22;
      return card.getBoundingClientRect().width + gap;
    }
    function update(){
      if(!prev||!next) return;
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 8;
    }
    if(prev) prev.addEventListener('click', function(){ track.scrollBy({left:-step(),behavior:'smooth'}); });
    if(next) next.addEventListener('click', function(){ track.scrollBy({left:step(),behavior:'smooth'}); });
    track.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- booking widget ---------- */
  document.querySelectorAll('[data-booking]').forEach(function(form){
    var arr = form.querySelector('[name=arrival]');
    var dep = form.querySelector('[name=departure]');
    var today = new Date().toISOString().split('T')[0];
    if(arr){ arr.min = today; }
    if(arr && dep){
      arr.addEventListener('change', function(){
        dep.min = arr.value || today;
        if(dep.value && dep.value < arr.value) dep.value = arr.value;
      });
    }
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var btn = form.querySelector('button[type=submit]');
      if(btn){
        var orig = btn.textContent;
        btn.textContent = 'Checking availability…';
        btn.disabled = true;
        setTimeout(function(){
          btn.textContent = '✓ Best price found — continue';
          setTimeout(function(){ btn.textContent = orig; btn.disabled = false; }, 2200);
        }, 1100);
      }
    });
  });

  /* ---------- scroll reveal ---------- */
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, {threshold:.12, rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  /* ---------- year ---------- */
  document.querySelectorAll('[data-year]').forEach(function(el){ el.textContent = new Date().getFullYear(); });

})();
