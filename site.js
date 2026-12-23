{
 // 화면을 내리면 위 메뉴에 바탕색. 전화·신청 버튼이 화면에 없을 때만 아래 전화 막대를 보인다
 const H=document.querySelector('header'),bar=document.querySelector('.bar'),seen=new Set();
 // 첫 화면: 문구만 보이다가 내리면 서서히 사라지고 그 자리에 홈페이지가 떠오른다. 움직임 줄이기를 켠 기기에서는 그냥 넘어간다
 const I=document.querySelector('.intro'),G=I&&I.parentNode,F=I&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(F){G.classList.add('fade');if(location.hash==='#home')document.getElementById('home').scrollIntoView({behavior:'instant'})}
 const top=()=>{
  const h=!I?0:F?G.offsetHeight-G.querySelector('.hero').offsetHeight:I.offsetHeight,y=scrollY,c=n=>Math.min(1,Math.max(0,n));
  H.classList.toggle('on',y>h+40);H.classList.toggle('wait',y<(F?h*.75:h-90));
  if(F){const p=c(y/h);I.style.display=p<1?'':'none';I.style.backgroundColor=`rgba(255,255,255,${1-c((p-.4)/.55)})`;
   for(const e of I.children)e.style.opacity=1-c(p/.42);I.firstElementChild.style.transform=`translateY(${-36*p}px)`}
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
