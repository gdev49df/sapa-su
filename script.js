const S='https://sapa-su.kz', M=S+'/storage/app/media/', C=M+'catalogV2/';
const $=s=>document.querySelector(s);
$('#logo').src=M+'logo_blue.svg';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* типоразмеры */
const D=[300,400,500,600,800,1000,1200,1400,1600,1800,2000,2200,2400,2500,2600,2800,3000];
const OUT=[410,520,630,740,970,1210,1430,1660,1880,2120,2340,2640,2880,3000,3120,3360,3600];
const WALL=[55,60,65,70,85,105,115,130,140,160,170,220,240,250,260,280,300];
const VOL=['0,16','0,22','0,29','0,39','0,64','0,98','1,23','1,57','1,97','2,37','2,78','4,55','6,5','7,06','6,396','7,458','8,56'];
const WT=['0,47','0,66','0,84','1,12','1,8','2,8','3,5','4,5','5,2','6,44','7,8','10','12','12,9','15,35','17,9','20,55'];
const tsCode=(g,i)=>'241-702-'+String((g-3)*100+901+i+(i>1?1:0)).padStart(4,'0');
const LT={200:[16,21,26,31,36,41,46],300:[26,31,36,41,46,51,56,61,66],400:[31,36,41,46,51,56,61],500:[36,41,46,51,56,61,66,71],1000:[61,66,71,76,81,86,91,96]};
const LS={200:[34,'340/345',116],300:[44,'440/445',123],400:[56,'550/555',135],500:[67,'670/675',142],1000:[124,'1240/1245',0]};
/* каталог */
const P=[
{id:'lvb',g:'Лотки',n:'Лоток водоотводный ЛВБ',img:'Group%201597877650.png',pics:['4/cropped-images/1-61-165-567-400-1734419418.png','4/cropped-images/2-129-157-415-404-1734419450.png'],s:'B45 (М600), W10, F200, нагрузка A15–E600',
 d:['Бетонный лоток из тяжёлого бетона для сбора и отвода ливневых и сточных вод с дорог, тротуаров, парковок и площадок. Выпускается по ГОСТ 32955-2014.','Применяется с бетонной решёткой или крышкой. Исполнение ЛВБВ имеет вертикальный выпуск.'],tr:[['ЛВБ',0],['ЛВБВ',100]]},
{id:'lvbu',g:'Лотки',n:'Лоток усиленный ЛВБу с чугунной решёткой',img:'ann1.png',pics:['ann2.png'],s:'Нагрузка A15–F900',
 d:['Усиленная серия для участков с высокой нагрузкой: магистрали, АЗС, парковки, мосты, промышленные и складские площадки, аэропорты. ГОСТ 32955-2014.','Комплектуется чугунной решёткой. Класс нагрузки подбирают по проекту. ЛВБуВ имеет вертикальный выпуск.'],tr:[['ЛВБу',200],['ЛВБуВ',300]]},
{id:'reshetka',g:'Лотки',n:'Бетонная решётка РБ',c:'7/cropped-images/1-69-251-567-231-1734419909.png',pics:['7/cropped-images/1-69-250-566-230-1734419924.png','7/cropped-images/2-141-143-356-459-1734419945.png'],s:'Не корродирует, морозостойкая',
 d:['Решётки для дренажных систем улиц, парков, парковок и промышленных зон. Выдерживают транспортные нагрузки, не подвержены коррозии и требуют минимального обслуживания.']},
{id:'kryshka',g:'Лотки',n:'Бетонная крышка',c:'5/cropped-images/1-65-251-560-234-1734420041.png',pics:['5/cropped-images/1-67-254-558-228-1734420066.png','5/cropped-images/2-67-218-563-297-1734420109.png'],s:'Железобетон, A15–E600',
 d:['Крышки для водоотводных лотков: закрывают канал от мусора и открывают лёгкий доступ для очистки. Применяются на улицах, парковках, автотрассах, мостах, в аэропортах и жилых районах.']},
{id:'ts',g:'Трубы',n:'Труба безнапорная раструбная ТС',c:'6/cropped-images/1-45-174-570-374-1734419734.png',pics:['6/cropped-images/2-141-138-372-475-1734419798.png'],s:'Ø 300–3000 мм, ГОСТ 6482-2011',
 d:['Для самотечных систем: канализация, ливневое водоотведение, дренаж, насыпи и плотины, прокладка под автомобильными и железными дорогами.','Тяжёлый бетон B30 (М400) и выше, W8, F200. Раструбное соединение с резиновыми уплотнительными кольцами. Сейсмичность до 10 баллов.'],pipe:1},
{id:'rkt',g:'Трубы',n:'Труба раструбная РКТ',c:'6/cropped-images/1-45-174-570-374-1734419781.png',pics:[],s:'Ø 300–1800 мм, Серия 3.820-7',
 d:['Для водохозяйственного строительства: водоподача и водоотведение, мелиорация, гидротехнические сооружения, насыпи, автотрассы и железные дороги.','Кольца немецких фирм CORDES GmbH и Dichtungstechnik GmbH с гарантийной эксплуатацией от 80 до 100 лет. Сейсмичность до 9 баллов.'],rkt:1},
{id:'futer',g:'Трубы',n:'Труба с футеровкой (с гидроизоляцией)',img:'cropped-images/1-52-40-466-360-1753080435.png',pics:['@cropped-images/2-95-42-371-363-1753080462.png'],s:'Для агрессивных сред, срок службы от 100 лет',
 d:['Внутренняя полимерная футеровка защищает бетон от коррозии. Для хозяйственно-фекальных и химически активных стоков.','Срок службы от 100 лет при соблюдении условий эксплуатации, с возможностью продления за счёт восстановления гидроизоляции.'],coef:'241-702-1500'},
{id:'k2',g:'Камеры',n:'Смотровая камера К-2',img:'cropped-images/post-41-89-417-362-1734152886.png',pics:['1/cropped-images/1-28-196-630-360-1734418949.png','1/cropped-images/2-26-225-625-359-1734418972.png'],s:'Распределение стоков перед очистными',
 d:['Равномерно распределяет сточные воды, поступающие на очистные сооружения, с помощью перегородок и водосливов.','Корпус из армированного бетона. Размеры подбираются по пропускной способности системы и диаметрам труб.']},
{id:'k1',g:'Камеры',n:'Смотровая камера СК (К-1) с доборками',img:'cropped-images/post-42-88-419-365-1734152952.png',pics:['2/cropped-images/1-27-201-629-365-1734419287.png','2/cropped-images/2-16-184-625-373-1734419349.png'],s:'Для хозяйственно-бытовой канализации',
 d:['Модульная камера для контроля, обслуживания и соединения трубопроводов. По данным компании, повышает эффективность прокладки труб на 70%.','Состав: СКв (верхняя часть), СКн (нижняя часть с отверстиями под трубы), СКп (плита), СКд (доборка по высоте).','Бетон B25–B30, отверстия под трубы от 300 до 3000 мм или под заказ. По желанию внутри крепится полимерный анкерный лист. Срок эксплуатации более 80 лет.']}
];
const src=p=>p.img?M+p.img:C+p.c;
const card=p=>`<a class="card" href="#/p/${p.id}"><div class="ph"><img loading="lazy" src="${src(p)}" alt="${p.n}"></div><div class="t"><h3>${p.n}</h3><small>${p.s}</small></div></a>`;
const YT='https://www.youtube.com/watch?v=C3fHW545aPw';
const O=[['home/objects/1.jpg',2024,'Инженерные сети выставочного центра «Expo-2017»'],['objects/1-1.jpg',2024,'Ливнево-очистные сооружения «ОС 2-6»'],['home/objects/3.jpg',2024,'Канализация для очистки сточных вод озера Талдыколь'],['WhatsApp%20Image%202026-09-11%20at%2016.59.01.jpeg',2026,'Подводящий коллектор к КОС-2, Астана'],['WhatsApp%20Image%202026-09-11%20at%2016.58.09.jpeg',2026,'Пр. Тәуелсіздік, 38 (4-я очередь): трубы и смотровая камера, Астана'],['cropped-images/whatsapp-image-2026-11-04-at-173916-2-2-438-958-756-1794481754.jpeg',2026,'Индустриальная зона ИЗА 2, Алматы'],['cropped-images/%20%D1%80%D0%B8%D1%81%D1%83%D0%BD%D0%BE%D0%BA-0-0-0-0-1794481685.bmp',2026,'Очистные ливневой канализации района III-4, Астана'],['cropped-images/%20%D1%80%D0%B8%D1%81%D1%83%D0%BD%D0%BE%D0%BA-0-0-0-0-1794483455.bmp',2026,'Канализационный коллектор КОС-2, трубы с футеровкой, Астана']];
const objects=n=>`<div class="grid">${O.slice(n).map(o=>`<div class="card obj"><div class="ph"><img loading="lazy" src="${M+o[0]}" alt=""></div><div class="t"><h3>${o[2]}</h3><small>${o[1]} год</small></div></div>`).join('')}</div>`;
const N=[['05.11.2026','Представители «Қарағанды Су» посетили производственный комплекс','predstaviteli-araandy-su-posetili-proizvodstvennyj-kompleks-too-sapa-su','6ae/dcb/2cd/6aedcb2cdd43b687499915.png'],['03.09.2026','Новинка на международной выставке Aquatherm Almaty 2026','novinka-too-sapa-su-na-mezhdunarodnoj-vystavke-aquatherm-almaty-2026','6ae/dc9/28d/6aedc928d1bc9958674549.png'],['27.03.2025','2025 — Год рабочих профессий: «Сапа Су» поддерживает инициативу','2025-god-god-rabochih-professij-too-sapa-su-podderzhivaet-iniciativu','67e/679/048/67e6790489d5c584992930.jpg'],['26.12.2024','Итоги года: «Сапа Су» покоряет вершины','itogi-goda-too-sapa-su-pokoryaet-vershiny','676/d47/fad/676d47fade879739127524.jpeg'],['11.04.2023','Главное событие 2022 года. К этому мы шли 7 лет','glavnoe-sobytie-2022-goda-k-etomu-my-shli-7-let','675/819/af5/675819af57ecf129899357.jpeg'],['11.04.2023','Номинация «Лучший товар Казахстана 2022»','luchshij-tovar-kazahstana-2022','675/81b/19a/67581b19a096b657207343.jpeg'],['08.12.2021','Государственная премия «Іскер» за вклад в предпринимательство','too-sapa-su-byl-udostoen-gosudarstvennoj-premii-isker-za-vklad-v-otechestvennoe-predprinimatelstvo','675/81b/7e9/67581b7e9769a820796037.jpeg'],['18.08.2021','Рабочая поездка замакима Акмолинской области и акима Целиноградского района','rabochaya-poezdka-zamakima-akmolinskoj-oblasti-ramazanova-em-i-akima-celinogradskogo-rajona-ospanbekova-b','675/81b/d64/67581bd640cc5828972529.jpeg'],['21.06.2021','«Лидер отрасли 2020»','lider-otrasli-2020-podtverzhdenie-effektivnosti-too-sapa-su','675/81c/1c6/67581c1c6d0a1661696366.jpeg']];
const news=n=>`<div class="grid">${N.slice(0,n).map(x=>`<a class="card news" href="${S}/novosti/${x[2]}" target="_blank" rel="noopener"><div class="ph"><img loading="lazy" src="${S}/storage/app/uploads/public/${x[3]}" alt=""></div><div class="t"><small>${x[0]}</small><h3>${x[1]}</h3></div></a>`).join('')}</div>`;
const logos=a=>`<div class="logos">${a.map(f=>`<img loading="lazy" src="${M}home/partners/new/${f}.png" alt="">`).join('')}</div>`;
const strip=a=>`<div class="strip">${a.map(f=>`<a href="${M+f}" target="_blank" rel="noopener"><img loading="lazy" src="${M+f}" alt="Документ компании"></a>`).join('')}</div>`;
const sec=(h,c,w)=>`<section class="${w?'white':''}"><div class="w">${h?`<h2>${h}</h2>`:''}${c}</div></section>`;

