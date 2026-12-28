const S='https://sapa-su.kz',M=S+'/storage/app/media/',C=M+'catalogV2/',U=S+'/storage/app/uploads/public/';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('#logo').src=S+'/themes/demo/assets/images/header/logo.svg';

/* ---------- Типоразмеры ---------- */
const D=[300,400,500,600,800,1000,1200,1400,1600,1800,2000,2200,2400,2500,2600,2800,3000];
const OUT=[410,520,630,740,970,1210,1430,1660,1880,2120,2340,2640,2880,3000,3120,3360,3600];
const WALL=[55,60,65,70,85,105,115,130,140,160,170,220,240,250,260,280,300];
const VOL=['0,16','0,22','0,29','0,39','0,64','0,98','1,23','1,57','1,97','2,37','2,78','4,55','6,5','7,06','6,396','7,458','8,56'];
const WT=['0,47','0,66','0,84','1,12','1,8','2,8','3,5','4,5','5,2','6,44','7,8','10','12','12,9','15,35','17,9','20,55'];
const tsCode=(g,i)=>'241-702-'+String((g-3)*100+901+i+(i>1?1:0)).padStart(4,'0');
const pxCode=(g,i)=>'241-702-'+((g-3)*100+1300+(i<4?14+i:i-3));
const LT={200:[16,21,26,31,36,41,46],300:[26,31,36,41,46,51,56,61,66],400:[31,36,41,46,51,56,61],500:[36,41,46,51,56,61,66,71],1000:[61,66,71,76,81,86,91,96]};
const LS={200:[34,'340/345',116],300:[44,'440/445',123],400:[56,'550/555',135],500:[67,'670/675',142],1000:[124,'1240/1245',0]};
const trayRows=(n,off,s)=>s==1000&&n==='ЛВБВ'?[]:LT[s].map((h,i)=>[`${n} ${s/10}.${LS[s][0]}.${h}`,LS[s][2]?'244-603-0'+(LS[s][2]+off+i):'по запросу',s,LS[s][1],h*10]);
const pipeRow=(m,c,i)=>[m,c,D[i],OUT[i],WALL[i],VOL[i],WT[i]];
const pipeRows=(p,g)=>p.id==='rkt'?D.slice(0,10).map((d,i)=>pipeRow(`РКТ ${d/100} Н (У)-25`,'241-702-'+String(301+i).padStart(4,'0'),i))
 :D.map((d,i)=>p.id==='ts'?pipeRow(`ТС ${d/10}.25-${g}`,tsCode(g,i),i):pipeRow(`ТС ${d/10}.25-${g} Пх`,pxCode(g,i),i));

