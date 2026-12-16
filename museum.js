const byId=id=>document.getElementById(id), pad=n=>String(n).padStart(2,'0');
const filter=byId('tradition'),search=byId('query'),list=byId('cases');
for(const [country] of shelves)filter.add(new Option(country,country));
let current,shown;
const find=name=>atlas.find(a=>a.id===name);
const dyes=['#ffa168','#feb9d8','#bec2ff','#81c4fb','#94a5ff','#ffc25a','#ff997a','#a1d48b','#92dde3','#9ed690','#e7a3ff','#ffd44a','#6fd5cb','#ffab5f','#ff8688','#b4dc91','#db9aff'];
const colorFor=a=>dyes[shelves.findIndex(s=>s[0]===a.country)];
function browse(){
 const word=search.value.trim().toLocaleLowerCase();
 shown=atlas.filter(a=>(!filter.value||filter.value===a.country)&&[a.id,a.word,a.country,a.source,a.language].join(' ').toLocaleLowerCase().includes(word));
 byId('count').textContent=pad(shown.length)+' / '+atlas.length;
 list.innerHTML=shelves.map(([origin],index)=>{
   const group=shown.filter(a=>a.country===origin);
   if(!group.length)return '';
   return `<section class="family" style="--dye:${dyes[index]}">
    <h3><i>${pad(index+1)}</i>${origin}</h3>
    <div>${group.map(a=>`<button data-id="${a.id}" aria-pressed="${a===current}"><strong>${a.name}</strong><i lang="${a.code}" dir="auto">${a.word}</i></button>`).join('')}</div>
   </section>`;
 }).join('')||'<p>没有找到相符的意象。<button id="reset">查看全部</button></p>';
}
function show(item,write=true,move=false){
 current=item||atlas[0];
 const a=current,b=find(a.match),n=atlas.indexOf(a)+1;
 if(write)history.pushState({reader:true},'','?image='+encodeURIComponent(a.id));
 byId('folio').style.setProperty('--dye',colorFor(a));
 byId('folio').style.setProperty('--other',colorFor(b));
 byId('plate').innerHTML=etching(a.art,n,colorFor(a),ornament(a.art));
 byId('number').textContent='PLATE　'+pad(n)+'　/　'+atlas.length;
 byId('leaf').innerHTML=`<div class="view"><div class="origin">${a.country}　 /　 ${a.language}</div>
 <h2>${a.name} <i lang="${a.code}" dir="auto">${a.word}</i></h2>
 <div class="source">出处　${a.url?'<a target="_blank" rel="noopener noreferrer" href="'+a.url+'">'+a.source+' ↗</a>':a.source}</div>
 <p>${a.reading}</p>
 <div class="response"><span>跨文化对读</span><button data-id="${b.id}">${b.country} · ${b.name} <i lang="${b.code}" dir="auto">${b.word}</i> →</button><p>${a.bridge}</p></div>
 <a class="write" href="create.html?image=${encodeURIComponent(a.name)}">带「${a.name}」去创作　↗</a></div>`;
 for(const el of list.querySelectorAll('button[data-id]')) el.setAttribute('aria-pressed',String(el.dataset.id===a.id));
 if(move){byId('folio').focus({preventScroll:true});byId('folio').scrollIntoView({block:'start'})}
}
function step(d){
 const group=shown.includes(current)?shown:atlas;
 show(group[(group.indexOf(current)+d+group.length)%group.length]);
}
byId('prev').onclick=()=>step(-1);byId('next').onclick=()=>step(1);
document.addEventListener('click',e=>{
 const btn=e.target.closest('button[data-id]');
 if(btn)show(find(btn.dataset.id),true,true);
 if(e.target.id==='reset'){search.value=filter.value='';browse();search.focus()}
});
filter.onchange=search.oninput=browse;
function restore(){show(find(new URLSearchParams(location.search).get('image')),false)}
window.addEventListener('popstate',restore);
restore();browse();

// Each spread contains links to the same catalogue and reader as the index.
const spreads=[
 ['樱花','星辰','黄色蝴蝶','白鲸','纸船','紫木槿'],
 ['蓝花','明月','夜莺','风车','迷宫','玫瑰'],
 ['橡树','镜子','信天翁','海洋','湖心小岛','橄榄树']
];
const wall=byId('illustrations');
let page=0;
const invitation=document.querySelector('.festival p');
const welcome=invitation.textContent;
function welcomeBack(){invitation.textContent=welcome;invitation.style.color=''}
function hang(){
 welcomeBack();
 byId('spread').textContent=pad(page+1)+'　/　03';
 wall.innerHTML=spreads[page].map((id,i)=>{
   const a=find(id);
   return `<button data-id="${a.id}" class="exhibit pos-${i}" style="--dye:${colorFor(a)};--n:${i}" aria-label="阅读${a.country}的${a.name}">
     <span class="illustration">${ornament(a.art)}</span>
     <span class="caption"><i lang="${a.code}" dir="auto">${a.word}</i><span>${a.country} · ${a.name} ↗</span></span>
   </button>`;
 }).join('');
 for(const btn of wall.querySelectorAll('button')){
   const a=find(btn.dataset.id);
   const announce=()=>{
     invitation.textContent=a.source;
     invitation.style.color=colorFor(a);
   };
   btn.onfocus=announce;
   btn.onpointerenter=e=>{if(e.pointerType!=='touch')announce()};
   btn.onblur=btn.onpointerleave=welcomeBack;
 }
}
byId('turn').onclick=()=>{
 page=(page+1)%spreads.length;
 hang();
 if(wall.parentElement.getBoundingClientRect().top < -8)byId('garden').scrollIntoView({block:'start'});
};
hang();
const dust=document.querySelector('.dust');
for(let i=1;i<115;i++){
 const dot=document.createElement('span');
 const x=i*71.57%100,y=(i*i*11.49+i*27)%100;
 if(x>23&&x<77&&y>27&&y<72)continue;
 dot.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:-'+i*.124+'s;color:'+dyes[i%dyes.length];
 dot.textContent=i%6?'·':'✦';
 dust.append(dot);
}
if(new URLSearchParams(location.search).has('image')&&!location.hash){
 byId('folio').scrollIntoView({behavior:'instant',block:'start'});
}

