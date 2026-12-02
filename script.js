(function(){
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}
  var tt=document.getElementById('toast'),tm;
  function toast(t){tt.textContent=t;tt.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){tt.classList.remove('on')},3200)}

  /* foto */
  var fi=document.createElement('input');fi.type='file';fi.accept='image/*';var cur=null;
  function show(el,src){var i=el.querySelector('img');if(!i){i=document.createElement('img');i.alt='';el.appendChild(i)}i.src=src;el.classList.add('has')}
  document.querySelectorAll('.ph').forEach(function(el){
    var s=get('sofie:'+el.dataset.key);if(s)show(el,s);
    var o=function(){cur=el;fi.value='';fi.click()};
    el.addEventListener('click',o);
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();o()}});
  });
  fi.addEventListener('change',function(){
    var f=fi.files[0];if(!f||!cur)return;var el=cur,r=new FileReader();
    r.onload=function(){var im=new Image();im.onload=function(){
      var sc=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');
      c.width=im.width*sc;c.height=im.height*sc;c.getContext('2d').drawImage(im,0,0,c.width,c.height);
      var d=c.toDataURL('image/jpeg',.8);show(el,d);if(!set('sofie:'+el.dataset.key,d))toast('Foto tampil, tapi penyimpanan browser penuh.');
    };im.src=r.result};r.readAsDataURL(f);
  });

  /* form -> email */
  document.getElementById('form').addEventListener('submit',function(e){
    e.preventDefault();
    var n=document.getElementById('n').value.trim(),em=document.getElementById('e').value.trim(),m=document.getElementById('m').value.trim();
    if(!n||!m){toast('Isi nama dan pesan dulu ya.');return}
    var body='Halo Sofie,\n\n'+m+'\n\nSalam,\n'+n+(em?'\n'+em:'');
    window.location.href='mailto:sofiyanifauziah@gmail.com?subject='+encodeURIComponent('Pesan dari '+n+' (portfolio)')+'&body='+encodeURIComponent(body);
    toast('Membuka aplikasi emailmu…');
  });

  /* muncul halus */
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
    rv.forEach(function(n){io.observe(n)});
  }else rv.forEach(function(n){n.classList.add('in')});
})();
