(() => {
  const drawers = [
    ['works','hero-desk','初稿 · 修订稿','重读一首诗，看看它是怎么改成的。'],
    ['timeline','recent-tree','写作年表','顺着日期，回到当时写诗的那个夜晚。'],
    ['themes','recent-rain','雨 · 夜行 · 灯','从同一个意象，读到不同日子里的自己。'],
    ['collections','collections-books','夜行记','沿着目录，从第一首慢慢读到最后。'],
    ['capsules','capsule-envelope','写给以后的你','读信封上的日期，等一首诗重新打开。']
  ];
  document.body.dataset.view = new URLSearchParams(location.search).get('view') || 'home';
  const collage=document.querySelector('.ha-collage');
  if(!collage)return;
  const nav=document.querySelector('.ha-hero-index');
  for(const [id,picture,caption,hint] of drawers){
    const link=nav.querySelector('[data-shelf="'+id+'"]');
    const note=document.createElement('figure');
    note.className='print-proof';note.dataset.shelf=id;note.ariaHidden='true';
    note.innerHTML='<img alt="" src="archive-'+picture+'.webp"><figcaption>'+caption+'</figcaption>';
    collage.append(note);
    const activate=()=>{for(const fig of collage.querySelectorAll('.print-proof'))fig.classList.toggle('raised',fig===note)};
    link.onpointerenter=e=>{if(e.pointerType!=='touch')activate()};
    link.onfocus=activate;
    const section=document.getElementById(id);
    if(section){
      section.dataset.shelf=id;
      const label=section.querySelector('.ha-board-label');
      if(label){
        const copy=document.createElement('p');copy.className='shelf-tip';copy.textContent=hint;
        label.after(copy);
      }
    }
  }
  const clear=()=>collage.querySelectorAll('.raised').forEach(n=>n.classList.remove('raised'));
  nav.onpointerleave=clear;
  nav.onfocusout=e=>{if(!nav.contains(e.relatedTarget))clear()};
})();