/* ---------- Каталог ---------- */
const FAM=[
{id:'trays',n:'Водоотводные лотки',d:'Собирают дождевую и талую воду с дорог, парковок и площадок. ГОСТ 32955-2014.'},
{id:'pipes',n:'Железобетонные трубы',d:'Безнапорные раструбные трубы для канализации, ливнёвки и дренажа. ГОСТ 6482-2011.'},
{id:'chambers',n:'Смотровые камеры',d:'Соединяют трубопроводы, распределяют потоки и дают доступ для обслуживания.'}];
const TRAYASK=['Маркировка или сечение и высота','Количество лотков','Класс нагрузки по проекту','Решётка или крышка','Нужен ли вертикальный выпуск','Адрес объекта'];
const PIPEASK=['Марка или внутренний диаметр','Группа несущей способности: 3, 4 или 5','Глубина заложения от верха трубы','Количество труб или длина линии','Нужна ли футеровка','Адрес объекта'];
const CHASK=['Диаметры подключаемых труб','Глубина заложения','Схема поворотов и подключений','Нужна ли полимерная облицовка','Количество камер','Адрес объекта'];
const P=[
{id:'lvb',g:'trays',n:'Лоток ЛВБ',f:'Бетонный водоотводный лоток ЛВБ серии SAPA',img:[M+'Group%201597877650.png',C+'4/cropped-images/1-61-165-567-400-1734419418.png',C+'4/cropped-images/2-129-157-415-404-1734419450.png'],s:'Сечение 200–1000 мм, нагрузка до E600',
 d:'Лоток из тяжёлого бетона собирает и отводит ливневые воды с дорожных покрытий, тротуаров и площадок. Он сделан без армирования, поэтому обходится экономичнее. Сверху закрывается бетонной решёткой или крышкой.',
 u:['Городские улицы, парковки, общественные пространства','Торговые центры и зоны логистики','Промышленные территории','Ландшафтное проектирование'],
 c:[['Бетон','B45 (М600)'],['Класс нагрузки','от A15 до E600'],['Водонепроницаемость','W10'],['Морозостойкость','F200'],['Сечение','200, 300, 400, 500, 1000 мм'],['Верхний элемент','бетонная решётка или крышка'],['Стандарт','ГОСТ 32955-2014']],tr:[['ЛВБ',0,'Лотки ЛВБ'],['ЛВБВ',100,'Лотки ЛВБВ с вертикальным выпуском']]},
{id:'lvbu',g:'trays',n:'Усиленный лоток ЛВБу',f:'Бетонный водоотводный лоток ЛВБу с чугунной решёткой',img:[M+'ann1.png',M+'ann2.png'],s:'С чугунной решёткой, нагрузка до F900',
 d:'Усиленная серия для мест, где ездит тяжёлая техника или постоянно идёт поток машин. Чугунная решётка принимает нагрузку, лоток отводит воду и сохраняет покрытие.',
 u:['Магистрали, мосты, автозаправки и парковки','Производственные и складские территории','Остановки транспорта и центры городов','Торговые центры и аэропорты'],
 c:[['Класс нагрузки','от A15 до F900'],['Верхний элемент','чугунная решётка'],['Сечение','200, 300, 400, 500, 1000 мм'],['Стойкость','к химическим веществам и перепадам температур'],['Стандарт','ГОСТ 32955-2014']],tr:[['ЛВБу',200,'Лотки ЛВБу'],['ЛВБуВ',300,'Лотки ЛВБуВ с вертикальным выпуском']]},
{id:'reshetka',g:'trays',n:'Бетонная решётка РБ',f:'Бетонная решётка РБ',img:[C+'7/cropped-images/1-69-251-567-231-1734419909.png',C+'7/cropped-images/1-69-250-566-230-1734419924.png',C+'7/cropped-images/2-141-143-356-459-1734419945.png'],s:'Для лотков ЛВБ, не корродирует',
 d:'Решётка закрывает лоток и пропускает воду. Бетон не ржавеет, поэтому решётка почти не требует обслуживания и подходит для холодного климата.',
 u:['Улицы, парки и скверы','Парковки и открытые площадки','Промышленные зоны с движением транспорта'],
 c:[['Материал','бетон'],['Коррозия','не подвержена'],['Климат','подходит для регионов с низкими температурами'],['Нагрузка','механическая, включая транспортную']]},
{id:'kryshka',g:'trays',n:'Бетонная крышка',f:'Бетонная крышка для водоотводных лотков',img:[C+'5/cropped-images/1-65-251-560-234-1734420041.png',C+'5/cropped-images/1-67-254-558-228-1734420066.png',C+'5/cropped-images/2-67-218-563-297-1734420109.png'],s:'Для лотков ЛВБ, нагрузка до E600',
 d:'Крышка не пускает мусор в лоток и снимается, когда канал нужно осмотреть или очистить.',
 u:['Парковки, улицы, площади и тротуары','Автотрассы, мосты, аэропорты и железнодорожные станции','Жилые районы'],
 c:[['Материал','железобетон'],['Класс нагрузки','от A15 до E600'],['Коррозия','не подвержена'],['Стойкость','к влаге, перепадам температуры и химическим воздействиям']]},
{id:'ts',g:'pipes',n:'Труба ТС',f:'Безнапорная раструбная труба ТС',img:[C+'6/cropped-images/1-45-174-570-374-1734419734.png',C+'6/cropped-images/2-141-138-372-475-1734419798.png'],s:'Диаметр 300–3000 мм, 3–5 группа',
 d:'Труба для самотечных систем: вода идёт по естественному уклону. Стыки уплотняют резиновые кольца, а стенки мало зарастают осадком, поэтому скорость потока держится долго.',
 u:['Хозяйственно-бытовая и ливневая канализация','Дренажные и водоотводящие системы','Насыпи и плотины','Под автомобильными и железными дорогами'],
 c:[['Бетон','B30 (М400) и выше'],['Водонепроницаемость','W8'],['Морозостойкость','F200'],['Внутренний диаметр','300–3000 мм'],['Рабочая длина','2500 мм'],['Несущая способность','3, 4 и 5 группа, 5 группа до 10 м глубины'],['Сейсмичность','до 10 баллов'],['Соединение','раструб с резиновыми кольцами'],['Стандарт','ГОСТ 6482-2011']],gr:1,co:'241-702-1100'},
{id:'futer',g:'pipes',n:'Труба с футеровкой ТС Пх',f:'Железобетонная труба с футеровкой ТС Пх',img:[M+'cropped-images/1-52-40-466-360-1753080435.png',M+'cropped-images/2-95-42-371-363-1753080462.png'],s:'Для агрессивных стоков, диаметр 300–3000 мм',
 d:'Полимерный слой внутри защищает бетон от агрессивных стоков. Такие трубы ставят там, где обычный бетон разрушается: в хозяйственно-бытовой канализации и на линиях с химически активными жидкостями.',
 u:['Хозяйственно-фекальные сточные воды','Химически активные жидкости и нефтепродукты','Участки с высоким уровнем грунтовых вод'],
 c:[['Материал','железобетон с внутренней полимерной футеровкой'],['Срок службы','от 100 лет при соблюдении условий эксплуатации'],['Внутренний диаметр','300–3000 мм'],['Рабочая длина','2500 мм'],['Несущая способность','3, 4 и 5 группа'],['Восстановление','срок службы продлевается ремонтом гидроизоляции'],['Стандарт','ГОСТ 6482-2011']],gr:1,co:'241-702-1500'},
{id:'rkt',g:'pipes',n:'Труба РКТ',f:'Безнапорная раструбная труба РКТ',img:[C+'6/cropped-images/1-45-174-570-374-1734419781.png',C+'6/cropped-images/2-141-138-372-475-1734419798.png'],s:'Для водного хозяйства, диаметр 300–1800 мм',
 d:'Труба для водохозяйственного строительства. Комплектуется уплотнительными кольцами немецких фирм CORDES и Dichtungstechnik (DS), на которые производители дают гарантийную эксплуатацию от 80 до 100 лет.',
 u:['Мелиорация и водоподача','Канализация, ливневые и санитарные стоки','Гидротехнические сооружения','Насыпи, плотины, автотрассы и железные дороги'],
 c:[['Бетон','М400'],['Внутренний диаметр','300–1800 мм'],['Рабочая длина','2500 мм'],['Сейсмичность','до 9 баллов'],['Кольца','CORDES GmbH, Dichtungstechnik GmbH (DS)'],['Стандарт','ГОСТ 13015-2012, серия 3.820-7']],sz:1},
{id:'k1',g:'chambers',n:'Камера К-1 с доборками',f:'Смотровая камера СК (К-1) с доборками',img:[M+'cropped-images/post-42-88-419-365-1734152952.png',C+'2/cropped-images/1-27-201-629-365-1734419287.png',C+'2/cropped-images/2-16-184-625-373-1734419349.png'],s:'Для хозяйственно-бытовой канализации',
 d:'Модульная камера для осмотра, обслуживания и соединения трубопроводов. Собирается из готовых частей. По исследованиям компании, это повышает эффективность прокладки труб на 70%.',
 u:['Хозяйственно-бытовая канализация с высокой нагрузкой и агрессивной средой','Соединение труб разного диаметра','Повороты и распределение потоков'],
 c:[['Бетон','B25–B30'],['Отверстия под трубы','от 300 до 3000 мм или под заказ'],['Срок эксплуатации','более 80 лет при правильной установке'],['Облицовка','полимерный анкерный лист, по желанию']],
 parts:[['СКв','Верхняя часть. Закрывает камеру от осадков и загрязнений.'],['СКд','Доборка. Подгоняет высоту под глубину трубопровода.'],['СКп','Плита. Добавляет жёсткость и распределяет нагрузку.'],['СКн','Нижняя часть. Основание с отверстиями для труб.']]},
{id:'k2',g:'chambers',n:'Камера К-2',f:'Смотровая камера К-2',img:[M+'cropped-images/post-41-89-417-362-1734152886.png',C+'1/cropped-images/1-28-196-630-360-1734418949.png',C+'1/cropped-images/2-26-225-625-359-1734418972.png'],s:'Распределяет стоки перед очистными',
 d:'Камера делит поток с помощью перегородок и водосливов и равномерно подаёт сточные воды на очистные сооружения. Это предотвращает заторы и перенаполнение.',
 u:['Проточные очистные сооружения','Ливневая канализация','Гидротехнические сооружения','Системы с переменной нагрузкой'],
 c:[['Корпус','армированный бетон высокой прочности'],['Внутри','перегородки и водосливные отверстия'],['Размеры','по пропускной способности и диаметрам труб'],['Стоки','бытовые и производственные']]}];
