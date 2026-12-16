(() => {
  const key = 'aipoet.preview.works.v1';
  function list() {
    const raw=localStorage.getItem(key);
    if(!raw) return [];
    const data=JSON.parse(raw);
    if(!Array.isArray(data)) throw new Error('无法读取本地档案。');
    return data.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));
  }
  function save(work) {
    const all=list(), i=all.findIndex(w=>w.id===work.id);
    const record={...work,createdAt:all[i]?.createdAt || work.createdAt,updatedAt:new Date().toISOString()};
    if(i<0)all.unshift(record);
    else all[i]=record;
    try {localStorage.setItem(key,JSON.stringify(all));}
    catch {throw new Error('归档失败，请检查浏览器存储空间与权限。');}
  }
  function href(work){
    return (work.mode==='direct'?'create.html':'explore.html')+'?work='+encodeURIComponent(work.id);
  }
  window.PoetArchive={list,get:id=>list().find(w=>w.id===id),save,href};
})();