const V={
'':()=>`<div class="white"><div class="w hero"><div>
<h1>Трубы и лотки, которые служат городу десятилетиями</h1>
<p>Железобетонные изделия для канализации, водоотведения и дорог. Производим в Казахстане с 2015 года на немецком оборудовании.</p>
<div class="row"><a class="btn" href="#/katalog">Открыть каталог</a><a class="btn alt" href="${YT}" target="_blank" rel="noopener">Видео о продукции</a></div></div>
<div class="gauge"><h3>Подберите трубу по диаметру</h3><svg id="sv" viewBox="0 0 420 300" role="img" aria-label="Сечение трубы в масштабе рядом с человеком"></svg>
<input type="range" id="rg" min="0" max="16" value="7" aria-label="Внутренний диаметр трубы">
<div class="spec" id="sp"></div><button class="btn" id="addPipe">Добавить в заявку</button></div></div></div>
${sec('Продукция',`<div class="grid">${P.map(card).join('')}</div>`)}
${sec('Почему «Сапа Су»',`<div class="facts"><div><h3>Немецкое производство</h3>Всё оборудование завода немецкое. Партнёры: LIEBHERR, Probst, Apilion, TOP WERK, CORDES, Dichtungstechnik (DS).</div><div><h3>Своя лаборатория</h3>Проверяем инертные материалы и физико-механические и химические свойства готовой продукции.</div><div><h3>Стандарты</h3>ISO 9001-2016, ГОСТ 6482-2011, ГОСТ 32955-2014.</div><div><h3>Для тендеров</h3>Ежегодно получаем сертификат казахстанского содержания на продукцию.</div></div>`,1)}
${sec('Объекты',objects(3)+'<p style="margin-top:20px"><a href="#/objects">Все реализованные объекты</a></p>')}
${sec('Партнёры',logos(['AFINITAS_100dpi_trans-1bfa5a1f','Apilion-75c3c141','ds-c4ee1ae8','liebher-97470cd9','logo_topwerk-group-51aeaf2f','otec-62f9e7e8','probst-ec0f9ca7']),1)}
${sec('Клиенты',logos(['expo-bf8b998d','lrt-3727b51a','nurai-c31377e2','logo-1-243de6ff','logo-1-1-c54b188b','logo-2-5e793584']))}
${sec('Благодарственные письма',strip(['atameken-724x1024.jpg','bi-724x1024.jpg','C34199B4-D068-4CE8-9942-DFF49F1C16C8-819x1024.jpeg','ASA.jpg','ASA2.jpg','ast.jpg','dipl-723x1024.jpg','diplom1-724x1024.jpg','diplom2-724x1024.jpg','expo.jpg','Karg.jpg','MINEK.jpg','sertificat-724x1024.jpg','su_arnasy-713x1024.jpg','taza1.jpg','taza2.jpg','algyshat-1024x724.jpg'].map(f=>'home/reviews/new/'+f)),1)}
${sec('Новости',news(3))}`,
'o-nas':()=>sec('О компании',`<div class="two"><div class="prose"><p>ТОО «Сапа Су» основано в 2014 году. В 2015 году заработал первый в Казахстане завод по производству железобетонных безнапорных раструбных труб, открытый по Государственной программе форсированного индустриально-инновационного развития.</p><p>Изделия изготавливаются из жёсткой бетонной смеси методом вибропрессования. Труба соответствует 5 классу нагрузки с глубиной залегания до 10 м.</p></div><img loading="lazy" src="${M}about/history.jpg" alt="Производство"></div>`,1)
+sec('История',`<div class="tl">${[[2014,'Основание компании.'],[2015,'Запуск первого завода с европейским оборудованием: трубы и колодцы.'],[2016,'Более 25 объектов инженерных сетей Астаны, включая объекты ЭКСПО-2017.'],[2017,'Модернизация линий по производству железобетонных труб.'],[2019,'Филиал в Шымкенте: производство, склад и офис.'],[2021,'Запуск производства труб с футеровкой.'],[2022,'Награда «Лучший товар Казахстана» в номинации производственного назначения.'],[2023,'Водоотводные лотки и микротоннельные трубы.'],[2024,'Грант Фонда науки на коммерциализацию разработки и первый экспорт труб в Узбекистан.']].map(x=>`<div><b>${x[0]}</b><p>${x[1]}</p></div>`).join('')}</div>`)
+sec('Руководство',`<div class="grid">${[['team/DSC00706.jpg','Мамбетжанов Бауыржан Асылханович','Директор, учредитель'],['aaa.jpg','Сахипова Зауре Темербековна','Исполнительный директор'],['cropped-images/DSC04081-3-63-597-837-1738651402.jpg','Айтказиева Асемгуль Асылхановна','Соучредитель'],['Gulzhan4754.jpg','Муканова Гульжан Самарбековна','Финансовый директор'],['team/DSC00633.jpg','Муралиев Таир Курбанжанович','Заместитель директора по коммерческим вопросам'],['team/DSC00627.jpg','Мадяров Сакен Бауржанович','Заместитель директора по производству'],['cropped-images/DSC00617-0-64-667-840-1738135900.jpg','Шарафеева Виктория Викторовна','Начальник отдела качества']].map(x=>`<div class="card"><div class="ph" style="aspect-ratio:4/5"><img loading="lazy" src="${M+x[0]}" alt="${x[1]}" style="object-fit:cover"></div><div class="t"><h3>${x[1]}</h3><small>${x[2]}</small></div></div>`).join('')}</div>`,1)
+sec('Принципы',`<div class="facts"><div><h3>Казахстанское содержание</h3>Сертификат даёт покупателям возможность участвовать в тендерах.</div><div><h3>Цены</h3>Качественная продукция в кратчайшие сроки по конкурентным ценам.</div><div><h3>Высокие стандарты</h3>Качество и безопасность по ISO 9001-2016.</div><div><h3>Результат</h3>Отвечаем за качество и своевременную поставку.</div></div>`),
katalog:()=>['Лотки','Трубы','Камеры'].map((g,i)=>sec(g,`<div class="grid">${P.filter(p=>p.g===g).map(card).join('')}</div>`,i%2)).join(''),
objects:()=>sec('Реализованные объекты',objects(0)),
proekt:()=>sec('Документация',`<div class="docs">${['Проектирование инженерных сетей (ГОСТ 6482-2011)','Технологическая карта (ТТК)','Проектирование автомобильных дорог (ГОСТ 24547-81)','Гидравлический расчёт безнапорной раструбной трубы','Серия 3.008.1-7/89, книга 1','Пособие по укладке и монтажу трубопроводов (к СНиП 3.05.04-85)','Серия 3.008.1-7/89, книга 2','Уплотнение грунта при обратной засыпке','Гидроизоляция железобетонных труб','Типовая технологическая карта'].map((t,i)=>`<a href="${M}docs/${i+1}.pdf" target="_blank" rel="noopener">${t} <small>PDF</small></a>`).join('')}</div>`,1)+sec('Рекомендательные письма',strip([1,2,3,4,5,6,7,8,9,10].map(i=>`charters/${i}.jpeg`))),
novosti:()=>sec('Новости',news(9)),
kontakty:()=>sec('Контакты',`<div class="grid">${[['Главный офис','г. Астана, пос. Косшы, квартал 016, участок 4340'],['Шымкент','Индустриальная зона «Оңтүстік», ул. Капал батыра, 30А'],['Отдел продаж','г. Астана, пр. Мангилик Ел, 55/20, AIFC, блок С4.1, каб. 345']].map(x=>`<div class="card"><div class="t"><h3>${x[0]}</h3><p>${x[1]}</p><p><a href="tel:+77010350957">+7 (701) 035-09-57</a></p><p><a href="https://yandex.kz/maps/?text=${encodeURIComponent(x[1])}" target="_blank" rel="noopener">Показать на карте</a></p></div></div>`).join('')}</div>`)+sec('Оставить заявку',`<form id="f" style="max-width:520px"><input type="text" name="n" placeholder="Имя" aria-label="Имя" required><input type="tel" name="t" placeholder="Телефон" aria-label="Телефон" required><textarea name="m" rows="4" placeholder="Что нужно и куда доставить" aria-label="Сообщение"></textarea><button class="btn">Отправить в WhatsApp</button></form>`,1)
};
let rows=[];
const tbl=(title,head,data)=>{return `<h3>${title}</h3><div class="tbl"><table><tr>${head.map(h=>`<th>${h}</th>`).join('')}<th></th></tr>${data.map(([name,...c])=>{rows.push(name);return `<tr><td>${name}</td>${c.map(v=>`<td>${v}</td>`).join('')}<td><button data-add="${rows.length-1}">В заявку</button></td></tr>`}).join('')}</table></div>`};
const lot=(n,off,sec_)=>tbl(n,['Марка','Код КазНИИСА','Сечение','Ширина верх/низ, мм','Высота, мм'],LT[sec_].map((h,i)=>[`${n} ${sec_/10}.${LS[sec_][0]}.${h}`,LS[sec_][2]?'244-603-0'+(LS[sec_][2]+off+i):'—',sec_,LS[sec_][1],h*10]));
let flt={lvb:200,ts:5};
function tables(p){
 rows=[];
 if(p.tr){const s=flt.lvb;return `<div class="chips">${Object.keys(LT).map(k=>`<button data-sec="${k}" aria-pressed="${k==s}">Сечение ${k}</button>`).join('')}</div>`+p.tr.map(([n,o])=>lot(n,o,s)).join('')}
 const H=['Марка','Код КазНИИСА','Внутр. Ø, мм','Внеш. Ø, мм','Стенка, мм','Объём, м³','Вес, т'],row=(m,c,i)=>[m,c,D[i],OUT[i],WALL[i],VOL[i],WT[i]];
 let h='';
 if(p.pipe){const g=flt.ts;h+=`<div class="chips">${[3,4,5].map(k=>`<button data-gr="${k}" aria-pressed="${k==g}">${k} группа несущей способности</button>`).join('')}</div>`+tbl(`ТС, ${g} группа. Длина 2500 мм, бетон М400`,H,D.map((d,i)=>row(`ТС ${d/10}.25-${g}`,tsCode(g,i),i)))}
 if(p.rkt)h+=tbl('РКТ. Длина 2500 мм, бетон М400',H,D.slice(0,10).map((d,i)=>row(`РКТ ${d/100} Н (У)-25`,'241-702-'+String(301+i).padStart(4,'0'),i)));
 const code=p.pipe?'241-702-1100':p.coef;
 if(code)h+=`<h3>Коэффициенты для глубины заложения более 10 м</h3><div class="tbl"><table><tr><th>Код подгруппы</th><th>12 м</th><th>14 м</th><th>16 м</th></tr><tr><td>${code}</td><td>1,07</td><td>1,14</td><td>1,21</td></tr></table></div><p class="prose">Коэффициент умножается на цену трубы 5 группы (СН РК 4.01-03-2011). Глубина считается от верха трубы. В спецификации указывайте глубину и коэффициент в наименовании и примечании.</p>`;
 return h}
