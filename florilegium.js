// Cut-paper forms and engraved lines. All shapes share the same 300 × 240 stage.
function ornament(key){
  const navy='#10112b', cream='#fff0ba', jade='#41bc9b',gold='#efae37', rose='#f56166';
  const times=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
  const group=(x,y,r,s,body,cls='')=>`<g class="${cls}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`;
  const path=(d,c,stroke='none',w=1)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>`;
  const line=(d,c=cream,w=1)=>path(d,'none',c,w);
  const dot=(x,y,r,c=gold)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const star=(x,y,r,c)=>group(x,y,0,r/10,path('M0 -12Q1 -1 10 0Q1 1 0 12Q-1 1 -10 0Q-1 -1 0 -12',c));
  const fan=(n,code)=>times(n,i=>group(0,0,360*i/n,1,code));
  const leaf=(x,y,a,s,c=jade)=>group(x,y,a,s,
    path('M0 0Q-37 -48 8 -94Q37 -37 0 0Z',c,navy,1.5)+line('M0 -3Q-5 -49 8 -92',navy,1.6)+
    times(9,i=>line('M0 '+(-6-i*8)+'l'+(-12+i*.6)+' -12m'+(13-i*.6)+' 11l14 -16',navy,.9)));
  const flower=(x,y,a,s,c,inside,n=5)=>group(x,y,a,s,
    fan(n,path('M0 0Q-45 -26 -43 -64Q-41 -94 -14 -91L0 -83 12 -95Q54 -90 39 -50Q31 -24 0 0Z',c,navy,1.5)+
    times(11,i=>line('M0 -4Q'+(i*7-38)+' -43 '+(i*6-30)+' '+(-68-Math.sin(i*.3)*12),inside,.98)))+
    dot(0,0,18,inside)+fan(19,line('M0 0Q4 -15 1 -30',cream,1.2)+dot(1,-29,2.6,gold))+dot(0,0,6,navy));
  const stem=line('M-22 230Q12 92 157 110Q236 118 263 56','#b17e58',7)+line('M29 157Q118 147 107 28M95 119Q169 102 229 188',gold,2);
  const leaves=leaf(110,165,-69,.95)+leaf(205,115,49,1.12,'#4ba690')+leaf(94,170,219,.81,'#78c078')+leaf(168,163,129,1.03)+leaf(86,115,-22,1.07,'#5aab79')+leaf(188,122,11,.94,'#68ae6f');
  function garden(c,c2,n){
    return leaves+flower(126,106,-18,.94,c,c2,n)+flower(206,151,4,.49,c,c2,n)+star(244,85,11,cream)+star(80,202,7,c);
  }
  function sun(stars){
    const rays=fan(24,line('M0 -71L0 -117M6 -79L12 -100',gold,1.2)+dot(0,-111,2.2,cream));
    return group(150,119,0,1,rays+dot(0,0,75,gold)+dot(0,0,72,navy)+(stars?
      fan(8,path('M0 -99L13 -29L0 0L-13 -29Z',gold,navy)+path('M0 -99V0L-13 -29Z',cream))+dot(0,0,22,rose)+star(0,0,14,navy):
      dot(0,0,67,cream)+dot(-19,-15,54,'#f6c264')+times(37,i=>dot(Math.sin(i*11)*Math.sqrt(i)*10,Math.cos(i*11)*Math.sqrt(i)*10,1+i%5,'#a14d3340'))),'roundel');
  }
  function butterfly(){
    const wing=path('M0 -8C-31 -88 -158 -130 -125 -48Q-118 -12 -63 13Q-110 29 -72 74Q-36 110 -12 49Z',navy,gold,2)+
      times(7,i=>path('M-4 5Q'+(-30-i*7)+' '+(-50+i*8)+' '+(-58-i*9)+' '+(-77+i*i*1.64)+'Q'+(-66-i*9)+' '+(-73+i*i*1.63)+' -4 5Z',i%2?'#ffb121':'#ffce38'))+
      path('M-10 12Q-41 12 -80 31Q-85 61 -54 76Q-26 74 -10 12Z','#ffad24')+
      times(6,i=>line('M-8 8L'+(-88+i*10)+' '+(25+i*14),navy,2))+
      times(8,i=>dot(-60-i*9,-85+i*i*1.52,2.8,cream))+
      times(6,i=>dot(-76+i*7,67+Math.sin(i*.5)*13,2.4,gold))+
      line('M-3 -23Q-3 -64 -31 -74',gold,1.3)+dot(-32,-74,2.7,cream);
    return group(156,123,13,1,'<g class="wing">'+wing+'</g><g transform="scale(-1 1)"><g class="wing">'+wing+'</g></g>'+path('M0 -29Q15 -17 0 58Q-15 -17 0 -29',gold)+dot(0,-29,6,cream));
  }
  function waves(){
    return times(4,k=>group(1,124+17*k,-3,1,
      path('M-4 36C68 65 88 -29 153 9Q125 5 126 24C140 70 207 -30 304 2Q281 2 270 19C248 55 172 51 123 45Q37 71 -4 36Z',['#54d8ca','#358dd3','#345ac9','#212a72'][k],navy,1)+
      times(4,i=>line('M9 '+(39+i*2)+'C50 '+(55+i*4)+' 93 '+(-10+i*7)+' 133 7M133 '+(34+i*2)+'C171 '+(65-i*2)+' 217 '+(1+i*5)+' 285 4',i%2?'#86e6cf':navy,1.1))+
      times(5,i=>dot(82+i*5,8+Math.sin(i*5)*9,1+i%3*.55,'#a9d4f4'))));
  }
  function whale(){
    return dot(91,85,58,'#e36b45')+waves()+group(140,111,-16,.97,
      path('M-126 -4Q-115 -72 -17 -37Q68 -4 101 -22Q74 -24 74 -79Q111 -72 119 -37Q128 -62 166 -60Q155 -24 123 -13Q68 85 -59 66Q-141 53 -126 -4Z','#b2dce0',navy,2)+
      path('M-125 -7Q-113 -64 -16 -36Q83 -1 114 -19Q71 26 -16 13Q-101 -13 -125 12Z','#fff3cd')+
      times(14,i=>line('M-119 '+(11+i*1.2)+'Q-92 '+(36+i*2.8)+' '+(-72+i*10)+' '+(58-i*3.4),navy,1.1))+
      times(33,i=>dot(-112+i*3,-15+Math.sin(i*9)*8,i%3*.75,'#7cabc2'))+
      path('M-15 14Q-3 47 36 83Q0 85 -39 27',cream,navy,1.5)+dot(-85,5,4,navy)+dot(-84,4,1.4,cream)+
      times(7,i=>line('M-52 -42Q'+(-81+i*9)+' -99 '+(-89+i*13)+' -77','#84dbce',1.3)));
  }
  const bird=(white=false)=>group(155,109,-12,1,
    path('M-32 -12Q-17 -72 69 -69Q48 -38 17 -17L108 84L8 52Q-55 58 -81 -13Q-88 -69 -47 -53Q-33 -45 -32 -12Z',white?cream:'#50cbab',navy,1.5)+
    times(10,i=>path('M-20 -5Q'+(17+i*7)+' -54 '+(92+i*4)+' '+(-91+i*12)+'Q'+(60+i*6)+' '+(-31+i*8)+' -20 1Z',white?'#d3d8ea':i<5?'#5b97ea':'#4863d8',navy,1.6))+
    path('M-53 7Q-37 45 0 51L87 107L21 94Q-33 78 -53 7Z',white?cream:'#ef7950',navy)+
    path('M-80 -39L-123 -36L-80 -26Z',gold)+dot(-64,-38,5,navy)+dot(-63,-39,2,cream)+
    times(7,i=>line('M10 '+(4+i*1.5)+'L'+(65+i*6)+' '+(43+i*6),navy)));
  const branches=(olive)=>times(7,i=>group(155,217,(i-3)*18,.89,line('M0 0Q8 -69 0 -144','#d48d5c',3)+
    times(6,j=>leaf(3,-65-j*13,(j%2?54:-54),.43,olive?'#a8c984':['#df6a46','#e6a442','#a9c261'][i%3]))+dot(0,-151,9,olive?'#7052ac':gold)));
  const land=dot(197,85,62,'#e68466')+path('M10 163L93 67L165 154L196 99L278 152L204 160L99 165Z','#287674')+waves();
  const boat=group(142,139,-9,1.07,path('M-115 -20L-53 28H52L122 -28L4 2L-8 -82L-53 -6Z',cream,navy,1.4)+path('M-115 -20L4 2L-53 28ZM4 2L52 28L122 -28Z','#e99355',navy)+path('M4 2L-8 -82L44 -7Z','#f5ca86',navy));
  const pictures={
    sakura:()=>stem+leaf(100,109,-31,.82)+leaf(198,112,50,.71)+
     [[62,125,.49],[98,61,.46],[147,125,.66],[222,80,.43],[226,176,.34],[48,182,.28]].map(([x,y,s],i)=>flower(x,y,i*22,s,i%2?'#fa949c':'#ffd5ba','#db4c6a')).join(''),
    stars:()=>sun(true),moon:()=>sun(false),butterfly,whale,
    paper:()=>land+boat,hibiscus:()=>garden('#db77fe','#7b257e',5),blue:()=>garden('#5a91fc','#162e90',6),
    rose:()=>garden('#fe5454','#9f1937',9)+flower(128,104,14,.48,'#fe655d','#91182b',6),
    bird:()=>leaf(154,190,-77,.88)+bird()+star(36,60,11,gold),
    albatross:()=>waves()+bird(true),oak:()=>branches(false),olive:()=>branches(true),
    wave:()=>sun(false)+waves(),isle:()=>land+times(4,i=>group(112+i*32,154,0,.7,path('M0 -115L-30 0H30Z','#9ac878',navy)+line('M0 -91V0',navy,2))),
    maze:()=>group(150,118,13,1,times(10,i=>group(0,0,i*90,1,line('M'+(1+i*10)+' '+(7+i*10)+'h-'+(9+i*20)+'v-'+(12+i*20)+'h'+(15+i*20)+'v'+(18+i*20),[gold,rose,cream][i%3],4)))+dot(0,0,6,cream)),
    mirror:()=>group(150,115,12,1,times(8,j=>`<ellipse cx="0" cy="0" rx="${66+j*3}" ry="${86+j*3}" stroke="${[gold,rose,navy][j%3]}" stroke-width="3" fill="none"/>`)+star(0,-17,34,cream)+star(18,40,10,gold)),
    mill:()=>dot(126,107,94,'#f69755')+path('M104 207L126 68L171 68L194 208Z',cream,navy)+group(146,100,18,1,fan(4,path('M0 0L-14 -26L-24 -95H8L4 0Z','#d74336',navy,2)+times(8,i=>line('M-16 '+(-40-i*7)+'h20',gold))))+dot(146,100,8,navy)
  };
  if(!pictures[key])return '';
  return '<svg viewBox="0 0 300 240" aria-hidden="true" focusable="false">'+pictures[key]()+'</svg>';
}

