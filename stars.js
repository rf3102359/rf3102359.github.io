// stars.js — full-page fixed starfield for sub-pages
(function(){
  const canvas = document.getElementById('starfield-bg');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, stars = [], glow = [];

  function resize(){
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const PAL = [
    'rgba(255,255,255,',
    'rgba(210,200,255,',
    'rgba(255,200,230,',
    'rgba(180,180,255,',
  ];

  function mkStar(){
    return {
      x: Math.random()*W, y: Math.random()*H,
      r: Math.random()*1.4+0.2,
      alpha: Math.random()*.75+.15,
      speed: Math.random()*.008+.003,
      phase: Math.random()*Math.PI*2,
      color: PAL[Math.floor(Math.random()*PAL.length)]
    };
  }

  for(let i=0;i<300;i++) stars.push(mkStar());
  for(let i=0;i<28;i++){
    glow.push({
      x:Math.random()*W, y:Math.random()*H,
      r:Math.random()*2.8+1.2,
      alpha:Math.random()*.55+.2,
      phase:Math.random()*Math.PI*2,
      speed:Math.random()*.005+.002,
      color:PAL[Math.floor(Math.random()*PAL.length)]
    });
  }

  let t=0;
  (function draw(){
    ctx.clearRect(0,0,W,H);
    t+=.016;
    for(const s of stars){
      const a=s.alpha*(0.5+0.5*Math.sin(t*s.speed*100+s.phase));
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle=s.color+a+')'; ctx.fill();
    }
    for(const s of glow){
      const a=s.alpha*(0.5+0.5*Math.sin(t*s.speed*100+s.phase));
      const g=ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*5);
      g.addColorStop(0,s.color+(a*.9)+')');
      g.addColorStop(0.4,s.color+(a*.3)+')');
      g.addColorStop(1,s.color+'0)');
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r*5,0,Math.PI*2);
      ctx.fillStyle=g; ctx.fill();
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
      ctx.fillStyle=s.color+a+')'; ctx.fill();
    }
    requestAnimationFrame(draw);
  })();
})();