const by=id=>P.find(p=>p.id===id);
const askOf=p=>p.g==='trays'?TRAYASK:p.g==='pipes'?PIPEASK:CHASK;
const MARKS=[];
P.forEach(p=>{if(p.tr)p.tr.forEach(([n,o])=>Object.keys(LT).forEach(s=>trayRows(n,o,s).forEach(r=>MARKS.push([r[0],r[1],p.id]))));
 if(p.gr)[3,4,5].forEach(g=>pipeRows(p,g).forEach(r=>MARKS.push([r[0],r[1],p.id])));
 if(p.sz)pipeRows(p).forEach(r=>MARKS.push([r[0],r[1],p.id]))});

/* ---------- Остальные данные ---------- */
const O=[['objects/1-1.jpg',2024,'Ливнево-очистные сооружения «ОС 2-6»','big'],['WhatsApp%20Image%202026-09-11%20at%2016.59.01.jpeg',2026,'Подводящий коллектор к КОС-2, Астана','wide'],['WhatsApp%20Image%202026-09-11%20at%2016.58.09.jpeg',2026,'Пр. Тәуелсіздік, 38, 4-я очередь, Астана',''],['cropped-images/whatsapp-image-2026-11-04-at-173916-2-2-438-958-756-1794481754.jpeg',2026,'Индустриальная зона ИЗА 2, Алматы',''],['home/objects/1.jpg',2024,'Инженерные сети выставочного центра «Expo-2017»',''],['home/objects/3.jpg',2024,'Канализация для очистки сточных вод озера Талдыколь',''],['cropped-images/%20%D1%80%D0%B8%D1%81%D1%83%D0%BD%D0%BE%D0%BA-0-0-0-0-1794483455.bmp',2026,'Коллектор КОС-2, трубы с футеровкой, Астана',''],['cropped-images/%20%D1%80%D0%B8%D1%81%D1%83%D0%BD%D0%BE%D0%BA-0-0-0-0-1794481685.bmp',2026,'Очистные ливневой канализации района III-4, Астана','']];
const N=[
['5 ноября 2026','Представители «Қарағанды Су» посетили производственный комплекс',['6ae/dcb/2cd/6aedcb2cdd43b687499915.png','6ae/dcb/2e5/6aedcb2e590ed365081902.png','6ae/dcb/2b6/6aedcb2b63d3e169278641.png','6ae/dcb/2fb/6aedcb2fb1a7b582749234.jpg'],['Завод посетили представители «Қарағанды Су», городского предприятия водоснабжения и водоотведения Караганды. Гости познакомились с компанией, ассортиментом и производством.','Особое внимание уделили железобетонным трубам с полиэтиленовой футеровкой: на экскурсии показали оборудование и саму технологию.','После завода гости выехали на строящийся объект хозяйственно-бытовой канализации и увидели, как продукция применяется на практике.']],
['3 сентября 2026','Новинка «Сапа Су» на выставке Aquatherm Almaty 2026',['6ae/dc9/28d/6aedc928d1bc9958674549.png','6ae/dc9/25e/6aedc925e02d5267201075.png','6ae/dc9/2cf/6aedc92cf3a3f806903975.png','6ae/dc9/317/6aedc9317eaee707025216.png','6ae/dc9/357/6aedc9357e800056236795.png'],['Со 2 по 4 сентября 2026 года в Алматы прошла 18-я международная выставка Aquatherm Almaty. «Сапа Су» участвовала вместе с азербайджанской компанией «Азертехнолайн».','Компания представила новинку: колодезную систему с полиэтиленовой футеровкой, а также железобетонные изделия для инженерных сетей, канализации и водоотведения.']],
['27 марта 2025','«Сапа Су» поддерживает Год рабочих профессий',['67e/679/048/67e6790489d5c584992930.jpg','67e/679/049/67e6790497152278822902.jpg','67e/679/04b/67e67904b91c7866309227.jpg'],['2025 год в Казахстане объявлен Годом рабочих профессий. Компания поддерживает инициативу.','«Сапа Су» планирует обучающие мероприятия и мастер-классы для молодых специалистов, вкладывает в повышение квалификации сотрудников, помогает профессиональным учебным заведениям и развивает наставничество.']],
['26 декабря 2024','Итоги 2024 года',['676/d47/fad/676d47fade879739127524.jpeg','676/d47/fae/676d47fae09d7582857334.jpeg','676/d47/fb4/676d47fb4f2be422767947.jpeg','676/d47/fb5/676d47fb5eca5181519768.jpeg','676/d47/fba/676d47fbab06f038487116.jpeg'],['Компания впервые отправила продукцию на экспорт: в Ташкент, Узбекистан.','«Сапа Су» выиграла грант Комитета науки на коммерциализацию результатов научно-технической деятельности. Средства идут на развитие технологий, качество и расширение номенклатуры.','В этом же году прошла масштабная модернизация оборудования. Директор компании поднялся на Килиманджаро, а команда отдохнула на Мальдивах.']],
['11 апреля 2023','Победа в конкурсе «Лучший товар Казахстана»',['675/819/af5/675819af57ecf129899357.jpeg'],['7 декабря 2022 года на церемонии с участием президента К. К. Токаева «Сапа Су» победила в номинации «Лучший товар Казахстана производственного назначения». К этой награде компания шла семь лет.']],
['11 апреля 2023','Победа на региональной выставке Акмолинской области',['675/81b/19a/67581b19a096b657207343.jpeg'],['15 июля 2022 года на региональной выставке «Лучший товар Казахстана 2022» компания победила в номинации «Лучший товар производственного назначения». Организатор: «Атамекен».']],
['8 декабря 2021','Государственная премия «Іскер»',['675/81b/7e9/67581b7e9769a820796037.jpeg','675/81b/868/67581b8683c95377687076.jpeg'],['На 15-й церемонии президентской премии «Алтын Сапа» компания получила государственную премию «Іскер» за вклад в отечественное предпринимательство.']],
['18 августа 2021','Рабочая поездка акимата на завод',['675/81b/d64/67581bd640cc5828972529.jpeg'],['Заместитель акима Акмолинской области Е. М. Рамазанов и аким Целиноградского района Б. А. Оспанбеков посетили «Сапа Су» и ознакомились с производством и его модернизацией.']],
['21 июня 2021','«Лидер отрасли 2020»',['675/81c/1c6/67581c1c6d0a1661696366.jpeg'],['Компания получила бизнес-награду «Лидер отрасли 2020» по рейтингу хозяйствующих субъектов Казахстана. «Сапа Су» заняла первое место среди предприятий Акмолинской области по вкладу в государственный бюджет.']]];
const LET=['atameken-724x1024.jpg','bi-724x1024.jpg','C34199B4-D068-4CE8-9942-DFF49F1C16C8-819x1024.jpeg','ASA.jpg','ASA2.jpg','ast.jpg','expo.jpg','Karg.jpg','MINEK.jpg','su_arnasy-713x1024.jpg','taza1.jpg','taza2.jpg','algyshat-1024x724.jpg'].map(f=>'home/reviews/new/'+f);
const AW=['home/charter.png','charters/charter2.png',...['dipl-723x1024.jpg','diplom1-724x1024.jpg','diplom2-724x1024.jpg','sertificat-724x1024.jpg'].map(f=>'home/reviews/new/'+f)];
const DOCS=['Проектирование инженерных сетей, ГОСТ 6482-2011','Технологическая карта (ТТК)','Проектирование автомобильных дорог, ГОСТ 24547-81','Гидравлический расчёт безнапорной раструбной трубы','Серия 3.008.1-7/89, книга 1','Укладка и монтаж трубопроводов, пособие к СНиП 3.05.04-85','Серия 3.008.1-7/89, книга 2','Уплотнение грунта при обратной засыпке','Гидроизоляция железобетонных труб','Типовая технологическая карта'];
const YT='https://www.youtube.com/watch?v=C3fHW545aPw';