function product(p){
 return sec('',`<p><a href="#/katalog">Каталог</a></p><div class="two"><div class="prose"><h2>${p.n}</h2>${p.d.map(x=>`<p>${x}</p>`).join('')}<button class="btn" data-item="${p.n}">Добавить в заявку</button></div><div><img src="${src(p)}" alt="${p.n}">${p.pics.map(x=>`<img loading="lazy" src="${x[0]=='@'?M+x.slice(1):x.startsWith('ann')?M+x:C+x}" alt="">`).join('')}</div></div>`,1)+((p.tr||p.pipe||p.rkt||p.coef)?sec('Типоразмеры',`<div id="tb">${tables(p)}</div>`):'')}
/* труба в масштабе */
function gauge(){const i=+$('#rg').value,k=250/3600,R=OUT[i]*k/2,r=D[i]*k/2,g=270,cx=270,man=1750*k;
 $('#sv').innerHTML=`<line x1="10" y1="${g}" x2="410" y2="${g}" stroke="#5a6b85"/><circle cx="${cx}" cy="${g-R}" r="${(R+r)/2}" fill="none" stroke="#c3c9d1" stroke-width="${R-r}"/><circle cx="${cx}" cy="${g-R}" r="${r}" fill="#0e7f9c" opacity=".25"/><g transform="translate(70,${g-man})" fill="#8fa0ba"><circle cx="0" cy="9" r="9"/><rect x="-11" y="20" width="22" height="48" rx="9"/><rect x="-10" y="60" width="8" height="${man-60}"/><rect x="2" y="60" width="8" height="${man-60}"/></g><text x="${cx}" y="292" fill="#aab8cc" font-size="13" text-anchor="middle">Ø ${D[i]} мм внутри</text><text x="70" y="292" fill="#aab8cc" font-size="13" text-anchor="middle">рост 1,75 м</text>`;
 $('#sp').innerHTML=`<div><b>ТС ${D[i]/10}</b><span>марка</span></div><div><b>${WALL[i]} мм</b><span>стенка</span></div><div><b>${WT[i]} т</b><span>вес, длина 2,5 м</span></div>`}
