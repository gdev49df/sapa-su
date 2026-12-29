/* Новогоднее оформление: шапка на логотипе и падающий снег. Включено по умолчанию. */
(()=>{
const KEY='sapa-ny',root=document.documentElement,btn=document.getElementById('ny');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let on=true;try{on=localStorage.getItem(KEY)!=='0'}catch(e){}
const cv=document.createElement('canvas');cv.id='snow';cv.setAttribute('aria-hidden','true');document.body.append(cv);
const ctx=cv.getContext('2d');

/* ---------- шапка ---------- */
const logo=document.getElementById('logo'),bar=document.querySelector('.top .w');
const hat=()=>{const i=new Image();i.src='img/shapka.svg?v=22';i.alt='';i.className='hat';return i};
const topHat=hat();bar.append(topHat);
const place=()=>{const a=logo.getBoundingClientRect(),b=bar.getBoundingClientRect();if(!a.width)return;
 const w=a.width*.46;Object.assign(topHat.style,{width:w+'px',left:a.left-b.left-w*.36+'px',top:a.top-b.top-w*.46+'px'})};
logo.addEventListener('load',place);addEventListener('resize',place);place();
const loader=document.getElementById('loader'),big=loader&&loader.querySelector('img');
if(big&&on){const box=document.createElement('span');box.className='hatbox';big.replaceWith(box);box.append(big,hat())}

/* ---------- снег ---------- */
let W=0,H=0,flakes=[],last=0,frame=0,raf=0;
const flake=(y)=>({x:Math.random()*W,y:y??-8,r:1.2+Math.random()*2,v:28+Math.random()*42,p:Math.random()*7});
function resize(){const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=cv.clientHeight||innerHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
 flakes=Array.from({length:Math.min(120,Math.round(W/4.5))},()=>flake(Math.random()*H))}
function draw(t){
 raf=requestAnimationFrame(draw);
 const dt=Math.min(.05,(t-last)/1000||0);last=t;
 if(innerWidth!==W||Math.abs((cv.clientHeight||innerHeight)-H)>2){resize();place()}
 ctx.clearRect(0,0,W,H);
 if(root.classList.contains('lock'))return;
 if(frame++%20===0)place();
 if(calm.matches)return;
 ctx.fillStyle='#fff';ctx.strokeStyle='rgba(122,160,214,.7)';
 for(let i=0;i<flakes.length;i++){
  const f=flakes[i];f.y+=f.v*dt;f.x+=Math.sin(t/900+f.p)*14*dt;
  if(f.y>H+6){flakes[i]=flake();continue}
  ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.fill();ctx.stroke()}
}
function apply(){
 root.classList.toggle('ny',on);btn.setAttribute('aria-pressed',on);
 cancelAnimationFrame(raf);ctx.clearRect(0,0,W,H);
 if(on){resize();place();frame=0;raf=requestAnimationFrame(draw)}}
btn.addEventListener('click',()=>{on=!on;try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}apply()});
apply();
})();
