{
 // 화면을 내리면 위 메뉴에 바탕색. 전화·신청 버튼이 화면에 없을 때만 아래 전화 막대를 보인다
 const H=document.querySelector('header'),bar=document.querySelector('.bar'),seen=new Set();
 // 첫 화면: 문구만 보이다가 내리면 서서히 사라지고 그 자리에 홈페이지가 떠오른다. 움직임 줄이기를 켠 기기에서는 그냥 넘어간다
 const I=document.querySelector('.intro'),G=I&&I.parentNode,F=I&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(F){G.classList.add('fade');if(location.hash==='#home')document.getElementById('home').scrollIntoView({behavior:'instant'})}
 const c=n=>Math.min(1,Math.max(0,n)),ease=n=>n*n*(3-2*n);
 let now=-1,run=0,last=0;
 // 화면은 스크롤을 곧바로 따라가지 않고 조금 늦게 따라간다. 휠이 뚝뚝 움직여도 이어져 보인다
 const draw=p=>{
  H.classList.toggle('wait',p<.8);I.style.display=p<1?'':'none';
  I.style.backgroundColor=`rgba(255,255,255,${1-ease(c((p-.34)/.66))})`;
  for(const e of I.children)e.style.opacity=1-ease(c(p/.42));
  I.firstElementChild.style.transform=`translateY(${-28*ease(c(p/.42))}px)`;
 };
 const far=()=>c(scrollY/(G.offsetHeight-G.querySelector('.hero').offsetHeight));
 const step=t=>{
  const to=far(),d=Math.min(50,t-last);last=t;
  now+=(to-now)*(1-Math.exp(-d/90));if(Math.abs(to-now)<.002)now=to;
  draw(now);run=now===to?0:requestAnimationFrame(step);
 };
 const top=()=>{
  const h=!I?0:F?G.offsetHeight-G.querySelector('.hero').offsetHeight:I.offsetHeight;
  H.classList.toggle('on',scrollY>h+40);
  if(!F)H.classList.toggle('wait',scrollY<h-90);
  else if(now<0)draw(now=far());
  else if(!run){last=performance.now();run=requestAnimationFrame(step)}
 };
 addEventListener('scroll',top,{passive:true});addEventListener('resize',top);top();
 const io=new IntersectionObserver(es=>{es.forEach(e=>seen[e.isIntersecting?'add':'delete'](e.target));bar.classList.toggle('on',!seen.size)});
 document.querySelectorAll('.intro,.hero .ask,.big,form,.side .ask').forEach(e=>io.observe(e));
 const m=document.querySelector('.menu');
 addEventListener('click',e=>{if(m.open&&(!m.contains(e.target)||e.target.closest('a')))m.open=false});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&m.open){m.open=false;m.firstElementChild.focus()}});
}

// 보고서 예시 틀의 높이를 내용에 맞춘다
addEventListener('message',e=>{const h=e.data&&e.data.rep;if(typeof h==='number')document.querySelectorAll('iframe.rp').forEach(f=>{if(f.contentWindow===e.source)f.style.height=Math.min(h,6000)+'px'})});

// 탭 첫 화면의 배경 영상. 휴대폰, 데이터 절약, 움직임 줄이기를 켠 기기에서는 사진만 보인다
{
 const s=document.querySelector('.sub[data-mv]'),n=navigator.connection;
 if(s&&matchMedia('(min-width:701px) and (prefers-reduced-motion:no-preference)').matches&&!(n&&n.saveData)){
  const w=document.createElement('div'),v=document.createElement('video');
  w.className='mv';w.setAttribute('aria-hidden','true');v.muted=v.loop=v.playsInline=true;v.src=s.dataset.mv;
  v.addEventListener('playing',()=>w.classList.add('on'),{once:true});w.append(v);s.prepend(w);
  new IntersectionObserver(e=>e[0].isIntersecting?v.play().catch(()=>{}):v.pause()).observe(s);
 }
}
