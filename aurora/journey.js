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
    audio.lastElementChild.textContent=failed?'重试':on?'配乐开':'配乐';
    audio.title=(failed?'重试':on?'暂停':'播放')+'配乐 · Lana Del Rey — Young and Beautiful';
    audio.setAttribute('aria-label',audio.title);
    if(!on||document.hidden)song.pause();
    else song.play().catch(error=>{
      if(listening&&error.name!=='AbortError')soundState(false,true);
    });
  }
  audio.onclick=()=>soundState(!listening);
  document.addEventListener('visibilitychange',()=>soundState(listening));
  const stage=perspectiveStage($('#model'));
  const sky=$('#sky'),air=$('#air'),back=sky.getContext('2d'),front=air.getContext('2d');
  const chapters=[['平凡之中','The Infinite Ordinary'],['人海之中','Among Strangers'],['轮到你了','And You?']];
  const reading=$('#reading'),skip=$('#skip'),drift=$('.drift');
  let city,lens,street,crowd,W,small,px,py,t=0,last=0,raf,current=-1,paused=low.matches;
  let active=null,hover=null,ride=0,travel=false,goal=0,at=0,pressed,resizeTimer,pan=0,target=0;
  let scroll=0,aim=0,zoom=1,magnify=1,peopleTime=0,focusTime=0,nearby=[],writeHint='';
  const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
  const mix=(a,b,t)=>a+(b-a)*t;
  const fastest=()=>paused||low.matches;
  function chapterLabel(){
    $('#chapterName').textContent=chapters[current][innerWidth<=760?0:1]
  }
  function fit(){
    chapterLabel();
    const w=film.clientWidth,h=film.clientHeight;
    if(!w||!h)return;
    const ratio=Math.min(2,devicePixelRatio,2190/w,1290/h);
    W=w/h*900;small=w/h<1.06;px=Math.round(w*ratio);py=Math.round(h*ratio);
    for(const el of [sky,air]){el.width=px;el.height=py}
    stage.resize(W,900,px,py);
    lens=auroraLens(stage,W,small);
    city=buildCity(lens.view,W,small,px,py);
    lens.frame(0);stage.camera.x=0;stage.start();city.panorama(t,0);stage.finish();
    street=null;hover=null;
    if(active)leave();
    if(current===1||travel)prepare();
    request()
  }
  function prepare(){
    if(street||!lens)return;
    street=paintAvenue(W,small,lens);
    crowd=streetLife(W,small,street.edge);crowd.locate(peopleTime);
    scroll=aim=limit(aim)
  }
  function limit(x){return Math.max(street.book-W*.08,Math.min(street.cafe+W*.08,x))}
  function request(){if(!raf)raf=requestAnimationFrame(paint)}
  const waypoints=chapters.map(([title],n)=>{
    const b=document.createElement('button');b.setAttribute('aria-label',title);b.dataset.next=n;
    const span=document.createElement('span');span.textContent=title;b.append(span);
    $('.route').append(b);return b;
  });
  // One entry surface on the first and last acts. Only explicit navigation transfers a draft.
  for(const selector of ['.choices','.mode-note'])$('.page').append($(selector).cloneNode(true));

  function arrive(){
    travel=false;ride=goal;acts.forEach((a,j)=>a.inert=j!==current);
    film.classList.remove('travelling');skip.hidden=true;
    if(current===1){
      prepare();film.classList.add('quoting');
      setTimeout(()=>film.classList.remove('quoting'),3800)
    }
    request()
  }
  function go(n){
    if(n<0||n>2)return;
    if(n===current){if(travel)arrive();else if(active)leave();return}
    if(document.activeElement===source)source.blur();
    if(n===2)source.placeholder=writeHint||'今天，心里发生了什么？';
    const prev=current;
    leave();current=n;chapterLabel();pressed=null;
    goal=n===1?1:0;
    travel=prev>=0&&prev!==2&&n!==2&&!fastest();
    film.classList.toggle('travelling',travel);
    film.classList.remove('quoting');
    skip.hidden=!travel;
    skip.firstChild.nodeValue=n===1?'直达街口 ':'回到城市 ';
    if(n===1||travel)prepare();
    if(n===1){scroll=aim=0;zoom=magnify=1;film.classList.remove('exploring')}
    else if(n===2){scroll=aim=0;zoom=magnify=1}
    film.dataset.act=n;
    acts.forEach((a,j)=>a.inert=j!==n||travel);
    waypoints.forEach((b,j)=>j===n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
    $('#num').textContent='0'+(n+1);
    $('#prev').disabled=n===0;$('#next').disabled=n===2;
    if(!travel)arrive();
    request()
  }
  const step=n=>travel?(n===Math.sign(goal-ride)?arrive():go(current+n)):n<0&&active?leave():go(current+n);
  all('[data-next]').forEach(b=>b.onclick=()=>go(+b.dataset.next));
  all('[data-start]').forEach(b=>b.onclick=e=>{e.preventDefault();go(2);$('.page a').focus({preventScroll:true})});
  $('#prev').onclick=()=>step(-1);$('#next').onclick=()=>step(1);
  skip.onclick=()=>arrive();

  function explore(delta){
    if(active||travel||current!==1)return;
    aim=limit(aim+delta);if(fastest())scroll=aim;
    hover=null;mark();request()
  }
  function mark(){
    film.classList.toggle('exploring',Math.abs(aim)>W*.22||magnify>1.14)
  }
  $('#west').onclick=()=>explore(-Math.max(W*.51,502));
  $('#east').onclick=()=>explore(Math.max(W*.51,502));
  function tapMemory(data,index){
    const choices=$('#threads');
    choices.replaceChildren();
    const select=i=>{
      $('.memory').textContent=data.memories[i];
      [...choices.children].forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)));
      writeHint=data.tags[i].replace(/[？。]$/,'')+'……';
      if(!fastest())$('.memory').animate([{opacity:.14,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:540})
    };
    data.tags.forEach((text,i)=>{
      const b=document.createElement('button');b.textContent=text;
      b.onclick=()=>select(i);choices.append(b)
    });
    select(index)
  }
  function read(person){
    if(!person||travel||current!==1)return;
    active=person;hover=null;focusTime=fastest()?1:0;
    active.fromX=W/2+(person.x-scroll)*zoom;active.fromY=450+(person.y-450)*zoom;
    film.classList.add('listening');reading.hidden=false;
    const place=person.title;
    const data=place?{line:place,lang:'fr',meaning:person.text}:thoughtsFor(person.voice);
    $('.echo').textContent=data.line;$('.echo').lang=data.lang;
    $('.thought').textContent=data.meaning;
    if(place){
      $('#threads').replaceChildren();$('.memory').textContent=person.detail;writeHint=person.prompt
    }else {
      const item=whispers.find(w=>!w.el.hidden&&w.a===person);
      tapMemory(data,item?.index??0)
    }
    if(!fastest())$('#mind').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:620});
    reading.scrollTop=0;$('#back').focus({preventScroll:true});request()
  }
  function leave(){
    active=hover=null;reading.hidden=true;film.classList.remove('listening');
    set.style.cursor='';request()
  }
  function another(){
    const list=nearby.filter(a=>a!==active&&a.layer>0&&(!active||a.voice!==active.voice));
    if(list.length)read(list[Math.floor(Math.random()*list.length)]);
    else read(crowd.people.find(a=>a.layer===3&&a!==active))
  }
  $('#listen').onclick=$('#another').onclick=another;
  $('#back').onclick=leave;
  $('#visit').onclick=()=>read(street.places.reduce((a,b)=>Math.abs(a.x-scroll)<Math.abs(b.x-scroll)?a:b));
  function stageAt(x,y){
    const screenX=x*film.clientWidth/W,screenY=y*film.clientHeight/900;
    for(const {el,a} of whispers){
      if(el.hidden||!a)continue;
      const r=el.getBoundingClientRect();
      if(screenX>=r.left-6&&screenX<=r.right+6&&Math.abs(screenY-(r.top+r.bottom)/2)<Math.max(22,r.height*.5))return a
    }
    let best=null,score=Infinity;
    for(let i=nearby.length-1;i>=0;i--){
      const a=nearby[i],dx=Math.abs(x-a.screenX),dy=a.baseY-y,h=a.h*zoom;
      const wide=Math.max(h*.22,24*900/film.clientHeight);
      if(dy>=-9&&dy<=h*1.1&&dx<=wide){
        const value=dx/wide+.28*Math.abs(dy/h-.65)-a.layer*.064;
        if(value<score){score=value;best=a}
      }
    }
    if(best)return best;
    const wx=(x-W/2)/zoom+scroll,wy=(y-450)/zoom+450;
    return street.places.find(a=>Math.abs(wx-a.x)<a.width/2&&wy>a.y&&wy<580)
  }
  function backdrop(camera){
    const {A,B,edge,wall,floor}=street;
    const c=back;
    c.save();c.setTransform(px/W,0,0,py/900,0,0);
    const z=camera.scale*(1+(zoom-1)*camera.near);
    const x=mix(A,scroll,camera.near);
    c.translate(W/2,450);
    c.scale(z,z);c.translate(-x,-camera.cy);
    c.fillStyle='#11162c';c.fillRect(-edge,-2400,2*edge,3700);
    c.drawImage(street.backdrop,-edge+x*.085,-270,edge*2,865);
    c.drawImage(lens.view.face,A-B*.5,-2.12*B,B,lens.facadeHeight);
    c.drawImage(wall,-edge,-725,2*edge,1320);
    c.drawImage(floor,-edge,570,2*edge,540);
    // Amber string lights and glints on the wet pavement
    for(let i=0;i<33;i++){
      const xx=A+(i-16)*B/33,yy=small?374:274;
      lustre(c,xx,yy,13,'#ffaf414a');
      if(i%3===0)lustre(c,xx,yy,34+8*Math.sin(t+i),'#ffb33635')
    }
    for(let j=0;j<127;j++){
      const x=Math.cos(j*19.2)*edge,y=608+Math.sin(j*47)**2*276;
      c.fillStyle='rgba(255,219,142,'+(.11+.098*Math.sin(t*2+j))+')';c.fillRect(x,y,17+12*Math.sin(t+j),1.1)
    }
    c.restore()
  }
  function lightpost(c,x,y,scale){
    c.save();c.translate(x,y);c.scale(scale,scale);
    c.fillStyle='#080d1c';c.fillRect(-4,-215,8,215);
    c.fillRect(-9,-31,18,31);c.fillRect(-14,-8,28,8);
    c.fillStyle='#bd8451';c.fillRect(1,-207,1.5,190);
    for(const yy of [-206,-185,-38,-18,-5])c.fillRect(-9,yy,18,1.4);
    const path=new Path2D('M-18 -248L18 -248L10 -206L-10 -206Z');
    c.fillStyle='#ffecac';c.fill(path);c.lineWidth=2;c.strokeStyle='#170f22';c.stroke(path);
    c.fillStyle='#121123';c.fill(new Path2D('M-25 -248 L0 -266 L25 -248Z'));
    c.fillRect(-1,-268,2,67);lustre(c,0,-226,80,'#ffa72da9');lustre(c,0,-226,33,'#ffed9cc9');
    c.restore()
  }
  function streetView(camera){
    prepare();backdrop(camera);
    const c=front,{A,B,edge}=street,focus=active?ease(focusTime):0;
    const z=camera.scale*(1+(zoom-1)*camera.near),cx=mix(A,scroll,camera.near);
    c.save();c.translate(W/2,450);c.scale(z,z);c.translate(-cx,-camera.cy);
    nearby=[];
    const mod=(x,n)=>((x%n)+n)%n;
    for(const x of [A-B*.5-25,A+B*.5+26,street.book-263,street.book+278,street.cafe-320,street.cafe+320])lightpost(c,x,601,.95);
    if(camera.near>.18&&camera.cy+450/z>280){
      for(let layer=0;layer<4;layer++){
        if(layer===1){
          for(let j=0;j<3;j++){
            const dir=j===2?-1:1;
            const x=mod(t*dir*(175+j*17)+j*edge*.79,edge*2)-edge;
            if(Math.abs(x-cx)<W/2+227)crowd.taxi(c,x,(dir<0?632:605)-(small?25:0),dir*.8)
          }
        }
        for(const a of crowd.people){
          if(a.layer!==layer||Math.abs(a.x-cx)>W/2/z+158)continue;
          a.screenX=W*.5+(a.x-cx)*z;a.baseY=450+(a.y-camera.cy)*z;
          if(a.screenX>6&&a.screenX<W-6)nearby.push(a);
          if(a===active)continue;
          c.save();c.translate(a.x,a.y);c.globalAlpha=[.69,.83,.93,1][layer];
          crowd.paint(c,a,peopleTime,a===hover);c.restore()
        }
      }
    }
    c.restore();
    if(hover&&!hover.title&&(!nearby.includes(hover)||(!pressed&&lastPoint&&stageAt(...lastPoint)!==hover))){
      hover=null;set.style.cursor='grab'
    }
    const a=active;
    if(!a&&!travel&&camera.near>.99)floating();
    else hideLines();
    if(a){
      const anchor=small?W*.48:W*.272;
      const ground=small?Math.min(377,reading.offsetTop*900/film.clientHeight-12):739;
      const figure=small?Math.max(116,Math.min(231,ground-134)):461;
      c.fillStyle='rgba(4,8,24,'+(.65*focus)+')';c.fillRect(0,0,W,900);
      if(a.title){
        const d=1+focus*.06;
        c.save();c.translate(mix(a.fromX,anchor,focus),small?ground-104:441);c.scale(d,d);
        const ww=Math.min(small?W*.77:W*.326,a.width*.86),hh=small?179:Math.min(399,ww*.94);
        const top=a===street.places[1]?(small?203:84):216;
        const scale=Math.min(ww/a.width,hh/(585-top));
        const w=a.width*scale,h=(585-top)*scale;
        c.fillStyle='#0c1326';c.fillRect(-w/2-8,-h/2-8,w+16,h+16);
        c.strokeStyle='#e1ad65';c.lineWidth=1;
        for(const b of [3,8])c.strokeRect(-w/2-b,-h/2-b,w+b*2,h+b*2);
        c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip();
        c.scale(scale,scale);
        c.drawImage(street.wall,-edge-a.x,-725-(585+top)*.5,edge*2,1320);c.restore()
      }else{
        c.save();c.translate(mix(a.fromX,anchor,focus),mix(a.fromY,ground,focus));
        const mag=mix(zoom,figure/a.h,focus);
        c.scale(mag,mag);crowd.paint(c,a,peopleTime,1);c.restore()
      }
    }
  }
  function cityView(){

    const dolly=ease(ride*2),s=1+dolly*.46;
    const ox=-px*(s-1)*.87,oy=-py*(s-1)*.48;
    back.drawImage(city.sky,ox,oy,px*s,py*s);back.drawImage(city.distant,ox,oy,px*s,py*s);
    stage.camera.x=pan*W*.04*(1-ease(ride*4));stage.start();city.panorama(t,0);stage.finish();
    const c=front;
    if(ride>.18)return;
    c.save();
    const sun=city.sun*W;
    for(let j=0;j<78;j++){
      c.fillStyle='rgba(255,230,171,'+(.24+.2*Math.sin(t*2+j))+')';
      c.fillRect(sun+Math.sin(j*33)*j*.95,545+j*2.4,5+Math.cos(j+t)*4,1.5)
    }
    for(let i=0;i<3;i++){
      const age=(t*.18+i*.39+.26)%1,x=W*[.86,.34,.54][i],y=[174,222,168][i];
      const radius=(1-(1-age)**3)*(small?64:138);
      c.globalAlpha=Math.sin(age*Math.PI)**1.1*.46;c.strokeStyle='#ffe0a0';c.beginPath();
      for(let k=0;k<92;k++){
        const a=k*2.4,d=radius*(.6+.4*Math.sin(k*52)**2),u=d*Math.cos(a),v=d*Math.sin(a);
        c.moveTo(x+u*.68,y+v*.68+age*age*63);c.lineTo(x+u,y+v+age*age*93);
      }
      c.stroke()
    }
    c.restore()
  }

  const whispers=Array.from({length:3},(_,j)=>{
    const el=document.createElement('div');el.hidden=true;el.className='whisper';el.dir='auto';
    drift.append(el);return {el,a:null,until:0}
  });
  const pickSeed=Math.random()*10;
  function hideLines(){for(const item of whispers){item.el.hidden=true;item.a=null}}
  function floating(){
    const space=900/film.clientHeight,bank=[],cursor=hover&&!hover.title?hover:null;
    const locked=cursor&&whispers.find(w=>w.a===cursor&&!w.el.hidden);
    if(locked){
      locked.until=t+4;
      const k=whispers.indexOf(locked);
      [whispers[0],whispers[k]]=[locked,whispers[0]]
    }
    const candidates=nearby.filter(a=>a.screenX>W*.07&&a.screenX<W*.93&&a.layer>0);
    for(let j=0;j<whispers.length;j++){
      const item=whispers[j],el=item.el;
      if(j>=(small?1:W<1350||film.clientWidth<960?2:3)){el.hidden=true;continue}
      const fits=a=>a&&(j===0&&cursor===a||candidates.includes(a)&&bank.every(b=>a.voice!==b.voice&&Math.abs(b.screenX-a.screenX)>Math.min(W*.24,290*space)));
      if(j===0&&cursor&&item.a!==cursor||!fits(item.a)||item.until<=t||item.a===cursor&&j!==0){
        const pool=candidates.filter(a=>fits(a)&&!whispers.slice(j+1).some(w=>!w.el.hidden&&a===w.a));
        const a=j===0&&cursor||pool.sort((a,b)=>Math.abs(a.screenX-W*(j===0?.68:j===1?.31:.9))-Math.abs(b.screenX-W*(j===0?.68:j===1?.31:.9)))[0];
        if(!a){el.hidden=true;item.a=null;continue}
        item.a=a;item.until=t+4+Math.random()*1.7;
        const data=thoughtsFor(a.voice),sequence=Math.floor(t*.28+pickSeed+a.phase*12)%3;
        const foreign=j>0&&a.screenX>W*.56&&data.lang!=='zh'&&data.line.length<40&&!cursor&&sequence===0;
        item.index=sequence;el.dataset.person=a.id;
        el.textContent=foreign?data.line:data.tags[sequence];
        el.lang=foreign?data.lang:'zh';
        if(!fastest())el.animate([{opacity:0,translate:'0 9px'},{opacity:1,translate:'0 0'}],{duration:420,fill:'none'})
      }
      const a=item.a,head=a.baseY-a.h*zoom,x=a.screenX;
      bank.push(a);
      const hh=Math.max(small?353:312,head-42-(a.style===1||a.style===6?38:0)-Math.sin(t*.7+a.phase)*7);
      const lx=Math.max(Math.min(108*space,W*.37),Math.min(W-Math.min(108*space,W*.37),x-a.dir*44));
      const reserve=film.classList.contains('exploring')?0:small?380:493-153*ease((x/W-.46)/.15);
      const ly=Math.max(reserve,hh-(item.a.id%2)*33);
      el.hidden=false;el.style.left=lx/W*100+'%';el.style.top=ly/9+'%';
      el.classList.toggle('close',a===cursor);
      el.style.opacity=(a===cursor?1:cursor?.37:.92)*(paused?1:ease((item.until-t)/.5));
      const c=front;
      if(ly<head-4){
        c.save();c.strokeStyle='#ffdaa384';c.lineWidth=1;c.setLineDash([1.2,4]);
        c.beginPath();c.moveTo(x,head-4);c.quadraticCurveTo(x,ly+8,lx,ly);c.stroke();
        lustre(c,lx,ly,9,'#ffd787bd');c.restore()
      }
    }
  }
  function paint(now){
    raf=0;if(document.hidden||!city)return;
    if(!paused&&now-last<15){request();return}
    const dt=paused?0:Math.min((now-last)*.001,.065);last=now;
    t+=dt;
    if(travel){
      const d=dt/5.7;
      ride=goal?Math.min(1,ride+d):Math.max(0,ride-d);
      if(ride===goal)arrive()
    }
    const m=paused?1:1-Math.exp(-dt*8);
    zoom=mix(zoom,magnify,m);scroll=mix(scroll,aim,m);pan=mix(pan,target,m);
    const camera=lens.frame(ride);
    front.setTransform(px/W,0,0,py/900,0,0);front.clearRect(0,0,W,900);
    $('#model').hidden=camera.street;
    if(camera.street){
      peopleTime+=dt*(active?.115:hover?.43:1);
      focusTime=fastest()?1:Math.min(1,focusTime+dt/.79);
      prepare();crowd.locate(peopleTime);streetView(camera)
    }else{
      hideLines();cityView()
    }
    if(travel)lens.gild(front,camera.street?(street.A-scroll)*camera.near*camera.scale:0);
    if(current===2){
      front.fillStyle='#080d24aa';front.fillRect(0,0,W,900);
      const text=Array.from(source.value.trim()||'And you?').filter(a=>a.trim());
      for(let j=0;j<86;j++){
        front.fillStyle='#ffdeb033';front.font='italic '+(11+j%19)+'px Bask,serif';
        front.fillText(text[j%text.length],W*(.5+.47*Math.sin(j*91)),900-(t*(j%18+4)+j*177)%900)
      }
    }
    if(!paused)request()
  }
  let lastPoint;
  const coords=e=>[e.clientX*W/film.clientWidth,e.clientY*900/film.clientHeight];
  film.addEventListener('pointermove',e=>{
    if(current===0&&!travel&&e.pointerType==='mouse'&&!paused)target=e.clientX/innerWidth-.5;
    if(current!==1||active||travel)return;
    const [x,y]=coords(e);
    if(pressed&&Math.abs(x-pressed.x)>6){
      aim=limit(pressed.scroll+(pressed.x-x)/zoom);
      if(fastest())scroll=aim;
      mark();hover=null;request()
    }else if(!pressed&&e.pointerType==='mouse'){
      lastPoint=[x,y];
      const subject=e.target===set&&stageAt(x,y);
      if(hover!==subject){hover=subject;set.style.cursor=hover?'pointer':'grab';request()}
    }
  });
  set.onpointerleave=()=>{hover=null;request()};
  set.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||travel||active)return;
    const [x,y]=coords(e);
    pressed={x,y,scroll,who:current===1?stageAt(x,y):null};
    set.setPointerCapture(e.pointerId)
  };
  set.onlostpointercapture=()=>pressed=null;
  // A touch opens the reading on pointerup. Suppress the browser's subsequent
  // compatibility click, which could land on a newly revealed memory button.
  set.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
  set.onpointerup=e=>{
    if(!pressed)return;
    const [x,y]=coords(e),dx=x-pressed.x,dy=y-pressed.y,who=pressed.who;pressed=null;
    if(Math.abs(dy)>78&&Math.abs(dy)>1.5*Math.abs(dx)){step(-Math.sign(dy));return}
    if(Math.hypot(dx,dy)>14)return;
    if(current===0)go(1);
    else if(current===1&&who)read(who)
  };
  let lastWheel=0;
  film.onwheel=e=>{
    if(e.ctrlKey||e.metaKey||document.activeElement===source||e.target===source||active)return;
    const now=performance.now(),burst=now-lastWheel<240;lastWheel=now;
    if(travel)return;
    if(current===1){
      if(e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)){explore(e.deltaX||e.deltaY);return}
      magnify=Math.max(1,Math.min(1.35,magnify+e.deltaY*.00078));mark();request()
    }else if(!burst&&Math.abs(e.deltaY)>16)step(Math.sign(e.deltaY))
  };
  addEventListener('keydown',e=>{
    if(e.isComposing||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target===source)return;
    if(e.key==='Escape'&&active)leave();
    else if(e.key==='Escape'&&travel)arrive();
    else if(e.key==='ArrowRight')step(1);
    else if(e.key==='ArrowLeft')step(-1);
    else if(e.key==='Home')go(0);
    else if(e.key==='End')go(2);
    else if(current===1&&!travel&&!active){
      if(e.key==='a'||e.key==='d')explore(e.key==='a'?-540:540);
      if(e.key==='Enter'&&e.target===document.body)another()
    }
  });

  function pause(value){
    if(value)for(const animation of set.getAnimations({subtree:true}))animation.cancel();
    paused=value;if(value&&travel)arrive();
    $('#pause').setAttribute('aria-pressed',String(value));
    $('#pause').setAttribute('aria-label',value?'恢复动态效果':'暂停动态效果');
    $('#pause').textContent=value?'▷':'Ⅱ';film.classList.toggle('paused',value);request()
  }
  $('#pause').onclick=()=>pause(!paused);
  low.onchange=()=>pause(low.matches);
  document.addEventListener('visibilitychange',request);
  addEventListener('pageshow',request);
  source.oninput=()=>{film.classList.toggle('written',!!source.value.trim());request()};
  all('[data-mode]').forEach(a=>a.addEventListener('click',()=>{
    const key=a.dataset.mode==='explore'?'poet.preview.explore':'poet.preview.fragment';
    try{
      if(source.value.trim())sessionStorage.setItem(key,source.value);
      else sessionStorage.removeItem(key)
    }catch{}
  }));
  let returning=false;
  try{
    const key='poet.aurora.visited';
    returning=localStorage.getItem(key)==='1';localStorage.setItem(key,'1');
  }catch{}
  addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(fit,140)});
  const route=()=>go(({ '#story':0,'#crowd':1,'#start':2 })[location.hash]??(returning?2:0));
  addEventListener('hashchange',route);
  pause(paused);route();fit()
})();
