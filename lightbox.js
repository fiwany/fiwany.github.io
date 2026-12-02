/* tap a gallery photo to see it large (bound directly so iOS Safari fires the tap) */
(function(){
function open(e){
  var im=e.currentTarget; e.preventDefault();
  var o=document.createElement('div'); o.className='lbx'; o.setAttribute('role','dialog'); o.setAttribute('aria-label',im.alt||'Photo');
  o.innerHTML='<img alt=""><button type="button" aria-label="Close">×</button>';
  var big=o.querySelector('img'); big.src=im.currentSrc||im.src; big.alt=im.alt||'';
  function close(){ o.classList.remove('on'); setTimeout(function(){o.remove();},200); document.removeEventListener('keydown',esc); }
  function esc(k){ if(k.key==='Escape') close(); }
  o.addEventListener('click',close); document.addEventListener('keydown',esc);
  document.body.appendChild(o); requestAnimationFrame(function(){o.classList.add('on');}); o.querySelector('button').focus();
}
function bind(root){ (root||document).querySelectorAll('.jgrid img').forEach(function(im){ if(im.dataset.lbx) return; im.dataset.lbx=1; im.setAttribute('tabindex','0'); im.addEventListener('click',open); im.addEventListener('keydown',function(k){ if(k.key==='Enter') open(k); }); }); }
window.fwZoom=bind;
if(document.readyState!=='loading') bind(); else document.addEventListener('DOMContentLoaded',function(){bind();});
new MutationObserver(function(){bind();}).observe(document.documentElement,{childList:true,subtree:true});
})();

/* r71: on desktop, shrink a section's photos until the whole section fits one screen */
(function(){
  if(!document.body.classList.contains('proj')) return;
  var SKIP='.ver,.phone,.phonefig,.laptop,.gvlaps,.jgrid,.mbfin,.pinwrap,.feed2,.ptop,.scroller';
  var MIN=200, HEAD=80, PAD=24;
  function imgs(s){return Array.prototype.filter.call(s.querySelectorAll('figure > img'),function(i){return !i.closest(SKIP)})}
  function apply(list,cap){list.forEach(function(i){
    var f=i.parentElement;
    if(cap){i.style.setProperty('max-height',cap+'px','important');i.style.setProperty('width','auto','important');i.style.setProperty('max-width','100%','important');i.style.setProperty('aspect-ratio','auto','important');f.classList.add('capd')}
    else{i.style.removeProperty('max-height');i.style.removeProperty('width');i.style.removeProperty('max-width');i.style.removeProperty('aspect-ratio');f.classList.remove('capd')}
  })}
  function fit(){
    var desk=window.innerWidth>900 && window.matchMedia('(hover:hover)').matches;
    var avail=window.innerHeight-HEAD-PAD;
    document.querySelectorAll('main section.blk').forEach(function(s){
      var list=imgs(s); apply(list,0); if(!desk||!list.length||s.querySelector('.nofit')) return;
      if(s.getBoundingClientRect().height<=avail) return;
      var lo=MIN, hi=Math.max.apply(null,list.map(function(i){return i.getBoundingClientRect().height}));
      if(hi<=MIN) return;
      apply(list,lo); if(s.getBoundingClientRect().height>avail) return; /* can't fit: leave at full size */
      for(var k=0;k<9;k++){var mid=Math.round((lo+hi)/2);apply(list,mid);if(s.getBoundingClientRect().height<=avail) lo=mid; else hi=mid}
      apply(list,lo);
    });
  }
  var t; function later(){clearTimeout(t);t=setTimeout(fit,120)}
  window.addEventListener('load',fit); window.addEventListener('resize',later);
  document.addEventListener('load',function(e){if(e.target.tagName==='IMG')later()},true);
  var m=document.querySelector('main'); if(m) new MutationObserver(later).observe(m,{childList:true,subtree:true});
})();
