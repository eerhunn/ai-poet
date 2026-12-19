// A single contour is used at two scales: a figure on the concourse, then a portrait.
const profiles=[
  'M-37 113 Q-29 91 -48 70 C-74 35 -48 -7 -30 -6 L-36 -10 Q-17 -8 -4 -15 L-10 -18 Q14 -21 31 -10 L29 -14 Q58 -3 52 17 L48 12 Q51 19 46 21 L47 33 Q49 38 46 41 Q48 49 55 58 Q58 62 48 63 Q46 65 48 68 Q49 70 43 71 Q49 73 45 76 Q43 78 45 82 Q48 97 31 94 L15 91 Q9 102 17 119 C39 143 89 131 103 183 L112 245 L-129 245 Q-126 159 -87 144 Q-37 127 -37 113Z',
  'M-65 136 Q-38 103 -47 83 Q-60 69 -62 49 C-95 52 -97 6 -59 11 C-34 -28 40 -26 45 18 L46 32 Q49 35 45 39 L43 43 L48 42 L44 45 Q45 49 54 58 Q56 63 46 63 Q44 65 47 69 L40 71 Q47 74 42 77 Q40 79 42 82 Q44 94 29 91 L13 88 Q7 117 31 131 Q105 150 111 196 L114 241 L-121 241 Q-126 157 -65 136Z',
  'M-116 156 Q-75 119 -74 85 Q-87 110 -108 118 Q-69 86 -64 38 L-68 52 C-76 -13 -19 -35 20 -12 Q46 -2 48 18 L44 16 L47 32 Q45 37 42 42 L48 40 L44 44 Q46 51 53 58 Q56 62 45 63 Q42 65 46 69 L39 71 Q46 73 42 76 Q40 77 42 82 Q44 94 32 92 L11 89 Q7 111 27 124 Q112 152 120 188 L123 241 L-125 241 L-116 156Z',
  'M-33 118 L-35 95 Q-50 81 -51 62 L-57 73 Q-70 34 -49 6 L-55 6 C-25 -33 13 -15 32 -9 L45 -11 L43 -8 Q62 -3 49 18 L46 11 L46 32 Q48 36 43 40 Q46 49 53 58 Q54 62 46 63 L45 69 L41 71 L44 74 Q44 101 26 103 L12 100 L12 122 Q116 143 118 198 L122 242 L-133 242 Q-134 157 -75 143 Q-33 129 -33 118Z'
].map(s=>new Path2D(s));
function pedestrians(W,narrow){
  const Y=narrow?604:565;
  const {sin,cos,PI}=Math;
  let seed=1024;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const passers=[];
  for(let i=0;i<W*.092;i++){
    const h=29+rand()**2*121;
    passers.push({h,y:Y+h*.46,x:rand(),id:i%4,dir:rand()<.52?1:-1,rate:.66+rand()*.41});
  }
  passers.sort((a,b)=>a.y-b.y);
  const people=(narrow?[[.134,172],[.39,222],[.643,166],[.87,208]]:[[.382,235],[.566,296],[.742,230],[.889,328]]).map(([x,h],i)=>{
    if(!narrow&&W<1300)h*=.85;
    if(narrow)h*=Math.min(1,W/388);
    return {x:x*W,y:Y+h*.505,h,dir:[1,-1,1,-1][i],id:i}
  });
  // Units are 1/200 of body height. Support feet travel at ground speed; the free
  // ankle lifts in an arc and the knee follows the two segment lengths.
  function figure(c,id,phase,still,ink,dir=1){
    c.fillStyle=ink;c.strokeStyle=ink;
    const long=id===1||id===2;
    const lift=still?0:3*Math.cos(phase*2*PI);
    const leg=i=>{
      const s=(phase+i)%2,k=s-1;
      const x=still?(i?(id%2?13:8):-11):s<1?32-64*s:-32+64*k-15*sin(k*PI*2);
      const y=still||s<1?-6:-6-15*sin(k*PI)*(1.4-k);
      const hip=(still?-94:-98)+lift, l=Math.hypot(x,y-hip),bend=Math.sqrt(Math.max(0,48*48-l*l/4));
      const a=still?x*.51+1:x/2+bend*(y-hip)/l,b=(hip+y)/2-x*bend/l,r=long?5:8;
      c.beginPath();c.moveTo(-11,hip-8);c.lineTo(a-r,b);c.lineTo(x-r*.8,y+4);c.lineTo(x+5,y+4);
      c.lineTo(a+r,b);c.lineTo(11,hip-5);c.closePath();c.fill();
      c.beginPath();c.moveTo(x-5,y-3);c.lineTo(x+6,y-3);c.quadraticCurveTo(x+17,y,x+15,y+5);c.lineTo(x-5,y+5);c.fill()
    };
    leg(0);leg(1);
    c.save();c.translate(0,lift);
    c.save();c.translate(still?1:6,-196);c.scale(.24,.24);
    c.beginPath();c.rect(-120,-35,230,146);c.clip();c.fill(profiles[id]);c.restore();
    c.beginPath();c.moveTo(-10,-176);c.quadraticCurveTo(-21,-172,-19,-145);
    c.lineTo(long?-29:-21,long?-57:-85);
    c.quadraticCurveTo(0,long?-49:-78,long?21:18,long?-54:-84);
    c.lineTo(14,-130);c.quadraticCurveTo(26,-168,7,-173);c.closePath();c.fill();
    if(id===3){c.beginPath();c.roundRect(-32,-168,22,52,9);c.fill()}
    if(still&&ink==='#0a1021'){
      c.save();c.clip(new Path2D('M-16 -171 L9 -170 L15 -107 L17 -84 L-22 -83Z'));
      c.scale(dir,1);c.font='6px Georgia,serif';
      for(let j=0;j<14;j++){
        c.fillStyle='rgba(255,206,131,'+(.18+.17*sin(j*93))+')';
        c.fillText(['the ordinary','IL MONDO','un jour','toujours'][j%4],-19+2*cos(j),-167+j*6);
      }
      c.restore()
    }
    const swing=still?-.15:cos(phase*PI)*.48;
    c.save();c.translate(-4,-164);c.rotate(swing);
    c.beginPath();c.ellipse(0,27,8,37,-.03,0,PI*2);c.fill();
    c.beginPath();c.ellipse(3,66,4,9,-.12,0,PI*2);c.fill();
    if(id===0||id===2){
      c.beginPath();c.roundRect(-4,67,15,12,4);c.stroke();
      c.beginPath();c.roundRect(-16,74,39,27,3);c.fill()
    }
    c.restore();c.restore();
  }
  function draw(c,t,hover){
    c.lineWidth=2;
    for(const a of passers){
      const {h,y,dir,id}=a,phase=t*a.rate*2+a.x*11;
      const x=(a.x*(W+160)+dir*t*a.rate*.64*h+1000*(W+160))%(W+160)-80;
      c.save();c.translate(x,y);c.scale(dir*h/200,h/200);
      c.globalAlpha*=.26+h/238;
      figure(c,id,phase%2,false,h<54?'#553237':h<100?'#281d2a':'#151528');
      c.scale(1,-.91);c.globalAlpha*=.19;figure(c,id,phase%2,false,'#160f22');c.restore()
    }
    for(const a of people){
      const {x,y,h,id,dir}=a,on=hover===id;
      c.save();c.translate(x,y);c.scale(dir*h/200,h/200);
      lustre(c,0,-125,on?163:106,on?'#fff3acfa':'#ffb85090');
      c.save();c.transform(1,0,(W*.69-x)*dir/370,-1.75,0,0);
      c.globalAlpha*=.56;figure(c,id,0,true,'#070c1b');c.restore();
      c.save();c.scale(1,-.88);c.globalAlpha*=.32;figure(c,id,0,true,'#090c20');c.restore();
      // Rim light, coat seams and calligraphic texture.
      c.save();c.translate(1.15,-1.15);figure(c,id,0,true,'#ffdb94');c.restore();
      figure(c,id,0,true,'#0a1021',dir);
      c.lineWidth=.62;c.strokeStyle='#e4b57978';
      c.beginPath();c.moveTo(3,-174);c.lineTo(11,-166);c.lineTo(5,-163);c.lineTo(12,-159);c.lineTo(9,-145);c.stroke();
      c.beginPath();c.moveTo(-9,-154);c.quadraticCurveTo(-14,-138,-8,-109);c.stroke();
      if(id===1){
        c.fillStyle='#ac6e40';c.fill(new Path2D('M-13 -176 L10 -173 L10 -167 L-14 -169 Q-35 -137 -61 -143 Q-32 -147 -13 -176Z'));
      }
      if(on){
        c.globalCompositeOperation='lighter';
        for(let j=0;j<45;j++){
          let r=(j*51+t*44)%128;
          c.fillStyle='rgba(255,203,120,'+(1-r/128)+')';c.font=(5+j%8)+'px Georgia,serif';
          c.fillText('我きかThis demain 天光'[j%13],(10+r*.53)*cos(j*4+t*.45),-141-r+23*sin(j*3));
        }
      }
      c.restore();
    }
    for(let j=0;j<460;j++){
      const x=(j*173.351+sin(t*.27+j)*21+W)%W;
      const y=(j*327.1+900-t*(j%8+5)%900)%900;
      c.fillStyle='rgba(255,224,154,'+(.36+.25*cos(t+j))+')';c.fillRect(x,y,j%3+.45,1.3);
    }
  }
  return {draw,people}
}
