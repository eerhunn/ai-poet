window.memoryTheatre=function(stage,W,small){
  const {plane,project}=stage;
  let seed=982;
  const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const gold='#f6cd86', dark='#160f22',paper='#ffeaca';
  function box(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function stroke(c,x,y,u,v,s,width=1){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=s;c.lineWidth=width;c.stroke();
  }
  function dot(c,x,y,r,col){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()}
  function gradient(c,h,...colors){
    const f=c.createLinearGradient(0,0,0,h);
    colors.forEach((col,i)=>f.addColorStop(i/(colors.length-1),col));return f;
  }
  const room=studioPaint(1536,1080,(c,w,h)=>{
    box(c,0,0,w,h,gradient(c,h,'#090817','#3d2532','#1b1220'));
    lustre(c,964,580,625,'#fc915275');
    for(let x=0;x<w;x+=28){
      box(c,x,0,1,h,'#ffc97927');
      for(let y=4;y<h;y+=56){
        stroke(c,x,y,x+14,y+23,'#ffe19721');
        stroke(c,x+14,y+23,x,y+46,'#ffe19721');
      }
    }
    for(let j=0;j<3;j++){
      c.strokeStyle='#7d4836';c.lineWidth=7;c.strokeRect(34+j*510,72,457,627);
      c.strokeStyle='#291527';c.lineWidth=5;c.strokeRect(39+j*510,77,446,616);
    }
    box(c,0,713,w,22,'#211529');box(c,0,716,w,3,'#ae6d45');
    box(c,0,734,w,300,'#211327');
  });
  const arch=studioPaint(550,840,(c,w,h)=>{
    c.beginPath();c.roundRect(26,27,498,776,[246,246,0,0]);
    for(const [s,color] of [[48,dark],[32,'#693a32'],[25,'#2d1821'],[3,gold]]){
      c.lineWidth=s;c.strokeStyle=color;c.stroke();
    }
    c.clip();box(c,0,0,w,h,gradient(c,h,'#121526','#3b4967','#8b667d','#eb9a79','#3c2d42'));
    for(let i=0;i<190;i++)dot(c,rnd()*w,rnd()*536,1.7*rnd(),'#fff7d79c');
    lustre(c,200,324,158,'#ffe3a784');dot(c,200,324,32,'#ffeeca');
    for(let j=0;j<3;j++)for(let x=0;x<w;x+=29){
      const top=630+j*63-rnd()*154;
      box(c,x,top,33,377,['#433752','#282940','#13192b'][j]);
      for(let a=0;a<16;a++)box(c,x+Math.floor(rnd()*4)*7,top+Math.floor(rnd()*16)*13,4,6,'#ffbd7ea3');
    }
    for(let j=0;j<2;j++){
      c.save();if(j){c.translate(w,0);c.scale(-1,1)}
      for(let k=0;k<7;k++){
        c.beginPath();c.moveTo(0,0);c.lineTo(214-k*24,0);c.quadraticCurveTo(193-k*20,415,97-k*9,490);c.lineTo(155-k*20,h);c.lineTo(0,h);
        c.fillStyle=k%2?'#291b29':'#4e2b34';c.fill();
      }
      c.restore();
    }
    box(c,269,0,12,h,dark);box(c,0,280,w,12,dark);box(c,0,544,w,13,dark);
    for(let i=0;i<365;i++){
      const x=rnd()*w,y=rnd()*h;stroke(c,x,y,x-5,y+30*rnd(),'#f2fbff52',1.6);
    }
  });
  const desk=studioPaint(1500,410,(c,w,h)=>{
    box(c,0,0,w,h,gradient(c,h,'#7d4125','#492121','#160e1f','#090817'));
    lustre(c,719,15,469,'#ffc56f99');
    for(let j=0;j<1800;j++)box(c,rnd()*w,rnd()*h,rnd()*440,1,rnd()>.6?'#ffcb7f29':'#1009183c');
    box(c,0,210,w,200,gradient(c,410,'#6c3e2b','#301928','#0d1121'));
    box(c,0,203,w,4,'#e09252');
    for(let j=0;j<3;j++){c.strokeStyle='#714431';c.lineWidth=5;c.strokeRect(17+j*500,234,463,127);dot(c,249+j*500,285,19,'#b07342')}
  });
  const lamp=studioPaint(470,580,(c,w,h)=>{
    lustre(c,235,204,234,'#ffc575ca');
    box(c,228,68,14,447,'#a16132');box(c,230,58,4,470,gold);
    dot(c,235,128,15,gold);
    c.beginPath();c.moveTo(131,117);c.lineTo(339,117);c.lineTo(401,287);c.lineTo(69,287);c.fillStyle=gradient(c,290,'#7f381e','#db8546','#ffedb3');c.fill();
    for(let i=-12;i<=12;i++)stroke(c,235+i*8.3,118,235+i*13.5,287,'#ffcd7ba6',4);
    box(c,69,285,332,5,'#fff6bc');lustre(c,235,299,154,'#ffa658a0');
    stroke(c,343,287,343,378,gold,3);dot(c,343,381,6,gold);
    for(let i=0;i<3;i++){c.beginPath();c.ellipse(235,513-i*17,108-i*26,16,0,0,Math.PI*2);c.fillStyle=i===1?gold:'#6a3923';c.fill()}
  });
  function keepsake(type){
    const square=type==='record'||type==='clock';
    return studioPaint(360,square?360:233,(c,w,h)=>{
      if(square){
        dot(c,180,180,178,'#b9894e');dot(c,180,180,170,dark);dot(c,180,180,161,type==='record'?'#171523':paper);
        if(type==='clock'){
          for(let i=0;i<12;i++){let a=i*Math.PI/6;stroke(c,180+137*Math.cos(a),180+137*Math.sin(a),180+151*Math.cos(a),180+151*Math.sin(a),dark,5)}
          stroke(c,180,180,236,76,dark,6);stroke(c,180,180,91,178,dark,9);dot(c,180,180,8,'#a85731');
        }else{
          for(let i=70;i<168;i+=6){c.beginPath();c.arc(180,180,i,0,2*Math.PI);c.strokeStyle='#bea9bb5a';c.stroke()}
          dot(c,180,180,61,'#b35031');dot(c,180,180,10,gold);
        }
      }else{
        box(c,0,0,w,h,gradient(c,h,'#fff0d2','#dcac72'));
        c.strokeStyle='#94482e';c.lineWidth=2;c.strokeRect(8,8,344,217);
        c.fillStyle='#652b2a';c.font='italic 29px Bask,Georgia,serif';
        c.fillText(type==='ticket'?'CINÉMA    1957':'Mon amour,',24,52);
        if(type==='ticket'){
          c.font='66px Bask,Georgia,serif';c.fillText('№ 0521',37,156);
          for(let x=24;x<339;x+=7)box(c,x,177,1+rnd()*3,26,'#69312e');
        }else{
          for(let j=0;j<6;j++)for(let k=0;k<54;k++)stroke(c,26+k*5,83+j*20,32+k*5,74+j*20+rnd()*11,'#763a30',1+rnd());
          dot(c,300,175,27,'#a53627');dot(c,300,175,22,'#842426');
        }
      }
    });
  }
  const kinds=['letter','ticket','clock','record'],relics=kinds.map(keepsake);
  // Three miniature landscapes, as keepsake photographs.
  const scenes=[0,1,2].map(i=>studioPaint(360,278,(c,w,h)=>{
    box(c,0,0,w,h,'#f9dfb0');c.save();c.translate(12,12);
    c.beginPath();c.rect(0,0,336,218);c.clip();
    const sky=['#452656','#122a51','#8e4d46'][i],haze=['#fdaf5b','#acbdd2','#f6cdae'][i];
    box(c,0,0,w,235,gradient(c,218,sky,haze));dot(c,231,98,24,paper);
    for(let x=0;x<336;x++){
      const y=151+22*Math.sin(x*.023)+16*Math.cos(x*.052)+rnd()*4;
      box(c,x,y,2,150,sky);
    }
    if(i===0){
      box(c,0,174,350,62,gradient(c,207,haze,sky,haze));
      for(let j=0;j<121;j++)box(c,rnd()*315,174+rnd()*46,rnd()*39,2,paper+'ad');
      c.beginPath();c.moveTo(208,175);c.lineTo(252,175);c.lineTo(244,182);c.lineTo(213,182);c.fillStyle=dark;c.fill();
      stroke(c,226,130,226,179,dark,3);
    }else{
      for(let j=0;j<13;j++){
        const x=rnd()*355,y=75+rnd()*98;
        stroke(c,x,y,x,240,dark,3);
        for(let q=0;q<12;q++){
          const u=x+rnd()*38-19,v=y+rnd()*46;
          stroke(c,x,y+68,u,v,dark);
          if(i===2)dot(c,u,v,4+rnd()*7,'#ffc5c187');
        }
      }
      box(c,119,159,73,60,dark);box(c,138,170,17,24,gold);
      for(let j=0;j<215;j++)dot(c,336*rnd(),230*rnd(),rnd()*3,'#ffe9daab');
    }
    c.restore();
  }));
  const starField=studioPaint(1800,1100,(c,w,h)=>{
    box(c,0,0,w,h,gradient(c,h,'#060b1f','#241f46','#503149','#111028'));
    lustre(c,1120,539,626,'#94476685');lustre(c,488,370,497,'#17578f76');
    for(let i=0;i<6900;i++){
      const a=rnd()*Math.PI*2,l=200+rnd()**2*798,x=912+Math.cos(a)*l,y=556+Math.sin(a)*l*.53+Math.cos(a)*l*.22+(rnd()-.5)*188;
      if(i%16===0)lustre(c,x,y,96*rnd()+3,'#ffd78714');
      dot(c,x,y,.24+rnd()**4*2,'#ffdaa5a1');
    }
    for(let i=0;i<1677;i++)dot(c,rnd()*w,rnd()*h,rnd()*1.3,'#fff4cecc');
  });
  const pages=voices.map(v=>studioPaint(475,63,(c,w,h)=>{
    c.font='italic 26px Georgia,serif';c.fillStyle=paper;c.textAlign='center';c.fillText(v[2],w*.5,40,w-4);
  }));
  function draw(t,focus,expansion){
    const m=expansion,d=1-m, lift=small?48:0;
    const center=W*.5;
    const keys=[kinds.indexOf(voices[focus][4]),(kinds.indexOf(voices[focus][4])+1)%4];
    if(m>0)plane(starField,center,450,610,Math.max(W*2,2280),1800);
    const bounds=[];
    if(m<1){
      const rw=Math.max(1580,W*1.6);
      plane(room,center+rw*m*1.1,450,246,rw,1330);
      plane(arch,W*(small?.26:.225)-m*W,336,98,458,722);
      plane(desk,center,870-lift+930*m,-42,Math.max(1150,W*1.13),472);
      plane(lamp,W*(small?.72:.49)+m*W,458-lift+m*324,-52,322,404);
      for(let i=0;i<2;i++){
        const type=keys[i],x=W*(small?.285+.37*i:.30+.24*i)-m*W,y=700-lift-i*7;
        const h=(type>1?104:78)*(small?.85:1);
        plane(relics[type],x,y,-86,small?98:147,h,type<2?-.14+i*.31:.02,.11);
        const [a,b]=project([x,y,-86]);bounds.push([a,b]);
      }
    }
    if(m>0){
      // Keep a clear reading corridor as the objects drift out of the room.
      for(let i=0;i<21;i++){
        const side=i%2?1:-1;
        const a=i*1.79+t*.073;
        const z=152+Math.sin(a)*211+300*d;
        const y=46+(i%11)*81+23*Math.cos(a);
        const x=center+side*W*((small?.40:.397)+.108*Math.cos(a))*(1+z/1010)*(.52+.48*m);
        const size=(small?52:117)*(1+.29*Math.sin(a*3));
        const artifact=i%3===0?scenes[(i/3)%3]:i%3===1?pages[(i+focus)%18]:relics[(i+focus)%4];
        const w=size*(i%3===1?2.4:1);
        if(small&&((y>94&&y<274)||(y>360&&y<740)))continue;
        const dim=small?.28:(i%3===1?.68:.50);
        plane(artifact,x,y,z,w,w*artifact.height/artifact.width,Math.sin(a)*.46,Math.sin(a+t*.12)*.47,dim);
      }
    }
    return bounds;
  }
  return {draw};
};
