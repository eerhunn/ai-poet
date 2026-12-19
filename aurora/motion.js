// Keep the actual original skyline. As the camera banks towards Aurora the
// facade's four corners become the registration marks for the street painting.
function auroraLens(stage,W,narrow){
  const size=narrow?118:181, sx=W*(narrow?.877:.818), sy=narrow?485:261;
  const B=narrow?538:810, apex=Math.max(W*1.24,1070);
  const zero=450, factor=1+40/1010;
  const originX=(sx-W/2)*factor, originY=(sy-450+size*.19)*factor;
  const view={...stage}, handoff=.52;
  let progress=0,zoom=1,align=0,bank=0,focusY=0,centreX=0;
  const mix=(a,b,f)=>a+(b-a)*f;
  const ramp=(a,b)=>{const p=Math.min(1,Math.max(0,(progress-a)/(b-a)));return p*p*(3-2*p)};
  function frame(p){
    progress=p;
    align=ramp(0,.45);bank=ramp(.16,.5);
    const near=ramp(handoff,1);
    const width=size*Math.pow(apex/size,ramp(0,handoff))*Math.pow(B/apex,near);
    zoom=width/size;
    centreX=mix(sx,W/2,align);
    const floors=.47+(2.12+450/B-.47)*ramp(.27,1);
    focusY=mix(sy+size*.66,450,align)-floors*width;
    return {street:p>=handoff,scale:width/B,cy:(floors-2.12)*B,near}
  }
  function transform(a){
    const dz=a[2]-40;
    // Rotate about the real tower, not about the viewport centre. Negative z
    // layers pass out of frame sooner than the more distant rooftops.
    const x=a[0]-W/2-originX,y=a[1]-zero-originY;
    const ca=Math.cos(bank*.43),sa=Math.sin(bank*.43);
    const x1=x*ca+dz*sa,z1=-x*sa+dz*ca;
    const k=factor+z1/1010;
    return [W/2+zoom*x1+(centreX-W/2)*factor,zero+zoom*y+(focusY-zero)*factor,1010*(k-1)]
  }
  function plane(art,x,y,z,w,h,yaw){
    const corner=(i,j)=>transform([x+w*i*Math.cos(yaw),y+j*h,z+i*w*Math.sin(yaw)]);
    stage.quad(art,[corner(-.5,-.5),corner(.5,-.5),corner(-.5,.5),corner(.5,.5)]);
  }
  view.plane=(art,x,y,z,w,h,angle,yaw=0,light=1)=>{
    if(Math.abs(yaw-.43)<.001&&art.width===640)view.sign=art;
    if(!progress)return stage.plane(art,x,y,z,w,h,angle,yaw,light);
    if(yaw!==.43&&bank>.87)return;
    plane(art,x,y,z,w,h,yaw)
  };
  view.block=(art,side,x,y,z,w,h,depth,a)=>{
    if(a===.43&&art.height===864)view.face=art;
    if(!progress)return stage.block(art,side,x,y,z,w,h,depth,a);
    if(a!==.43&&bank>.87)return;
    function at(i,j,k){
      return transform([x+i*w*Math.cos(a)-k*depth*Math.sin(a),y+j*h,z+i*w*Math.sin(a)+k*depth*Math.cos(a)]);
    }
    for(const i of [-.5,.5])stage.quad(side,[at(i,0,1),at(i,0,0),at(i,1,1),at(i,1,0)],i<0?.7:.55);
    stage.quad(side,[at(-.5,0,1),at(.5,0,1),at(-.5,0,0),at(.5,0,0)],.53);
    plane(art,x,y+h/2,z,w,h,a);
  };
  // A fine second pass over the same 9 x 18 grid, registered on both sides of
  // the handoff. Reflections travel up the glass as we descend past each floor.
  function gild(c,offset){
    const strength=ramp(.435,.51)*(1-ramp(.63,.743));
    if(!strength)return;
    const w=size*zoom,h=790*zoom,unit=h/864,dx=296/9;
    const start=Math.max(0,Math.floor(-focusY/unit/48));
    c.save();c.globalAlpha=strength;
    c.translate(centreX+offset-w/2,focusY);c.scale(w/320,unit);
    c.lineWidth=.25;
    const shine=c.createLinearGradient(0,0,11,33);
    shine.addColorStop(0,'#f7bb6206');shine.addColorStop(.45,'#ffe6bc55');shine.addColorStop(.49,'#ffffda85');shine.addColorStop(.51,'#ffffff05');shine.addColorStop(1,'#09122259');
    for(let i=start;i<18&&i*48*unit+focusY<900;i++){
      for(let j=0;j<9;j++){
        c.save();c.translate(13+j*dx,i*48);
        c.strokeStyle='#ffdf8da8';c.strokeRect(1.4,10.2,23.5,33.6);
        c.fillStyle='#091327cf';c.fillRect(3,28.3,21,1.4);c.fillRect(12.6,11,1.3,31.7);
        c.fillStyle='#ffdd8a93';c.fillRect(1,44.4,24,.35);c.fillRect(2,8.9,22,.25);
        c.fillRect(1,3.2,32.9,.34);c.fillRect(-1,0,.26,48);
        c.beginPath();c.rect(3,12,21,30);c.clip();
        c.translate(0,(progress-.53)*87+3*Math.sin(j*.6));
        c.fillStyle=shine;c.fillRect(3,-18,21,77);
        c.strokeStyle='#ffda8e76';c.beginPath();
        c.moveTo(0,23);c.lineTo(26,12);c.stroke();
        c.fillStyle='#0b12256e';
        for(let n=0;n<6;n++){
          const y=34+Math.sin(j*6+n*4)*3;
          c.fillRect(2+n*4,y,4.1,25);c.fillStyle='#ffd18980';c.fillRect(3+n*4,y+1,.5,.64);c.fillStyle='#0b12256e'
        }
        c.restore()
      }
    }
    c.restore()
  }
  return {view,frame,gild,B,facadeHeight:B*790/size}
}
