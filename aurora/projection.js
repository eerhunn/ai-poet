// All dimensions are in world units. One viewport at z=0 is 900 units high.
// Both renderers use the same pinhole camera, including the accessible hit areas.
window.perspectiveStage=function(canvas){
  let gl,program,vbo,texture,vertex,c,cache=new Map(),items=[];
  const camera={x:0,y:0,z:0}, F=1010;
  let W,H=900;
  function fallback(){
    if(gl){
      const replacement=canvas.cloneNode();
      canvas.replaceWith(replacement);canvas=replacement;
    }
    gl=null;c=canvas.getContext('2d');cache.clear();
  }
  function attach(type,str){
    const shader=gl.createShader(type);
    gl.shaderSource(shader,str);gl.compileShader(shader);
    if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program,shader);gl.deleteShader(shader);
  }
  function setup(){
    gl=canvas.getContext('webgl',{antialias:true,alpha:true,failIfMajorPerformanceCaveat:true});
    if(!gl)return fallback();
    program=gl.createProgram();
    attach(gl.VERTEX_SHADER,`
      attribute vec3 point;
      attribute vec2 coord;
      varying vec2 uv;
      void main(){
        gl_Position=vec4(point.xy,point.z-0.08,point.z);
        uv=coord;
      }`);
    attach(gl.FRAGMENT_SHADER,`
      precision mediump float;
      varying vec2 uv;
      uniform sampler2D img;
      uniform float light;
      void main(){
        vec4 col=texture2D(img,uv);
        if(col.a<0.08)discard;
        gl_FragColor=vec4(col.rgb*light,col.a);
      }`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    texture=gl.getUniformLocation(program,'light');
    vbo=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vbo);
    for(const [key,size,offset] of [['point',3,0],['coord',2,12]]){
      const loc=gl.getAttribLocation(program,key);
      gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,20,offset);
    }
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    vertex=new Float32Array(20);
    canvas.addEventListener('webglcontextlost',fallback,{once:true});
  }
  try{setup()}catch(err){console.warn('Canvas fallback',err);fallback()}
  function resize(w,height,widthPx,heightPx){
    W=w;H=height;canvas.width=widthPx;canvas.height=heightPx;
    if(gl){
      gl.viewport(0,0,widthPx,heightPx);
      for(const value of cache.values())gl.deleteTexture(value);
      cache.clear();
    }
  }
  function start(){
    items=[];
    if(gl)gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    else{c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);c.clearRect(0,0,W,H)}
  }
  function project([x,y,z]){
    const d=1+(z-camera.z)/F;
    return [(x-W*.5-camera.x)/d+W*.5,(y-H*.5-camera.y)/d+H*.5,d];
  }
  function quad(art,points,light=1){
    const pts=points.map(project);
    if(pts.some(p=>p[2]<.05)||pts.every(p=>p[0]<0)||pts.every(p=>p[0]>W)||pts.every(p=>p[1]<0)||pts.every(p=>p[1]>H))return;
    if(!gl){items.push({art,pts,light,d:pts.reduce((a,p)=>a+p[2],0)});return}
    if(!cache.has(art)){
      const id=gl.createTexture();cache.set(art,id);gl.bindTexture(gl.TEXTURE_2D,id);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,art);
      for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    }else gl.bindTexture(gl.TEXTURE_2D,cache.get(art));
    for(let i=0;i<4;i++){
      const [x,y,d]=pts[i];
      vertex.set([(2*x/W-1)*d,(1-2*y/H)*d,d,i%2,i>>1],5*i);
    }
    gl.bufferData(gl.ARRAY_BUFFER,vertex,gl.STREAM_DRAW);
    gl.uniform1f(texture,light);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  function finish(){
    if(gl)return;
    // Perspective-correct corners with a pair of affine triangles on older GPUs.
    items.sort((a,b)=>b.d-a.d);
    for(const {art,pts:[a,b,d,e],light} of items){
      c.globalAlpha=Math.min(1,light);
      if(a[2]===e[2]&&a[1]===b[1]){c.drawImage(art,a[0],a[1],b[0]-a[0],d[1]-a[1]);continue}
      for(const [p,q,r,flip] of [[a,b,d,false],[e,d,b,true]]){
        c.save();c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(q[0],q[1]);c.lineTo(r[0],r[1]);c.closePath();c.clip();
        c.transform(q[0]-p[0],q[1]-p[1],r[0]-p[0],r[1]-p[1],p[0],p[1]);
        if(flip){c.translate(1,1);c.scale(-1,-1)}
        c.drawImage(art,0,0,1,1);c.restore();
      }
    }
    c.globalAlpha=1;
  }
  function plane(art,x,y,z,w,h,angle=0,yaw=0,light=1){
    function point(i,j){
      const u=i*w*Math.cos(yaw),v=j*h;
      return [x+u*Math.cos(angle)-v*Math.sin(angle),y+v*Math.cos(angle)+u*Math.sin(angle),z+i*w*Math.sin(yaw)];
    }
    quad(art,[point(-.5,-.5),point(.5,-.5),point(-.5,.5),point(.5,.5)],light);
  }
  function block(art,side,x,y,z,w,h,depth,angle){
    function point(i,j,k){
      return [x+i*w*Math.cos(angle)-k*depth*Math.sin(angle),y+j*h,z+i*w*Math.sin(angle)+k*depth*Math.cos(angle)];
    }
    function face(a,b,d,e){
      return [point(a,0,b),point(d,0,e),point(a,1,b),point(d,1,e)];
    }
    quad(side,face(-.5,1,-.5,0),.7);quad(side,face(.5,0,.5,1),.55);
    quad(side,[point(-.5,0,1),point(.5,0,1),point(-.5,0,0),point(.5,0,0)],.53);
    quad(art,face(-.5,0,.5,0));
  }
  return {start,finish,resize,camera,project,plane,quad,block};
};
window.studioPaint=function(w,h,draw){
  const el=document.createElement('canvas');el.width=w;el.height=h;
  const c=el.getContext('2d');draw(c,w,h);return el;
};
window.lustre=function(c,x,y,r,tint){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,tint);g.addColorStop(1,tint.slice(0,7)+'00');
  c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
};
