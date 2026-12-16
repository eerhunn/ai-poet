(() => {
  const root=document.querySelector('#saved-works');
  const hero=document.querySelector('.ha-hero');
  const query=new URLSearchParams(location.search);
  const view=query.get('view');
  const el=(tag,text,cls)=>{
    const item=document.createElement(tag);
    item.textContent=text;
    if(cls)item.className=cls;
    return item;
  };
  const sample=el('div','','sample-divider');
  sample.append(el('i','Selected folios'), el('h2','示例馆藏'),el('p','试读一首诗，翻看它的修订，或沿着主题继续读。'));
  if(hero) hero.after(root);
  else if(query.has('work') || !['works','timeline'].includes(view)) root.hidden=true;
  if(hero)root.after(sample);
  else if(!root.hidden){
    const head=document.querySelector('.ha-view-head');
    if(head)head.after(root);
    root.after(sample);
  }
  function exportWork(work){
    const url=URL.createObjectURL(new Blob([JSON.stringify(work,null,2)],{type:'application/json'}));
    const a=el('a','');
    a.href=url;
    a.download='aipoet-'+work.id+'.json';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(url),5000);
  }
  function render(){
    root.replaceChildren();
    const works=PoetArchive.list();
    const format=w=>w.mode==='direct'?'个人创作 · 双诗':'探索式创作 · 三折';
    const lines=w=>w.poems?.[0]?.stanzas.flat() || w.spark.eastern.lines;
    const date=w=>new Date(w.updatedAt).toLocaleDateString('zh-CN');
    if(hero){
      hero.dataset.stack=String(Math.min(3,works.length));
      const newest=works[0];
      const stats=hero.querySelector('.ha-stats');
      stats.replaceChildren();
      for(const [label,n] of [['组双诗',works.filter(w=>w.mode==='direct').length],['组三折',works.filter(w=>w.mode==='exploratory').length]]){
        const span=el('span','');
        span.append(el('strong',n),label);
        stats.append(span);
      }
      const sheet=hero.querySelector('.ha-manuscript');
      const entry=sheet.querySelector('a');
      hero.querySelector('.open-file span').textContent=works.length?'重读与修订　↓':'查看保存的诗　↓';
      sheet.querySelector('.ha-manuscript-top').textContent=newest?'最近归档':'示例手稿';
      hero.querySelector('.ha-private-note').textContent='保存在当前浏览器 · 仅自己可见';
      if(!newest){
        sheet.querySelector('h2').textContent='留给第一首诗';
        sheet.querySelector('.ha-manuscript-top').textContent='未写的一页';
        sheet.querySelector('.ha-manuscript-poem').textContent='灯还亮着。\n第一行，留给你。';
        sheet.querySelector('.ha-manuscript-note').textContent='从此刻的感受开始。';
        sheet.querySelector('.ha-manuscript-foot span').textContent='AI Poet';
        entry.textContent='去写诗 →';entry.href='create.html';
        hero.querySelector('.ha-file-card').replaceChildren(el('strong','A blank page'),el('span','尚无手稿'));
        hero.querySelector('.ha-paper-scrap').textContent='PROLOGUE';
      }
      const number=String(works.length).padStart(3,'0');
      hero.querySelector('.hx-index-tab').textContent=number;
      hero.querySelector('.hx-hero-record b').textContent='INDEX / '+number;
      if(newest){
        entry.textContent='打开这一页 →';
        sheet.querySelector('h2').textContent=newest.poems?.[0].title || newest.spark.eastern.title;
        sheet.querySelector('.ha-manuscript-poem').textContent=lines(newest).slice(0,4).join('\n');
        sheet.querySelector('.ha-manuscript-note').textContent=format(newest);
        sheet.querySelector('.ha-manuscript-foot span').textContent=date(newest);
        hero.querySelector('.ha-file-card').replaceChildren(el('span','AI Poet'),el('strong',format(newest)),el('span',date(newest)));
        hero.querySelector('.ha-paper-scrap').textContent=date(newest);
        entry.href=PoetArchive.href(newest);
      }
    }
    const title=el('div','','file-title');
    title.append(el('i',view==='timeline'?'Revision dates':'My writing'),el('h2',view==='timeline'?'最近修订':'我的作品'),el('span',works.length+' 组'));
    root.append(title);
    if(view==='timeline'&&works.length){
      root.append(el('p','我们总以为时间带走了很多东西。直到重新读见，曾经的自己。','ledger-prologue'));
      const ledger=el('div','','saved-grid');root.append(ledger);
      writingDesk.timeline(works,ledger);return;
    }
    const list=el('div','','saved-grid');
    root.append(list);
    if(!works.length){
      const link=el('a','去写第一组诗　↗');
      link.href='create.html';
      list.append(el('p','这里会收好你保存的双诗和三折。再次打开，就能从上次停笔的地方接着改。'),link);
    }
    if(works.length){
      const toggle=el('button','切换为列表','index-toggle');
      toggle.setAttribute('aria-pressed','false');
      toggle.onclick=()=>{
        const flat=list.classList.toggle('in-list');
        toggle.textContent=flat?'切换为手稿':'切换为列表';
        toggle.setAttribute('aria-pressed',String(flat));
      };
      title.append(toggle);
    }
    for(const w of works){
      const card=el('article','',w.mode);
      const versions=w.mode==='direct'?w.versionHistory.map((v,i)=>['Ⅰ','Ⅱ'][i]+' · '+v.length+' 稿').join('　/　'):'三折 · '+((w.spark.history?.length||0)+1)+' 稿';
      const entry=el('a','阅读与修订 ↗');
      entry.href=PoetArchive.href(w);
      const download=el('button','导出档案');
      download.onclick=()=>exportWork(w);
      const foot=el('div','','saved-foot');
      foot.append(entry,download);
      const context=w.mode==='direct'?w.brief:[w.spark.starName,w.moodName].filter(Boolean).join(' · ');
      card.append(el('small',format(w)+'　'+date(w)),el('h3',w.title),writingDesk.spread(w,true),el('p',context),el('small',versions),foot);
      list.append(card);
    }
  }
  function refresh(){
    try{render();}catch{root.textContent='无法读取本地档案，请检查浏览器存储权限。';}
  }
  refresh();
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
  window.addEventListener('storage',refresh);
})();
