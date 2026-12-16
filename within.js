(()=>{
  const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
  const film=$('#film'),acts=all('.act'),set=$('#set'),source=$('#sentence');
  const low=matchMedia('(prefers-reduced-motion:reduce)');
  const song=$('#song'),audio=$('#audio');
  song.volume=.44;
  let listening=false;
  function soundState(on,failed=false){
    listening=on;
    audio.setAttribute('aria-pressed',String(on));
    audio.lastElementChild.textContent=failed?'Retry':on?'Sound on':'Sound off';
    audio.title=(failed?'重试':on?'暂停':'播放')+' · 本机配乐';
    audio.setAttribute('aria-label',audio.title);
    if(!on||document.hidden)song.pause();
    else song.play().catch(error=>{
      if(listening&&error.name!=='AbortError')soundState(false,true);
    });
  }
  const picker=document.createElement('input');
  picker.type='file';picker.accept='audio/*';
  audio.title='选择本机音频播放，文件不会上传';
  picker.onchange=()=>{
    const track=picker.files[0];
    if(!track)return;
    if(song.src)URL.revokeObjectURL(song.src);
    song.src=URL.createObjectURL(track);soundState(true);
  };
  audio.onclick=()=>song.src?soundState(!listening):picker.click();
  document.addEventListener('visibilitychange',()=>{if(song.src)soundState(listening)});
  const stage=perspectiveStage($('#model'));
  const sky=$('#sky'),air=$('#air'),back=sky.getContext('2d'),front=air.getContext('2d');
  const chapters=[['盛大的世界','The Glittering World'],['众目所向','Everyone Is Watching'],['万千扇窗','A Million Windows'],['窗里的记忆','A Private Life'],['内心世界','The World Within'],['重新看见众生','A Million Worlds'],['写下自己的故事','And Yours?']];
  let city,lights,memories,W,small,px,py,t=0,last=0,raf,current=-1,flight,focus=0,seen=-1,paused=low.matches;
  let pan=0,target=0,drift=0,aim=0,press,leaveTimer,titleTimer,resizeTimer;
  const smooth=x=>x*x*(3-2*x),mix=(a,b,x)=>a+(b-a)*x;
  const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
  function fit(){
    const w=film.clientWidth,h=film.clientHeight;
    if(!w||!h)return;
    const ratio=Math.min(2,devicePixelRatio,2190/w,1290/h);
    W=w/h*900;small=w/h<1.06;px=Math.round(w*ratio);py=Math.round(h*ratio);
    for(const el of [sky,air]){el.width=px;el.height=py}
    stage.resize(W,900,px,py);
    city=buildCity(stage,W,small,px,py);
    lights=null;memories=null;request();
  }
  function request(){if(!raf)raf=requestAnimationFrame(paint)}
  const waypoints=chapters.map(([title],n)=>{
    const b=document.createElement('button');b.setAttribute('aria-label',title);b.dataset.next=n;
    const span=document.createElement('span');span.textContent=title;b.append(span);
    $('.route').append(b);return b;
  });
  function leave(){
    clearTimeout(leaveTimer);
    if(seen!==-1)windows[seen].classList.remove('seen');
    seen=-1;$('.beside').hidden=true;$('#windowLabel').hidden=false;
  }
  function output(original,translation,i){
    const [lang,,text,cn]=voices[i];
    original.lang=lang;original.textContent=text;translation.textContent=cn;
  }
  function listen(i){
    if(current!==2||flight)return;
    leave();seen=i;
    windows[i].classList.add('seen');
    $('#windowLabel').hidden=true;$('.beside').hidden=false;
    $('#language').textContent='№ '+String(i+1).padStart(2,'0')+'  ·  '+voices[i][1];
    output($('#original'),$('#translation'),i);
  }
  const windows=voices.map(([lang,name,line,cn],i)=>{
    const button=document.createElement('button');
    const span=document.createElement('span');span.lang=lang;span.textContent=name;
    button.append(span);button.setAttribute('aria-label',name+' · '+cn);
    button.onpointerenter=e=>{if(e.pointerType==='mouse')listen(i)};
    button.onpointerleave=e=>{if(e.pointerType==='mouse')leaveTimer=setTimeout(leave,530)};
    button.onfocus=()=>{if(button.matches(':focus-visible'))listen(i)};
    button.onclick=e=>{
      if((e.pointerType==='touch'||matchMedia('(hover:none)').matches&&e.detail)&&seen!==i)listen(i);
      else go(3,i)
    };
    $('#addresses').append(button);return button;
  });
  $('.beside').onpointerenter=()=>clearTimeout(leaveTimer);
  $('.beside').onpointerleave=e=>{if(e.pointerType==='mouse')leave()};
  $('#walk').onclick=()=>{if(seen!==-1)go(3,seen)};
  const objects=[0,1].map(i=>{
    const button=document.createElement('button');
    button.setAttribute('aria-label',i?'打开第二件纪念物':'打开第一件纪念物');
    button.onclick=()=>go(4);
    $('#objects').append(button);return button;
  });
  // Keep each window's voice intact. Only the surrounding chapter title changes language.
  const captions=[
    null,
    ['.aside h2','Hors des projecteurs','Fuori dai riflettori','光の届かないところで','Out of the spotlight'],
    ['#windowLabel h2','Un million de fenêtres','Un milione di finestre','百万の窓','A million windows.'],
    ['.unfold i','Une vie','Una vita','ある人生','Inside a life'],
    ['.return i','Se retourner','Voltarsi','振り返る','Look back'],
    ['#blank em','Et la vôtre ?','E la tua?','あなたは？','And yours?'],
    ['.manifesto p[lang]','Chaque vie intérieure mérite une lecture.','Ogni mondo interiore merita di essere letto.','誰の心にも、読むに値する世界がある。','Every inner life is a world worth reading.']
  ];
  let entered=0,captionIndex=-1;
  function caption(age){
    const words=captions[current];
    // Give the theatre type and the poem room to settle before their translations.
    const delay=current===4?5.55:current===1?1.16:0;
    const index=Math.min(3,Math.floor(Math.max(0,age-delay)/.72));
    if(!words||index===captionIndex)return;
    captionIndex=index;
    const el=$(words[0]);
    el.lang=['fr','it','ja','en'][index];
    el.textContent=words[index+1];
    if(index===3&&current===2){
      const last=document.createElement('i');last.textContent='windows.';
      el.replaceChildren('A million ',last);
    }
    if(!paused&&!low.matches)el.animate([{opacity:0,filter:'blur(5px)',translate:'0 .3em'},{opacity:1,filter:'blur(0)',translate:'0 0'}],{duration:325});
  }
  let glyph=0;
  for(const line of all('.dream > *')){
    const text=line.textContent;
    line.setAttribute('aria-label',text);
    line.replaceChildren(...Array.from(text,char=>{
      const b=document.createElement('b'),i=glyph++;
      b.textContent=char;
      const offset=i<5?2.7-i:7.8-i;
      b.style.cssText='--i:'+i+';--tx:'+offset+'em;--ty:'+(i<5?.55:-.8)+'em;--rot:'+(i%3-1)*72+'deg';
      return b;
    }));
  }
  function translate(original){
    if(original)film.classList.remove('arriving');
    $('#portuguese').hidden=!original;$('#stanza').hidden=original;
    $('#translate').textContent=original?'葡萄牙语 · 看试译':'中文试译 · 看原文';
    $('#translate').setAttribute('aria-pressed',String(original));

    request();
  }
  $('#translate').onclick=()=>translate($('#portuguese').hidden);
  // A gesture belongs to one scene. The next scene never consumes pending input.
  const pauses=[4,5,2.45,3,8.35,4.6,3];
  const guide=document.createElement('div');
  guide.className='polestar';guide.ariaHidden='true';
  guide.innerHTML='<svg><use href="#diamond"/></svg><i>Continue</i>';
  film.append(guide);
  let ready=false,furthest=0;
  function gate(value){
    ready=value;
    if(value)furthest=Math.max(current,furthest);
    film.classList.toggle('waiting',!value);
    film.classList.toggle('can-turn',value&&current!==6);
    $('#next').disabled=!value||current===6;
    if(current===4)$('#translate').disabled=!value;
    waypoints.forEach((b,i)=>b.disabled=i>current&&(!value||i>Math.max(furthest,current+1)));
    acts[current].querySelectorAll('[data-next],#walk,#objects button').forEach(b=>{
      if(!b.hasAttribute('data-next')||+b.dataset.next>current)b.disabled=!value;
    });
    $('#invite').textContent=value?'点亮任意一扇窗，或轻点空白处随机走进。':'停在窗前，读一句心事。';
  }
  function checkEnding(age){
    if(ready||flight)return;
    if(!paused&&!low.matches){
      if(age<pauses[current]||film.classList.contains('premiere'))return;
      if(acts[current].getAnimations?.({subtree:true}).some(a=>
        a.playState==='running'&&Number.isFinite(a.effect.getTiming().iterations)))return;
    }
    gate(true);
  }
  function arrive(){
    gate(false);
    entered=paused||low.matches?-Infinity:performance.now();
    captionIndex=-1;
    if(current===4)translate(false);
    film.classList.remove('moving');
    film.classList.toggle('arriving',!paused&&!low.matches);
  }
  $('#replay').onclick=()=>{
    film.classList.remove('arriving');
    void film.offsetWidth;
    arrive();
  };
  function go(n,address){
    if(n<0||n>=acts.length||current===n)return;
    if(current>=0&&n>current&&(!ready||n>Math.max(furthest,current+1)))return;
    if(n===3&&current===2)focus=address??(seen>=0?seen:Math.floor(Math.random()*windows.length));
    leave();
    const old=current;
    if(old===0)settleTitle();
    if(document.activeElement===source)source.blur();
    if(n===3){
      windows[focus].classList.add('visited');
      const keepsakes=['letter','ticket','clock','record'],start=keepsakes.indexOf(voices[focus][4]);
      const names=['信 · 没寄出去的那封','票根 · 散场之后','钟 · 停在那一天','唱片 · 还记得那段旋律'];
      objects.forEach((button,i)=>{
        const label=names[(i+start)%4];
        button.setAttribute('aria-label',label+'，展开记忆');
        button.dataset.memory=label;
      });
      output($('#inscription'),$('#meaning'),focus);
      film.dataset.script=voices[focus][0];
    }
    flight=old<0||low.matches||paused?null:{start:performance.now(),from:old,duration:Math.abs(n-old)>1?680:n===4||n===5?2020:1450};
    film.classList.toggle('moving',!!flight);film.classList.remove('arriving');
    current=n;film.dataset.act=n;
    acts.forEach((el,i)=>{el.inert=i!==n});
    waypoints.forEach((b,i)=>{if(n===i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    $('#num').textContent='0'+(n+1);$('#chapterName').textContent=chapters[n][1];
    $('#prev').disabled=n===0;$('#next').disabled=n===6;
    target=aim=pan=drift=0;press=null;
    gate(false);
    if(!flight)arrive();
    request();
  }
  all('[data-next]').forEach(b=>b.onclick=()=>go(+b.dataset.next));
  $('#prev').onclick=()=>go(current-1);$('#next').onclick=()=>go(current+1);
  function place(el,a,b,w,h){
    el.style.left=a/W*100+'%';el.style.top=b/9+'%';
    if(w){el.style.width=w/W*100+'%';el.style.height=h/9+'%'}
  }
  function atmosphere(act,amount,age,expand){
    const c=front;
    c.setTransform(px/W,0,0,py/900,0,0);c.clearRect(0,0,W,900);
    if(act===0||act===1){
      const sun=W*city.sun;
      if(act===0){
        for(let j=0;j<80;j++){
          const y=545+j*2.4;
          c.fillStyle='rgba(255,238,165,'+(.25+Math.sin(t*2+j)*.22)+')';
          c.fillRect(sun+Math.sin(j*33)*j*.95,y,4+Math.cos(j+t)*4,1.5);
        }
        lustre(c,sun,371,158,'#ffd28b33');
      }
      for(let k=0;k<3;k++){
        const x=[.86,.32,.52][k]*W,y=[174,222,168][k];
        const age=(t*.18+k*.39+.26)%1;
        const r=(1-(1-age)**3)*(small?74:135);
        c.globalAlpha=Math.sin(age*Math.PI)**1.1*(act===1?.85:.41);
        for(let j=0;j<95;j++){
          const a=j*2.4,dist=r*(.6+.4*Math.sin(j*52)**2);
          const dx=dist*Math.cos(a),dy=dist*Math.sin(a);
          c.strokeStyle=k===1?'#ffd7c7':'#ffdb8f';
          c.beginPath();c.moveTo(x+dx*.72,y+dy*.72+age*age*68);c.lineTo(x+dx,y+dy+age*age*96);c.stroke();
          c.fillStyle='#fff8d3';c.fillRect(x+dx,y+dy+age*age*96,1.8,1.8);
        }
      }
      c.globalAlpha=1;
    }
    if(act===1||act===4){
      lights??=nocturne(W,small);
      if(act===1)lights.theatre(c,age,t,pan);
      else lights.dreams(c,age,t,pan,drift,expand);
    }
    if(act===5||act===6){
      const glow=act===6&&source.value.trim();
      if(glow)lustre(c,W*.72,441,W*.38,'#ffac4f88');
    }
    const n=act===4?230:83;
    for(let j=0;j<n;j++){
      const x=(Math.sin(j*8.8)*W*1.5+t*(j%7+1)+2*W)%W;
      const y=(Math.cos(j*12.43)*1280+1800-t*(2+j%7)%900+900)%900;
      const r=1+Math.cos(j*34+t)*.81;
      c.fillStyle='#ffdf9eb3';c.fillRect(x,y,r,r);
      if(r>1.75)lustre(c,x,y,7,'#ffb45e66');
    }
    if(amount) {c.fillStyle='rgba(10,9,26,'+amount+')';c.fillRect(0,0,W,900)}
  }
  function paint(now){
    raf=0;if(document.hidden||!city)return;
    if(!paused&&now-last<30){request();return}
    const dt=clamp((now-last)*.001,0,.07);last=now;
    if(!paused)t+=dt;
    pan=mix(pan,target,dt*6);drift=mix(drift,aim,dt*6);
    let act=current,fade=0,expand=act===4?1:0,lighting=1;
    const cam=stage.camera;
    cam.x=pan*W;cam.y=drift*26;cam.z=0;
    if(flight){
      const {start,duration,from}=flight;
      const u=paused?1:clamp((now-start)/duration,0,1);
      const through=Math.abs(from-current)===1;
      if(through&&Math.min(from,current)===3){
        act=4;expand=smooth(current===4?u:1-u);
      }else{
        const away=u<.5;
        act=away?from:current;
        const power=smooth(away?u*2:(1-u)*2);
        expand=act===4?1:0;
        fade=power**2*.985;
        if(through){
          if(act===5&&from===4){
            const picked=city.anchors[focus];
            cam.x=Math.round((picked.x/W-.5)*9)*(small?Math.min(W*.18,111):Math.min(W*.092,128))*power;
            cam.y=(picked.y>450?200:-38)*power;
            cam.z=power*754;
            lighting=1-power;
          }else if(act===2&&Math.max(current,from)===3){
            const picked=city.anchors[focus];
            cam.x=(picked.x-W/2)*power;cam.y=(picked.y-450)*power;cam.z=power*790;
          }else cam.z=power*(act<Math.max(current,from)?280:-330);
        }
      }
      if(u===1){flight=null;arrive()}
    }
    back.setTransform(1,0,0,1,0,0);
    back.drawImage(act===0?city.sky:city.night,0,0,px,py);
    if(!act)back.drawImage(city.distant,0,0,px,py);
    stage.start();
    if(act===3||act===4){
      memories??=memoryTheatre(stage,W,small);
      const bounds=memories.draw(t,focus,expand);
      if(act===3)bounds.forEach((p,i)=>place(objects[i],...p));
    }else{
      const bounds=city.panorama(t,act,lighting,focus);
      if(act===2)bounds.forEach((p,i)=>place(windows[i],...p));
      if(act===5){
        const [x,y,d]=stage.project([W*.5,531,-62]);
        place($('#blank'),x,y,(small?Math.min(W*.18,111):Math.min(W*.092,128))/d,121/d);
      }
    }
    const age=flight&&act!==current?60:flight?0:Math.min(60,Math.max(0,(now-entered)/1000));
    if(!flight){caption(age);checkEnding(age)}
    stage.finish();atmosphere(act,fade,age,expand);
    if(flight||!paused||Math.abs(target-pan)>.0001)request();
  }
  set.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    if(flight)return;
    press={x:e.clientX,y:e.clientY,pan:target,ready,id:e.pointerId};set.setPointerCapture(e.pointerId);
  });
  film.addEventListener('pointermove',e=>{
    if(!paused&&e.pointerType==='mouse'){
      guide.style.translate=(e.clientX/innerWidth-.5)*28+'px '+(e.clientY/innerHeight-.5)*14+'px';
    }
    if(press){
      const delta=(press.x-e.clientX)/innerWidth;
      const limit=current===2?.038:current>=3?.036:.116;
      target=clamp(press.pan+delta*.44,-limit,limit);
      request();
    }else if(!paused&&e.pointerType==='mouse'&&!flight){
      aim=e.clientY/innerHeight-.5;
      if(current!==2&&current!==5)target=(e.clientX/innerWidth-.5)*.044;
      if(current===2)aim=0;
    }
  });
  set.addEventListener('pointerup',e=>{
    if(!press||press.id!==e.pointerId)return;
    const dx=e.clientX-press.x,dy=e.clientY-press.y;
    if(e.pointerType==='touch'&&Math.abs(dy)>52&&Math.abs(dy)>Math.abs(dx)*1.4){
      if(dy>0||press.ready)go(current-Math.sign(dy));
    }else if(press.ready&&Math.hypot(dx,dy)<9&&current<6){
      if(current===2)leave();
      go(current+1);
    }
  });
  for(const event of ['pointerup','pointercancel','lostpointercapture'])set.addEventListener(event,()=>{press=null});
  let lastWheel=0,wheelDistance=0,wheelLocked=false;
  film.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.target===source||document.activeElement===source||
       Math.abs(e.deltaX)>=Math.abs(e.deltaY))return;
    e.preventDefault();
    const now=performance.now();
    if(now-lastWheel>220){wheelDistance=0;wheelLocked=false}
    lastWheel=now;
    if(flight||wheelLocked||(!ready&&e.deltaY>0)){wheelLocked=true;return}
    const step=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1);
    if(wheelDistance*step<0)wheelDistance=0;
    wheelDistance+=step;
    if(Math.abs(wheelDistance)<42)return;
    wheelLocked=true;
    go(current+Math.sign(wheelDistance));
  },{passive:false});
  function pause(value){
    paused=value;$('#pause').setAttribute('aria-pressed',String(paused));
    $('#pause').setAttribute('aria-label',paused?'恢复动态效果':'暂停动态效果');
    $('#pause').textContent=paused?'▷':'Ⅱ';film.classList.toggle('paused',paused);
    if(paused){settleTitle();entered=-Infinity;film.classList.remove('arriving')}
    $('#replay').hidden=paused||low.matches;request();
  }
  $('#pause').onclick=()=>pause(!paused);
  low.onchange=()=>pause(low.matches);
  document.addEventListener('visibilitychange',request);
  addEventListener('pageshow',request);
  addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||e.isComposing||e.target===source)return;
    if(e.key==='Escape'){if(current===3||current===4)go(2);else leave()}
    const keys={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:6};
    if(Object.hasOwn(keys,e.key)){e.preventDefault();go(keys[e.key])}
  });
  source.oninput=()=>{film.classList.toggle('written',!!source.value.trim());request()};
  all('a[href="create.html"],#explore').forEach(a=>a.addEventListener('click',()=>{
    const key=a.id==='explore'?'poet.preview.explore':'poet.preview.fragment';
    try{if(source.value.trim())sessionStorage.setItem(key,source.value);else sessionStorage.removeItem(key)}catch{}
  }));
  const names=[['fr','Le monde intérieur'],['it','Il mondo interiore'],['de','Die innere Welt'],['ja','内なる世界'],['zh','内心世界']];
  function settleTitle(){clearTimeout(titleTimer);film.classList.remove('premiere');$('#foreign').textContent=''}
  function title(i){
    if(!names[i]||paused||current!==0){settleTitle();return}
    const el=$('#foreign');film.classList.add('premiere');
    el.lang=names[i][0];el.textContent=names[i][1];
    if(i<3){
      const line=document.createElement('span'),sub=document.createElement('em');
      const split=names[i][1].lastIndexOf(' ');
      line.textContent=names[i][1].slice(0,split);sub.textContent=names[i][1].slice(split+1);
      el.replaceChildren(line,sub);
    }
    el.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,offset:.2},{opacity:1,offset:.78},{opacity:0,transform:'translateY(-8px)'}],{duration:505});
    titleTimer=setTimeout(()=>title(i+1),505);
  }
  addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(fit,140)});
  pause(paused);go(0);fit();title(0);
})();
