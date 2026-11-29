(function(){
var K='mh_lang';
window.LANG=function(){return localStorage.getItem(K)||'ar'};
window.T=function(a,e){return LANG()==='ar'?a:e};
window.setLang=function(l){localStorage.setItem(K,l);apply()};
window.apply=function(){var l=LANG(),h=document.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-ar]').forEach(function(e){e.textContent=e.dataset[l]});
 document.querySelectorAll('[data-ph-ar]').forEach(function(e){e.placeholder=l==='ar'?e.dataset.phAr:e.dataset.phEn});
 document.querySelectorAll('[data-title-ar]').forEach(function(e){document.title=l==='ar'?e.dataset.titleAr:e.dataset.titleEn});
 document.querySelectorAll('.langbtn').forEach(function(b){b.textContent=l==='ar'?'English':'العربية'});
 document.dispatchEvent(new Event('langchange'))};
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('.langbtn').forEach(function(b){b.onclick=function(){setLang(LANG()==='ar'?'en':'ar')}});apply()});
})();
