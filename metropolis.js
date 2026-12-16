// Night skyline and near architecture. Paint the masonry once, then project each
// plane separately so the close windows move much farther than the river.
window.cityScene = function(canvas) {
  const ctx=canvas.getContext('2d',{alpha:false});
  const {sin,cos,PI}=Math;
  const clamp=x=>Math.max(0,Math.min(x,1));
  const ease=x=>clamp(x)**2*(3-2*clamp(x));
  let C,W,H,scale,narrow,town,neighbours,rooms,openings,plates,seed;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const R=(a,b)=>a+random()*(b-a), pick=a=>a[Math.floor(random()*a.length)];
  const box=(x,y,w,h,c)=>{C.fillStyle=c;C.fillRect(x,y,w,h)};
  function line(x,y,u,v,c,size=1){
    C.beginPath();C.moveTo(x,y);C.lineTo(u,v);C.strokeStyle=c;C.lineWidth=size;C.stroke();
  }
  function circle(x,y,r,c){
    C.beginPath();C.arc(x,y,r,0,2*PI);C.fillStyle=c;C.fill();
  }
  function glow(x,y,r,c){
    const f=C.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,c);f.addColorStop(1,c.slice(0,7)+'00');
    box(x-r,y-r,2*r,2*r,f);
  }
  function grad(y,h,...cols){
    const g=C.createLinearGradient(0,y,0,y+h);cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));return g;
  }
  function sheet(draw,multiplier=1){
    const el=document.createElement('canvas');
    el.width=W*scale*multiplier;el.height=H*scale*multiplier;
    C=el.getContext('2d');C.scale(el.width/W,el.height/H);draw();return el;
  }
  function sign(x,y,text,size,col,angle=0){
    C.save();C.translate(x,y);C.rotate(angle);C.textAlign='center';C.font=size+'px Bask, Georgia, serif';
    C.fillStyle=col;C.shadowColor=col;C.shadowBlur=size*.6;
    C.fillText(text,0,0);C.restore();
  }
  const gold='#ffd99a', brass='#c88650',ink='#0b0e20';
  function deco(x,y,w,style,top,signature){
    const accent=['#ffd189','#f07667','#53d5ba','#b697ff'][style];
    const base=['#382536','#381e32','#103235','#22223e'][style];
    const height=707-y;
    const lit=style===2?['#ffeda6','#52d8bc','#95dfd4','#f0a97d']:['#ffde86','#f69353','#ffecbf','#ffc674','#d99383'];
    const rib=(left,roof,width,h)=>{
      box(left,roof,width,h,grad(roof,h,base,ink,base));
      box(left,roof,width,2,accent);box(left,roof+4,width,1,brass);
      box(left,roof+6,width*.21,h-6,'#00051e61');
      const unit=Math.max(4,w/13);
      for(let i=left+3;i<left+width-2;i+=unit){
        box(i,roof+5,.87,h-6,'#ffbf7e58');
        for(let j=roof+10;j<roof+h-3;j+=unit*1.4){
          const color=pick(lit);
          C.globalAlpha=random()<.43?.14:R(.47,.98);
          box(i+1,j,unit*.52,unit*.88,color);
          if(unit>7)box(i+1,j+unit*.42,unit*.52,.78,'#513143');
        }
        C.globalAlpha=1;
      }
      for(const f of [0,.21,.8,1]){
        box(left+width*f-1,roof,2,h,grad(roof,h,accent,brass,'#77506755'));
      }
      for(let j=roof+49;j<roof+h;j+=64){
        box(left-1,j,width+2,4,ink);box(left-1,j,width+2,1,'#edac6e');
      }
    };
    if(top){
      const spire=y-w*.56;
      glow(x,spire,w*1.65,accent+'42');
      for(let k=0;k<4;k++){
        const width=w*(.23+k*.19);
        rib(x-width/2,spire+w*.14*k,width,w*.175+3);
      }
      for(let k=-4;k<=4;k++){
        line(x,spire-w*.31,x+k*w*.035,spire+5,accent,1.8);
        line(x+k*w*.035,spire+5,x+k*w*.035,spire+w*.135,accent,1);
      }
      box(x-1,spire-w*.61,2,w*.5,gold);glow(x,spire-w*.6,16,'#ffc366a0');circle(x,spire-w*.61,2,'#fff0ae');
    }
    rib(x-w/2,y,w,height);
    if(signature){
      box(x-w*.55,y+9,w*1.1,w*.27,'#201325');
      box(x-w*.55,y+10,w*1.1,1.2,accent);
      box(x-w*.55,y+9+w*.26,w*1.1,1.2,accent);
      sign(x,y+10+w*.187,signature,w*.135,accent);
    }
    glow(x,698,w*.9,accent+'54');
  }
  function panorama(){
    box(0,0,W,H,grad(0,700,'#050d23','#1a2045','#4a365f','#b86565'));
    glow(W*.72,410,500,'#bc547041');
    for(let i=0;i<W*1.15;i++)circle(R(0,W),R(0,520),R(.14,1.3),pick(['#fcddd681','#fdf5e4b3','#a498c274']));
    for(let i=0;i<280;i++){
      const x=R(0,W),y=R(75,515);C.save();C.translate(x,y);C.rotate(-.18);C.scale(1,.115);
      glow(0,0,R(90,310),pick(['#e3b2c415','#ce857111','#11204022']));C.restore();
    }
    const mx=W*(narrow?.78:.546);
    glow(mx,150,130,'#fbd99761');circle(mx,150,27,'#fff2ce');circle(mx+9,144,25,'#404066');
    for(let j=0;j<3;j++){
      const x=W*(.49+j*.2);
      const g=grad(0,610,'#fbedc300','#fbedc323');
      C.beginPath();C.moveTo(x,615);C.lineTo(x-365+j*205,-10);C.lineTo(x-198+j*205,-10);C.fillStyle=g;C.fill();
    }
    for(let d=0;d<3;d++){
      for(let x=0;x<W;){
        const w=R(12,52),y=R(411,619)+d*31;
        box(x,y,w,716-y,['#593750','#352641','#1e1c36'][d]);
        for(let a=x+2;a<x+w;a+=5)for(let b=y+6;b<697;b+=8)
          if(random()<.45)box(a,b,2,3,pick(['#ffdfa6bd','#ec8373aa','#cebafe6c']));
        x+=w+R(-3,2);
      }
    }
    for(let i=0;i<W/54;i++)deco(R(0,W),R(368,611),R(31,85),i%4,random()<.4);
    const anchor=W*(narrow?.715:.707);
    deco(anchor-184,425,93,3,true,'ÉTOILE');
    deco(anchor+135,353,106,2,true,'LUMIÈRE');
    deco(anchor,246,125,0,true,'GRAND');
    deco(W*.18,355,96,1,true,'紅 磨 坊');
    deco(W*.968,393,126,1,false,'RIALTO');
    for(let x=0;x<W;x+=R(14,50))deco(x,R(573,671),R(28,68),random()<.6?0:2,false);
    box(0,698,W,202,grad(698,200,'#6d4052','#201c3c','#071630'));
    for(let i=0;i<W*2;i++){
      const x=R(0,W),l=R(15,214);
      const c=pick(['#ffc370','#ff765d','#559998','#e7c188','#ac90cd','#131530']);
      C.globalAlpha=R(.1,.6);
      for(let d=0;d<l;d+=R(2,6))box(x+R(-1,1)*d*.058,698+d,R(2,13),R(.5,2.5),c);
    }
    C.globalAlpha=1;
    // Viaduct, cables, fine brass railings and lit theatre frontage.
    for(let x=-20;x<W+320;x+=320){
      box(x-7,602,14,166,ink);
      for(let i=0;i<=320;i+=8){
        const y=609+sin(i/320*PI)*114;
        line(x+i,y,x+i,750,'#181225',1.4);
        line(x+i,y,x+i+8,609+sin((i+8)/320*PI)*114,'#3a2230',3);
        circle(x+i,y,1.7,gold);
      }
      glow(x,605,29,'#ffc2747e');circle(x,602,3,gold);
    }
    box(0,744,W,16,ink);box(0,742,W,2,brass);
    for(let i=0;i<W;i+=6)box(i,761,3,2,gold);
    for(let x=0;x<W;x+=320)box(x-10,759,23,52,ink);
    if(!narrow){
      const x=W*.894;
      deco(x,536,123,1,false,'NOCTURNE');
      box(x+58,469,38,201,ink);box(x+60,469,2,200,'#ec777b');
      [...'夜間劇場'].forEach((ch,i)=>sign(x+78,501+i*41,ch,22,'#fff2ab'));
      sign(x-8,632,'Minuit',36,'#ff7b88',-.22);
    }
    if(W>1120){
      const x=.555*W;
      box(x-74,563,148,39,'#121229');
      box(x-77,559,154,2,gold);
      box(x-78,603,156,2,gold);
      for(let k=-75;k<=75;k+=6){
        circle(x+k,566,1.6,'#ffc389');circle(x+k,598,1.6,'#ffc389');
      }
      sign(x,590,'BELLEVUE',21,'#ffd886');
      for(let k=-70;k<=70;k+=20){
        box(x+k,605,9,90,grad(605,90,'#f1ac63','#743952','#ca664b'));
        box(x+k-2,605,13,9,brass);
      }
    }
    const pixels=C.getImageData(0,0,C.canvas.width,C.canvas.height),d=pixels.data;
    for(let i=0;i<d.length;i+=4){const n=(random()-.5)*14;d[i]+=n;d[i+1]+=n;d[i+2]+=n}
    C.putImageData(pixels,0,0);
  }
  function nightMotion(t){
    for(let i=0;i<3;i++){
      const a=(t*.21+i*.347+.29)%1;
      const x=W*[.846,.39,.58][i],y=[195,174,318][i];
      const r=(narrow?80:142)*(1-(1-a)**3);
      C.globalAlpha=Math.min(1,a*16)*(1-a)**1.35;
      glow(x,y,Math.max(r,1),'#ffbf6742');
      for(let k=0;k<82;k++){
        const u=k*2.4,l=r*(.45+.55*sin(k*19)**2);
        const dx=cos(u)*l,dy=sin(u)*l;
        line(x+dx*.73,y+dy*.73+a*a*55,x+dx,y+dy+a*a*85,i===1?'#febeca9c':'#ffc071ab',1.2);
        circle(x+dx,y+dy+a*a*85,1.4,'#fff9bc');
      }
    }
    C.globalAlpha=1;
    for(let i=0;i<44;i++){
      const x=((t*(30+i%7)+i*207)%W);
      box(i%2?x:W-x,735+i%2*4,12,2,i%2?'#ff6760':gold);
    }
    for(let k=0;k<100;k++)box((k*234)%W,778+sin(k*12)*100,8+9*sin(t*1.4+k),1,'#ffcd7973');
  }

  function aperture(r){
    const {x,y,w,h,arch}=r;
    C.beginPath();C.roundRect(x,y,w,h,[arch?w/2:1,arch?w/2:1,1,1]);
  }
  function mansion(n){
    const a=plates[n],{left,width,top}=a;
    const stone=['#37263a','#193238','#39233a'][n];
    const rim=['#dc985b','#c0a87e','#db8381'][n];
    box(left,top,width,H*1.2,grad(top,850,stone,'#101426',stone));
    for(let y=top;y<H;y+=7){
      box(left,y,width,.9,'#06071d77');
      for(let j=-.5;j<width/18;j++)box(left+18*(j+(y%2)*.5),y,1,7,'#01092640');
    }
    for(let j=0;j<4;j++){
      box(left-2*j,top-j*7,width+4*j,7,ink);
      box(left-2*j,top-j*7,width+4*j,1.7,rim);
    }
    for(let j=0;j<width;j+=11)box(left+j,top+4,6,6,rim);
    for(const x of [left+4,left+width-12]){
      box(x,top+15,8,H,'#161222');
      for(let i=0;i<3;i++)box(x+i*3,top+15,1,H,rim+'78');
    }
    for(const r of openings.filter(r=>r.n===n)){
      const {x,y,w,h,id,arch}=r;
      const col=pick(['#ffe3a2','#ffa165','#ffb878','#dd9475','#a0cbca','#ffd38e']);
      glow(x+w/2,y+h*.51,Math.max(w,h),col+'35');
      aperture(r);
      for(const [s,c] of [[17,ink],[13,rim+'79'],[11,stone],[5,ink],[2,rim]]){
        C.lineWidth=s;C.strokeStyle=c;C.stroke();
      }
      if(arch){
        for(let k=0;k<=10;k++){
          const u=k*PI/10;
          line(x+w/2+cos(u)*(w*.5+2),y+w/2-sin(u)*(w*.5+2),x+w/2+cos(u)*(w*.5+13),y+w/2-sin(u)*(w*.5+13),rim,1.6);
        }
      }
      C.save();aperture(r);C.clip();
      box(x,y,w,h,grad(y,h,'#221626',col+'ad',col,'#804039'));
      glow(x+w*.44,y+h*.48,w*.6,col+'e9');
      for(let k=0;k<2;k++){
        C.save();C.translate(x+w*k,y);C.scale(k?-1:1,1);
        C.beginPath();C.moveTo(0,0);C.lineTo(w*.34,0);
        C.quadraticCurveTo(w*.33,h*.52,w*.12,h*.62);C.lineTo(w*.24,h);C.lineTo(0,h);C.fillStyle=stone+'c5';C.fill();
        for(let j=0;j<3;j++)line(j*w*.083,0,j*w*.04,h*.8,'#08081d5e',2);
        C.restore();
      }
      if(id%3===0){
        line(x+w*.53,y,x+w*.53,y+h*.38,ink,2);
        circle(x+w*.53,y+h*.38,w*.069,'#fff6b9');
        glow(x+w*.53,y+h*.38,w*.45,'#ffe68ed5');
      }else if(id%3===1){
        box(x+w*.18,y+h*.8,w*.56,h*.21,ink);
        box(x+w*.4,y+h*.55,2,h*.25,ink);
        box(x+w*.25,y+h*.56,w*.31,h*.14,'#ffe5aa');glow(x+w*.4,y+h*.66,w*.36,'#ffe79eaa');
      }else{
        for(let k=0;k<7;k++){
          const u=R(x+w*.2,x+w*.8),v=y+h*R(.48,.83);
          line(x+w*.7,y+h,u,v,ink,2);C.beginPath();C.ellipse(u,v,4,11,R(-1,1),0,PI*2);C.fillStyle=ink;C.fill();
        }
      }
      C.restore();
      box(x-12,y+h+2,w+24,9,ink);box(x-12,y+h+2,w+24,2,rim);
    }
  }
  function bars(r){
    const {x,y,w,h,n}=r;
    C.save();aperture(r);C.clip();
    if(r.id%4!==1)box(x+w*.48,y,4,h,ink);
    box(x,y+h*.28,w,4,ink);
    if(n===1)for(let i=1;i<5;i++)box(x,y+i*h*.2,w,2,ink);
    C.restore();
    if(n!==1){
      for(let k=0;k<9;k++)box(x-3+(w+6)*k/8,y+h*.8,2,h*.2,ink);
      box(x-6,y+h*.8,w+12,5,ink);box(x-6,y+h*.8,w+12,1,brass);
    }
  }
  // The more distant streets become visible around the selected facade on the return.
  function otherStreets(previews){
    for(let d=0;d<2;d++){
      let x=narrow?0:W*(.25-.08*d);
      while(x<W){
        const unit=d===0?15:27;
        const count=Math.floor(R(3,7));
        const w=count*unit+7,y=R(narrow?327:421,674)+d*124;
        const wall=pick(['#201e31','#242238','#23192f','#162831']);
        box(x,y,w,H-y,wall);
        box(x,y,w,1.5,brass);box(x,y+4,w,1,gold);
        for(let u=0;u<count;u++){
          for(let v=y+10;v<H;v+=unit*1.61){
            const i=x+unit*u+6;
            const kind=Math.floor(R(0,6));
            C.globalAlpha=R(.4,.93);
            C.drawImage(previews[kind],i,v,unit*.67,unit*1.22);
            box(i,v+unit*.55,unit*.67,1,ink);
            box(i+.31*unit,v,1,unit*1.22,ink);
            box(i-2,v+unit*1.22,unit*.67+4,1,'#f0b97a');
            C.globalAlpha=1;
          }
        }
        x+=w;
      }
    }
  }
  function backdrop(w,h){
    H=900;W=900*w/h;scale=h/H;narrow=W<990;
    seed=34147;
    return sheet(panorama);
  }
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    scale=Math.min(1.46,Math.max(1,h*devicePixelRatio/900),2330/(900*w/h));
    H=900;W=H*w/h;canvas.width=W*scale;canvas.height=H*scale;
    seed=34147;narrow=matchMedia("(max-aspect-ratio:1.18)").matches;
    town=sheet(panorama);neighbours=null;
    openings=[];plates=[];
    const count=narrow?1:2;
    const bw=narrow?W*.313:Math.min(430,W*.19);
    for(let n=0;n<3;n++){
      const left=(narrow?W*.5:W*.695)+(n-1.5)*bw;
      const top=(narrow?365:81)+[31,-32,11][n];
      plates.push({left,top,width:bw});
      const cell=(bw-23)/count,step=narrow?158:253;
      const width=Math.min(cell*.69,step*.64);
      for(let row=0;row<3;row++)for(let j=0;j<count;j++){
        const id=openings.length;
        openings.push({x:left+12+cell*(j+.5)-width/2,y:top+step*row+43,w:width,h:step*.73,n,id,arch:n!==1&&row!==2});
      }
    }
    rooms=plates.map((a,n)=>sheet(()=>mansion(n)));
  }
  function draw(p,t,selected,hover,sea,previews,pan){
    C=ctx;C.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
    const inwards=ease(p-1),outwards=ease(p-3),end=ease(p-4);
    const deep=ease(1-Math.abs(p-3));
    const echo=p>3, face=echo?1-end:inwards;
    const focus=openings[selected%openings.length];
    const farZoom=1+.34*inwards-.33*outwards+.05*end;
    C.save();
    C.translate(W*.64,H*.58);
    C.scale(farZoom,farZoom);C.translate(-W*.64+pan*12,-H*.58);
    C.drawImage(town,0,0,W,H);nightMotion(t);
    C.restore();
    if(echo&&p<5){
      if(!neighbours){
        neighbours=sheet(()=>otherStreets(previews));
        C=ctx;
      }
      C.save();C.globalAlpha=(1-deep)*(1-end);
      const extra=deep*W*.39;
      C.drawImage(neighbours,-extra,H*end*.56,W+extra*2,H+extra*.6);
      C.restore();
    }
    const bounds=[];
    if(face>.001){
      const base=echo?(narrow?.86:.70):1;
      // Perspective dolly. Move the chosen opening onto the optical axis before crossing it.
      const zoom=Math.pow(Math.max(W/focus.w,H/focus.h)*1.78,deep);
      const k=base*zoom*(.29+.71*face);
      const ax=focus.x+focus.w*.5,ay=focus.y+focus.h*.57;
      const ox=(1-deep)*((1-face)*W*.51+W*(1-base)*(narrow?.5:1)+ax*base+pan*6)+deep*W*.5-k*ax;
      const oy=(1-deep)*((1-face)*H*.67+H*(1-base)+ay*base)+deep*H*.5-k*ay;
      C.save();C.translate(ox,oy);C.scale(k,k);
      for(const sheet of rooms)C.drawImage(sheet,0,0,W,H);
      for(const r of openings){
        const {x,y,w,h,id}=r;
        bounds.push([(ox+x*k)/W,(oy+y*k)/H,w*k/W,h*k/H]);
        if((id===focus.id&&deep>0)||echo){
          C.save();aperture(r);C.clip();
          const main=id===focus.id&&deep>0;
          C.globalAlpha=main?(echo?1:ease(deep*3)):1;
          if(echo){
            C.drawImage(previews[id%6],x,y,w,h);
            for(let j=0;j<12;j++){
              const reflection=y+h*(.62+j*.03+.008*sin(t*1.6+j+id));
              box(x+w*(.55+.14*cos(j*6.3+id+t)),reflection,w*.19,1,'#fff9cd86');
            }
          }
          if(main){
            if(echo)C.globalAlpha=ease(deep*3);
            C.drawImage(sea,-ox/k,-oy/k,W/k,H/k);
          }
          C.restore();
        }
        if(!echo){
          const pulse=.5+.5*sin(t*1.48+id*89);
          C.globalAlpha=.05+.24*pulse;
          glow(x+w*.5,y+h*.56,w,'#ffd688');C.globalAlpha=1;
        }
        if(id===hover){
          C.shadowColor=gold;C.shadowBlur=13;
          aperture(r);C.strokeStyle=gold;C.lineWidth=3;C.stroke();C.shadowBlur=0;
          glow(x+w*.5,y+h*.5,w*.85,'#ffd28554');
        }
        C.globalAlpha=id===focus.id?1-ease(deep*3):1;
        bars(r);C.globalAlpha=1;
      }
      C.restore();
    }
    if(end>0){
      // A returning train catches the city lights on its very near guard rail.
      C.globalAlpha=.82*end;
      const x=W-((t*94)%(W+115))+54;
      box(0,811,W,9,ink);box(0,811,W,1.5,brass);
      box(0,874,W,26,ink);
      for(let j=x%126-126;j<W;j+=126)box(j,817,7,63,ink);
      C.globalAlpha=.55*end;
      box(x,0,7,H,ink);box(x+7,0,1,H,brass);
      box(x-21,116,57,5,ink);
      C.globalAlpha=1;
    }
    return bounds;
  }
  return {resize,draw,backdrop,get count(){return openings.length}};
};

