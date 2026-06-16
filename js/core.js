/* Active Core — animated wireframe sphere on canvas (no libs) */
(function(){
  const canvas = document.getElementById('core-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const DPR = window.devicePixelRatio || 1;
  let W=0,H=0,t=0,mouseX=0,mouseY=0;

  function resize(){
    const r = canvas.getBoundingClientRect();
    W = r.width; H = r.height;
    canvas.width = W*DPR; canvas.height = H*DPR;
    ctx.setTransform(DPR,0,0,DPR,0,0);
  }
  resize(); window.addEventListener('resize',resize);

  // Build sphere points
  const points=[]; const LAT=18, LON=28;
  for(let i=0;i<=LAT;i++){
    const lat = Math.PI*(i/LAT) - Math.PI/2;
    for(let j=0;j<LON;j++){
      const lon = 2*Math.PI*(j/LON);
      points.push({lat,lon});
    }
  }

  window.addEventListener('mousemove',e=>{
    const r = canvas.getBoundingClientRect();
    mouseX = (e.clientX - r.left - W/2)/W;
    mouseY = (e.clientY - r.top - H/2)/H;
  });

  function project(p, rotY, rotX, R){
    const cy=Math.cos(rotY), sy=Math.sin(rotY);
    const cx=Math.cos(rotX), sx=Math.sin(rotX);
    let x = R*Math.cos(p.lat)*Math.cos(p.lon);
    let y = R*Math.sin(p.lat);
    let z = R*Math.cos(p.lat)*Math.sin(p.lon);
    // rotate Y
    let x1 = x*cy + z*sy;
    let z1 = -x*sy + z*cy;
    // rotate X
    let y2 = y*cx - z1*sx;
    let z2 = y*sx + z1*cx;
    return {x:x1, y:y2, z:z2};
  }

  function draw(){
    t += 0.005;
    ctx.clearRect(0,0,W,H);
    const cx=W/2, cy=H/2, R=Math.min(W,H)*0.38;
    const rotY = t + mouseX*0.6;
    const rotX = Math.sin(t*0.5)*0.2 + mouseY*0.4;

    // background glow
    const grad = ctx.createRadialGradient(cx,cy,R*.2,cx,cy,R*1.4);
    grad.addColorStop(0,'rgba(0,246,255,0.18)');
    grad.addColorStop(1,'rgba(0,246,255,0)');
    ctx.fillStyle = grad;
    ctx.beginPath(); ctx.arc(cx,cy,R*1.4,0,Math.PI*2); ctx.fill();

    // project all points
    const proj = points.map(p => project(p,rotY,rotX,R));

    // draw latitude rings
    ctx.lineWidth = 1;
    for(let i=0;i<=LAT;i++){
      ctx.beginPath();
      for(let j=0;j<=LON;j++){
        const p = proj[i*LON + (j%LON)];
        const alpha = (p.z+R)/(2*R);
        const X = cx + p.x;
        const Y = cy + p.y;
        if(j===0) ctx.moveTo(X,Y); else ctx.lineTo(X,Y);
        ctx.strokeStyle = `rgba(0,246,255,${0.08 + alpha*0.35})`;
      }
      ctx.stroke();
    }
    // longitude lines
    for(let j=0;j<LON;j+=2){
      ctx.beginPath();
      for(let i=0;i<=LAT;i++){
        const p = proj[i*LON + j];
        const alpha = (p.z+R)/(2*R);
        const X=cx+p.x, Y=cy+p.y;
        if(i===0) ctx.moveTo(X,Y); else ctx.lineTo(X,Y);
        ctx.strokeStyle = `rgba(0,246,255,${0.05 + alpha*0.25})`;
      }
      ctx.stroke();
    }

    // glowing nodes (random subset)
    for(let k=0;k<proj.length;k+=7){
      const p = proj[k];
      const alpha = (p.z+R)/(2*R);
      if(alpha<0.55) continue;
      const X=cx+p.x, Y=cy+p.y;
      const pulse = 0.6 + Math.sin(t*4 + k)*0.4;
      ctx.beginPath();
      ctx.arc(X,Y,1.6 + pulse,0,Math.PI*2);
      ctx.fillStyle = `rgba(0,246,255,${alpha})`;
      ctx.shadowColor = '#00F6FF';
      ctx.shadowBlur = 12*pulse;
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    // Center marker
    ctx.beginPath();
    ctx.arc(cx,cy,3,0,Math.PI*2);
    ctx.fillStyle = '#fff';
    ctx.shadowColor = '#00F6FF';
    ctx.shadowBlur = 20;
    ctx.fill();
    ctx.shadowBlur = 0;

    requestAnimationFrame(draw);
  }
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    draw();
  } else {
    // static fallback
    ctx.fillStyle='rgba(0,246,255,.2)'; ctx.beginPath(); ctx.arc(W/2,H/2,Math.min(W,H)*0.35,0,Math.PI*2); ctx.fill();
  }
})();
