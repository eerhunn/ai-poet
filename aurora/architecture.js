window.buildCity=function(stage,W,small,px,py){
  const {plane,block,project}=stage, sun=small?.52:.599;
  const sky=paintRoute(px,py,sun);
  const night=cityScene(document.createElement('canvas')).backdrop(px,py);
  let seed=538,art;
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const pick=a=>a[Math.floor(r()*a.length)];
  const gold='#ffd98b',black='#100f22',light='#fff1c4';
  const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  function grad(c,h,cols){
    const a=c.createLinearGradient(0,0,0,h);
    cols.forEach((s,j)=>a.addColorStop(j/(cols.length-1),s));return a;
  }
  function line(c,x,y,a,b,col,w=1){
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke();
  }
  const distant=studioPaint(px,py,c=>{
    c.scale(px/W,py/900);
    for(let j=0;j<4;j++){
      const base=539+33*j;
      for(let x=-20;x<W;){
        const offset=Math.abs(x-W*sun)/W;
        const w=7+r()*13+j*5,ht=(Math.min(1,offset*5)+.14)*((r()*122+18)*(1+j*.3));
        if(j===0||offset>j*.035){
          const y=base-ht,ink=['#8e5161','#643a53','#392841','#202139'][j];
          rect(c,x,y,w,ht,ink);
          rect(c,x,y,w*.21,ht,'#130d242d');
          rect(c,x<W*sun?x+w-1:x,y,1,ht,'#ffc37d9f');
          if(r()<.58){
            rect(c,x+w*.25,y-w*.41,w*.5,w*.43,ink);
            line(c,x+w*.5,y-w,x+w*.5,y,ink,1);rect(c,x+w*.5,y-w,1,2,gold);
          }
          for(let b=y+5;b<base;b+=5)for(let a=x+1;a<x+w-2;a+=4){
            if(r()<.28)rect(c,a,b,1.6,1.8,pick(['#ffdb97ad','#fb794693','#fdbd6ed6']));
          }
          for(let q=0;q<30;q++){
            const v=r()*88;
            rect(c,x+r()*w,base+v,1+r()*9,1,pick([ink+'51','#ffe79e59',ink+'99']));
          }
        }
        x+=w-.4;
      }
    }
    // Amber suspension bridge with illuminated droppers.
    const base=675;
    for(let x=W*sun-132-4*283;x<W+330;x+=283){
      rect(c,x-5,base-77,11,113,black);rect(c,x,base-77,2,88,gold);
      lustre(c,x,base-76,20,'#ffbc67c7');
      for(let i=0;i<=282;i+=4){
        let y=base-73+Math.sin(i*Math.PI/283)*63;
        line(c,x+i,y,x+i,base,black,.8);rect(c,x+i,y,2,2,light);
      }
    }
    rect(c,0,base,W,7,black);rect(c,0,base,W,1,gold);
    for(let x=0;x<W;x+=8)rect(c,x,base+4,3,1.5,gold);
    for(let j=0;j<W;j++){
      const x=r()*W,t=r();
      rect(c,x,670+t*212,r()*27,1.7,pick(['#fcaf6a5a','#1a1a3644','#14172a88','#cdc7c034']));
    }
    for(let x=-15;x<W;){
      const w=21+r()*60,dist=Math.abs(x-W*sun)/W;
      const y=874-r()*Math.min(1,dist*4)*240;
      rect(c,x,y,w,900-y,pick(['#111629','#17172b','#272034']));
      rect(c,x+8,y-w*.15,w*.51,w*.17,'#17172b');
      rect(c,x,y,w,2,'#bb6452');
      for(let a=x+6;a<x+w-7;a+=9)for(let b=y+6;b<900;b+=13){
        if(r()<.42)rect(c,a,b,4,7,pick([gold,'#da7b48','#7c5c55','#a6766f']));
      }
      x+=w-1;
    }
  });
  function masonry(palette,rows=18,columns=9){
    return studioPaint(320,rows*48,(c,w,h)=>{
      const [lit,dark,trim]=palette;
      rect(c,0,0,w,h,grad(c,h,[lit,dark,'#0e1121',dark]));
      const stride=(w-24)/columns;
      for(let k=0;k<rows;k++){
        const y=k*48;
        rect(c,0,y,w,8,'#090d1bc0');rect(c,0,y,w,2,trim);
        for(let j=0;j<columns;j++){
          const x=13+j*stride;
          const col=pick(['#fdb761','#ffbd68','#ffe2a0','#e36b45','#53d5ca']);
          rect(c,x,y+11,stride*.72,32,black);
          if(r()<.55){
            rect(c,x+3,y+12,stride*.64,30,grad(c,h,[col,col+'32']));
            lustre(c,x+stride*.5,y+27,22,col+'56');
          }
          rect(c,x,y+28,stride*.7,2,dark);
          rect(c,x+stride*.37,y+11,2,31,dark);
          rect(c,x-3,y,stride*.12,48,trim+'55');
        }
      }
      for(const f of [0,.12,.85,.97]){
        rect(c,w*f,0,9,h,trim);rect(c,w*f+3,0,4,h,'#6b4134');
      }
      for(let j=0;j<5;j++)rect(c,0,4*j,w,1.6,trim);
    });
  }
  const palettes=[['#326261','#0e2434','#ebb66d'],['#743044','#37192c','#fc9865'],['#735545','#302136','#ffcf83'],['#325778','#131832','#9bc7ce']];
  const surfaces=palettes.map(p=>masonry(p)), caps=palettes.map(p=>masonry(p,3,7));
  function marquee(label,color){
    return studioPaint(640,150,(c,w,h)=>{
      rect(c,0,0,w,h,black);
      for(let i=0;i<22;i+=8){c.strokeStyle=color;c.lineWidth=i?2:8;c.strokeRect(i,i,w-2*i,h-2*i)}
      for(let x=20;x<630;x+=16){
        rect(c,x,9,4,4,light);rect(c,x,137,4,4,light);
      }
      c.fillStyle=light;c.textAlign='center';c.font='60px Bask,Georgia,serif';c.shadowBlur=21;c.shadowColor=color;
      c.fillText(label,320,96,582);
    });
  }
  const signs=['A U R O R A','R I A L T O','G R A N D','É T O I L E'].map((s,i)=>marquee(s,palettes[i][2]));
  const crown=studioPaint(360,512,(c,w,h)=>{
    lustre(c,180,64,78,'#ffbe5ca1');
    rect(c,178,64,4,428,gold);rect(c,174,63,12,12,'#fffce2');
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      line(c,180,67,180+Math.cos(a)*39,67+Math.sin(a)*39,gold,1);
    }
    for(let j=-12;j<=12;j++){
      const x=180+j*13,y=202+Math.abs(j)**1.54*5.8;
      line(c,180,131,x,y,'#ffc56c',3);
      rect(c,x,y,12,512-y,j%2?'#654632':'#de9046');
      rect(c,x,y,3,512-y,light);
    }
    for(let j=0;j<4;j++){
      c.beginPath();c.arc(180,506,61+j*28,Math.PI,Math.PI*2);
      c.strokeStyle=light;c.lineWidth=4;c.stroke();
    }
    lustre(c,180,422,164,'#ffab414f');
  });
  const convert=(x,y,z)=>[W*.5+(x-W*.5)*(1+z/1010),450+(y-450)*(1+z/1010)];
  function tower(sx,sy,z,size,angle,tone,ad){
    const k=1+z/1010,[x,y]=convert(sx,sy,z),w=size*k;
    const face=surfaces[tone],cap=caps[tone];
    block(face,face,x,y+w*.19,z,w,Math.max(790*k,w*3.4),w*.82,angle);
    for(let j=0;j<3;j++)block(cap,cap,x,y+w*(.26-.17*j),z+j*w*.044,w*(1.05-j*.2),w*.19,w*.78,angle);
    plane(crown,x,y-w*.37,z+.13*w,w*.46,w*.66,0,angle);
    if(ad)plane(signs[tone],x,y+w*.66,z-w*.034,w*1.06,w*.24,0,angle);
  }
  // A private interior behind each opening, cut into a separate stone surround.
  function facade(i,awake){
    const tone=i%4;
    return studioPaint(250,336,(c,w,h)=>{
      const trim=['#d39b66','#92bbba','#e1a377','#b89272'][tone];
      const tint=['#ffe1a1','#c6e5df','#ffa087','#e9c1ec','#ffeeaa'][i%5];
      rect(c,0,0,w,h,grad(c,h,[['#623b41','#234441','#48263a','#352b45'][tone],'#101526']));
      for(let j=0;j<336;j+=12)rect(c,0,j,250,1.4,'#0504176e');
      for(const y of [2,8,319,324])rect(c,0,y,w,3,trim);
      for(const x of [5,12,234,241])rect(c,x,0,3,h,trim+'b8');
      c.beginPath();c.roundRect(39,42,172,236,[tone===1?4:86,tone===1?4:86,1,1]);
      for(const [s,color] of [[28,black],[22,trim],[17,'#362233'],[6,trim]]){
        c.strokeStyle=color;c.lineWidth=s;c.stroke();
      }
      c.save();c.clip();
      rect(c,34,36,184,252,grad(c,290,[black,tint,'#874244']));
      lustre(c,125,169,105,tint);
      if(!awake){
        for(const x of [40,210]){
          c.save();c.translate(x,37);c.scale(x===40?1:-1,1);c.fillStyle='#32172abd';
          c.beginPath();c.moveTo(0,0);c.lineTo(57,0);c.quadraticCurveTo(52,110,21,162);c.lineTo(37,250);c.lineTo(0,253);c.fill();
          for(let j=0;j<5;j++)line(c,10*j,0,4*j,160,'#fff1b740',2);
          c.restore();
        }
        if(i%3===1){
          rect(c,84,233,107,57,black);rect(c,146,187,6,58,black);rect(c,125,178,46,31,light);
          lustre(c,149,193,73,'#ffda99e6');
        }else if(i%3===2){
          for(let k=0;k<9;k++){
            const x=70+r()*105,y=177+r()*63;
            line(c,x,y,114,290,black,3);c.beginPath();c.ellipse(x,y,7,17,(r()-.5)*2,0,Math.PI*2);c.fillStyle=black;c.fill();
          }
        }else{
          line(c,124,41,124,162,black,3);lustre(c,124,165,65,'#fff0cb');
          c.beginPath();c.arc(124,165,12,0,Math.PI*2);c.fillStyle='#ffffcf';c.fill();
        }
      }else{
        const theme=i%6;
        const shade=['#3d3f79','#581347','#155069','#13224d','#214e42','#6f535b'][theme];
        rect(c,37,38,178,250,grad(c,270,[black,shade,tint]));
        for(let a=0;a<90;a++)rect(c,39+r()*174,40+r()*205,2,2,light);
        if(theme===0||theme===2){
          rect(c,39,207,174,78,shade);
          for(let a=0;a<68;a++)rect(c,40+r()*145,207+r()*72,20,1,tint+'aa');
        }
        if(theme===1||theme===3)for(let j=0;j<300;j++){
          const a=j*.13,d=r()*72;rect(c,123+d*Math.cos(a),143+d*.52*Math.sin(a)+d*.34,2,2,tint);
        }
        if(theme>=4)for(let a=0;a<23;a++){
          const x=39+r()*170;line(c,x,287,x,157+r()*90,black,3);
          for(let b=0;b<14;b++)rect(c,x+r()*38-19,137+r()*93,6,6,theme===4?'#112b2aab':'#ffc7cbc4');
        }
        lustre(c,144,155,59,tint+'bc');c.fillStyle=light;c.beginPath();c.arc(144,155,16,0,Math.PI*2);c.fill();
      }
      rect(c,38,127,176,6,black);
      if(!awake&&i%3!==0)rect(c,121,41,6,240,black);
      c.restore();
      if(tone!==1)for(let a=0;a<11;a++){
        const ang=Math.PI*a/10;
        line(c,125+Math.cos(ang)*88,128-Math.sin(ang)*88,125+Math.cos(ang)*106,128-Math.sin(ang)*106,trim,2);
      }
      if(i%3!==1){
        for(let a=0;a<13;a++)rect(c,24+a*16,236,3,56,black);
        rect(c,19,230,211,8,black);rect(c,19,230,211,2,trim);
      }
      rect(c,18,280,213,11,black);rect(c,18,280,213,3,trim);
    });
  }
  const flats=voices.map((_,i)=>facade(i,false));
  const bright=voices.map((_,i)=>facade(i,true));
  const street=studioPaint(620,490,c=>{
    for(let j=0;j<6;j++)for(let k=0;k<10;k++)c.drawImage(bright[Math.floor(r()*18)],k*62,j*82,62,82);
  });

  const cols=small?3:6,rows=18/cols;
  const cw=Math.min(W*(small?.274:.127),small?156:233);
  const ch=Math.min(small?78:172,cw*1.48);
  const anchors=voices.map((v,i)=>{
    const j=i%cols,k=Math.floor(i/cols),band=small?j:Math.floor(j/2);
    const z=[24,-13,36][band];
    const yaw=small?0:[.16,-.04,-.18][band];
    const X=W*.5+(j-(cols-1)/2)*cw;
    const Y=(small?410:405)+(k-(rows-1)/2)*ch+(small?[4,-4,2]:[10,-16,5])[band];
    return {x:X,y:Y,w:cw+1,h:ch+1,z:z+(small?0:(j%2-.5)*cw*Math.sin(yaw)),yaw};
  });
  function streetView(reveal){
    const bounds=[];
    for(let j=0;j<cols;j++){
      const a=anchors[j], depth=a.z+32;
      const roof=a.y-a.h/2;
      block(surfaces[j%4],caps[j%4],a.x,roof+4,depth,cw*1.19,957-roof,85,a.yaw);
      plane(caps[j%4],a.x,roof,a.z+2,cw*1.04,small?13:26,0,a.yaw);
    }
    for(let i=0;i<18;i++){
      const {x,y,z,w,h,yaw}=anchors[i];
      plane(reveal?bright[i]:flats[i],x,y,z,w,h,0,yaw);
      const [a,b,d]=project([x,y,z]);bounds.push([a,b,w*.76/d,h*.76/d]);
    }
    return bounds;
  }
  function panorama(t,act,lighting=1,focus=0){
    const f=small?.75:1;
    if(act===0){
      tower(W*.98,small?425:347,159,177*f,.25,1,true);
      tower(W*(small?.877:.818),small?485:261,40,(small?118:181),.43,0,true);
      tower(W*.71,small?538:493,245,90*f,.14,2,false);
      if(!small){
        tower(W*.07,548,280,134,-.22,1,true);
        tower(W*.19,635,180,109,-.14,3,false);
        tower(W*.41,637,260,88,-.11,2,false);
        tower(W*.938,634,-146,247,.3,2,true);
        tower(W*.304,746,-109,198,-.34,0,false);
        tower(W*.767,756,-72,123,.41,1,false);
      }else tower(-6,598,210,108,-.32,3,true);
    }else if(act===1){
      tower(W*.27,small?285:248,77,small?113:222,-.48,1,true);
      tower(W*.02,368,14,193,-.35,3,true);
      if(!small) tower(W*.42,496,211,112,.21,2,true);
      tower(W*.83,small?487:258,-42,small?172:359,.18,0,false);
    }else if(act===2){
      return streetView(false);
    }else{
      for(let j=-3;j<4;j++){
        const x=W*.5+j*W*.191;
        const h=[335,543,391,282,418,295,410][j+3]+(1-lighting)*87;
        block(street,street,x,h,93,W*.21,810,130,.08*Math.sin(j));
      }
      const w=small?Math.min(W*.18,111):Math.min(W*.092,128);
      for(let k=0;k<4;k++)for(let j=-6;j<=6;j++){
        const band=Math.abs(j);
        if(!band&&k===1)continue;
        const y=531+(k-1)*119+Math.sin(band*1.42)*55;
        const index=(k*13+j+19)%18;
        const selected=anchors[focus],sx=Math.round((selected.x/W-.5)*9),sy=selected.y>450?2:0;
        const proximity=Math.hypot(j-sx,k-sy);
        const phase=Math.max(0,Math.min(1,lighting*3-proximity*.187));
        const glow=.12+phase*(.7+.18*Math.cos(j+t*.58));
        plane(bright[proximity===0?focus:index],W*.5+j*w,y,-62,w+2,122,0,0,glow);
      }
    }
  }
  return {panorama,anchors,sky,night,distant,sun};
};
