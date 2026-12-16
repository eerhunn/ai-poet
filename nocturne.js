// Light, lettering and perspective overlays. Units match the city's 900-unit camera.
window.nocturne=function(W,small){
  let seed=717,proscenium;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
  const cx=W/2,pi=Math.PI;
  function stroke(c,x,y,X,Y,color,width=1){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
  }
  function prism(c,x,y,w,h){
    for(let j=-1;j<=1;j+=2){
      c.fillStyle=j<0?'#fff3c0':'#d4884399';
      c.beginPath();c.moveTo(x,y-h);c.lineTo(x+w*j,y);c.lineTo(x,y+h);c.fill();
    }
  }
  // Velvet wings, a faceted glass pendant and luminous signs painted once per viewport.
  function makeArch(){
    const scale=Math.min(2,2350/W);
    return studioPaint(Math.ceil(W*scale),Math.ceil(900*scale),c=>{
      c.scale(scale,scale);
      const shade=c.createLinearGradient(0,0,0,900);
      ['#120519e8','#1612229c','#070d1dda','#100515bc','#100812'].forEach((s,i)=>shade.addColorStop(i/4,s));
      c.fillStyle=shade;c.fillRect(0,0,W,900);
      for(const side of [-1,1]){
        c.save();c.translate(side===1?0:W,0);c.scale(side,1);
        const width=small?W*.105:Math.min(W*.21,390);
        for(let i=0;i<12;i++){
          const x=width*(.34+i*.062);
          stroke(c,x,0,cx,780,'#fac78944');
          stroke(c,x,900,cx,710,'#ffcb8d23',1.2);
        }
        // Perspective of a theatre aisle
        for(let i=0;i<6;i++){
          const offset=i*.064,r=width*(.91+offset),y=i*16+68;
          c.fillStyle=i%2?'#6b2734de':'#143038dd';c.fillRect(r-20,y,20,780-2*y);
          stroke(c,r,y,r,780-y,'#ffc883',1.6);
          stroke(c,r-9,y,r-9,780-y,'#ffc88370');
          for(let j=y;j<780-y;j+=17){
            lustre(c,r-5,j,12,'#ff9d3488');c.fillStyle='#fff2b4';c.fillRect(r-6,j-2,2,4);
          }
        }
        const curtain=c.createLinearGradient(0,0,width,0);
        for(let n=0;n<=26;n++)curtain.addColorStop(n/26,n%2?'#6f2029':'#210e1d');
        c.fillStyle=curtain;c.fillRect(0,0,width*.92,900);
        for(let i=0;i<11;i++){
          const x=width*(.63+i*.032);
          c.strokeStyle=i%2?'#de8c4c':'#fcd6a2';c.lineWidth=i%3===0?3:.7;
          c.beginPath();c.moveTo(x,916);c.lineTo(x,188+i*9);c.lineTo(cx*.75+i*4,-10);c.stroke();
          for(let j=0;j<17;j++){
            const u=j/16;
            prism(c,x+(cx*.75+i*4-x)*u,188+i*9-(198+i*9)*u,2,5);
          }
        }
        lustre(c,width*.93,325,155,'#ff962842');
        if(!small){
          const sign=side===1?'夜  的  盛  宴':'L U M I È R E';
          c.save();c.translate(width*.45,444);c.scale(side,1);c.rotate(-side*pi*.5);
          c.textAlign='center';c.font='34px Georgia,SimSun,serif';c.fillStyle='#ffdf9f';
          c.shadowColor='#ff7024';c.shadowBlur=15;c.fillText(sign,0,0);c.restore();
        }
        c.restore();
      }
      // Graduated strands of crystal
      c.save();c.translate(cx,0);c.scale(Math.min(W/930,1),1);
      for(let k=0;k<3;k++){
        const w=224-58*k;
        for(let x=-w;x<=w;x+=8){
          const end=85+k*47+27*Math.cos(x/w*pi/2)+random()*9;
          const start=end-32-k*8;
          stroke(c,x,0,x,end,'#ffce8750');
          for(let y=start;y<end;y+=9)prism(c,x,y,2,4);
          prism(c,x,end+5,3,7+random()*7);
          if(random()<.5)lustre(c,x,end,16,'#ffc25066');
        }
      }
      lustre(c,0,158,135,'#ffb5375c');c.restore();
    });
  }
  const flakes=Array.from({length:220},()=>[random(),random(),random(),random()]);
  function theatre(c,age,t,pan){
    proscenium??=makeArch();
    c.save();
    c.drawImage(proscenium,-W*.02-pan*W*.15,0,W*1.04,900);
    c.globalCompositeOperation='lighter';
    const settle=ease((age-.65)/1.75);
    for(const side of [-1,1]){
      const x=cx+side*W*(small?.44:.29);
      const target=cx+side*W*(.16+Math.sin(t*.42)*.15-.55*(1-settle))+pan*W;
      const light=c.createLinearGradient(x,738,target,0);
      light.addColorStop(0,'#ffa24780');light.addColorStop(1,'#ffc79f00');
      c.fillStyle=light;c.beginPath();c.moveTo(x-3,738);c.lineTo(target-100,0);c.lineTo(target+100,0);c.lineTo(x+3,738);c.fill();
      lustre(c,x,737,100,'#ffaf5688');
    }
    for(const [u,v,d,s] of flakes){
      const x=u*W+Math.cos(t*.74+s*30)*17,y=(v*900+t*(19+63*d))%900;
      c.globalAlpha=(.38+.6*d)*(1-settle*.83*(1-ease(Math.abs(x-cx)/W*3)));
      c.save();c.translate(x,y);c.rotate(t*d+u*35);
      c.fillStyle=s>.65?'#ffb667':'#ffe3ad';c.fillRect(-2,-1,1+d*8,Math.sin(t*2+s*50)*4);c.restore();
      if(s>.8)lustre(c,x,y,11,'#ffb54a88');
    }
    c.restore();
  }
  const motes=Array.from({length:small?1200:2300},()=>[random()*2*pi,random(),random(),random()]);
  const inks=['#fff7da','#f9b77f','#c8a4ff','#79dbff'];
  function dreams(c,age,t,pan,tilt,expand){
    const open=ease((age-3.52)/1.48),flash=Math.exp(-(((age-3.82)/.31)**2));
    const squeeze=ease((age-2.12)/1.4)*(1-open);
    const x0=cx+pan*W*.5,y0=456+tilt*44;
    c.save();
    c.fillStyle='rgba(5,5,21,'+expand*(.87-.64*open)+')';c.fillRect(0,0,W,900);
    c.globalCompositeOperation='lighter';
    c.globalAlpha=expand;
    lustre(c,x0,y0,36+130*squeeze+550*flash,'#ffbc74'+(flash>.28?'ab':'33'));
    if(flash>.005){
      c.globalAlpha=flash*expand;
      c.save();c.translate(x0,y0);c.scale(1,.118);lustre(c,0,0,W*.62,'#fff8c3cc');c.restore();
    }
    // An orbit flattens to a point before the entire field moves through the camera.
    const radius=Math.hypot(cx,460);
    for(const [a,d,f,s] of motes){
      const k=ease((age-3.54-f*.25)/(.44+d*.95));
      const phi=a+.12*t*f+squeeze*(1.4+d)*2.9;
      const dist=radius*(.03+d*.99)*(1-squeeze)*(1-k)+radius*k*(.14+d*1.6);
      const dx=Math.cos(phi)*dist,dy=Math.sin(phi)*dist*.81;
      const stretch=.001+Math.sin(k*pi)*.26;
      const size=(.48+f*f*1.96)*(1+flash);
      c.globalAlpha=expand*(.12+Math.abs(Math.sin(t+s*36))*.41+flash*.4);
      const ink=inks[Math.floor(s*4)];
      if(stretch>.004)stroke(c,x0+dx*(1-stretch),y0+dy*(1-stretch),x0+dx,y0+dy,ink,size*.57);
      else{c.fillStyle=ink;c.fillRect(x0+dx,y0+dy,size,size)}
    }
    // Suppress background detail along the central type column during the burst.
    if(flash>.005||open>0){
      c.save();
      c.globalAlpha=expand*(.26*open+.51*flash);c.globalCompositeOperation='source-over';
      c.translate(cx,420);c.scale(W/1180,1);
      lustre(c,0,0,485,'#0a051afa');c.restore();
    }
    // Loose bands of handwritten light curl around the poem without obscuring it.
    if(open>0){
      for(let j=0;j<68;j++){
        const v=j/67,sign=j%2?-1:1;
        c.globalAlpha=expand*open*(.032+.052*v);
        c.strokeStyle=sign>0?'#ffc06c':'#87ceff';c.lineWidth=j%8?.94:3;
        c.beginPath();
        for(let i=0;i<=100;i++){
          const u=i*.01;
          const x=u*W,y=450+sign*(155+v*142+Math.sin(u*6.6+v+t*.32)*111)+Math.sin(u*8+t*.5+v*2)*67;
          c.lineTo(x,y+(u-.5)*tilt*220);
        }
        c.stroke();
      }
    }
    // Stage the eighteen voices in two wings. Keep the middle of each line clear.
    for(let i=0;i<18;i++){
      const sign=i%2?1:-1;
      const tier=Math.floor(i/2)-4;
      const u=(age-3.5-(i%4)*.065)*(.81+(i%3)*.075);
      if(u<=0||u>=1)continue;
      const x=x0+sign*W*(.045+.54*u*u),y=y0+tier*(6+u*89);
      c.save();c.translate(x,y);c.rotate(sign*tier*.12*(1-u));
      c.globalAlpha=Math.sin(u*pi)*expand*(small?.44:.64);
      c.font='italic '+(11+u*u*(small?22:44))+'px Georgia,serif';
      c.fillStyle=i%3?'#ffe6b9':'#9ce3ff';c.textAlign=sign===1?'left':'right';
      c.fillText(voices[i][2],0,0,W*(.09+u*.28));c.restore();
    }
    c.restore();
  }
  return {theatre,dreams};
};
