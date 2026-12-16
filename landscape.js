// The route is drawn in a 900-unit high coordinate system. Only the city strips tile.
window.paintRoute = function (width, height, horizon) {
  const W = width * 900 / height, narrow = W < 1100, X = W * (horizon ?? (narrow ? .785 : .739));
  let seed = 15311, c;
  const random = () => (seed = Math.imul(1664525,seed)+1013904223 >>> 0) / 4294967296;
  const R = (a,b) => a+random()*(b-a), pick = list => list[Math.floor(random()*list.length)];
  function layer(draw){
    const sheet = document.createElement('canvas');
    sheet.width=width; sheet.height=height;
    c=sheet.getContext('2d');
    c.scale(width/W,height/900);
    draw();
    return sheet;
  }
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function path(points,color,size=0){
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    if(size){c.lineWidth=size;c.strokeStyle=color;c.stroke()}
    else{c.fillStyle=color;c.fill()}
  }
  function grad(y,end,...colors){
    const g=c.createLinearGradient(0,y,0,end);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
  }
  function disc(x,y,r,color){
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
  }
  function glow(x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00');disc(x,y,r,g);
  }
  const table = Float32Array.from({length:65536},random);
  const mix=(a,b,u)=>a+(b-a)*u;
  function noise(x,y){
    const i=Math.floor(x),j=Math.floor(y),k=(i+j*263)&65535;
    x-=i;y-=j;x*=x*(3-2*x);y*=y*(3-2*y);
    return mix(mix(table[k],table[(k+1)&65535],x),mix(table[(k+263)&65535],table[(k+264)&65535],x),y);
  }
  function clouds(morning){
    const sh=document.createElement('canvas');
    sh.width=Math.ceil(W*.8);sh.height=427;
    const ctx=sh.getContext('2d'),img=ctx.createImageData(sh.width,sh.height),d=img.data;
    for(let j=0;j<427;j++)for(let i=0;i<sh.width;i++){
      const x=i/.8, y=j/.8, t=y/530, dx=Math.abs(x-X);
      const a=x/210+7,b=(y+Math.sin(x/260)*26-dx*.096)/(90-t*52)+8;
      let f=0;
      for(let u=1;u<80;u*=2) f+=(noise(a*u,b*u)-.5)/Math.pow(u,.86);
      const edge=f-.09-.34*Math.exp(-dx/250)*t;
      if(edge<-.10)continue;
      const light=Math.min(1,Math.max(0,1-edge*6))*t + Math.exp(-dx/240)*t*.6;
      let p=(j*sh.width+i)*4;
      d[p++]=52+t*101+light*169+(morning?65:0);
      d[p++]=46+t*41+light*83+(morning?69:0);
      d[p++]=97+t*32+light*10+(morning?42:0);
      d[p]=Math.min(1,(edge+.10)*10)*(morning?112:179)*(1-t*.31);
    }
    ctx.putImageData(img,0,0);c.drawImage(sh,0,0,W,534);
    for(let i=0;i<W/5;i++){
      const x=R(-100,W),y=R(270,490),l=R(6,185);
      path([x,y,x+l,y+R(-7,3),x+l*.45,y+R(-1,3)],pick(['#ffc4a74d','#ffe0a985','#70405835','#f7966133']));
    }
  }
  function ridges(y,amp,color,cut=1){
    const pts=[0,900];
    for(let x=0;x<=W+3;x+=2){
      const h=(noise(x/300,y)*.74+noise(x/71,y)*.16+noise(x/23,y)*.11+noise(x/7,y)*.03+random()*.017);
      pts.push(x,y-amp*h*Math.min(cut,Math.abs(x-X)/430+.14));
    }
    path([...pts,W,900],color);
  }
  function water(y0,morning){
    rect(0,y0,W,900-y0,morning?grad(y0,900,'#f5cba6','#73a9ad','#2b7682','#17485a','#183849'):grad(y0,820,'#ffb889','#b66d79','#505075','#19263c'));
    for(let i=0;i<W*5;i++){
      const t=random()**1.7,x=R(0,W),y=y0+(900-y0)*t;
      rect(x,y,R(2,34)*(1+t),.3+t*1.6,pick(['#ffe1b161','#fff8d780','#050e341c','#15132f33','#f9a49526']));
    }
    glow(X,y0,210,'#fff39f8e');
    for(let i=0;i<1250;i++){
      const t=random()**1.8,x=X+(random()+random()+random()-1.5)*(49+t*260),y=y0+t*(890-y0);
      rect(x,y,R(1,19),R(.5,1.7)*(1+t),pick(['#fffbd1a6','#ffffffce','#ffe582bb','#ffd18390']));
    }
  }
  function boat(x,y,l){
    path([x-l,y,x+l,y-2,x+l*.7,y+5,x-.8*l,y+5],'#432e41');
    path([x,y,x+1,y-l*1.9,x+1.2,y,x+l*.78,y-3,x+2,y-l*1.68],'#ffebc7');
    path([x-1,y-4,x-2,y-l*1.5,x-l*.7,y-4],'#ae5960');
    rect(x-l,y+8,2*l,2,'#78393790');
  }
  function sky(morning){
    const sy=morning?391:367, r=narrow?34:48;
    rect(0,0,W,900,morning?grad(0,515,'#285068','#518199','#c2c4be','#ffcf9f','#ffdc9b'):grad(0,525,'#21264c','#494377','#936189','#ef8977','#ffb161','#ffdb84'));
    for(let i=0;i<W/6;i++)disc(R(0,W),R(0,275),R(.2,1.25),'#fffbd882');
    glow(X,sy,550,morning?'#fee2ae8c':'#ff9b3fbc');
    clouds(morning);
    glow(X,sy,278,'#ffaf4aaf');glow(X,sy,133,'#ffdf6399');glow(X,sy,84,'#fffcaab3');
    disc(X,sy,r,'#fffbd5');
    for(let i=0;i<13;i++)rect(X-R(15,130),sy+R(9,r+7),R(60,192),R(.3,2.4),'#ffbd6273');
    path([X-364,220,X-128,130,X-134,134],'#ffdede80');
    disc(X-128,130,1.7,'#fff4d7');
    for(const [dx,dy,s] of [[.095,234,10],[.118,222,7],[.045,251,8],[-.087,295,4],[-.10,288,5]]){
      const x=X+dx*W;
      path([x-s,dy-3,x-2,dy-1,x,dy+2,x+3,dy-2,x+s,dy-5,x+4,dy,x,dy+4,x-4,dy],'#392939');
    }
    ridges(492,158,morning?'#a99b94':'#c67163');
    ridges(506,117,morning?'#8b8d92':'#8a4b60');
    ridges(522,90,morning?'#707e89':'#573d5d');
    if(!morning){
      for(let x=0;x<W;x+=R(2,8)){
        const y=510-R(4,25)*(1-Math.exp(-Math.abs(x-X)/95));
        rect(x,y,6,20,'#744656');rect(x,y+3,2,1,'#ffd087');
      }
    }
    water(519,morning);
    boat(X-(narrow?72:129),morning?618:562,morning?24:11);
    if(!morning){
      for(let x=0;x<W;x+=36){
        rect(x,535,36,2,'#653d52');rect(x,535,2,11,'#78455b');
        rect(x,533,2,2,'#ffe7ae');
      }
    }
  }
  function buildings(near){
    let x=-9;
    while(x<W){
      const w=near?R(45,144):R(13,53), edge=Math.abs((x+w/2-X)/W);
      const bluff=near?0:Math.max(0,1-edge*5);
      let y=near?R(667,817):R(514,636)+bluff*114;
      if(!near&&edge>.17&&random()<.13)y-=R(39,109);
      const color=near?pick(['#17192e','#282037','#1f2139','#2b2536']):pick(['#56354b','#623854','#3d3353','#44324f','#764253']);
      const warm=near?'#af5254':'#f7935c';
      const side=x/W<.74?w*.84:0;
      rect(x,y,w+1,900-y,grad(y,900,color,'#141426'));
      rect(x+side,y,.16*w,155,grad(y,y+154,near?'#67384b':'#c26756',color));
      rect(x-1,y-2,w+2,2,color);rect(x,y-3,w,1,warm);
      if(random()<.64){
        rect(x+w*.19,y-w*.18,w*.3,w*.18,color);
        rect(x+w*.19,y-w*.18,w*.3,1,warm);
      }
      if(random()<.37){
        const m=x+w*.6,h=R(15,68);
        rect(m,y-h,1.3,h,color);
        for(let i=0;i<3;i++)rect(m-6,y-h+3+i*4,13,1,color);
        if(!near)disc(m,y-h,1.5,'#ff8858');
      }
      const stride=near?25:9,step=near?17:7;
      for(let j=y+7;j<Math.min(y+199,900);j+=stride){
        const balcony=near&&random()<.45;
        if(balcony)rect(x-4,j+12,w+9,6,'#101427');
        for(let k=x+4;k<x+w-step;k+=step){
          const on=random()<.29, lamp=pick(['#ffd175','#ffac65','#fff2bb','#c6b4be','#fc7858']);
          rect(k,j,step*(near ? .72 : .54),near?11:3.6,on?lamp:'#201d329c');
          if(on&&near){
            glow(k+5,j+6,20,'#f7883f4a');
            rect(k+6,j,1,11,'#482a36');
          }
          if(balcony)rect(k,j+6,1,9,'#141322');
        }
        if(balcony)rect(x-3,j+5,w+7,1.4,'#0f1326');
      }
      x+=w;
    }
  }
  function passing(){
    const x=(narrow ? .055 : .94)*W;
    const ink='#131323';
    rect(x-5,-50,10,980,ink);
    rect(x-6,0,2,880,'#743a3c');
    for(const y of (narrow ? [69,656] : [69,135,656])){
      rect(x-54,y,105,6,ink);
      path([x-41,y,x,y+32,x+30,y],ink,3);
      for(let j=-2;j<=2;j++)rect(x+j*19,y-11,5,11,ink);
    }
    for(const [y,depth] of [[52,78],[66,81],[131,99],[642,83],[663,77]]){
      if(narrow&&y===131)continue;
      const drop=depth*(narrow ? .41 : 1);
      for(let i=-1;i<=0;i++){
        c.beginPath();c.moveTo(x+W*i,y);c.quadraticCurveTo(x+W*(i+.5),y+drop*2,x+W*(i+1),y);
        c.strokeStyle=ink;c.lineWidth=y<60||y>645?2.6:1.3;c.stroke();
      }
    }
    rect(0,836,W,10,ink);rect(0,835,W,1.8,'#e8955d');
    for(let k=0;k<W;k+=91)rect(k,837,8,64,ink);
    rect(0,875,W,25,ink);
  }

  function inside(){
    rect(0,0,W,900,grad(0,900,'#282331','#293246','#12152a','#111829'));
    const dx=W*.83, ink='#101424';
    for(let i=0;i<5;i++){
      const x=W*.12+i*W*.25;
      c.beginPath();c.roundRect(x,198,W*.223,446,40);c.fillStyle='#4c4544';c.fill();
      c.beginPath();c.roundRect(x+5,204,W*.223-10,430,36);c.fillStyle=grad(210,610,'#10152a','#192942','#090f21');c.fill();
      rect(x,161,W*.22,4,'#9b77634d');
    }
    path([W*.25,48,W,0,W,62,W*.25,78],'#694e46');
    path([W*.3,48,W,10,W,44,W*.3,69],'#e5ab7a');
    for(let k=.35;k<1;k+=.16)glow(W*k,48,190,'#ffab4b61');
    glow(dx,430,345,'#b58e7b5e');
    rect(W*.26,109,W*.74,6,'#856d6070');
    for(let i=0;i<6;i++){
      const x=W*(.30+.124*i);
      rect(x-2,112,5,108,'#88736681');
      c.beginPath();c.arc(x,237,17,0,Math.PI*2);
      c.lineWidth=5;c.strokeStyle='#9172629a';c.stroke();
    }
    for(let i=0;i<7;i++){
      const x=W*(1-i*.17);
      c.beginPath();c.roundRect(x,619,W*.14+20,400,52);
      c.fillStyle=grad(619,900,'#62404a','#191b30','#131626');c.fill();
    }
    c.save();c.translate(dx,0);c.scale(narrow ? .79 : 1,1);
    const person=new Path2D('M-225 927 Q-212 720 -152 659 Q-132 627 -61 600 L-54 555 Q-88 567 -91 551 L-90 539 L-95 533 L-93 529 L-98 525 L-96 515 Q-112 514 -106 505 L-92 480 L-95 461 L-89 430 L-104 453 Q-104 427 -98 411 Q-109 423 -113 446 Q-109 381 -76 358 Q-89 360 -99 369 Q-63 334 -28 331 L-41 329 Q-3 312 57 334 Q120 353 119 440 L122 422 Q127 484 98 509 L110 504 Q100 526 75 531 L86 567 L103 558 L127 618 Q222 670 252 925 Z');
    c.shadowBlur=22;c.shadowColor='#e6a26b6b';c.fillStyle=ink;c.fill(person);
    c.shadowBlur=0;c.clip(person);
    glow(-74,363,174,'#ba735551');
    c.strokeStyle='#d19b7866';c.lineWidth=4;c.stroke(person);
    for(let i=0;i<25;i++){
      c.beginPath();c.moveTo(-96,420+i*2);c.quadraticCurveTo(-66+i,300,47+i,327+i);
      c.strokeStyle='#43334548';c.lineWidth=1;c.stroke();
    }
    path([-140,640,-46,561,81,585,103,625,-22,596,-165,694],'#252135');
    c.restore();
    rect(0,0,W,900,grad(350,880,'#0e132314','#10173595'));
  }
  if(horizon)return layer(()=>sky(false));
  return [layer(()=>sky(false)), layer(()=>buildings(false)), layer(()=>buildings(true)), layer(passing), layer(inside), layer(()=>sky(true))];
};

