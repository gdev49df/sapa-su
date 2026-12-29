/* Новогоднее оформление: шапка на логотипе и снег, который ложится на заголовки. Включено по умолчанию. */
(()=>{
const KEY='sapa-ny',root=document.documentElement,btn=document.getElementById('ny');
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let on=true;try{on=localStorage.getItem(KEY)!=='0'}catch(e){}
const cv=document.createElement('canvas');cv.id='snow';cv.setAttribute('aria-hidden','true');document.body.append(cv);
const ctx=cv.getContext('2d'),probe=document.createElement('canvas'),pc=probe.getContext('2d',{willReadFrequently:true});

/* ---------- шапка ---------- */
const logo=document.getElementById('logo'),bar=document.querySelector('.top .w');
const hat=()=>{const i=new Image();i.src='img/shapka.svg?v=22';i.alt='';i.className='hat';return i};
const topHat=hat();bar.append(topHat);
const place=()=>{const a=logo.getBoundingClientRect(),b=bar.getBoundingClientRect();if(!a.width)return;
 const w=a.width*.46;Object.assign(topHat.style,{width:w+'px',left:a.left-b.left-w*.36+'px',top:a.top-b.top-w*.46+'px'})};
logo.addEventListener('load',place);addEventListener('resize',place);place();
const loader=document.getElementById('loader'),big=loader&&loader.querySelector('img');
if(big&&on){const box=document.createElement('span');box.className='hatbox';big.replaceWith(box);box.append(big,hat())}

/* ---------- контуры букв: для каждой колонки пикселей — верхняя точка заголовка ---------- */
const cache=new WeakMap();
function surface(el,r){
 const key=el.textContent+'|'+Math.round(r.width)+'x'+Math.round(r.height)+'|'+document.fonts.status;
 const old=cache.get(el);if(old&&old.key===key)return old;
 const s=getComputedStyle(el),size=parseFloat(s.fontSize),W=Math.ceil(r.width);
 const top=new Float32Array(W).fill(NaN),depth=new Float32Array(W);
 const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),range=document.createRange();
 for(let n;(n=walk.nextNode());)for(const m of n.data.matchAll(/\S+/g)){
  range.setStart(n,m.index);range.setEnd(n,m.index+m[0].length);
  const q=range.getBoundingClientRect(),w=Math.ceil(q.width),h=Math.ceil(q.height);if(!w||!h)continue;
  probe.width=w;probe.height=h;pc.font=`${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
  const word=s.textTransform==='uppercase'?m[0].toUpperCase():m[0],t=pc.measureText(word);
  const asc=t.fontBoundingBoxAscent||size*.95,desc=t.fontBoundingBoxDescent||size*.25,base=(h-asc-desc)/2+asc;
  pc.scale(w/(t.width||w),1);pc.fillText(word,0,base);
  const px=pc.getImageData(0,0,w,h).data,limit=Math.min(h,Math.round(base-size*.4));
  for(let x=0;x<w;x++)for(let y=0;y<limit;y++)if(px[(y*w+x)*4+3]>110){
   const col=Math.round(q.left-r.left)+x;if(col>=0&&col<W)top[col]=q.top-r.top+y;break}
 }
 const max=Math.max(5,Math.min(11,size*.2));
 for(let x=0;x<W;x++)depth[x]=max*(.2+.15*Math.sin(x/7)+.1*Math.random());
 const rgb=s.color.match(/\d+/g),fill=rgb&&+rgb[0]+ +rgb[1]+ +rgb[2]>500?'#fff':'#dbe9fc';
 const v={key,top,depth,max,fill};cache.set(el,v);return v}

/* ---------- снег ---------- */
let W=0,H=0,flakes=[],heads=[],last=0,frame=0,raf=0;
const flake=(y)=>({x:Math.random()*W,y:y??-8,r:1.2+Math.random()*2,v:28+Math.random()*42,p:Math.random()*7});
function resize(){const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
 flakes=Array.from({length:Math.min(120,Math.round(W/4.5))},()=>flake(Math.random()*H))}
function add(s,col){for(let k=-4;k<=4;k++){const i=col+k;if(Math.abs(s.top[i]-s.top[col])<5)s.depth[i]=Math.min(s.max,s.depth[i]+1.3*(1-Math.abs(k)/5))}}
function caps(s,r){
 const n=s.top.length;
 for(let x=0;x<n;){
  if(Number.isNaN(s.top[x])){x++;continue}
  let e=x+1;while(e<n&&Math.abs(s.top[e]-s.top[e-1])<5)e++;
  if(e-x>2){ctx.beginPath();
   for(let i=x;i<e;i++){const edge=Math.min(1,(Math.min(i-x,e-1-i)+1)/4);ctx.lineTo(r.left+i,r.top+s.top[i]-s.depth[i]*edge)}
   for(let i=e-1;i>=x;i--)ctx.lineTo(r.left+i,r.top+s.top[i]+1.5);
   ctx.closePath();ctx.fill();ctx.stroke()}
  x=e}
}
function draw(t){
 raf=requestAnimationFrame(draw);
 const dt=Math.min(.05,(t-last)/1000||0);last=t;
 if(innerWidth!==W||Math.abs(innerHeight-H)>120){resize();place()}
 ctx.clearRect(0,0,W,H);
 if(root.classList.contains('lock'))return;
 if(frame++%20===0){heads=[...document.querySelectorAll('#app :is(h1,h2,h3),footer h2')];place()}
 const under=document.querySelector('.top').getBoundingClientRect().bottom,seen=[];
 for(const el of heads){
  if(!el.isConnected||el.closest('.rv:not(.in)'))continue;
  const r=el.getBoundingClientRect();if(r.bottom<under||r.top>H||!r.width)continue;
  seen.push([surface(el,r),r])}
 ctx.save();ctx.beginPath();ctx.rect(0,under,W,H-under);ctx.clip();
 ctx.strokeStyle='#8fb0df';ctx.lineWidth=1;
 for(const [s,r] of seen){
  // понемногу подсыпаем, чтобы сугробы росли, даже пока в буквы попадает мало снежинок
  if(!calm.matches)for(let k=0;k<2;k++){const c=Math.random()*s.top.length|0;if(!Number.isNaN(s.top[c])&&Math.random()<.25)add(s,c)}
  ctx.fillStyle=s.fill;caps(s,r)}
 ctx.restore();
 if(calm.matches)return;
 ctx.fillStyle='#fff';ctx.strokeStyle='rgba(122,160,214,.7)';
 for(let i=0;i<flakes.length;i++){
  const f=flakes[i],was=f.y;f.y+=f.v*dt;f.x+=Math.sin(t/900+f.p)*14*dt;
  let landed=false;
  for(const [s,r] of seen){const c=Math.round(f.x-r.left),y=r.top+s.top[c]-s.depth[c];
   if(was<y&&f.y>=y&&y>under){add(s,c);landed=true;break}}
  if(landed||f.y>H+6){flakes[i]=flake();continue}
  ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,7);ctx.fill();ctx.stroke()}
}
function apply(){
 root.classList.toggle('ny',on);btn.setAttribute('aria-pressed',on);
 cancelAnimationFrame(raf);ctx.clearRect(0,0,W,H);
 if(on){resize();place();frame=0;raf=requestAnimationFrame(draw)}}
btn.addEventListener('click',()=>{on=!on;try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}apply()});
apply();
})();
