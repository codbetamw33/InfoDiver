// Static orbital illustration. Generate once, without network requests.
(() => {
  const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const {width:w,height:h} = canvas;
  let seed = 187;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  ctx.fillStyle = "#09121e";
  ctx.fillRect(0,0,w,h);
  for(let i=0;i<1900;i++){
    ctx.fillStyle = "rgba(213,235,255,"+random()*.85+")";
    const size = random()**6*2+.55;
    ctx.fillRect(random()*w,random()*h,size,size);
  }
  const cx=914, cy=326, r=242;
  const glow = ctx.createRadialGradient(cx,cy,r-2,cx,cy,r+150);
  glow.addColorStop(0,"#71bcf5");
  glow.addColorStop(.08,"#347aac99");
  glow.addColorStop(1,"#143a6600");
  ctx.fillStyle=glow;
  ctx.fillRect(0,0,w,h);
  const field = Float32Array.from({length:65536},random);
  const mix = (a,b,t)=>a+(b-a)*t*t*(3-2*t);
  function noise(x,y){
    const u=Math.floor(x),v=Math.floor(y),i=(u+v*256)&65535;
    return mix(mix(field[i],field[(i+1)&65535],x-u),
               mix(field[(i+256)&65535],field[(i+257)&65535],x-u),y-v);
  }
  const surface = ctx.getImageData(cx-r,cy-r,r*2,r*2);
  for(let y=-r;y<r;y++) for(let x=-r;x<r;x++){
    const z2=1-(x*x+y*y)/(r*r);
    if(z2<0) continue;
    const z=Math.sqrt(z2);
    const u=Math.atan2(x/r,z)*3, v=Math.asin(y/r)*5+u*.32;
    let n=0;
    for(let f=1;f<=128;f*=2) n+=(noise(u*f,v*f)-.5)/f**.61;
    const clouds=Math.max(0,n+.12)*190;
    const light=Math.max(0,(-x*.62-y*.78)/r+.23*z);
    const rim=(1-z)**4*165;
    const i=((y+r)*2*r+x+r)*4;
    surface.data[i]=6+light*(19+clouds+rim);
    surface.data[i+1]=13+light*(74+clouds+rim);
    surface.data[i+2]=24+light*(125+clouds+rim);
  }
  ctx.putImageData(surface,cx-r,cy-r);
  ctx.translate(cx,cy);
  ctx.rotate(-.36);
  ctx.strokeStyle="#d7e6ff70";
  ctx.lineWidth=1.5;
  ctx.beginPath();
  ctx.ellipse(0,0,453,112,0,-1,Math.PI+1);
  ctx.stroke();
  ctx.strokeStyle="#ffda45";
  ctx.translate(453*Math.cos(.78),112*Math.sin(.78));
  ctx.rotate(Math.PI/4+.36);
  ctx.lineWidth=3;
  ctx.strokeRect(-13,-13,26,26);
  ctx.fillStyle="#ffda45";
  ctx.fillRect(-6,-6,12,12);
})();
