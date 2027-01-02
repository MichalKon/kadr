'use strict';
const $=q=>document.querySelector(q);
const byId=id=>filmy.find(f=>f.id===Number(id));
const icons={
 animation:'<path d="M10 3c1.4 6.4 2.6 7.6 9 9-6.4 1.4-7.6 2.6-9 9-1.4-6.4-2.6-7.6-9-9 6.4-1.4 7.6-2.6 9-9ZM19 2v5m-2.5-2.5h5m-2 12V21m-2-2.25h4"/>',
 screen:'<rect x="2" y="3.5" width="20" height="14.5" rx="3"/><path d="M8 21h8M7 10v2m3-5v8m4-6v4m3-3v2"/>',
 moon:'<path d="M21 13A9.2 9.2 0 0 1 11 3a9.2 9.2 0 1 0 10 10Z" fill="currentColor"/>',
 sun:'<circle cx="12" cy="12" r="4.3" fill="currentColor"/><path d="M12 1.8v2m0 16.4v2M1.8 12h2m16.4 0h2M4.6 4.6 6 6m12 12 1.4 1.4m0-14.8L18 6M6 18l-1.4 1.4"/>',
 external:'<path d="M5 19 19 5M6 5h13v13"/>',
 search:'<circle cx="10.7" cy="10.7" r="7.5"/><path d="m16.5 16.5 5 5"/>',
 shuffle:'<path d="M3 5.5h2.5c5.8 0 7 13 13 13H21m-3.5-3.6L21 18.5 17.5 22M3 18.5h2.5c1.7 0 3.2-1.6 4.1-3.2m4.7-6.7c1.1-1.7 2.4-3.1 4.2-3.1H21M17.5 2 21 5.5 17.5 9"/>',
 sort:'<path d="M8 3v18m-5-5 5 5 5-5M16 21V3m-5 5 5-5 5 5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 prev:'<path d="m14.5 5-7 7 7 7"/>', next:'<path d="m9.5 5 7 7-7 7"/>',
 play:'<path fill="currentColor" stroke="none" d="M5 4.5a2 2 0 0 1 3-1.8l12.2 7.5a2.1 2.1 0 0 1 0 3.6L8 21.3a2 2 0 0 1-3-1.8z"/>',
 info:'<circle cx="12" cy="12" r="9.4"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r=".55" fill="currentColor"/>',
 star:'<path stroke-width="1" fill="currentColor" d="M11 2.9q1-2 2 0l2.4 5.2 5.8.8q2.2.3.6 1.9l-4.2 4 .99 5.8q.4 2-1.6 1L12 18.9l-5 2.7q-2 1-1.6-1l1-5.8-4.2-4Q.6 9.2 2.8 8.9l5.8-.8z"/>',
 save:'<path d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8v16L12 17l-6 3.8Z"/>',
 x:'<path d="M6 6l12 12M6 18 18 6"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 seen:'<circle cx="12" cy="12" r="9.5"/><path d="m8 12 2.8 2.8L16 9.5"/>',
 s:'<path stroke-width="2.1" d="M2.5 10v4m4.75-8.5v13M12 2v20m4.75-15v10m4.75-8v6"/>',
 v:'<rect x="2.2" y="3.6" width="19.6" height="16.8" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m3 18 5-5 3 2.5 5-6 5.6 6.7"/>',
 f:'<path d="M12 6C9.5 4 5 3.9 2 4.7V19c3-.9 7.5-.8 10 1.1 2.5-1.9 7-2 10-1.1V4.7C19 3.9 14.5 4 12 6Zm0 0v14"/>',
 p:'<path d="m2 6 18-4 .9 4.2L3 10.2zm1 4h18V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM6 5l3 3.5m3-4.6 3 3.4"/>',
 i:'<rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="M6 4v16M18 4v16M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
 all:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 top:'<path d="M8 20h8m-4 0v-5M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v2q0 5 5 5m9-7h4v2q0 5-5 5"/>'
};
function icon(k,w=20,fill=false){
 return '<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>';
}
document.querySelectorAll('[data-icon]').forEach(x=>x.innerHTML=icon(x.dataset.icon,({search:24,down:15,sort:17,shuffle:18})[x.dataset.icon]||21));
const artTitle='<h1 class="dune" aria-label="Diuna: Część druga"><svg viewBox="0 0 463 74" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4.3"><path d="M2 2.5h32a34.5 34.5 0 0 1 0 69H2M113 2v70M158 2v36a33.5 33.5 0 0 0 67 0V2M266 72V36a33.5 33.5 0 0 1 67 0v36M379 72l40-68 41 68"/></svg><span>Część druga</span></h1>';
const categories={all:'Wszystkie',s:'Dźwięk',v:'Obraz',f:'Fabuła',p:'Efekty praktyczne',i:'Taśma IMAX',animation:'Animacje',top:'Ocena 7,5+'};
const sorts=['Kolejność listy','Najwyżej oceniane','Od najnowszych','Od najstarszych','Tytuł A–Z','Najkrótsze'];
const featured=[9,1,6,5,13];
const isSeries=m=>m.type==='tv';
const series=filmy.filter(isSeries).map(m=>m.id).reverse();
const heroList=()=>tab==='tv'?series:featured;
const key='kadr.kino.v1';
// Only a link to a named collection can add bookmarks on this device.
const collections=new Map([['#moja-lista/grudzien-2026',[40,41,42,43,44,45,46,47,48]]]);
let saved=new Set(),seen=new Set(),imported=new Set(),persist=true;
try{const d=JSON.parse(localStorage.getItem(key)||'{}');saved=new Set(d.saved);seen=new Set(d.seen);imported=new Set(d.imported)}catch{persist=false}
let tab='film',statusView='saved',cat='all',sort=0,slide=0,lastDraw=0,currentPhoto=0,photoFilm,toastTimer;
const fmt=n=>n.toLocaleString('pl-PL');
const number=s=>Number(s.replace(',','.'));
const lengthMin=f=>isSeries(f)?(f.duration.includes('odcink')?Number.parseInt(f.duration)*64:9999):(Number(f.duration.match(/(\d+) godz/)?.[1]||0)*60+Number(f.duration.match(/(\d+) min/)?.[1]||0));
function updateStorage(){
 try{localStorage.setItem(key,JSON.stringify({saved:[...saved],seen:[...seen],imported:[...imported]}))}catch{persist=false}
}
function showToast(t){
 const el=$('#toast');el.textContent=persist?t:'Zmiana tylko na czas tej sesji. Pamięć przeglądarki jest wyłączona.';
 el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2100)
}
const action=(a,html,cl='',attrs='')=>'<button class="'+cl+'" data-action="'+a+'" '+attrs+'>'+html+'</button>';
const link=(url,html,cl='source')=>'<a class="'+cl+'" href="'+url+'" target="_blank" rel="noopener noreferrer">'+html+'</a>';
const closeBtn=()=>action('close',icon('x',22),'glass close','aria-label="Zamknij" autofocus');
function bookmark(m,cl){
 const flag=saved.has(m.id),label=flag?'Usuń z mojej listy':'Dodaj do mojej listy';
 return action('save',icon('save',cl==='save'?18:21,flag),cl+(flag?' selected':''),'data-id="'+m.id+'" title="'+label+'" aria-label="'+label+' – '+m.title+'" aria-pressed="'+flag+'"');
}
function score(m,full=false){
 return '<span class="score">'+icon('star',full?18:14)+m.rating+(full?'<small>Filmweb</small>':'')+'</span>'
}
function meta(m){return '<div class="meta">'+link(m.fw+'/opinie',score(m,true),'rating-link')+'<i></i>'+m.year+'<i></i>'+m.duration+'<i></i>'+m.genre+'</div>'}
function trailerBtn(m){
 const label=m.tr[1]==='Oryginał'?'Zwiastun EN':m.tr[1]==='Zwiastun DVD'?'Zwiastun DVD':'Zwiastun PL';
 return action('trailer',icon('play',18)+label,'pill primary','data-id="'+m.id+'"');
}
function drawHero(){
 const hide=tab==='saved';
 document.body.classList.toggle('no-hero',hide);
 $('#hero').hidden=hide;if(hide)return;
 const titles=heroList(),m=byId(titles[slide]);
 const art=$('#art');
 art.className='hero-'+m.id;
 art.innerHTML='<img fetchpriority="high" src="h'+m.id+'.webp" alt="">';
 const heading=m.id===9?artTitle:'<h1 class="'+(m.title.length>12?'long':'')+'">'+m.title+'</h1>';
 $('#intro').innerHTML='<div>'+heading+meta(m)+'<p>'+m.desc+'</p><div class="toolbar">'+trailerBtn(m)+action('film',icon('info',20)+'Szczegóły','pill glass','data-id="'+m.id+'"')+bookmark(m,'glass circle')+'</div></div>';
 $('#controls').innerHTML=titles.length<2?'':'<div class="dots">'+titles.map((id,i)=>action('slide','','','data-pos="'+i+'" aria-label="'+byId(id).title+'" '+(i===slide?'aria-current="true"':''))).join('')+'</div>'+
 action('prev',icon('prev',19),'glass circle','aria-label="Poprzedni tytuł"')+action('next',icon('next',19),'glass circle','aria-label="Następny tytuł"');
}
function step(n){
 const size=heroList().length;slide=(slide+n+size)%size;
 const old=document.activeElement,focus=$('#controls').contains(old);
 drawHero();
 if(focus)$('#controls '+(old.dataset.action==='slide'?'[aria-current]':'[data-action="'+old.dataset.action+'"]'))?.focus({preventScroll:true});
}
function listBase(){
 if(tab==='saved')return filmy.filter(m=>(statusView==='saved'?saved:seen).has(m.id));
 return filmy.filter(m=>(tab==='tv')===isSeries(m)&&!seen.has(m.id))
}
const matches=(m,k)=>k==='all'||(k==='top'?number(m.rating)>=7.5:k==='animation'?m.genre==='Animacja':m.tags.includes(k));
function movies(){
 const list=listBase().filter(m=>matches(m,cat));
 const cmp=[(a,b)=>a.id-b.id,(a,b)=>number(b.rating)-number(a.rating),(a,b)=>parseInt(b.year)-parseInt(a.year),(a,b)=>parseInt(a.year)-parseInt(b.year),(a,b)=>a.title.localeCompare(b.title,'pl'),(a,b)=>lengthMin(a)-lengthMin(b)][sort];
 return list.sort(cmp)
}
function card(m,index){
 const done=seen.has(m.id);
 return '<article class="card" data-film="'+m.id+'">'+action('film',
 '<span class="poster"><img '+(index>5?'loading="lazy"':'')+' decoding="async" alt="" src="p'+m.id+'.webp">'+(done?'<span class="done">'+icon('check',15)+'Obejrzane</span>':'')+'</span><span class="card-name">'+m.title+'</span><span class="card-meta">'+score(m)+'<i></i>'+m.year+'<i></i><span class="genre">'+m.genre+'</span></span>',
 'card-btn','data-id="'+m.id+'" title="'+m.title+'"')+bookmark(m,'save')+'</article>'
}
function drawGrid(){
 let base=listBase();
 if(!base.some(m=>matches(m,cat)))cat='all';
 const list=movies(),isSaved=tab==='saved';
 $('#heading').textContent=isSaved?'Moja lista':'Do obejrzenia';
 $('#count').textContent=list.length;
 $('#status').hidden=!isSaved;
 if(isSaved)$('#status').innerHTML=['saved','seen'].map((s,i)=>action('status',(i?'Obejrzane · '+seen.size:'Zapisane · '+saved.size),statusView===s?'active':'','data-status="'+s+'" aria-pressed="'+(s===statusView)+'"')).join('');
 const filters=$('#filters');
 filters.hidden=base.length<2;
 const pos=filters.scrollLeft;
 filters.innerHTML=Object.entries(categories).filter(([k])=>base.some(m=>matches(m,k))).map(([k,label])=>action('filter',(k==='all'?'':icon(k,17))+label,'filter'+(cat===k?' active':''),'data-cat="'+k+'" aria-pressed="'+(cat===k)+'"')).join('');
 filters.scrollLeft=pos;
 const sortLabel=['Sortuj','Ocena','Najnowsze','Najstarsze','Tytuł A–Z','Najkrótsze'][sort];
 $('#sortlabel').textContent=sortLabel;
 $('.sorting').hidden=list.length<2;
 $('#sort').setAttribute('aria-label','Sortuj. '+sorts[sort]);
 $('#sortbox').innerHTML=sorts.map((s,i)=>action('order',s+(i===sort?icon('check',17):''),'','data-order="'+i+'" aria-pressed="'+(i===sort)+'"')).join('');
 const empty=isSaved?(statusView==='saved'?'Użyj ikony zakładki przy plakacie, aby dodać pierwszy tytuł.':'Oznacz film lub serial jako obejrzany w jego szczegółach.'):'Wszystkie tytuły z tej zakładki są już obejrzane.';
 $('#grid').innerHTML=list.length?list.map(card).join(''):'<div class="empty">'+icon(statusView==='seen'?'seen':'save',30)+'<h3>'+(isSaved?'Lista jest pusta':'To już wszystko')+'</h3><p>'+empty+'</p>'+action('home','Przeglądaj filmy','pill primary')+'</div>';
 $('#notes').textContent=isSaved?'Zapisane i obejrzane tytuły są przechowywane w tej przeglądarce.':'';
 $('[data-action="shuffle"]').disabled=!list.length;
}
function openCollection(){
 const ids=collections.get(location.hash);
 if(!ids)return false;
 const first=!imported.has(location.hash);
 let count=0;
 if(first){
  for(const id of ids){
   if(byId(id)&&!saved.has(id)&&!seen.has(id)){saved.add(id);count++}
  }
  imported.add(location.hash);
  updateStorage();
 }
 changeTab('saved');
 if(count)showToast('Dodano do mojej listy · '+count);
 return true;
}
function changeTab(next){
 if(next!=='saved'&&collections.has(location.hash))history.replaceState(null,'',location.pathname+location.search);
 tab=next;slide=0;cat='all';sort=0;statusView='saved';
 document.querySelectorAll('[data-tab]').forEach(b=>b.dataset.tab===tab?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 drawHero();drawGrid();$('#filters').scrollLeft=0;window.scrollTo(0,0);
}
function display(d,markup){
 if(markup!==undefined)d.innerHTML=markup;
 if(!d.open)d.showModal();
 d.scrollTop=0;
}
function seenButton(m){
 const state=seen.has(m.id);
 return action('seen',icon('seen',19)+(state?'Obejrzane':'Oznacz jako obejrzane'),'pill glass'+(state?' selected':''),'data-id="'+m.id+'" aria-pressed="'+state+'"')
}
const areas=[
 ['moon','Ciemne sceny','Czerń','Czerń, detale w cieniu i jasne punkty na ciemnym tle.'],
 ['sun','Jasne sceny','Jasność','Słońce, śnieg, ogień, kolory i jasne refleksy w HDR.'],
 ['s','Dźwięk','Dźwięk','Bas, przestrzeń, dynamika, muzyka i odgłosy na granicy ciszy.'],
 ['p','Kulisy','Kulisy','Wyjątkowe pomysły ekipy, sprzęt, dekoracje i efekty na planie.']
];
function guidePart(m){
 const {marks,view,sound,extra,refs}=seanse[m.id];
 const scales=areas.map(([k,label],i)=>{
  const n=Number(marks[i]);
  return '<div class="level a'+i+'" role="img" aria-label="'+label+' – '+n+' z 3"><span>'+label+'</span><span class="symbols">'+icon(k,19).repeat(n)+'<span>'+icon(k,19).repeat(3-n)+'</span></span></div>';
 }).join('');
 const legend=areas.map(([,label,,explain])=>'<div><b>'+label+'</b> · '+explain+'</div>').join('');
 const links=[...new Set([m.source,...refs])].map((u,i)=>{
  const domain=new URL(u).hostname.replace(/^www\./,'');
  return link(u,(i+1)+'. '+domain+(/\.pdf([?#]|$)/i.test(u)?' (PDF)':'')+icon('external',14));
 }).join('');
 return '<section class="guide"><h3>Na co zwrócić uwagę</h3>'+
 '<div class="levels">'+scales+'</div>'+
 '<details class="scale"><summary>'+icon('info',15)+'Jak czytać skalę 1–3?'+icon('down',15)+'</summary><div>Im więcej kolorowych symboli, tym bardziej wyróżnia się dany element. Skala jest orientacyjna i niezależna od oceny filmu na Filmwebie.</div>'+legend+'</details>'+
 '<div class="cue"><h4>'+icon('v',19)+'Obraz</h4>'+(m.note?'<p><strong>Moja notatka</strong> · '+m.note+'</p>'+(m.noteSource?link(m.noteSource,'Test Wybierz.tv od 9:48'+icon('external',14)):''):'')+'<p>'+view+'</p></div>'+
 '<div class="cue"><h4>'+icon('s',19)+'Dźwięk</h4><p>'+sound+'</p></div></section>'+
 '<section><h3 class="facts-heading">'+icon('p',22)+'Kulisy produkcji</h3><p>'+m.fact+'</p><p>'+extra+'</p>'+
 '<details class="references"><summary>Źródła ciekawostek'+icon('down',16)+'</summary><div>'+links+'</div></details></section>';
}
function chooseCinema(index){
 const top=index===-1;
 const entries=top?polecaneSeanse:filmy.filter(m=>seanse[m.id].marks[index]==='3').map(m=>[m.id,m.year+' · '+m.genre]);
 $('#cinema-tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.area)===index)));
 const unit={one:'tytuł',few:'tytuły',many:'tytułów'}[new Intl.PluralRules('pl').select(entries.length)];
 $('#cinema-info').textContent=top?'Proponowana kolejność oglądania':areas[index][1]+' · 3 z 3 · '+entries.length+' '+unit;
 $('#cinema-list').innerHTML=entries.map(([id,why],i)=>{
  const m=byId(id);
  const number=top?'<span class="place">'+String(i+1).padStart(2,'0')+'</span>':'';
  return action('film',number+'<img src="p'+id+'.webp" loading="lazy" alt=""><span class="choice">'+m.title+'<small>'+why+'</small></span>'+icon('next',18),'cinema-row','data-id="'+id+'"');
 }).join('');
}
function showCinema(){
 $('#cinema-tabs').innerHTML=action('area',icon('top',18)+'Top 10','','data-area="-1"')+areas.map(([k,,short],i)=>action('area',icon(k,18)+short,'a'+i,'data-area="'+i+'"')).join('');
 chooseCinema(-1);display($('#cinema'));
}
const albums = {};
let latest=0;
async function details(m){
 const request=++latest;
 if(!albums[m.id]){
  try{albums[m.id]=(await import('./galeria-'+m.id+'.js')).default}
  catch{showToast('Nie udało się pobrać galerii. Sprawdź połączenie.')}
 }
 if(request!==latest)return;
 const album=albums[m.id]||Array(3).fill('p'+m.id+'.webp');
 const d=$('#details'),orig=m.original!==m.title?m.original+' · ':'';
 const photos=[0,1,2].map(n=>action('photo','<img src="'+album[n]+'" alt="Kadr '+(n+1)+' · '+m.title+'">','','data-id="'+m.id+'" data-photo="'+n+'"')).join('');
 const grades=(v,n,who)=>'<div class="score">'+icon('star',20)+v+'<small>/ 10</small><small>'+who+' · '+fmt(n)+'</small></div>';
 display(d,closeBtn()+'<div class="banner"><img src="'+(featured.includes(m.id)||isSeries(m)?'h'+m.id+'.webp':album[0])+'" alt=""></div>'+
 '<div class="details-content"><h2 id="film-title">'+m.title+'</h2>'+meta(m)+'<div class="director">'+orig+(m.credit?m.credit+' ':(isSeries(m)?'Twórca ':'Reż. '))+m.director+'</div>'+
 '<div class="toolbar">'+trailerBtn(m)+bookmark(m,'glass circle')+seenButton(m)+'</div><p>'+m.desc+'</p>'+
 guidePart(m)+
 '<section><h3>Galeria</h3><div class="gallery">'+photos+'</div></section>'+
 '<section><h3>Opinie na Filmwebie</h3><div class="review-numbers">'+grades(m.rating,m.votes,'Widzowie')+grades(m.critic,m.critics,'Krytycy')+'</div><p>'+m.review+'</p><p class="muted">Podsumowanie wybranych opinii widzów</p>'+link(m.fw+'/opinie','Czytaj opinie na Filmwebie')+'</section>'+
 action('close',icon('prev',17)+($('#cinema').open?'Wróć do testu kina':$('#search').open?'Wróć do wyszukiwania':'Wróć do kolekcji'),'pill glass back-bottom')+'</div>')
}
function photo(m,index){
 photoFilm=m;currentPhoto=(index+3)%3;
 display($('#lightbox'),closeBtn()+'<img src="'+(albums[m.id]?.[currentPhoto]||'p'+m.id+'.webp')+'" alt="Kadr · '+m.title+'"><div class="lg-controls"><strong>'+m.title+'</strong><span>'+(currentPhoto+1)+' / 3</span>'+action('left',icon('prev'),'bare','aria-label="Poprzednie zdjęcie"')+action('right',icon('next'),'bare','aria-label="Następne zdjęcie"')+'</div>');
}
function trailer(m){
 const [url,label,provider]=m.tr,yt=url.match(/watch\?v=([\w-]{11})/);
 const external=link(url,'Otwórz w '+(yt?'YouTube':provider));
 const fallback='<img src="'+(albums[m.id]?.[0]||'p'+m.id+'.webp')+'" alt="">'+link(url,icon('play',18)+'Obejrzyj w '+provider,'primary pill');
 const video=m.videoHEVC&&!document.createElement('video').canPlayType('video/webm; codecs="vp9"')?m.videoHEVC:m.video;
 const player=yt?'<iframe title="Zwiastun – '+m.title+'" src="https://www.youtube-nocookie.com/embed/'+yt[1]+'?autoplay=1&amp;rel=0&amp;cc_load_policy=1&amp;cc_lang_pref=pl&amp;hl=pl" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>':video?'<video controls autoplay playsinline poster="'+(albums[m.id]?.[0]||'p'+m.id+'.webp')+'" src="'+video+'"></video>':fallback;
 const text=label==='Oryginał'?'Oryginalny zwiastun. Nie potwierdzono polskiej wersji.':label==='Zwiastun DVD'?'Wydanie DVD. Język zwiastuna niepotwierdzony.':label+' · '+provider;
 display($('#trailer'),'<div class="trailer-head"><strong>'+m.title+'</strong>'+action('close',icon('x'),'bare','aria-label="Zamknij zwiastun" autofocus')+'</div><div class="screen">'+player+'</div><div class="trailer-links"><span>'+text+'</span>'+external+'</div>');
 $('#trailer video')?.addEventListener('error',()=>{if($('#trailer .screen'))$('#trailer .screen').innerHTML=fallback},{once:true});
}
const norm=v=>v.toLowerCase().replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function find(text){
 const words=norm(text).split(' ');
 return filmy.filter(m=>{const title=norm([m.title,m.original,m.genre,m.director,m.year,m.aliases||'',m.id===31?'The Adventures of Cliff Booth':''].join(' '));return words.every(w=>title.includes(w))})
}
function results(){
 const list=find($('#query').value);
 $('#results').innerHTML=list.length?list.map(m=>action('film','<img loading="lazy" src="p'+m.id+'.webp" alt=""><span>'+m.title+'<small>'+m.year+' · '+(isSeries(m)?'Serial':'Film')+' · '+m.director+'</small></span>','','data-id="'+m.id+'"')).join(''):'<p>Brak wyników. Spróbuj innego tytułu lub nazwiska.</p>';
 $('#results').scrollTop=0;
}
function sortbox(show){
 $('#sortbox').hidden=!show;
 $('#sort').setAttribute('aria-expanded',String(show))
}
function toggle(set,m){if(set.has(m.id))set.delete(m.id);else set.add(m.id);updateStorage()}
function refreshBookmarks(m){
 document.querySelectorAll('[data-action="save"][data-id="'+m.id+'"]').forEach(b=>b.outerHTML=bookmark(m,b.classList.contains('save')?'save':'glass circle'))
}
function touchSwipe(el,callback){
 let x,y;
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))callback(dx>0?-1:1)},{passive:true})
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!e.target.closest('#sort'))sortbox(false);
 if(!b)return;
 if(b.dataset.tab){changeTab(b.dataset.tab);return}
 const {action:a,id}=b.dataset,m=byId(id);
 switch(a){
  case 'home':changeTab('film');break;
  case 'search':$('#query').value='';results();display($('#search'));$('#query').focus();break;
  case 'shuffle':{
   const options=movies(),pool=options.length>1?options.filter(m=>m.id!==lastDraw):options;
   if(pool.length){const film=pool[Math.floor(Math.random()*pool.length)];lastDraw=film.id;details(film)}break
  }
  case 'film':details(m);break;
  case 'cinema':showCinema();break;
  case 'area':chooseCinema(Number(b.dataset.area));break;
  case 'about':display($('#about'));break;
  case 'close':b.closest('dialog').close();break;
  case 'trailer':trailer(m);break;
  case 'photo':photo(m,Number(b.dataset.photo));break;
  case 'left':photo(photoFilm,currentPhoto-1);break;
  case 'right':photo(photoFilm,currentPhoto+1);break;
  case 'save':{
   const parent=b.parentElement;toggle(saved,m);refreshBookmarks(m);
   if(tab==='saved')drawGrid();
   if(!b.closest('dialog')&&!$('#details').open)showToast(saved.has(m.id)?'Dodano do mojej listy':'Usunięto z mojej listy');
   parent.querySelector('[data-action="save"]')?.focus({preventScroll:true});break
  }
  case 'seen':{
   toggle(seen,m);
   const p=b.parentElement;b.outerHTML=seenButton(m);p.querySelector('[data-action="seen"]').focus({preventScroll:true});drawGrid();break
  }
  case 'prev':step(-1);break;
  case 'next':step(1);break;
  case 'slide':step(Number(b.dataset.pos)-slide);break;
  case 'status':statusView=b.dataset.status;cat='all';drawGrid();break;
  case 'filter':cat=b.dataset.cat;drawGrid();$('#filters .active')?.focus({preventScroll:true});break;
  case 'sort':sortbox($('#sortbox').hidden);break;
  case 'order':sort=Number(b.dataset.order);sortbox(false);drawGrid();$('#sort').focus({preventScroll:true});break;
 }
});
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{
 if(e.target!==d)return;
 const r=d.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
}));
$('#trailer').addEventListener('close',()=>$('#trailer').replaceChildren());
$('#query').addEventListener('input',results);
document.addEventListener('keydown',e=>{
 const dx=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if($('#lightbox').open&&dx){photo(photoFilm,currentPhoto+dx);return}
 if($('#query')===document.activeElement&&e.key==='Enter')$('#results button')?.click();
 if($('dialog[open]'))return;
 if(e.key==='Escape')sortbox(false);
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();$('[data-action="search"]').click()}
 if(dx&&tab!=='saved'&&scrollY<100&&!e.target.closest('#filters'))step(dx);
});
touchSwipe($('#hero'),n=>{if(tab!=='saved')step(n)});
touchSwipe($('#lightbox'),n=>photo(photoFilm,currentPhoto+n));
const header=()=>$('#head').classList.toggle('solid',scrollY>34);
addEventListener('scroll',header,{passive:true});header();
function openFilmLink(){
 const id=location.hash.match(/^#film\/(\d+)$/)?.[1];
 const m=id&&byId(id);
 if(m)details(m);
}
$('#details').addEventListener('close',()=>{
 if(location.hash.startsWith('#film/'))history.replaceState(null,'',location.pathname+location.search);
});
addEventListener('hashchange',()=>{if(!openCollection())openFilmLink()});
if(!openCollection()){drawHero();drawGrid();openFilmLink()}