/* ---------- Блоки ---------- */
const im=(s,a='')=>`<img loading="lazy" src="${s}" alt="${esc(a)}">`;
const good=p=>`<a class="good" href="katalog.html#/p/${p.id}"><div class="ph">${im(p.img[0],p.f)}</div><h3>${p.n}</h3><small>${p.s}</small></a>`;
const fam=f=>`<div class="fam" id="${f.id}"><div><h3>${f.n}</h3><p>${f.d}</p></div><div class="goods">${P.filter(p=>p.g===f.id).map(good).join('')}</div></div>`;
const cat=f=>{const a=P.filter(p=>p.g===f.id),first=a.find(p=>p.id==='ts')||a[0];return`<a class="cat" href="katalog.html#/katalog/${f.id}"><div class="ph">${im(first.img[0],first.f)}</div><div class="tx"><h3>${f.n}</h3><p>${f.d}</p><span>${a.map(p=>p.n).join(', ')}</span></div></a>`};
const sec=(h,c,o={})=>`<section class="sec ${o.c||''}"><div class="w">${h?`<div class="head"><div><h2>${h}</h2>${o.p?`<p>${o.p}</p>`:''}</div>${o.a||''}</div>`:''}${c}</div></section>`;
const BG={'Каталог':'control/33.png','О компании':'about/history/6.png','Проектировщикам':'about/history/5.png','Контакты':'control/22.png','Объекты':'objects/1-1.jpg'};
const page=(h,p,x='')=>`<section class="page"${BG[h]?` style="--bg-img:url('${M+BG[h]}')"`:''}><div class="w"><h1>${h}</h1>${p?`<p>${p}</p>`:''}${x}</div></section>`;
const obj=o=>`<div class="ob ${o[3]}">${im(M+o[0],o[2])}<div><small>${o[1]} год</small>${o[2]}</div></div>`;
const strip=(a,t)=>`<div class="strip" tabindex="0" aria-label="${t}">${a.map(f=>`<button data-zoom="${M+f}" aria-label="Увеличить: ${t}">${im(M+f)}</button>`).join('')}</div>`;
const logos=a=>`<div class="logos">${a.map(([f,n])=>im(M+(f.endsWith('.svg')?f:'home/partners/new/'+f+'.png'),n)).join('')}</div>`;
const nw=(x,i)=>`<a class="nw" href="o-nas.html#/n/${i}"><div class="ph">${im(U+x[2][0])}</div><time>${x[0]}</time><h3>${x[1]}</h3></a>`;
const ul=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const ask=(p)=>`<section class="sec ask" id="ask"><div class="w"><div><h2>Что указать, чтобы получить расчёт</h2><p style="margin-top:12px;max-width:52ch">Если маркировки ещё нет, пришлите спецификацию, ведомость объёмов или план участка. Подберём изделия по ним.</p><div class="lists">${p?`<div><h3>${p.n}</h3>${ul(askOf(p))}</div>`:`<div><h3>Для лотков</h3>${ul(TRAYASK)}</div><div><h3>Для труб</h3>${ul(PIPEASK)}</div>`}</div></div>
<form class="form f" id="f"><h3>Заявка на расчёт</h3><label>Имя<input type="text" name="n" autocomplete="name" required></label><label>Телефон<input type="tel" name="t" autocomplete="tel" required></label><label>Что нужно и куда доставить<textarea name="m" rows="4">${p?esc(p.f)+'\n':''}</textarea></label><button class="btn">Отправить в WhatsApp</button><small>Откроется WhatsApp с готовым текстом для отдела продаж.</small></form></div></section>`;

