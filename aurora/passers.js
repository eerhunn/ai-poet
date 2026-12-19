// Walking cycle in local units (height 200). The support foot remains fixed
// in world space and sets the phase of the arms and fabric.
function streetLife(W,narrow,edge){
  const {PI,cos,sin,max,min,abs,hypot,sqrt}=Math;
  const tau=2*PI,loop=edge*2,mod=(x,n)=>(x%n+n)%n;
  let seed=879;
  const r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const coats=['#101829','#242031','#292036','#1e2531','#221827','#152138'];
  const people=[];
  const ink='#0a0e1d',bronze='#bb7648';
  function line(c,x,y,X,Y,s,b){
    c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=s;c.lineWidth=b;c.stroke()
  }
  for(let layer=0;layer<4;layer++){
    const count=Math.ceil(loop/[111,209,374,665][layer]);
    for(let j=0;j<count;j++){
      const size=[94,140,198,264][layer]*(.91+r()*.15)*(narrow?.81:1);
      const id=people.length,style=(j*3+layer*5)%11;
      people.push({id,layer,style,h:size,dir:layer%2?1:-1,origin:(j+.53*r())*loop/count,
        speed:[62,91,127,165][layer]*(narrow?.81:1),stride:size*(.65+r()*.133),
        y:[585,635,683,753][layer]+12*r()-(narrow?25:0),phase:r(),
        color:coats[id%coats.length],voice:(id*7+layer*3)%voices.length,
        scarf:['#dd9755','#6e8682','#bb7f55','#9e594d'][j%4],bulk:.94+.13*r()})
    }
  }
  const byDepth=people.sort((a,b)=>a.y-b.y);
  // Slightly different cadence inside a lane, without catch-up or overtaking.
  function locate(t){
    for(const a of people){
      const rhythm=t*.67+a.phase*99;
      const dist=t*a.speed+sin(rhythm)*a.speed*.128;
      a.x=mod(a.origin+a.dir*dist,loop)-edge;
      a.phaseNow=mod(dist/a.stride+a.phase,1);
    }
  }
  function human(c,a,t,detail=false,shade=false){
    const {style,color,phaseNow:p,scarf,bulk}=a;
    const woman=[1,3,5,8,9].includes(style),hat=[0,3,6,8].includes(style),pack=style===4||style===7;
    const carries=style===0||style===5||style===9,umbrella=style===1||style===6;
    const stride=a.stride*200/a.h,q=p*tau,forward=cos(q-.13);
    const bend=-101+2.25*cos(2*q-.38);
    const body=shade?ink:color;
    const glow='#fed293';c.lineJoin='round';c.lineCap='round';
    function path(pathValue,paint,edge=null,width=.7){
      const f=typeof pathValue==='string'?new Path2D(pathValue):pathValue;
      c.fillStyle=paint;c.fill(f);if(edge&&!shade){c.strokeStyle=edge;c.lineWidth=width;c.stroke(f)}
    }
    function leg(side){
      const u=(p+(side<0?.5:0))%1,L=.587;
      const f=max(0,(u-L)/(1-L)),travel=f*f*(3-2*f),push=min(1,max(0,(u-.446)/.141));
      const toe=push*push*(3-2*push)*(1-travel),rise=1-min(1,u/.11)+max(0,(f-.8)*5);
      const fx=(.244-u+travel)*stride+2*toe,fy=-6-9*toe-1.2*rise-11*sin(f*PI)**1.25*(1.13-f);
      const hx=forward*side*5,hy=bend+(side<0?1:0);
      const dx=fx-hx,dy=fy-hy,d=hypot(dx,dy),offset=sqrt(max(0,49.4**2-d*d/4));
      const kx=(hx+fx)/2+dy/d*offset,ky=(hy+fy)/2-dx/d*offset;
      const wide=woman?5.2:7.4,colour=side>0?'#131525':'#080c1c';
      c.fillStyle=shade?ink:colour;c.beginPath();
      c.moveTo(hx-9,hy-8);c.lineTo(kx-wide-1,ky);c.quadraticCurveTo(kx-wide-1,ky+7,fx-wide*.88,fy+3);
      c.lineTo(fx+wide*.89,fy+2);c.lineTo(kx+wide,ky+1);c.lineTo(hx+9,hy-5);c.fill();
      c.save();c.translate(fx,fy);c.rotate(toe*.56-rise*.18);
      path('M-5 -4 L4 -4 Q7 1 14 2 Q16 3 15 6 L-5 6Z','#080b1a');
      if(detail&&!shade)line(c,-4,5.5,14,5.5,'#805b45',.5);c.restore()
    }
    function arm(side){
      const loaded=(carries||umbrella)&&side===1;
      const theta=-side*forward*(loaded?.073:.34)-.1;
      const lower=umbrella&&loaded?2.17:theta+(loaded?.22:.45);
      const sx=2-forward*side*5,sy=-66,ex=sx+32*sin(theta),ey=sy+32*cos(theta);
      const hx=ex+28*sin(lower),hy=ey+28*cos(lower);
      c.save();c.translate(hx,hy);
      if(side===1&&umbrella){
        const X=-20+3*sin(q);
        line(c,2,5,X,-79,ink,1.65);
        c.save();c.translate(X,-75);c.rotate(.065+.019*forward);
        path('M-74 0 Q-69 -25 -4 -33 L-1 -39 L1 -33 Q64 -29 74 0 Q56 -9 41 1 Q22 -10 2 1 Q-16 -10 -37 1 Q-55 -8 -74 0Z',style===6?'#151526':'#592b36',bronze);
        for(let x=-72;x<=72;x+=36){c.beginPath();c.moveTo(-3,-33);c.quadraticCurveTo(x*.9,-29,x,0);c.lineWidth=.75;c.strokeStyle='#c984565e';c.stroke()}
        c.restore()
      }
      if(side===1&&carries){
        c.save();c.rotate(-.097*forward);line(c,-8,13,0,3,ink,2.8);line(c,0,3,8,13,ink,2.8);
        path('M-20 12L20 12L21 37L-21 37Z','#281d26','#c98a59');line(c,-19,20,20,20,bronze,.65);
        c.fillStyle='#f2ae65';c.fillRect(-1,18,2,4);c.restore()
      }
      c.restore();
      const dark=side===1?body:ink;
      line(c,hx,hy,hx+2,hy+6,shade?ink:'#292032',6.5);
      line(c,sx,sy,ex,ey,dark,15.4);line(c,ex,ey,hx,hy,dark,12.3);
      if(detail&&!shade&&side===1){
        line(c,sx-7,sy+1,ex-7.4,ey,'#90705f',.63);
        line(c,ex-7.4,ey,hx-5.5,hy,'#614c47',.53);
        line(c,hx-4,hy-1,hx+4,hy-1,'#b7794d',.6)
      }
    }
    leg(-1);leg(1);
    c.save();c.translate(0,bend);
    arm(-1);
    if(pack)path('M-14 -68 Q-31 -72 -32 -54 L-33 -23 Q-33 -16 -17 -17 L-11 -23Z','#231d27',bronze);
    const tail=(woman?45:style===2?32:14),s=5*sin(q*2)+3*sin(q);
    const coat=c.createLinearGradient(-22,0,24,3);
    coat.addColorStop(0,'#080e1d');coat.addColorStop(.8,body);coat.addColorStop(1,'#503539');
    c.beginPath();c.moveTo(-7,-79);c.quadraticCurveTo(-23,-75,-16,-37);
    c.quadraticCurveTo(-15,-4,-24+s*.62,tail);
    c.quadraticCurveTo(-1,tail+6,19+s*.51,tail-1);
    c.lineTo(13,-35);c.quadraticCurveTo(24,-57,13,-69);c.lineTo(8,-78);c.closePath();
    c.fillStyle=shade?ink:coat;c.fill();
    if(detail&&!shade){
      c.strokeStyle='#cd976a8e';c.lineWidth=.78;c.stroke();
      line(c,10,-72,13,-31,bronze,.57);
      for(let j=0;j<4;j++){c.fillStyle=gold;c.fillRect(13,-54+j*8,1.38,1.38)}
      if(woman)line(c,-14,-26,14,-26,'#977059',1.6);
      for(let j=0;j<3;j++)line(c,-14+j*6,-17,-20+s*.45+j*7,tail-1,'#5b495136',1);
    }
    path('M-5 -82 L10 -82 L12 -72 L-9 -72Z',body);
    c.save();c.translate(7,-95);c.rotate(.06+.049*forward+.035*sin(t*1.7+a.phase*9));c.scale(.232,.232);
    const face=profiles[woman?(style===1||style===9?1:2):style%3?0:3];
    c.save();c.beginPath();c.rect(-122,-32,235,142);c.clip();
    path(face,shade?ink:'#121426','#ffdc9d',detail?2.25:1);c.restore();
    if(hat)path('M-56 18L-44 -24Q0 -40 41 -26L53 18Q114 33 59 33L-89 30Q-105 23 -56 18Z',ink,bronze,2.4);
    c.restore();
    if([3,4,5,8].includes(style)){
      const dy=6*sin(t*3.1+a.phase*18);
      c.beginPath();c.moveTo(15,-76);c.lineTo(13,-70);c.quadraticCurveTo(-22,-76,-49,-53+dy);
      c.quadraticCurveTo(-29,-74,-7,-79);c.fillStyle=shade?ink:scarf;c.fill()
    }
    arm(1);c.restore()
  }
  const gold='#d49a5e';
  function paint(c,a,t,lighting=0){
    const w=a.h/200;
    c.save();c.scale(w*a.dir,w);
    if(lighting)lustre(c,0,-121,135,'#ffe1a6a9');
    c.save();c.transform(1,0,.4,-.78,0,0);c.globalAlpha*=.38;
    human(c,a,t,false,true);c.restore();
    c.save();c.scale(1,-.91);c.globalAlpha*=.21;human(c,a,t,false,true);c.restore();
    if(a.layer>0){
      c.save();c.translate(1.35,-.57);c.shadowColor='#fbae55';c.shadowBlur=lighting?16:3;human(c,a,t,false);c.restore()
    }
    human(c,a,t,a.layer>=1);c.restore();
  }
  function taxi(c,x,y,s){
    c.save();c.translate(x,y);c.scale(s,Math.abs(s));
    const body='#221c2b',brass='#dda553';
    function car(){
      c.fillStyle=body;c.strokeStyle=brass;c.lineWidth=1.7;
      const path=new Path2D('M-104 -8L-109 -38L-91 -43L-78 -67Q-74 -76 -63 -76L19 -76Q25 -76 28 -69L40 -43L91 -39L102 -31L104 -9Z');
      c.fill(path);c.stroke(path);c.fillStyle='#be8649';c.fillRect(-98,-42,188,4);
      for(let j=-1;j<=0;j++){
        c.fillStyle='#493040';c.fillRect(j*45-22,-68,39,23);c.fillStyle='#ffd584';c.fillRect(j*45-22,-68,39,2)
      }
      for(let u of [-68,69]){
        for(const [d,paint] of [[19,ink],[12,brass],[9,'#382631'],[6,ink]]){
          c.beginPath();c.arc(u,-16,d,0,tau);c.fillStyle=paint;c.fill()
        }
      }
      c.fillStyle='#ffeea0';c.fillRect(97,-33,6,6);lustre(c,104,-30,46,'#ffbd45ca');lustre(c,-108,-31,25,'#ff5528bc')
    }
    c.save();c.scale(1,-.8);c.globalAlpha=.23;car();c.restore();car();c.restore()
  }
  return {people:byDepth,locate,paint,taxi}
}
