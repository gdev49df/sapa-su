const REPO='gdev49df/sapa-su',BRANCH='main';
const $=s=>document.querySelector(s);
const C=JSON.parse(JSON.stringify(window.CONTENT||{}));
C.text??={};C.news??=[];C.objects??=[];C.stats??=['2015','25+','3000 мм'];
let token='',sha=null,dirty=false,tab='Главное';
$('#repo').textContent=REPO;
const status=t=>$('#status').textContent=t;
const touch=()=>{dirty=true;status('Есть несохранённые изменения')};
addEventListener('beforeunload',e=>{if(dirty)e.preventDefault()});

/* элементы форм */
const h=(tag,props={},...kids)=>{const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
function field(label,value,set,area){const i=h(area?'textarea':'input',{value:value??''});if(area)i.rows=area;i.oninput=()=>{set(i.value);touch()};return h('label',{},label,i)}
const tri=(label,arr,area)=>h('div',{className:'langs'},...['Русский','Қазақша','English'].map((l,n)=>field(`${label} · ${l}`,arr[n],v=>arr[n]=v,area)));
const btn=(t,fn,cls='ghost')=>h('button',{type:'button',className:cls,textContent:t,onclick:fn});
const card=(...k)=>h('div',{className:'card'},...k);
function move(list,i,d){const j=i+d;if(j<0||j>=list.length)return;[list[i],list[j]]=[list[j],list[i]];touch();render()}
const tools=(list,i)=>h('div',{className:'tools'},btn('Выше',()=>move(list,i,-1)),btn('Ниже',()=>move(list,i,1)),btn('Удалить',()=>{if(confirm('Удалить эту запись?')){list.splice(i,1);touch();render()}},'del'));

/* фото: уменьшаем и кладём в репозиторий */
async function upload(file){
 if(!token)throw new Error('Чтобы загружать фото, сначала войдите по ключу.');
 const bmp=await createImageBitmap(file),k=Math.min(1,1600/Math.max(bmp.width,bmp.height));
 const cv=h('canvas',{width:Math.round(bmp.width*k),height:Math.round(bmp.height*k)});cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);
 const path=`img/${Date.now()}-${Math.random().toString(36).slice(2,7)}.jpg`;
 await api(path,{method:'PUT',body:JSON.stringify({message:'Админка: новое фото',branch:BRANCH,content:cv.toDataURL('image/jpeg',.85).split(',')[1]})});
 return path}
function picker(text,done){const i=h('input',{type:'file',accept:'image/*'});i.onchange=async()=>{if(!i.files[0])return;try{status('Загружаю фото…');done(await upload(i.files[0]));touch();render()}catch(e){status(e.message)}};return h('label',{},text,i)}
const thumb=(src,del)=>h('figure',{},h('img',{src,alt:''}),...(del?[btn('×',del,'del')]:[]));

/* вкладки */
const views={
'Главное':()=>[card(h('h2',{textContent:'Контакты'}),field('Телефон (он же WhatsApp)',C.phone,v=>C.phone=v),field('Электронная почта',C.email,v=>C.email=v)),
 card(h('h2',{textContent:'Цифры на главной'}),...C.stats.map((x,i)=>field(`Цифра ${i+1}`,x,v=>C.stats[i]=v)),h('p',{textContent:'Подписи под цифрами меняются во вкладке «Тексты», раздел «Главная».'}))],
'Новости':()=>[btn('Добавить новость',()=>{C.news.unshift({date:['','',''],title:['Новая новость','',''],text:['','',''],photos:[]});touch();render()},''),
 ...C.news.map((x,i)=>card(h('details',{open:x.title[0]==='Новая новость'},h('summary',{textContent:`${x.date[0]} ${x.title[0]}`}),
  tri('Дата',x.date),tri('Заголовок',x.title,2),tri('Текст (абзацы через пустую строку)',x.text,8),
  h('div',{className:'photos'},...x.photos.map((p,n)=>thumb(p,()=>{x.photos.splice(n,1);touch();render()}))),picker('Добавить фото',p=>x.photos.push(p)),tools(C.news,i))))],
'Объекты':()=>[btn('Добавить объект',()=>{C.objects.unshift({img:'',year:String(new Date().getFullYear()),title:['Новый объект','',''],size:''});touch();render()},''),
 ...C.objects.map((o,i)=>card(h('details',{open:o.title[0]==='Новый объект'},h('summary',{textContent:`${o.year} · ${o.title[0]}`}),
  tri('Название',o.title,2),field('Год',o.year,v=>o.year=v),h('div',{className:'photos'},...(o.img?[thumb(o.img)]:[])),picker(o.img?'Заменить фото':'Добавить фото',p=>o.img=p),tools(C.objects,i))))],
'Тексты':()=>texts()};
let group='Главная',query='';
function texts(){
 const list=h('div');
 const draw=()=>{const q=query.toLowerCase();
  let keys=q?Object.values(GROUPS).flat().filter(k=>[k,...(DICT[k]||[]),...(C.text[k]||[])].join(' ').toLowerCase().includes(q)):GROUPS[group];
  list.replaceChildren(...keys.slice(0,150).map(k=>{const cur=C.text[k]||[k,...(DICT[k]||['',''])];
   return card(h('details',{},h('summary',{textContent:cur[0]||k}),...['Русский','Қазақша','English'].map((l,n)=>field(l,cur[n],v=>{cur[n]=v;C.text[k]=cur},2)),
    h('div',{className:'tools'},btn('Вернуть как было',()=>{delete C.text[k];touch();draw()}))))}));
  if(!keys.length)list.append(h('p',{textContent:'Ничего не найдено.'}))};
 const sel=h('select',{onchange:e=>{group=e.target.value;draw()}},...Object.keys(GROUPS).map(g=>new Option(g,g,false,g===group)));
 const find=h('input',{type:'search',placeholder:'Найти текст на любом языке',value:query,oninput:e=>{query=e.target.value;draw()}});
 draw();return[card(h('label',{},'Раздел сайта',sel),h('label',{},'Поиск',find)),list]}