/* ---------- Страницы ---------- */
const V={
'':()=>`<section class="hero"><img src="${M}control/22.png" alt="Склад готовых труб на заводе «Сапа Су»" fetchpriority="high"><div class="w"><div class="lead"><h1>Трубы и лотки, которые служат городу десятилетиями</h1><p>Производим железобетонные изделия для канализации, водоотведения и дорог. Завод работает в Казахстане с 2015 года.</p><div class="row"><a class="btn" href="katalog.html">Открыть каталог</a><a class="btn alt" href="${YT}" target="_blank" rel="noopener">Смотреть видео</a></div></div><dl class="stats"><div><dt>2015</dt><dd>год запуска завода</dd></div><div><dt>25+</dt><dd>объектов в Астане уже к 2016 году</dd></div><div><dt>3000 мм</dt><dd>наибольший диаметр трубы</dd></div></dl></div></section>
${sec('Продукция',`<div class="cats">${FAM.map(cat).join('')}</div>`,{p:'Размеры, вес и коды КазНИИСА по каждому изделию.',a:'<a class="btn alt" href="katalog.html">Весь каталог</a>'})}
<section class="plant"><div class="w"><div><h2>Первый в Казахстане завод безнапорных раструбных труб</h2><dl><div><dt>Немецкое оборудование</dt><dd>Вибропрессование жёсткой бетонной смеси. Партнёры: LIEBHERR, Probst, Apilion, TOP WERK.</dd></div><div><dt>Своя лаборатория</dt><dd>Отбираем пробы сырья и проверяем готовые изделия на соответствие стандартам.</dd></div><div><dt>ISO 9001-2016</dt><dd>Производство построено и работает по международному стандарту.</dd></div><div><dt>Казахстанское содержание</dt><dd>Сертификат получаем каждый год. С ним покупатели участвуют в тендерах.</dd></div></dl><p style="margin-top:22px"><a href="o-nas.html">О компании и руководстве</a></p></div><div class="mosaic">${im(M+'control/22.png','Склад готовых труб на заводе')}${im(M+'about/history/2.png','Сотрудник завода')}${im(M+'about/history/4.png','Бетонный узел')}${im(M+'about/history/5.png','Рабочее место оператора')}</div></div></section>
${sec('Объекты',`<div class="objs">${O.slice(0,4).map(obj).join('')}</div>`,{p:'Трубы «Сапа Су» лежат под стратегически важными объектами страны.',a:'<a href="o-nas.html#/objects">Все объекты</a>'})}
${ask()}
${sec('Награды',strip(AW,'награды и сертификаты'),{p:'«Лучший товар Казахстана», государственная премия «Іскер», «Лидер отрасли 2020».'})}
${sec('Нам пишут клиенты',strip(LET,'благодарственные письма'),{c:'stone'})}
${sec('',`<div class="pair"><div><h3>Партнёры</h3>${logos([['liebher-97470cd9','Liebherr'],['probst-ec0f9ca7','Probst'],['logo_topwerk-group-51aeaf2f','Top Werk Group'],['ds-c4ee1ae8','DS Dichtungstechnik'],['Apilion-75c3c141','Apilion'],['AFINITAS_100dpi_trans-1bfa5a1f','Afinitas'],['otec-62f9e7e8','Партнёр компании'],['logo_blue.svg','Azertexnolayn']])}</div><div><h3>Клиенты</h3>${logos(['expo-bf8b998d','lrt-3727b51a','nurai-c31377e2','logo-1-243de6ff','logo-1-1-c54b188b','logo-2-5e793584'].map(f=>[f,'Логотип клиента']))}</div></div>`)}
${sec('Новости',`<div class="news">${N.slice(0,3).map(nw).join('')}</div>`,{c:'stone',a:'<a href="o-nas.html#/novosti">Все новости</a>'})}`,
katalog:()=>page('Каталог','Лотки, трубы и камеры с размерами, весом и кодами КазНИИСА.',`<div class="find"><label for="q">Найти по марке или коду</label><input id="q" type="search" placeholder="Например, ТС 100 или 244-603-0116" autocomplete="off"><div id="hits"></div></div>`)+sec('',FAM.map(fam).join(''))
+sec('ЛВБ или ЛВБу',`<div class="tbl"><table><thead><tr><th></th><th>ЛВБ</th><th>ЛВБу</th></tr></thead><tbody><tr><td>Класс нагрузки</td><td>A15–E600</td><td>A15–F900</td></tr><tr><td>Верхний элемент</td><td>Бетонная решётка или крышка</td><td>Чугунная решётка</td></tr><tr><td>Сечение, мм</td><td>200–1000</td><td>200–1000</td></tr><tr><td>С вертикальным выпуском</td><td>ЛВБВ</td><td>ЛВБуВ</td></tr></tbody></table></div>`,{c:'stone',p:'Класс нагрузки задаёт проект. Максимум серии не означает, что его выдержит любая комплектация: проверяйте конкретную марку и решётку.'})+ask(),
objects:()=>page('Объекты','Инженерные сети, коллекторы и очистные сооружения, где работает наша продукция.')+sec('',`<div class="objs">${O.map(obj).join('')}</div>`)+ask(),
'o-nas':()=>page('О компании','«Сапа Су» основана в 2014 году. В 2015-м заработал первый в Казахстане завод железобетонных безнапорных раструбных труб, открытый по Государственной программе форсированного индустриально-инновационного развития.')
+sec('История',`<ol class="tl">${[[2014,'Основание компании. Цель: качественная продукция для инженерных сетей и новые рабочие места.','history.jpg'],[2015,'Запуск завода с европейским оборудованием. Начали сами выпускать трубы и колодцы.','history/2.png'],[2016,'Более 25 объектов инженерных сетей Астаны, включая объекты ЭКСПО-2017.','history/3.png'],[2017,'Модернизация линий: трубы стали точнее по размерам и прочнее.','history/4.png'],[2019,'Филиал в Шымкенте: производство, склад и офис для юга страны.','history/6.png'],[2021,'Производство труб с футеровкой для агрессивных сред.','history/5.png'],[2022,'Награда «Лучший товар Казахстана» в номинации производственного назначения.'],[2023,'Начали выпускать водоотводные лотки и микротоннельные трубы.'],[2024,'Грант на коммерциализацию научной разработки и первый экспорт труб в Узбекистан.']].map(x=>`<li>${x[2]?im(M+'about/'+x[2]):''}<b>${x[0]}</b>${x[1]}</li>`).join('')}</ol>`)
+sec('Контроль качества',`<div class="prod"><div class="text"><p>На заводе работает своя испытательная лаборатория. Специалисты отбирают пробы инертных материалов, проверяют готовую продукцию на соответствие стандартам и контролируют её физико-механические и физико-химические свойства.</p><p>Изделия делают из жёсткой бетонной смеси методом вибропрессования на немецком оборудовании.</p><p>Компания отвечает за качество и своевременную поставку.</p></div><div class="mosaic">${im(M+'control/22.png','Склад готовых труб')}${im(M+'control/1.png','Лаборатория')}${im(M+'control/33.png','Погрузка труб краном')}${im(M+'about/history/6.png','Трубы и лотки на складе')}</div></div>`,{c:'stone'})
+sec('Руководство',`<div class="team">${[['team/DSC00706.jpg','Мамбетжанов Бауыржан Асылханович','Директор и учредитель. Инженер-строитель'],['aaa.jpg','Сахипова Зауре Темербековна','Исполнительный директор. Инженер-строитель'],['cropped-images/DSC04081-3-63-597-837-1738651402.jpg','Айтказиева Асемгуль Асылхановна','Соучредитель. Бухгалтерский учёт и аудит'],['Gulzhan4754.jpg','Муканова Гульжан Самарбековна','Финансовый директор. Бухгалтерский учёт и аудит'],['team/DSC00633.jpg','Муралиев Таир Курбанжанович','Заместитель директора по коммерческим вопросам. Юрист'],['team/DSC00627.jpg','Мадяров Сакен Бауржанович','Заместитель директора по производству. Горный инженер-электромеханик'],['cropped-images/DSC00617-0-64-667-840-1738135900.jpg','Шарафеева Виктория Викторовна','Начальник отдела качества. Учёт и аудит']].map(x=>`<div>${im(M+x[0],x[1])}<h3>${x[1]}</h3><p>${x[2]}</p></div>`).join('')}</div>`)
+sec('Награды',strip(AW,'награды и сертификаты'),{c:'stone'}),
proekt:()=>page('Проектировщикам','Нормативы, расчёты и технологические карты для проектов с железобетонными трубами.')
+sec('Документы',`<div class="docs">${DOCS.map((t,i)=>`<a href="${M}docs/${i+1}.pdf" target="_blank" rel="noopener">${t}<span>PDF</span></a>`).join('')}</div>`)
+sec('Труба глубже 10 метров',`<div class="prod"><div class="text"><p>Цену трубы 5 группы умножают на поправочный коэффициент. Правило действует для труб ТС (код 241-702-1100) и ТС Пх с футеровкой (код 241-702-1500), основание: СН РК 4.01-03-2011.</p><p>Глубину считают от верха трубы.</p><p>В спецификации укажите глубину и коэффициент в наименовании, а затем повторите в примечании. Например: «Труба ТС 5 группы, Ø600 мм (глубина залегания 12 м, учесть корректирующий коэффициент 1,07)».</p></div><div class="calc f"><label>Цена трубы 5 группы, ₸<input id="pr" inputmode="numeric" value="10000"></label><label>Глубина заложения<select id="dp"><option value="1.07">12 м, коэффициент 1,07</option><option value="1.14">14 м, коэффициент 1,14</option><option value="1.21">16 м, коэффициент 1,21</option></select></label><div>Цена с коэффициентом<output id="res" for="pr dp"></output></div></div></div>`,{c:'stone'})
+sec('Рекомендательные письма',strip([1,2,3,4,5,6,7,8,9,10].map(i=>`charters/${i}.jpeg`),'рекомендательные письма'))+ask(),
novosti:()=>page('Новости')+sec('',`<div class="news">${N.map(nw).join('')}</div>`),
kontakty:()=>page('Контакты','Один номер для всех офисов: <a href="tel:+77010350957">+7 (701) 035-09-57</a>. Почта: <a href="mailto:sapa-su@mail.ru">sapa-su@mail.ru</a>.')
+sec('',`<div class="cont">${[['Отдел продаж','Астана, пр. Мангилик Ел, 55/20, AIFC Property Offices, блок С4.1, кабинет 345','Астана, проспект Мангилик Ел, 55/20'],['Главный офис','Астана, пос. Косшы, квартал 016, участок 4340','Косшы, квартал 016'],['Шымкент','Индустриальная зона Онтустик, ул. Капал батыра, 30А','Шымкент, индустриальная зона Онтустик']].map(x=>`<div><h2>${x[0]}</h2><p>${x[1]}</p><p><a href="https://yandex.kz/maps/?text=${encodeURIComponent(x[2])}" target="_blank" rel="noopener">Открыть на карте</a></p>${x[0]==='Главный офис'?'<p><a href="https://2gis.kz/kosshy/firm/70000001024301936" target="_blank" rel="noopener">Открыть в 2ГИС</a></p><p><a href="https://maps.app.goo.gl/riULS2KTUg91fmBaA" target="_blank" rel="noopener">Открыть в Google Картах</a></p>':''}</div>`).join('')}</div><iframe class="map" style="margin-top:40px" loading="lazy" title="Отдел продаж на карте" src="https://yandex.kz/map-widget/v1/?text=${encodeURIComponent('Астана, проспект Мангилик Ел, 55/20')}&z=15"></iframe>`)+ask()
};
let rows=[],cur,flt={s:200,g:5};
const tbl=(t,head,data)=>data.length?`<h3>${t}</h3><div class="tbl"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}<th></th></tr></thead><tbody>${data.map(([n,...c])=>{rows.push(n);return`<tr><td>${n}</td>${c.map(v=>`<td>${v}</td>`).join('')}<td><button data-add="${rows.length-1}">В заявку</button></td></tr>`}).join('')}</tbody></table></div>`:'';
function tables(p){rows=[];
 if(p.tr)return`<div class="chips">${Object.keys(LT).map(k=>`<button data-sec="${k}" aria-pressed="${k==flt.s}">Сечение ${k} мм</button>`).join('')}</div>`+p.tr.map(([n,o,t])=>tbl(t,['Марка','Код КазНИИСА','Сечение, мм','Ширина верх/низ, мм','Высота, мм'],trayRows(n,o,flt.s))).join('');
 return(p.gr?`<div class="chips">${[3,4,5].map(k=>`<button data-gr="${k}" aria-pressed="${k==flt.g}">${k} группа</button>`).join('')}</div>`:'')+tbl('Рабочая длина 2500 мм, бетон М400',['Марка','Код КазНИИСА','Внутренний Ø, мм','Внешний Ø, мм','Стенка, мм','Объём, м³','Вес, т'],pipeRows(p,flt.g))+(p.co?`<p class="text">Глубже 10 метров цену трубы 5 группы умножают на коэффициент: 12 м — 1,07; 14 м — 1,14; 16 м — 1,21. <a href="proekt.html">Рассчитать цену с коэффициентом</a></p>`:'')}
