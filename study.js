// The moving sea stays visible through the window. Each plane has its own vanishing depth.
(()=>{
  const room=document.createElement('div');
  const home=new URL('./',location.href);
  if(document.referrer===home.href || document.referrer===home.href+'index.html')document.body.classList.add('from-city');
  room.id='study';room.ariaHidden='true';
  room.innerHTML='<canvas class="skyline"></canvas><canvas class="interior"></canvas><div class="drape"></div><div class="drape right"></div><div class="dust"></div>';
  document.querySelector('#ocean').after(room);
  const [city,desk]=room.querySelectorAll('canvas');
  function draw(){
    const w=innerWidth,h=innerHeight,scale=Math.min(devicePixelRatio,2,2400/w);
    const portrait=w<=980;
    let seed=713;
    const rand=()=>((seed=1664525*seed+1013904223>>>0)/4294967296);
    for(const el of [city,desk]){
      el.width=w*scale;el.height=h*scale;
      el.getContext('2d').scale(scale,scale);
    }
    let c=city.getContext('2d');
    function rect(x,y,a,b,ink){c.fillStyle=ink;c.fillRect(x,y,a,b)}
    function glow(x,y,r,color){
      const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');
      rect(x-r,y-r,r*2,r*2,g);
    }
    function grad(x,y,X,Y,stops){
      const g=c.createLinearGradient(x,y,X,Y);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
    }
    function oval(x,y,rx,ry,color){
      c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();
    }
    const water=h*.77,amber='#ffd396';
    rect(0,0,w,water,grad(0,0,0,water,['#0a0e2488','#38396944','#fd9e7263']));
    glow(w*.46,water-85,360,'#e9775b44');
    for(let j=0;j<3;j++){
      for(let x=-20;x<w;){
        const b=(9+rand()*28)*(1+j*.48);
        const tall=rand()>.82;
        const height=(20+rand()*86+tall*100)*(.74+j*.22)*(portrait?.72:1);
        const y=water-height,ink=['#41405a','#252843','#11192c'][j];
        rect(x,y,b,height,ink);rect(x+b*.64,y,b*.36,height,'#08091d47');
        if(tall){
          for(let k=0;k<3;k++)rect(x+b*(.12+.11*k),y-10*(k+1),b*(.76-.22*k),11,ink);
          rect(x+b*.49,y-55,1,44,ink);glow(x+b/2,y-54,9,'#ff95737a');rect(x+b/2,y-54,2,2,amber);
        }
        for(let a=3;a<b-3;a+=5+j)for(let v=y+5;v<water-3;v+=7+j){
          if(rand()>.37)continue;
          c.globalAlpha=rand()*.75+.25;
          rect(x+a,v,2+j*.4,3+j*.4,rand()<.87?amber:'#9ec7df');
          if(rand()<.34)glow(x+a,v,7,'#ffb05d7d');
        }
        c.globalAlpha=1;
        for(let k=0;k<15;k++)rect(x+rand()*b,water+rand()**2*100,rand()*9,1,'#ffb96a44');
        x+=b+rand()*7;
      }
    }
    c=desk.getContext('2d');
    const edge=portrait?.92:.89,base=edge*h;
    const trim=grad(0,base,0,h,['#744a33','#34202a','#120e1d','#291925']);
    rect(0,base,w,h-base,trim);
    for(let j=0;j<550;j++)rect(rand()*w,base+rand()*h*(1-edge),rand()*160,rand()*1.3,'#eeae631a');
    for(const x of (portrait?[w*.064,w*.94]:[w*.064,w*.505,w*.94])){
      rect(x-9,0,18,base,grad(x-9,0,x+9,0,['#835234','#191322','#0c0d18','#463334','#b17e52']));
    }
    rect(0,base-17,w,17,'#15101c');rect(0,base-17,w,1,'#ce945e');
    const r=w*.433;
    c.beginPath();c.ellipse(w/2,h*.32,r,h*.255,0,Math.PI,2*Math.PI);
    c.strokeStyle='#100f1b';c.lineWidth=11;c.stroke();c.strokeStyle='#edb87880';c.lineWidth=1;c.stroke();
    // Brass reading lamp with a pleated silk shade, reflected in the windowsill.
    const unit=Math.min(h/850,w/1210);
    c.save();c.translate(w*(portrait?.88:.504),base+22*unit);c.scale(unit,unit);
    glow(0,-124,205,'#ff9c347d');glow(0,0,116,'#fbb96154');
    oval(0,3,54,7,'#0f0b17a0');
    const brass=grad(-6,0,6,0,['#402328','#b86c34','#ffe19a','#995834','#321320']);
    oval(0,0,39,6,'#321718');oval(0,-3,37,5,'#c48148');oval(0,-4,31,4,'#583227');
    rect(-5,-178,10,173,brass);
    for(let k=0;k<6;k++)oval(0,-8-4*k,23-k*3,4,k%2?'#82401f':'#ebb873');
    rect(31,-116,1,62,'#ffda9d');oval(31,-56,2,4,amber);
    c.beginPath();c.moveTo(-58,-116);c.lineTo(-34,-185);c.lineTo(34,-185);c.lineTo(58,-116);c.closePath();
    c.fillStyle=grad(-58,0,58,0,['#813b24','#ffc66d','#fff4bd','#ffce79','#903b24']);c.fill();
    for(let i=-15;i<=15;i++){
      c.beginPath();c.moveTo(i*2.26,-185);c.lineTo(i*3.84,-116);c.strokeStyle='#90361e42';c.stroke();
    }
    oval(0,-185,34,3,'#ae6534');oval(0,-116,58,6,'#ffde91');oval(0,-117,47,4,'#fff7ca');glow(0,-120,90,'#ffc3628a');
    c.restore();
  }
  let resize;
  addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(draw,150)});
  addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    room.style.setProperty('--look',(e.clientX/innerWidth-.5).toFixed(2));
  });
  draw();
  const samples=[
    '灯火隔江明，归舟带月行。',
    '夜の窓　／　ひとつの灯り　／　初しぐれ',
    'The city folded its last light into my coat.',
    '夜深了。　我把自己　也写进信里。',
    'And so the evening gathers at my door,',
    '灯灭后，窗才有了远方。'
  ];
  const note=document.createElement('output');note.className='verse-proof';
  document.querySelector('.forms').append(note);
  function show(i){
    note.textContent=i<0?'':'试排　'+samples[i];
    note.lang=i===1?'ja':i===2||i===4?'en':'zh';
  }
  document.querySelectorAll('.form-card').forEach((el,i)=>{
    el.addEventListener('pointerenter',()=>show(i));el.addEventListener('pointerleave',()=>show(-1));
    el.onfocusin=()=>show(i);el.onfocusout=()=>show(-1);
  });
  const input=document.querySelector('#inspiration');
  function writing(){document.body.classList.toggle('has-lines',!!input.value.trim())}
  input.addEventListener('input',writing);writing();
})();

