(() => {
  const forms = [...document.querySelectorAll('input[name=form]')];
  const initial = new URLSearchParams(location.search).get('form');
  const status = document.querySelector('#form-state');
  const count = () => forms.filter(f=>f.checked).length;
  const label = () => status.textContent = ['留空时，由 AI 选择两种','已选一种 · 另一种由 AI 选择','已选两种 · 取消勾选可更换'][count()];
  const art = [
    'M1 31 15 16 23 23 40 5 59 30 M10 31 19 23 26 29 37 17 49 31 M3 35H57 M8 39H29 M35 39H49 M19 9a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
    'M3 37Q25 33 42 8M15 33Q17 20 11 14 M29 22Q44 24 56 15M41 8q-9-9-6 4-12-2-3 5 1 7 7 0 9 4 5-5 8-7-3-4M12 15q-9 3-6-4-4-7 5-4 8-8 6 3 8 6-5 5M47 21q4 9 10 5',
    'M3 9Q18 4 30 13Q42 4 57 9V35Q43 30 30 39Q17 30 3 35Z M30 13V39M9 15Q19 13 25 18M9 21Q19 19 25 24M35 18Q44 13 51 15M35 24Q44 19 51 21',
    'M2 14C19 -3 37 29 58 10M2 22C19 5 37 37 58 18M2 30C19 13 37 45 58 26M17 36Q26 36 33 40',
    'M30 39Q6 30 14 17L24 4H36L46 17Q54 30 30 39ZM14 17H46M21 9H39M26 9 21 32M34 9 39 32M30 9V39M9 5Q5 17 14 17M51 5Q55 17 46 17',
    'M40 20a14 14 0 1 1-15-14Q18 25 40 20ZM47 3Q47 13 56 13Q47 13 47 23Q47 13 38 13Q47 13 47 3ZM2 35H56M14 39H45'
  ];
  forms.forEach((el,i)=>{
    if (initial===el.value) el.checked=true;
    el.nextElementSibling.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 60 44"><path d="'+art[i]+'"/></svg>');
    el.addEventListener('change',()=>{
      if(count()>2){el.checked=false;status.textContent='最多选两种，取消勾选后可更换';}
      else label();
    });
  });
  label();
  const input=document.querySelector('#inspiration'), cloud=document.createElement('div');
  cloud.className='inspiration-cloud';
  cloud.setAttribute('aria-label','灵感暗示');
  input.closest('.writing-field').after(cloud);
  function button(text,action){
    const b=document.createElement('button');
    b.type='button'; b.textContent=text; b.onclick=action; cloud.append(b);
    return b;
  }
  function render(words){
    cloud.replaceChildren();
    const source=input.value.trim();
    if(!source)return;
    for(const word of words)button(word,()=>{
      input.value=input.value.trimEnd()+(/[，。！？、：…]$/.test(input.value.trimEnd())?'':'，')+word;
      input.dispatchEvent(new Event('input'));input.focus();
    });
    if(AIPoetAI.getStatus().state==='connected'){
      const ask=button('✧ 联想意象',async()=>{
        ask.disabled=true; ask.textContent='正在联想…';
        try{
          const result=await AIPoetAI.suggestImages(source);
          if(source===input.value.trim())render(result);
        }catch{ask.textContent='联想失败，重试';ask.disabled=false;}
      });
    }
  }
  function refresh(){render(PoetMuses.local(input.value));}
  input.addEventListener('input',refresh);
  const image=new URLSearchParams(location.search).get('image');
  if(image && image.length < 80){
    input.value=image;
    input.dispatchEvent(new Event('input'));
  }
  window.addEventListener('aipoet:connectionchange',refresh);
  document.querySelector('#use-sample').addEventListener('click',refresh);
})();