const product=p=>`<section class="page"><div class="w"><p class="crumb"><a href="katalog.html">Каталог</a> / ${FAM.find(f=>f.id===p.g).n}</p><div class="prod"><div><h1 style="font-size:clamp(30px,3.6vw,46px)">${p.f}</h1><p>${p.d}</p><div class="row" style="margin-top:26px"><button class="btn" data-item="${p.f}">Добавить в заявку</button>${p.tr||p.gr||p.sz?'<button class="btn alt" data-go="sizes">Размеры и коды</button>':''}</div></div><div><div class="stage"><img id="big" src="${p.img[0]}" alt="${p.f}"></div><div class="thumbs">${p.img.map((s,i)=>`<button data-pic="${s}" aria-pressed="${!i}" aria-label="Фото ${i+1}">${im(s)}</button>`).join('')}</div></div></div></div></section>
${sec('',`<div class="pair"><div><h2 style="margin-bottom:18px">Характеристики</h2><dl class="props">${p.c.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl></div><div><h2 style="margin-bottom:18px">Где применяют</h2><ul class="uses">${p.u.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`)}
${p.parts?sec('Из чего состоит камера, сверху вниз',`<dl class="props">${p.parts.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`,{c:'stone'}):''}
${p.tr||p.gr||p.sz?`<div id="sizes">${sec('Размеры и коды',`<div id="tb">${tables(p)}</div>`,{c:'stone'})}</div>`:''}
${sec('Из этой же группы',`<div class="goods">${P.filter(x=>x.g===p.g&&x!==p).map(good).join('')}</div>`)}${ask(p)}`;
const article=x=>page(x[1],x[0])+sec('',`<div class="text">${x[3].map(t=>`<p>${t}</p>`).join('')}</div><div class="shots">${x[2].map(s=>`<button data-zoom="${U+s}" aria-label="Увеличить фото">${im(U+s)}</button>`).join('')}</div><p style="margin-top:34px"><a href="o-nas.html#/novosti">Все новости</a></p>`);

/* ---------- Заявка ---------- */
let cart=[];try{cart=JSON.parse(localStorage.getItem('sapa')||'[]')}catch(e){}
const save=()=>{try{localStorage.setItem('sapa',JSON.stringify(cart))}catch(e){}const b=$('#cartBtn');b.hidden=!cart.length;b.textContent=`Заявка: ${cart.length}`};
const add=n=>{if(!cart.some(c=>c.n===n))cart.push({n,q:1});save()};
const wa=t=>window.open('https://wa.me/77010350957?text='+encodeURIComponent(t),'_blank','noopener');
function openCart(){$('#dlg').innerHTML=`<h2 style="font-size:25px;margin-bottom:10px">Ваша заявка</h2>${cart.map((c,i)=>`<div class="li"><span>${esc(c.n)}</span><input type="number" min="1" value="${+c.q||1}" data-q="${i}" aria-label="Количество"> шт.<button data-del="${i}">Убрать</button></div>`).join('')}<label style="display:block;margin:16px 0">Адрес объекта<textarea id="addr" rows="2"></textarea></label><div class="row"><button class="btn" data-send>Отправить в WhatsApp</button><button class="btn alt" data-close>Закрыть</button></div>`;if(!$('#dlg').open)$('#dlg').showModal()}

/* ---------- Навигация ---------- */
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[\s.-]/g,'');
function calc(){const v=+$('#pr').value.replace(/[^\d]/g,'');$('#res').textContent=Math.round(v*$('#dp').value).toLocaleString('ru-RU')+' ₸'}
function route(){let[h,sub]=(location.hash.replace(/^#\/?/,'')||document.body.dataset.page||'').split('/');
 cur=h==='p'?by(sub):null;const n=h==='n'&&N[sub];
 $('#app').innerHTML=cur?product(cur):n?article(n):(V[h]||V[''])();
 const act=cur?'katalog':n?'novosti':h;
 document.title=(cur?cur.f:n?n[1]:{'':'Железобетонные трубы, лотки и камеры',katalog:'Каталог','o-nas':'О компании',objects:'Объекты',proekt:'Проектировщикам',novosti:'Новости',kontakty:'Контакты'}[h]||'Железобетонные изделия')+' | САПА СУ';
 $('#nav').innerHTML=[['katalog','Каталог'],['objects','Объекты'],['proekt','Проектировщикам'],['o-nas','О компании'],['novosti','Новости'],['kontakty','Контакты']].map(([k,t])=>`<a href="${({objects:'o-nas.html#/objects',novosti:'o-nas.html#/novosti'})[k]||k+'.html'}"${act===k?' class="on" aria-current="page"':''}>${t}</a>`).join('')+'<div class="mfoot"><p>Отдел продаж</p><a class="num" href="tel:+77010350957">+7 (701) 035-09-57</a><a href="https://wa.me/77010350957" target="_blank" rel="noopener">Написать в WhatsApp</a></div>';
 menu(false);
 if($('#pr')){$('#pr').oninput=$('#dp').onchange=calc;calc()}
 if($('#q'))$('#q').oninput=e=>{const q=norm(e.target.value);const r=q.length<2?[]:MARKS.filter(m=>norm(m[0]).includes(q)||norm(m[1]).includes(q));
  $('#hits').innerHTML=q.length<2?'':`<div class="hits">${r.slice(0,8).map(m=>`<a href="katalog.html#/p/${m[2]}"><b>${m[0]}</b><span>${m[1]}</span></a>`).join('')}${r.length?r.length>8?`<p>Ещё ${r.length-8}. Уточните марку.</p>`:'':'<p>Такой марки нет. Проверьте запись, например «ЛВБ 20.34.16».</p>'}</div>`};
 if($('#f'))$('#f').onsubmit=e=>{e.preventDefault();const f=e.target;wa(`Заявка с сайта\nИмя: ${f.n.value}\nТелефон: ${f.t.value}\n${f.m.value}`)};
 const t=(h==='katalog'||sub==='ask')&&sub&&document.getElementById(sub);t?t.scrollIntoView():scrollTo(0,0);
 animate()}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t){if(e.target.closest('#zoom'))$('#zoom').close();return}const d=t.dataset;
 if(t.id==='burger')menu(!$('#nav').classList.contains('open'));
 if(t.id==='cta')$('#ask')?$('#ask').scrollIntoView({behavior:calm()?'auto':'smooth'}):location.href='kontakty.html#/kontakty/ask';
 if(t.id==='cartBtn')openCart();
 if(d.add){add(rows[+d.add]);t.textContent='Добавлено'}
 if(d.item){add(d.item);t.textContent='Добавлено'}
 if(d.go)document.getElementById(d.go).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 if(d.sec){flt.s=+d.sec;$('#tb').innerHTML=tables(cur)}
 if(d.gr){flt.g=+d.gr;$('#tb').innerHTML=tables(cur)}
 if(d.pic){$('#big').src=d.pic;document.querySelectorAll('.thumbs button').forEach(b=>b.setAttribute('aria-pressed',b===t))}
 if(d.zoom){$('#zoom').innerHTML=`<img src="${d.zoom}" alt="">`;$('#zoom').showModal()}
 if(d.del){cart.splice(+d.del,1);save();cart.length?openCart():$('#dlg').close()}
 if('close' in d)$('#dlg').close();
 if('send' in d)wa('Здравствуйте! Прошу рассчитать:\n'+cart.map(c=>`• ${c.n}: ${c.q} шт.`).join('\n')+($('#addr').value?'\nОбъект: '+$('#addr').value:''))});
document.addEventListener('change',e=>{if(e.target.dataset.q){cart[+e.target.dataset.q].q=Math.max(1,+e.target.value||1);save()}});
/* ---------- Меню и анимации ---------- */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function menu(open){const n=$('#nav'),b=$('#burger');
 if(open)document.documentElement.style.setProperty('--hh',$('.top').getBoundingClientRect().bottom+'px');
 n.classList.toggle('open',open);b.setAttribute('aria-expanded',open);b.querySelector('span').textContent=open?'Закрыть':'Меню';
 document.documentElement.classList.toggle('lock',open)}
$('#nav').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#burger').focus()}});
matchMedia('(min-width:1101px)').addEventListener('change',()=>menu(false));
const onScroll=()=>{const top=$('.top'),max=document.documentElement.scrollHeight-innerHeight;
 top.classList.toggle('small',scrollY>60);top.style.setProperty('--p',max>0?scrollY/max:0)};
addEventListener('scroll',onScroll,{passive:true});
let io;
function count(el){const m=el.textContent.match(/^(\d+)(.*)$/);if(!m)return;const to=+m[1],from=to>1900?to-40:0;let t0;
 const step=t=>{t0??=t;const k=Math.min(1,(t-t0)/1400);el.textContent=Math.round(from+(to-from)*(1-(1-k)**3))+m[2];if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
function animate(){onScroll();if(calm()||!window.IntersectionObserver)return;io?.disconnect();
 io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('in');
  e.target.addEventListener('animationend',a=>{if(a.target===e.target)e.target.classList.remove('rv','in')})}),{rootMargin:'0px 0px -6% 0px'});
 document.querySelectorAll('#app :is(.head,.sec h3,.cat,.good,.nw,.ob,.tl li,.team>div,.docs a,.cont>div,.plant h2,.plant dl div,.mosaic img,.logos img,.strip,.ask h2,.ask .lists,.form,.prod>*,.props div,.tbl)').forEach(el=>{
  if(el.parentElement.closest('.rv'))return;el.classList.add('rv');el.style.setProperty('--d',[...el.parentElement.children].indexOf(el)%4*90+'ms');io.observe(el)});
 document.querySelectorAll('.stats dt').forEach(count)}
// iPhone игнорирует user-scalable=no, поэтому жест двумя пальцами гасим сами
['gesturestart','gesturechange'].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
addEventListener('hashchange',route);
route();save();
