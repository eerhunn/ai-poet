(() => {
  const colors=['#899cf4','#edac64','#93d5bd','#cd7994','#d7c064','#c28a6b','#d5cff8','#54c6ce','#adc7e5'];
  const hues=['#344d80','#ac5e42','#3d7772','#692c4c','#666130','#754539','#5d658e','#125b72','#2e4a60'];
  const key=text=>/雪|冬|霜|snow/i.test(text)?6:/雨|伞|檐|rain/i.test(text)?0:/落日|暮|夕|晚霞|黄昏|渡|船|sunset/i.test(text)?1:/银杏|秋|叶|枯|ginkgo/i.test(text)?4:/信|纸|旧|故乡|回忆|letter/i.test(text)?5:/雾|晨|春|花|黎明|mist/i.test(text)?2:/街|凌晨|霓虹|路灯|neon/i.test(text)?3:/海|潮|浪|sea|ocean/i.test(text)?7:8;
  const paths=[
    'M0 93L9 89Q35 98 86 56L93 43Q153 96 201 86L218 92L194 97V140H25V97ZM37 105H61V135H37ZM79 105H103V135H79ZM120 105H144V135H120ZM161 105H185V135H161Z',
    'M0 110Q90 121 211 106L178 129H33ZM70 107V83H144V107H137V91H77V107ZM50 83Q69 84 85 62H126Q141 82 162 83ZM120 65L125 17H128L126 65Z',
    'M0 133L45 96L66 102L90 52L113 80L127 73L146 98L164 86L220 136Z M60 101L87 74L103 78L90 59Z',
    'M0 138V87H19V42H41V76H63V62H91V110H102V40H119V20H123V40H136V102H151V70H174V87H191V59H212V138ZM26 51H34V67H26ZM111 49H117V88H111ZM124 49H130V88H124ZM161 79H166V92H161ZM197 68H205V88H197Z',
    'M106 136Q113 93 44 78Q16 53 48 22Q86 -4 107 39Q133 -5 166 26Q201 58 163 81Q112 95 110 136Z',
    'M12 42H204V135H12ZM20 51L108 106L196 51ZM20 127L88 98L108 114L129 98L196 127ZM15 36L108 4L201 36Z',
    'M6 141L49 99L80 113L112 50L158 109L186 86L216 140ZM85 109L110 77L126 89L113 59ZM6 103L7 70L35 52L38 55L12 78L12 104Z',
    'M0 103Q47 93 80 64Q98 51 125 58Q160 67 190 40Q157 89 105 83Q72 100 0 103ZM0 129Q55 105 93 108T215 86Q177 129 90 117Q40 119 0 129Z',
    'M100 20A49 49 0 1 0 168 78A53 53 0 0 1 100 20Z'
  ];
  const bowl='M35 71Q111 53 183 71Q176 112 129 125V132H85V125Q47 110 35 71ZM50 72Q113 80 166 72Q111 63 50 72ZM95 53C121 26 79 36 108 5Q98 19 109 30T95 53Z';
  const lamp='M12 127L93 116L176 118L217 127ZM78 119V20L83 13H128L138 25H113L122 17H85L83 119ZM115 29L59 106H213L139 29ZM124 125L149 126L182 142H90Z';
  const stones='M0 116Q10 90 42 93T92 120ZM67 108Q92 52 127 65T172 108ZM150 121Q155 88 181 92T218 121ZM18 128Q115 113 216 129Q120 120 18 128ZM11 135Q120 125 186 137Z';
  const kettle='M50 106Q45 90 67 75C50 -3 165 -9 157 76Q176 100 166 120L149 131H69L54 117L21 72H42ZM74 68L105 57V49H120V57L150 69C148 0 64 14 74 68Z';
  const quill='M28 142Q47 101 80 64C129 13 186 28 207 0Q194 62 175 64L147 68L170 73Q125 116 69 102L156 44L59 103Z';
  const quay='M14 135V75H22V94H180V70H190V136H180V106H120V134H112V106H22V135ZM38 82Q52 85 72 60L85 21L99 73L123 85Z';
  const windowPane='M20 12H190V133H20ZM28 19V125H183V19ZM102 16H108V126H102ZM22 85H189V91H22Z';
  const sheets=[
    [paths[0],bowl,lamp],[paths[1],quay,paths[1]],[paths[2],windowPane,bowl],
    [paths[3],lamp,'M4 38H214V136H4ZM19 48H199V62H19ZM41 101A25 25 0 1 0 91 101A25 25 0 1 0 41 101ZM128 101A25 25 0 1 0 178 101A25 25 0 1 0 128 101Z'],
    [paths[4],stones,stones],[quill,paths[5],windowPane],[windowPane,bowl,kettle],[paths[7],paths[1],paths[7]]
  ];
  function picture(i,fold=0){
    const color=['#605038','#325664','#efd097'][fold],stroke=['#876237','#68868e','#c59a6e'][fold];
    const defs='<defs><linearGradient id="veil" x2="0" y2="1"><stop stop-color="'+color+'" stop-opacity=".28"/><stop offset="1" stop-color="'+color+'"/></linearGradient></defs>';
    let details='';
    if(fold===0)details='<circle cx="318" cy="72" r="36" fill="#ab452e" opacity=".53"/><path fill="'+color+'" opacity=".30" d="M0 155L70 119L82 124L176 51L246 130L263 119L400 182V215H0Z"/>';
    if(fold===1)details='<path fill="none" stroke="'+stroke+'" d="M233 28V206M275 28V206M317 28V206M359 28V206M205 61H400M205 97H400M205 133H400M205 169H400"/><circle cx="215" cy="133" r="70" fill="'+stroke+'" opacity=".26"/>';
    if(fold===2)details=Array.from({length:21},(_,j)=>'<circle cx="'+(j*47%400)+'" cy="'+(j*j*19%114+55)+'" r="'+(2+j%6)+'" fill="'+stroke+'" opacity=".39"/>').join('');
    const rain=[0,6,4].includes(i)?Array.from({length:35},(_,j)=>{
      const x=(j*83)%400,y=(j*37)%177;
      return i===0?'<path stroke="'+stroke+'" d="M'+x+' '+y+'l-5 17"/>':'<ellipse transform="rotate('+(j*11)+' '+x+' '+y+')" fill="'+stroke+'" cx="'+x+'" cy="'+y+'" rx="'+(i===4?6:2.5)+'" ry="2"/>';
    }).join(''):'';
    const art='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 215">'+defs+details+rain+'<g transform="translate('+[145,43,125][fold]+' '+[42,59,54][fold]+')"><path fill-rule="evenodd" fill="url(#veil)" d="'+(sheets[i]?.[fold]||paths[i])+'"/></g><path fill="none" stroke="'+stroke+'" stroke-width="1.4" d="M0 191 Q120 182 212 190T400 189 M23 202H170 M195 198H370 M252 206H330"/></svg>';
    return 'url("data:image/svg+xml,'+encodeURIComponent(art)+'")';
  }
  function mount(canvas, {direct=false, initial=8}={}){
    const ctx=canvas.getContext('2d');
    const reduced=matchMedia('(prefers-reduced-motion:reduce)');
    let w,h,dpr,raf,last=0,prev,next,mode=initial,changed=-3000,stopped=false;
    const ripples=[];
    const points=Array.from({length:360},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28]);
    function layer(){
      const frame=document.createElement('canvas');frame.width=canvas.width;frame.height=canvas.height;
      const g=frame.getContext('2d');g.scale(dpr,dpr);return g;
    }
    const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()};
    function glow(g,x,y,r,c){
      const light=g.createRadialGradient(x,y,0,x,y,r);light.addColorStop(0,c);light.addColorStop(1,'transparent');
      g.fillStyle=light;g.fillRect(x-r,y-r,r*2,r*2);
    }
    function landscape(i){
      const g=layer(),color=colors[i],hue=hues[i],horizon=h*.79;
      let n=391;
      const random=()=>((n=Math.imul(n,16807)>>>0)/4294967296);
      const grad=g.createLinearGradient(0,0,0,h);
      grad.addColorStop(0,'#060f1d');grad.addColorStop(.49,'#101f34');grad.addColorStop(.8,hue);grad.addColorStop(1,'#091423');
      g.fillStyle=grad;g.fillRect(0,0,w,h);
      const mx=direct?w*(w<980?.83:.483):w*(w<768?.56:.69),my=h*(i===1?.65:(!direct&&w<768?.48:.24));
      glow(g,mx,my,h*.53,hue+'88');
      if([1,2,7,8].includes(i)){
        glow(g,mx,my,h*.17,color+'66');dot(g,mx,my,h*(i===1?.058:.021),i===1?'#f9be86':'#e5e5d7');
      }
      for(let k=0;k<4;k++){
        g.beginPath();g.moveTo(0,horizon);
        let drift=0;
        for(let x=0;x<=w+3;x+=3){
          drift=drift*.955+(random()-.5)*4;
          const u=x/w;
          g.lineTo(x,Math.min(horizon,h*(.59+.061*k+.05*Math.sin(u*8+k*1.8)+.024*Math.sin(19*u+k)+.009*Math.cos(u*68-k))+drift));
        }
        g.lineTo(w,horizon+2);g.fillStyle=['#12223948','#0e233982','#0e1d32c9','#081725'][k];g.fill();
      }
      if(i===3 || i===0){
        let x=0;
        while(x<w){
          const width=20+random()*57,y=horizon-random()*h*(i===3?.32:.08);
          g.fillStyle='#091321';g.fillRect(x,y,width,horizon-y);
          if(random()>.45)g.fillRect(x+4,y-12,4,12);
          for(let j=x+6;j<x+width-5;j+=10)for(let v=y+9;v<horizon-4;v+=16){
            if(random()>.78){g.fillStyle=random()>.43?'#e6ad6e99':color+'aa';g.fillRect(j,v,4,7);}
          }
          if(i===3 && random()>.58){g.fillStyle='#df6a7366';g.fillRect(x,y,3,horizon-y);glow(g,x,y+22,60,'#df6a7333')}
          x+=width;
        }
      }
      const water=g.createLinearGradient(0,horizon,0,h);
      water.addColorStop(0,hue);water.addColorStop(.45,'#142539');water.addColorStop(1,'#080e1c');
      g.fillStyle=water;g.fillRect(0,horizon,w,h-horizon);
      for(let k=0;k<w*3;k++){
        const v=random(),x=random()*w;
        g.fillStyle=random()>.42?'#070d1f40':color+'24';g.fillRect(x,horizon+v*h*.21,random()*(4+v*48),random()*1.2);
      }
      if(i===0 || i===3){
        for(let j=0;j<28;j++){
          const x=random()*w;glow(g,x,horizon,30,random()>.45?'#edb77947':color+'57');
          for(let k=0;k<24;k++){g.fillStyle=k%3===0?'#edb77969':color+'54';g.fillRect(x+random()*12-6,horizon+random()*h*.12,random()*11,1.1)}
        }
      }
      function motif(idx,x,y,size,alpha){
        g.save();g.translate(x,y);g.scale(size/215,size/215);g.fillStyle='#040b13';g.globalAlpha=alpha;
        g.fill(new Path2D(paths[idx]),'evenodd');g.restore();
      }
      if(i===0||i===1||i===6)motif(0,-w*.04,horizon-w*.125,w*.194,.96);
      if(i===1||i===7)motif(1,w*.54,horizon-w*.054,w*.127,.95);
      if(i===4||i===6||i===2){
        let branches=0;
        function tree(x,y,a,l,r){
          if(++branches>1100 || r<.54)return;
          const xx=x+Math.cos(a)*l,yy=y+Math.sin(a)*l;
          g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+xx)/2+4,(y+yy)/2-7,xx,yy);
          g.strokeStyle='#101720';g.lineWidth=r;g.stroke();
          if(i===6){g.strokeStyle='#eddffc66';g.lineWidth=r*.3;g.stroke()}
          if(r<1.7 && i!==6)dot(g,xx,yy,random()*7,color+'42');
          tree(xx,yy,a+random()*.65,l*.78,r*.67);tree(xx,yy,a-random()*.75,l*.7,r*.71);
        }
        tree(-20,h*.74,-1.15,Math.min(w*.17,h*.21),17);
        if(i===4)for(let j=0;j<3;j++){
          const x=w*(.69+.08*j),y=h*.883-14*j;
          for(let k=0;k<6;k++){g.beginPath();g.ellipse(x,y,28+k*11,7+k*3,0,0,7);g.strokeStyle='#e7d49655';g.stroke()}
          g.beginPath();g.ellipse(x,y-9,37,15,-.04,0,7);g.fillStyle='#101720';g.fill();
        }
        if(i===6)glow(g,w*.084,horizon-20,66,'#fc9846a6');
      }
      if(i===5){
        g.save();g.translate(w*.82,h*.73);g.rotate(-.19);
        g.fillStyle='#b8977649';g.fillRect(-94,-107,225,250);
        g.strokeStyle='#eed8ad47';g.lineWidth=1;
        for(let j=0;j<9;j++){g.beginPath();g.moveTo(-69,-63+17*j);g.lineTo(89,-63+17*j);g.stroke()}
        motif(5,-52,-60,115,.51);g.restore();
        g.fillStyle='#c0a384';g.fillRect(w*.17-9,h*.72,18,h*.14);
        glow(g,w*.17,h*.704,155,'#ffae65c5');dot(g,w*.17,h*.709,6,'#ffe7bc');
      }
      if(i===0){g.fillStyle='#050b17bb';g.fillRect(w*.07,0,9,h);g.fillRect(0,h*.21,w*.23,8)}
      const edge=g.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,Math.max(w,h)*.7);
      edge.addColorStop(0,'#070f1d33');edge.addColorStop(.58,'#070e1822');edge.addColorStop(1,'#040a15a0');g.fillStyle=edge;g.fillRect(0,0,w,h);
      return g.canvas;
    }
    function render(now){
      raf=0;
      if(stopped||document.hidden)return;
      if(!reduced.matches)raf=requestAnimationFrame(render);
      if(now-last<35 && now!==0)return;
      last=now;
      const t=reduced.matches?0:now/1000;
      let f=reduced.matches?1:Math.min(1,Math.max(0,(now-changed)/1930));
      f=f*f*(3-2*f);
      if(prev && f<1)ctx.drawImage(prev,0,0,w,h);
      else prev=null;
      ctx.globalAlpha=prev?f:1;ctx.drawImage(next,0,0,w,h);ctx.globalAlpha=1;
      const color=colors[mode];
      for(let i=0;i<points.length;i++){
        const [u,v,d,a]=points[i],x=u*w,y=v*h;
        if(y<h*.69){
          ctx.globalAlpha=.24+.20*Math.sin(a+t*.68);
          dot(ctx,x,y,.35+d*1.1,'#fff6de');
        }
        if(i<130){
          ctx.globalAlpha=.14+.12*Math.sin(a+t*1.5);
          ctx.fillStyle='#fce6b6';ctx.fillRect((direct?(w<980?.83:.483):(w<768?.56:.69))*w+(u-.5)*(18+v*w*.27)+Math.sin(t+a)*6,h*(.79+v*.21),2+d*v*40,1);
        }
        if(i>92)continue;
        ctx.globalAlpha=f*(.12+d*.35);
        const px=(x+Math.sin(t*.44+a)*22+w)%w,py=(y+t*(12+28*d))%h;
        if(mode===0){
          ctx.beginPath();const yy=(y+t*(170+200*d))%h;ctx.moveTo(x,yy);ctx.lineTo(x-3,yy+17*d);ctx.lineWidth=.8;ctx.strokeStyle='#b3c8ef';ctx.stroke();
        }else if(mode===6)dot(ctx,px,py,1+d*2.7,'#faf4ff');
        else if(mode===4 && i<29){
          ctx.save();ctx.translate(px,py);ctx.rotate(t*.45+a);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,d*11+4,-2.6,-.5);ctx.fill();ctx.restore();
        }else if(mode===2 && i<34)dot(ctx,px,h-py,1+d*2,'#ccf0eb');
        else if(mode===7 && i<35){
          ctx.strokeStyle='#a0eaed';ctx.beginPath();ctx.ellipse(px,h*(.81+v*.18),d*54+4,1+d*2,0,.1,3);ctx.stroke();
        }else if(mode===3 && i<28)glow(ctx,px,y,6+15*d,color+'90');
        else if(i<22)dot(ctx,px,h-py,1+d*1.5,color);
      }
      ctx.globalAlpha=1;
      for(let i=0;i<3;i++){
        ctx.save();ctx.translate(w*(.23+i*.29+Math.sin(t*.13+i)*.1),h*(.62+.05*i));ctx.scale(1,.14);
        glow(ctx,0,0,w*.39,mode===2?'#addbd44a':'#b1c5d41c');ctx.restore();
      }
      for(let j=ripples.length-1;j>=0;j--){
        const r=ripples[j],age=(now-r.start)/2800;
        if(age>=1){ripples.splice(j,1);continue}
        for(let k=1;k<4;k++){
          const radius=(age*180+8)*k*.41;
          ctx.beginPath();ctx.ellipse(w*r.x,h*.892,radius,radius*.16,0,0,7);
          ctx.strokeStyle='rgba(248,214,162,'+(.64*(1-age)/k)+')';ctx.lineWidth=1.5;ctx.stroke();
        }
      }
    }
    function resize(){
      w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio,1.4);
      canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
      prev=null;next=landscape(mode);changed=-3000;restart();
    }
    function restart(){cancelAnimationFrame(raf);last=-100;render(performance.now())}
    resize();
    window.addEventListener('resize',resize);document.addEventListener('visibilitychange',restart);reduced.addEventListener('change',restart);
    return {
      change(i){
        if(i===mode||i<0||i>8)return;
        const snapshot=layer();snapshot.drawImage(canvas,0,0,w,h);prev=snapshot.canvas;
        mode=i;next=landscape(i);changed=performance.now();restart();
      },
      pulse(x){if(!reduced.matches){ripples.push({x,start:performance.now()});if(ripples.length>6)ripples.shift()}},
      pause(value){stopped=value;restart()},
      close(){cancelAnimationFrame(raf);window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',restart);reduced.removeEventListener('change',restart)}
    };
  }
  window.TideScene={mount,picture,colors,key};
})();
