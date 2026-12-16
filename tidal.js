(() => {
  const canvas=document.createElement('canvas');
  canvas.id='ocean';canvas.ariaHidden='true';document.body.prepend(canvas);
  const sea=TideScene.mount(canvas,{direct:true});
  const input=document.querySelector('#inspiration');
  const pending=sessionStorage.getItem('poet.preview.fragment');
  if(pending && !location.search){input.value=pending;sessionStorage.removeItem('poet.preview.fragment')}
  let timer;
  function respond(){
    clearTimeout(timer);
    sea.pulse(.21+Math.random()*.52);
    timer=setTimeout(()=>sea.change(TideScene.key(input.value)),270);
  }
  input.addEventListener('input',respond);
  if(input.value)input.dispatchEvent(new Event('input'));
  document.querySelectorAll('input[name=form]').forEach((choice,i)=>{
    const art=choice.nextElementSibling.querySelector('path');
    const length=art.getTotalLength();
    choice.addEventListener('change',()=>{
      document.body.dataset.texture=document.querySelector('input[name=form]:checked')?.value||'';
      if(choice.checked&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
        art.animate([{strokeDasharray:length,strokeDashoffset:length},{strokeDasharray:length,strokeDashoffset:0}],{duration:1050,easing:'ease-out'});
        sea.pulse(.23+i*.095);
      }
    });
  });
  function phase(){
    sea.pause(document.body.dataset.phase==='studio');
    if(document.body.dataset.phase==='composing')sea.pulse(.5);
  }
  new MutationObserver(phase).observe(document.body,{attributes:true,attributeFilter:['data-phase']});phase();
})();
