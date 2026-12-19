// An illustrated block, seen from the pavement. All dimensions share the
// opening's 900-unit coordinate system. No photographs or external textures.
function paintAvenue(W,narrow,lens){
  let seed=4705;
  const r=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const {PI,sin,cos,abs,min,max}=Math;
  const A=narrow?min(W*.36,263):min(520,W*.307),B=lens.B;
  const book=-945,cafe=A+B/2+489;
  const edge=Math.ceil(max(abs(book),cafe)+Math.max(W/2,520)+195);
  const k=min(1.44,7700/(2*edge));
  const ink='#0b1021',gold='#dca663',lit='#ffdf98',ivory='#fff3c6';
  let c;
  function plate(y,h,fn){
    return studioPaint(Math.floor(2*edge*k),Math.floor(h*k),ctx=>{
      c=ctx;c.scale(k,k);c.translate(edge,-y);fn()
    })
  }
  const rect=(x,y,w,h,s)=>{c.fillStyle=s;c.fillRect(x,y,w,h)};
  const line=(x,y,u,v,s,b=1)=>{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=s;c.lineWidth=b;c.stroke()};
  const poly=(a,s)=>{c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);c.closePath();c.fillStyle=s;c.fill()};
  const grad=(y,h,...cols)=>{const g=c.createLinearGradient(0,y,0,h);cols.forEach((col,j)=>g.addColorStop(j/(cols.length-1),col));return g};
  function arch(x,y,w,h,s,b=1){
    c.beginPath();c.moveTo(x-w,y+h);c.arc(x,y,w,PI,2*PI);c.lineTo(x+w,y+h);
    if(b){c.lineWidth=b;c.strokeStyle=s;c.stroke()}else{c.fillStyle=s;c.fill()}
  }
  function type(text,x,y,size,color,width,style=''){
    c.font=style+' '+size+'px Bask,Georgia,serif';c.textAlign='center';c.fillStyle=color;c.fillText(text,x,y,width)
  }
  function rule(x,y,w,b=1){rect(x,y,w,5*b,ink);rect(x,y,w,1*b,gold);rect(x,y+4*b,w,1*b,'#845232')}
  function bulb(x,y,size=2){
    c.fillStyle=ivory;c.beginPath();c.arc(x,y,size,0,PI*2);c.fill();
    lustre(c,x,y,size*5,'#ffb04b80')
  }
  function building(x,y,w,palette,depth){
    const dark=['#161934','#25203d','#161e33','#302039'][palette];
    rect(x,y,w,585-y,grad(y,585,'#59344a',dark,'#101429'));
    rect(x,y,w*.15,590-y,'#080e214d');
    for(let j=0;j<3;j++)rule(x-2,y+j*5,w+4,.48);
    const gap=depth?13:23;
    for(let a=x+6;a<x+w-gap*.7;a+=gap){
      rect(a-2,y+6,1,575-y,'#d7a56c38');
      for(let b=y+22;b<577;b+=gap*1.67){
        rect(a,b,gap*.62,gap*1.12,ink);
        if(r()<.53)rect(a+1,b,gap*.53,gap*1.02,grad(b,b+gap,'#d786496b',r()<.7?'#ffcc7c':'#b26049'));
        rect(a+gap*.29,b,1.4,gap*1.1,dark);rect(a,b+gap*.5,gap*.63,1.65,dark)
      }
    }
    rect(x,y,2,574-y,'#f9bc6366')
  }
  const backdrop=plate(-270,865,()=>{
    const sun=A-B*.5-123;
    rect(-edge,-270,2*edge,861,grad(-165,595,'#0c142c','#202b4c','#713853','#e68259','#ffd895'));
    lustre(c,sun,512,275,'#ff96587f');
    for(let j=0;j<250;j++){
      const x=sun+750*(r()-.5),y=r()*500;
      line(x,y,x+160*r(),y-5*r(),'#f9af761c',r()*4)
    }
    for(let j=0;j<3;j++){
      for(let x=-edge;x<edge;){
        const w=14+r()*44,y=520-min(1,abs(x-sun)/345)*r()*270-r()*41+9*j;
        rect(x,y,w,580-y,['#a75c59','#753e50','#502d47'][j]);
        if(r()>.63)rect(x+w*.5,y-36,1,37,'#543144');
        for(let u=x+3;u<x+w-3;u+=6)for(let v=y+6;v<568;v+=11)if(r()>.38)rect(u,v,2.4,5,'#ffd599a1');
        x+=w-.4
      }
    }
    for(let s of [-1,1])for(let j=0;j<12;j++){
      const w=59+j*14,x=sun+s*(39+j**1.51*42);
      building(x-(s<0?w:0),max(-130,415-66*j+r()*42),w+8,j%4,true)
    }
    lustre(c,sun,507,161,'#ff9f59bd');
    for(let i=0;i<80;i++){
      let x=sun+(r()-.5)*800,y=521+r()*43;
      bulb(x,y,r()*2.3)
    }
    rect(-edge,553,edge*2,42,grad(553,595,'#221a34aa','#151422'))
  });
  function shopDoor(x,y,radius,h,books=false){
    const w=radius;
    arch(x,y,w,h,grad(y-w,y+h,'#b45732','#ffcf78','#e8934c','#643136'),0);
    for(const d of [0,5,8])arch(x,y,w+d,h,d===5?gold:ink,d===8?1:3);
    for(let j=0;j<=12;j++){
      let a=PI*j/12;
      line(x,y,x+w*cos(a),y-w*sin(a),'#623138',1.65)
    }
    for(let j=1;j<4;j++)arch(x,y,w*j/4,0,ink,1.7);
    rect(x-w,y,2*w,7,ink);
    if(books){
      for(let k=0;k<4;k++){
        const yy=y+42+k*39;
        for(let j=-w+4;j<w-6;){
          const b=3+r()*6,top=yy-7-r()*17;
          rect(x+j,top,b,yy-top,['#312237','#854042','#303438','#633338'][r()*4|0]);
          rect(x+j,top+3,b,1,gold);j+=b+1
        }
        rect(x-w,yy,w*2,4,ink)
      }
    }else{
      for(let j=0;j<6;j++)rect(x-w+2+r()*w*1.7,y+h*.7-r()*25,9+r()*13,h*.3,'#60233b72');
      for(let j=-2;j<=2;j++){
        rect(x+j*w/2-1.6,y,3.2,h,'#361e29');
        rect(x+j*w/2+1.6,y,1.1,h,gold)
      }
      for(let j of [-12,12])rect(x+j,y+h*.44,3,h*.21,lit);
      for(let j=0;j<5;j++)rect(x-w+8+j*4,y,2,h,'#ffffff18')
    }
    rect(x-w,y+h-19,w*2,19,ink);rule(x-w,y+h-20,w*2)
  }
  const wall=plate(-725,1320,()=>{
    for(let x=-edge;x<edge;x+=215){
      if(x+200<book-333||x>A+B/2-61)building(x,-265+r()*200,226,r()*4|0,false)
    }
    function store(x,w,name,bg,books){
      const left=x-w/2;
      building(left,-438,w,books?1:0,false);
      rect(left,234,w,352,grad(234,584,bg,'#140f24'));
      for(const f of [.026,.051,.949,.974])rect(left+w*f,228,3,360,gold);
      for(let j=0;j<4;j++)rule(left-4,228+j*5,w+8);
      type(name,x,316,43,lit,w*.84);
      for(let j=0;j<5;j++){
        const cx=x+(j-2)*w*.175;
        shopDoor(cx,416,w*.069,164,books&&j!==2);
        if(!books){
          for(let i=-5;i<5;i++)rect(cx+i*9,539-r()*18,8,32,'#311c29');
          rect(cx-39,541,78,5,ink);
        }
      }
      for(let j=0;j<39;j++){
        const a=left+j*w/39;rect(a,337,w/39+.5,16,j%2?'#893036':'#edb668')
      }
      rule(left,333,w,1.2);rule(left,353,w);
      for(let j=0;j<38;j++)bulb(left+12+j*(w-24)/37,332,1.45);
      lustre(c,x,444,w*.37,'#f691391e')
    }
    store(book,597,'L I B R A I R I E','#1b3943',true);
    store(cafe,652,'C A F É    D E    N U I T','#542435',false);
    // Aurora has the same glazed brick, mullions and projecting cornices as
    // the upper storeys. Its large horizontal sign is repeated at the lobby.
    const left=A-B/2;
    rect(left,-724,B,1316,'#12333b');
    c.drawImage(lens.view.face,left,-2.12*B,B,lens.facadeHeight);
    for(const f of [.01,.032,.12,.86,.964,.985]){
      rect(left+B*f,-454,6,1037,ink);rect(left+B*f,-455,2,1037,gold)
    }
    c.save();c.translate(A,0);c.scale(B/810,1);
    const dy=narrow?162:0;
    c.translate(0,dy);c.scale(1,(583-dy)/583);
    rect(-405,161,810,422,grad(162,581,'#0c111f','#293237','#140f22'));
    for(let j=-2;j<=2;j++)shopDoor(j*110,431,43,153);
    for(const side of [-1,1]){
      const cx=side*326;
      rect(cx-48,355,96,193,'#8a543b');rect(cx-45,358,90,187,'#110e22');
      c.save();c.translate(cx,444);
      for(let i=0;i<56;i++){
        const angle=i*2*PI/56;line(0,0,cos(angle)*38,sin(angle)*78,'#a2653a',1)
      }
      c.fillStyle=lit;c.beginPath();c.arc(0,-12,26,0,2*PI);c.fill();
      for(let i=-3;i<=3;i++)rect(8*i-4,12-r()*26,8,35,'#122135');
      type('NOCTURNE',0,67,12,lit,82);c.restore()
    }
    for(let j=-3;j<=3;j++)for(let i=0;i<3;i++)rect(j*112-60+4*i,347,1.5,231,gold);
    rect(-422,259,844,89,grad(259,348,'#130b1a','#73392d','#221126'));
    for(let j=-19;j<=19;j++)for(let l=0;l<4;l++)bulb(j*(21-l*.55),296+l*13,2.5-l*.22);
    // The gold-edged marquee, its stepping and sunburst lettering.
    for(let i=0;i<5;i++){
      const w=437-5*i;
      rect(-w,122+i*7,w*2,147,'#141122');rule(-w,122+i*7,w*2,1.24);rule(-w,263+i*6,w*2,1.2)
    }
    rect(-414,154,828,105,grad(154,259,'#643432','#1a1626','#0b1020'));
    for(let i=0;i<42;i++)for(const y of [144,272])bulb(-410+i*20,y,2.9);
    for(const side of [-1,1]){
      for(let i=-5;i<=5;i++)line(side*192,204+i*1.6,side*(385-abs(i)*9),204+i*8.5,gold,1.3);
      c.fillStyle=ivory;c.beginPath();c.arc(side*193,204,8,0,PI*2);c.fill()
    }
    c.shadowColor='#ffad4a';c.shadowBlur=16;type('A U R O R A',0,226,67,ivory,351);c.shadowBlur=0;
    for(let j=0;j<6;j++)rule(-320+j*9,104-j*9,640-j*18,1.3);
    for(let i=0;i<4;i++)arch(0,120,42+i*15,0,lit,2.4);
    for(let i=-8;i<=8;i++){
      const a=i*PI/16;line(0,119,87*sin(a),119-87*cos(a),gold,1.6)
    }
    for(let s of [-1,1]){
      for(let j=0;j<5;j++){
        const x=s*(342+j*11);
        rect(x,-18+j*19,9,138-j*19,'#4a3532');
        rect(x,-18+j*19,3,138-j*19,lit)
      }
    }
    for(let i=0;i<4;i++)rule(-402-i*4,574+i*4,804+i*8);
    c.restore();
    for(let i=0;i<10200;i++)rect((r()-.5)*edge*2,r()*573,r()*3,.83,r()<.5?'#0e081f35':'#ffca8027')
  });
  const floor=plate(570,540,()=>{
    rect(-edge,575,edge*2,540,grad(575,1020,'#543544','#19182c','#0d1022','#070b1b'));
    c.globalAlpha=.66;
    for(let y=0;y<451;y+=2){
      const offset=(r()-.5)*(3+y*.064);
      for(let src of [backdrop,wall]){
        c.drawImage(src,0,(585+(src===wall?725:270)-y*.75-r()*6)*k,src.width,3*k,-edge+offset,585+y,2*edge,2.55)
      }
    }
    c.globalAlpha=1;
    rect(-edge,587,edge*2,459,grad(580,1000,'#271b3244','#0c0d27aa','#090b1c'));
    for(let j=0;j<29470;j++){
      let x=r()*2*edge-edge,y=587+r()**1.4*404;
      rect(x,y,r()**3*57+2,r()*1.21,r()<.36?'#ffcc8136':'#090c246e')
    }
    for(let j=-90;j<85;j++)line(j*36,587,j*123,960,'#0b0d205c',1.1);
    for(let j=1;j<20;j++)line(-edge,585+j*j*1.78,edge,585+j*j*1.78,'#060a2057',1.2)
  });
  const places=[
    {x:book,width:590,y:240,title:'Librairie',text:'有人在书页里夹了一张旧车票。',detail:'票背的铅笔字只剩半行。沿着折痕读过去，还是能认出故乡的名字。',prompt:'有一本书，我总是翻到那一页……'},
    {x:A,width:B,y:narrow?228:82,title:'Aurora',text:'电影散场了。有人还坐在最后一排。',detail:'银幕上，所有的人都有了名字。灯亮的那一刻，我小声念了一个没出现在片尾的名字。',prompt:'散场以后，我想起……'},
    {x:cafe,width:630,y:245,title:'Café de Nuit',text:'靠墙的桌上，有张写了又划掉的纸巾。',detail:'「最近好吗」写了三遍。直到咖啡冷了，我才承认，想问的其实是「你还记得我吗」。',prompt:'那张纸上，我原本想写……'}
  ];
  return {A,B,edge,book,cafe,places,wall,backdrop,floor}
}