/* заявка */
let cart=[];try{cart=JSON.parse(localStorage.getItem('sapa')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('sapa',JSON.stringify(cart))}catch(e){}const b=$('#cartBtn');b.hidden=!cart.length;b.textContent=`Заявка: ${cart.length}`};
const add=n=>{if(!cart.some(c=>c.n===n))cart.push({n,q:1});save()};
function openCart(){$('#dlg').innerHTML=`<h3>Ваша заявка</h3>${cart.map((c,i)=>`<div class="li"><span>${esc(c.n)}</span><input type="number" min="1" value="${+c.q||1}" data-q="${i}" aria-label="Количество"> шт.<button data-del="${i}" aria-label="Убрать">×</button></div>`).join('')}<textarea id="addr" rows="2" placeholder="Адрес объекта" aria-label="Адрес объекта" style="margin-top:14px"></textarea><div class="row"><button class="btn" data-send>Отправить в WhatsApp</button><button class="btn alt" data-close>Закрыть</button></div>`;if(!$('#dlg').open)$('#dlg').showModal()}
const wa=t=>window.open('https://wa.me/77010350957?text='+encodeURIComponent(t),'_blank','noopener');
let cur;
function route(){const h=location.hash.replace('#/','');const p=h.startsWith('p/')&&P.find(x=>x.id===h.slice(2));cur=p;
 $('#app').innerHTML=p?product(p):(V[h]||V[''])();
 $('#nav').innerHTML=[['','Главная'],['o-nas','О компании'],['katalog','Каталог'],['objects','Объекты'],['proekt','Проектировщикам'],['novosti','Новости'],['kontakty','Контакты']].map(([k,n])=>`<a href="#/${k}" class="${(p?'katalog':h)===k?'on':''}">${n}</a>`).join('');
 if($('#rg')){$('#rg').oninput=gauge;gauge();$('#addPipe').onclick=()=>add(`Труба ТС ${D[$('#rg').value]/10}.25 (группа по проекту)`)}
 if($('#f'))$('#f').onsubmit=e=>{e.preventDefault();const f=e.target;wa(`Заявка с сайта\nИмя: ${f.n.value}\nТелефон: ${f.t.value}\n${f.m.value}`)};
 scrollTo(0,0)}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(t.id==='cartBtn')openCart();
 if(d.add){add(rows[+d.add]);t.textContent='Добавлено'}
 if(d.item){add(d.item);t.textContent='Добавлено'}
 if(d.sec){flt.lvb=+d.sec;$('#tb').innerHTML=tables(cur)}
 if(d.gr){flt.ts=+d.gr;$('#tb').innerHTML=tables(cur)}
 if(d.del){cart.splice(+d.del,1);save();cart.length?openCart():$('#dlg').close()}
 if('close' in d)$('#dlg').close();
 if('send' in d)wa('Здравствуйте! Прошу рассчитать:\n'+cart.map(c=>`• ${c.n}: ${c.q} шт.`).join('\n')+($('#addr').value?'\nОбъект: '+$('#addr').value:''))});
document.addEventListener('change',e=>{if(e.target.dataset.q){cart[+e.target.dataset.q].q=Math.max(1,+e.target.value||1);save()}});
addEventListener('hashchange',route);route();save();
