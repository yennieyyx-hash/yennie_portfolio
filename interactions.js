'use strict';
function albumPage(album,n){const pages=[...album.querySelectorAll('[data-album-page]')];const i=Math.max(0,Math.min(pages.length-1,n));album.dataset.current=String(i);pages.forEach((p,j)=>p.hidden=j!==i);album.querySelector('[data-album-position]').textContent=`${String(i+1).padStart(2,'0')} / ${String(pages.length).padStart(2,'0')}`;album.querySelector('[data-album-prev]').disabled=i===0;album.querySelector('[data-album-next]').disabled=i===pages.length-1;}
document.querySelectorAll('[data-album]').forEach(a=>{albumPage(a,0);a.addEventListener('click',e=>{if(e.target.closest('[data-album-prev]'))albumPage(a,Number(a.dataset.current)-1);if(e.target.closest('[data-album-next]'))albumPage(a,Number(a.dataset.current)+1)});a.addEventListener('keydown',e=>{if(e.target.matches('input,textarea'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();albumPage(a,Number(a.dataset.current)+(e.key==='ArrowRight'?1:-1))}});let x=0,y=0;a.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,input'))return;x=e.clientX;y=e.clientY});a.addEventListener('pointerup',e=>{if(e.target.closest('button,a,input')||getSelection()?.toString())return;const dx=e.clientX-x,dy=e.clientY-y;if(Math.abs(dx)>80&&Math.abs(dx)>Math.abs(dy)*1.4)albumPage(a,Number(a.dataset.current)+(dx<0?1:-1))})});
function showChat(widget){const message=widget.querySelector('.chat-message[hidden]');if(message)message.hidden=false;const button=widget.querySelector('.chat-next');button.textContent=widget.querySelector('.chat-message[hidden]')?'继续对话 ＋':'再看一次 ↺';if(!message){widget.querySelectorAll('.chat-message').forEach(m=>m.hidden=true);button.textContent='点击展开对话 ＋'}}
document.querySelectorAll('.chat-demo').forEach(w=>{w.querySelector('.chat-next').onclick=()=>showChat(w);w.querySelector('.chat-body').addEventListener('click',e=>{if(!e.target.closest('a'))showChat(w)});w.querySelector('.chat-body').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showChat(w)}})});
document.querySelectorAll('.experience-card').forEach(c=>{function update(){const n=c.querySelectorAll('input:checked').length;c.querySelector('.experience-result').textContent=n?`已记录 ${n} 项体验，合拍就记住这一款。`:'合拍，就记住这一款。'}c.addEventListener('change',update);c.querySelector('.experience-reset').onclick=()=>{c.querySelectorAll('input').forEach(x=>x.checked=false);update()}});
document.addEventListener('click',e=>{const tab=e.target.closest('[data-phone-tab]');if(tab){const phone=tab.closest('.phone-model');phone.querySelectorAll('[data-phone-view]').forEach(v=>v.hidden=v.dataset.phoneView!==tab.dataset.phoneTab);phone.querySelectorAll('.phone-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.phoneTab===tab.dataset.phoneTab))}const rec=e.target.closest('.phone-record');if(rec){const phone=rec.closest('.phone-model');phone.querySelectorAll('.record-status').forEach(s=>s.textContent='今日护理已记录 ✓');rec.textContent='已完成今日护理 ✓';rec.disabled=true}const kit=e.target.closest('.kit-toggle');if(kit){const closed=kit.closest('.kit-display').classList.toggle('is-closed');kit.textContent=closed?'打开护理盒 ↗':'合上护理盒 ↗';kit.setAttribute('aria-expanded',String(!closed))}const envelope=e.target.closest('.envelope-toggle');if(envelope){const open=envelope.closest('.envelope-widget').classList.toggle('is-open');envelope.setAttribute('aria-expanded',String(open));envelope.textContent=open?'收起信件 ↘':'打开信封 ↗'}});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('[data-tilt]').forEach(el=>{el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;const target=el.querySelector('.phone-model,.kit-scene');if(target)target.style.transform=`rotateX(${-y*10}deg) rotateY(${x*16}deg) rotateZ(-3deg)`});el.addEventListener('pointerleave',()=>{const target=el.querySelector('.phone-model,.kit-scene');if(target)target.style.transform=''})});
document.querySelectorAll('.load-instagram[data-instagram-url]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.loaded) return;
    const url = button.dataset.instagramUrl;
    const stage = button.parentElement.querySelector('.instagram-embed-stage');
    const post = document.createElement('blockquote');
    post.className = 'instagram-media';
    post.dataset.instgrmPermalink = url;
    post.dataset.instgrmVersion = '14';

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = '在 Instagram 查看视频 ↗';
    post.appendChild(link);
    stage.appendChild(post);

    button.dataset.loaded = 'true';
    button.setAttribute('aria-expanded', 'true');
    button.textContent = 'Instagram 视频';
    if (window.instgrm?.Embeds) {
      window.instgrm.Embeds.process();
    } else {
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.instagram.com/embed.js';
      stage.appendChild(script);
    }
  });
});
