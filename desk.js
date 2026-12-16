// All previews are derived from the saved record. Editing stays in its original studio.
window.writingDesk=(()=>{
  const node=(tag,name,text)=>{
    const item=document.createElement(tag);item.className=name;
    if(text!=null)item.textContent=text;
    return item;
  };
  const types={classical:'中国古典诗词',haiku:'俳句 / 短歌',free:'现代自由诗',prose:'西方散文诗',sonnet:'十四行诗',aphoristic:'微型哲思诗'};
  function pages(w){
    if(w.mode==='direct')return w.poems.map((p,i)=>({
      title:p.title,lines:p.stanzas.map(s=>s.join('\n')).join('\n\n'),form:types[p.form]||p.form,
      locks:(w.locks?.[i]||'').split('\n').filter(Boolean),drafts:w.versionHistory[i].find(v=>v.id===w.currentVersionId?.[i])?.seq||w.versionHistory[i].length
    }));
    return ['eastern','haiku','western'].map((key,i)=>{
      const part=w.spark[key];
      return {title:part.title||part.kigo?.replace(/^季语[：:]\s*/,'')||'無題',lines:part.lines.join('\n'),
        form:['中国诗学','日本俳句','西方现代诗'][i],drafts:1+(w.spark.history?.length||0)};
    });
  }
  function inscribe(page){
    const lines=node('span','leaf-lines');
    for(const [i,str] of page.lines.split('\n').entries()){
      if(i)lines.append('\n');
      const kept=page.locks?.some(t=>str.includes(t));
      lines.append(node('span',kept?'underlined':'',str));
    }
    return lines;
  }
  function spread(book,compact=false){
    const group=node(compact?'button':'div','leaf-group');
    if(compact){group.type='button';group.setAttribute('aria-label','展开阅读 · '+book.title)}
    pages(book).forEach((p,i)=>{
      const page=node('span','folio-leaf');
      page.append(node('span','leaf-type',['Ⅰ','Ⅱ','Ⅲ'][i]+'　'+p.form),
        node('strong','leaf-name',p.title),inscribe(p),node('span','draft-num','第 '+p.drafts+' 稿'));
      group.append(page);
    });
    if(compact)group.onclick=()=>open(book);
    return group;
  }
  const reader=node('dialog','private-reader');
  reader.setAttribute('aria-labelledby','reader-heading');
  document.body.append(reader);
  reader.addEventListener('click',e=>{if(e.target===reader)reader.close()});
  function open(w){
    const inner=node('div','desk-reading '+w.mode),close=node('button','desk-close','×');
    close.setAttribute('aria-label','收起手稿');close.onclick=()=>reader.close();
    const heading=node('h2','desk-heading',w.title);
    heading.id='reader-heading';
    const context=node('p','desk-context',w.mode==='direct'?w.brief:[w.spark.starName,w.moodName,w.brief].filter(Boolean).join('　·　'));
    const edit=node('a','read-more',w.mode==='direct'?'进入修订与版本比较　↗':'展开意象、注释与修订　↗');
    edit.href=PoetArchive.href(w);
    inner.append(close,heading,context,spread(w),edit);
    reader.replaceChildren(inner);reader.showModal();reader.scrollTop=0;
  }
  function timeline(works,list){
    list.classList.add('ledger');
    const rows=[];
    for(const w of works){
      const first=pages(w)[0];
      rows.push({w,date:w.versionHistory?.[0]?.[0]?.createdAt||w.createdAt||w.updatedAt,mark:w.mode==='direct'?'双诗初稿':'三折初稿',line:w.brief||first.lines});
      if(w.mode==='direct'){
        w.versionHistory.flat().forEach(v=>{
          if(v.operation!=='initial'&&v.createdAt)rows.push({w,date:v.createdAt,mark:v.title+' · 第 '+v.seq+' 稿',line:v.stanzas.flat().join('　')});
        });
      }else{
        const history=w.spark.history||[];
        history.forEach((v,i)=>{
          const after=history[i+1]?.snapshot||w.spark;
          const part=['eastern','haiku','western'].find(k=>after[k].lines.join()!==v.snapshot[k].lines.join())||'eastern';
          rows.push({w,date:v.at,mark:v.operation+' · 第 '+(i+2)+' 稿',line:after[part].lines.join('　')});
        });
      }
    }
    let period;
    for(const entry of rows.sort((a,b)=>new Date(b.date)-new Date(a.date))){
      const date=new Date(entry.date),month=date.toLocaleString('en',{month:'long'}),year=date.getFullYear();
      if(period!==month+year){
        const head=node('div','ledger-year',year);
        head.append(node('i','',month));list.append(head);period=month+year;
      }
      const row=node('div','ledger-row');
      const link=node('a','',entry.w.title+'　↗');link.href=PoetArchive.href(entry.w);
      row.append(node('time','',date.toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'})),
        node('small','',entry.mark),node('blockquote','',entry.line),link);
      list.append(row);
    }
  }
  return {spread,timeline};
})();

