{
 // 신청서 보내는 곳: 지금 hrtax.biz 종합소득세 접수가 쓰는 주소 그대로
 const TO='https://script.google.com/macros/s/AKfycbwwAuV0_Qgo2JEMwOo7DkCEKdkd0jQJykrf9BiFNrgH9_m5Sn5mHI36tCgRUKb-BsSb/exec';
 // 실제 홈페이지에서만 보낸다. 시안을 열어 볼 때는 보낼 내용만 보여 준다
 const REAL=['hrtax.biz','www.hrtax.biz'].includes(location.hostname);
 const f=document.forms[0],btn=f.querySelector('button'),v=n=>(f.elements[n]?.value||'').trim();
 const kind=f.dataset.kind;
 const bad=(n,msg)=>{const e=document.getElementById('e-'+n),el=f.elements[n];e.textContent=msg;
  if(el instanceof Element)el.setAttribute('aria-invalid',!!msg);return msg?(el instanceof Element?el:el[0]):null};
 const check=()=>{
  const p=v('phone').replace(/\D/g,'');
  return [
   bad('name',v('name')?'':'성함을 적어 주세요.'),
   bad('phone',/^0\d{8,10}$/.test(p)?'':'연락받으실 전화번호를 적어 주세요. 예: 010-0000-0000'),
   kind==='종합소득세'?bad('income',v('income')?'':'대략의 금액이라도 적어 주세요.'):bad('type',v('type')?'':'사업 형태를 골라 주세요.'),
   bad('agree',f.elements.agree.checked?'':'동의해 주셔야 접수할 수 있습니다.')
  ].filter(Boolean)};
 f.addEventListener('input',e=>{const x=document.getElementById('e-'+e.target.name);if(x&&x.textContent){x.textContent='';e.target.removeAttribute('aria-invalid')}});
 f.elements.phone.addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,11);
  if(/^01/.test(d)&&e.target.selectionStart===e.target.value.length)e.target.value=d.length>7?d.replace(/(\d{3})(\d{3,4})(\d{4})/,'$1-$2-$3'):d.length>3?d.replace(/(\d{3})(\d+)/,'$1-$2'):d});
 f.addEventListener('submit',async e=>{
  e.preventDefault();
  const w=check();if(w.length){w[0].focus();return}
  // 받는 쪽 칸 이름(name, phone, incomeType, income)은 지금 접수와 같게 둔다
  const data=kind==='종합소득세'
   ?{name:v('name'),phone:v('phone'),incomeType:v('incomeType')||'미입력',income:v('income')}
   :{name:v('name'),phone:v('phone'),incomeType:'[기장상담] '+v('type'),income:[['상황',v('now')],['업종',v('biz')],['문의',v('memo')]].filter(x=>x[1]).map(x=>x.join(': ')).join(' / ')||'미입력'};
  btn.disabled=true;btn.textContent='보내는 중입니다';
  try{
   if(REAL)await fetch(TO,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
   const d=document.getElementById('done');
   if(!REAL){const p=document.createElement('pre');p.textContent='시안 화면이라 실제로 보내지 않았습니다. 보낼 내용:\n'+Object.values(data).join('\n');d.append(p)}
   f.hidden=true;d.hidden=false;d.focus();d.scrollIntoView({block:'center'});
  }catch{
   btn.disabled=false;btn.textContent='다시 보내기';
   document.getElementById('e-send').textContent='신청서를 보내지 못했습니다. 인터넷 연결을 확인하시거나 031-663-1164로 전화 주세요.';
  }
 });
}