function render(){
 $('#tabs').replaceChildren(...Object.keys(views).map(n=>{const b=btn(n,()=>{tab=n;render()},'');b.setAttribute('aria-pressed',n===tab);return b}));
 $('#view').replaceChildren(...views[tab]())}

/* GitHub */
async function api(path,opt={}){
 const r=await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`+(opt.method?'':`?ref=${BRANCH}`),{cache:'no-store',...opt,headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json'}});
 if(!r.ok)throw new Error(r.status===401?'Ключ не подошёл. Проверьте, что он скопирован целиком и не истёк.':r.status===403||r.status===404?'У ключа нет доступа к репозиторию. Нужно право «Contents: Read and write».':r.status===409?'Файл на сайте изменили с другого устройства. Обновите страницу и внесите правки ещё раз.':`GitHub ответил ошибкой ${r.status}. Попробуйте ещё раз.`);
 return r.json()}
const b64=s=>btoa(Array.from(new TextEncoder().encode(s),c=>String.fromCharCode(c)).join(''));
const unb64=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\n/g,'')),c=>c.charCodeAt(0)));
const fileText=()=>'window.CONTENT='+JSON.stringify(C,null,1)+';\n';
async function connect(){
 token=$('#token').value.trim();if(!token)return;
 try{const f=await api('content.js');sha=f.sha;
  if(!dirty){const fresh=JSON.parse(unb64(f.content).replace(/^window\.CONTENT=/,'').replace(/;\s*$/,''));Object.assign(C,fresh);C.text??={};render()}
  try{sessionStorage.setItem('sapa-token',token);if($('#remember').checked)localStorage.setItem('sapa-token',token);else localStorage.removeItem('sapa-token')}catch(e){}
  $('#who').textContent='Вход выполнен. Изменения можно сохранять.';$('#token').value='';
 }catch(e){token='';$('#who').textContent=e.message}}
$('#connect').onclick=connect;
$('#save').onclick=async()=>{
 if(!token){status('Сначала войдите по ключу GitHub.');$('#login').scrollIntoView();return}
 const b=$('#save');b.disabled=true;status('Сохраняю…');
 try{const r=await api('content.js',{method:'PUT',body:JSON.stringify({message:'Админка: обновлены тексты сайта',branch:BRANCH,sha,content:b64(fileText())})});
  sha=r.content.sha;dirty=false;status('Сохранено. Сайт обновится через 1–2 минуты.')}
 catch(e){status(e.message)}b.disabled=false};
$('#download').onclick=()=>{const a=h('a',{href:URL.createObjectURL(new Blob([fileText()],{type:'text/javascript'})),download:'content.js'});a.click()};
render();
try{const t=localStorage.getItem('sapa-token');$('#remember').checked=!!t;const s=t||sessionStorage.getItem('sapa-token');if(s){$('#token').value=s;connect()}}catch(e){}
