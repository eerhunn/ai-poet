// Each plate is drawn in its own 480-unit circle. A repeatable seed keeps the engraving stable on revisit.
function etching(key,seed,dye,print){
 const repeat=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 const rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 const stroke=(d,a=1,fill='none')=>'<path d="'+d+'" opacity="'+a+'" fill="'+fill+'"/>';
 const circle=(x,y,r,c='none',a=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" opacity="'+a+'"/>';
 const turn=(d,a)=>'<g transform="rotate('+a+' 240 225)">'+d+'</g>';
 const dark='#142930',light='#edd098',accent=({blue:'#78b9eb',rose:'#d87876',sakura:'#ffd1c8',hibiscus:'#bd91df',whale:'#dce9e9',raven:'#071116'})[key]||light;
 const water=repeat(160,j=>{
  const y=306+rand()*140,x=rand()*455;
  return stroke('M'+x+' '+y+'q12 -2 '+(5+rand()*70)+' 0',.1+rand()*.32);
 });
 const pines=(x,y,z)=>'<g transform="translate('+x+' '+y+') scale('+z+')">'+stroke('M0 0l-1 -106 M-7 -87L0 -108 9 -87 4 -90 18 -65 9 -69 22 -46 11 -52 30 -23 9 -31 2 -23 -26 -22 -12 -44 -23 -40 -8 -65 -16 -59 -4 -86Z',.9,dark)+'</g>';
 const trees=repeat(11,j=>pines(122+j*24,298+rand()*8,.45+rand()*1.13));
 const blooms=()=>stroke('M232 248Q183 293 218 373M210 330Q104 319 143 275Q200 275 210 330M210 330L142 275M207 314Q251 264 310 277Q289 319 207 314L310 277',.93,dark)+repeat(key==='daffodil'?6:5,j=>turn(stroke('M240 225Q148 182 191 124Q213 105 240 126Q271 106 284 130Q307 170 240 225Z',.96,dark)+repeat(17,i=>stroke('M240 225Q'+(168+8*i)+' 161 '+(193+5.5*i)+' '+(137+Math.sin(i/5)*13),.36)),360*j/(key==='daffodil'?6:5)))+circle(240,225,key==='daffodil'?27:13,accent);
 const oak=()=>repeat(60,j=>{let x=rand()*195+145;return circle(x,215+rand()*63-Math.sin((x-140)/210*3.14)*95,12+rand()*23,dark,.71)})+stroke('M205 315Q239 294 219 236L163 195 228 228 240 166 246 249 324 184 252 260Q236 306 268 315Z',.92,dark);
 const sail=()=>stroke('M111 285Q245 315 375 273L329 310H160ZM244 294V115L328 260H248M232 136Q221 226 132 269L232 259Z',1,dark)+repeat(18,j=>stroke('M248 '+(131+j*7)+'l'+(j*4)+' 0',.55));
 const bird=()=>stroke('M76 317L177 253Q205 233 216 185C222 122 280 129 301 165L347 179 296 186C298 273 246 289 199 275L117 324 74 323Z',1,key==='raven'?accent:dark)+circle(273,163,4,light)+repeat(15,j=>stroke('M'+(227+j*3)+' 197Q262 250 '+(118+j*4)+' '+(293+j*1.8),.48))+stroke('M221 271L239 295 222 304M245 268L264 291 283 292 M71 350Q197 283 417 270M349 279L386 239');
 const h={
 moon:()=>circle(240,188,91,'url(#gold)')+repeat(130,j=>{const a=rand()*6.28,r=rand()*82;return circle(240+Math.cos(a)*r,188+Math.sin(a)*r,rand()*6,dark,.093)})+repeat(39,j=>stroke('M'+(216+rand()*30)+' '+(311+j*2.4)+'h'+(rand()*55),.54)),
 stars:()=>repeat(45,j=>{let x=rand()*257+111,y=rand()*148+102;return stroke('M'+x+' '+y+'l3 10 8 2 -8 1 -3 10 -2 -10 -7 -1 7 -2Z',rand(),light)}),
 willow:()=>stroke('M39 102Q170 65 334 163')+repeat(17,j=>stroke('M'+(91+j*14)+' '+(96+j*j*.195)+'q-43 83 6 '+(108+rand()*119)+'q-26 -16 -16 -56',.78)),
 boat:()=>stroke('M106 271Q259 314 367 269L326 313H146ZM167 286L182 233H274L303 284M174 258H288M310 294L342 160',1,dark),
 birds:()=>repeat(12,j=>{let x=110+j*19;return stroke('M'+x+' '+(140+Math.abs(j-5)*18)+'q19 -2 28 16q5 -19 26 -23l-25 33Z',.89,light)}),
 rain:()=>repeat(146,()=>stroke('M'+rand()*480+' '+rand()*327+'l-20 52',rand()*.8)),
 door:()=>stroke('M158 317V166A82 82 0 0 1 322 166V317ZM173 315V166A67 67 0 0 1 307 166V315M240 100V315M171 169H306M171 275H306',1,dark)+circle(221,232,8)+circle(257,232,8),
 sakura:blooms,blue:blooms,daffodil:blooms,rose:blooms,hibiscus:blooms,
 pond:()=>repeat(9,j=>'<ellipse cx="240" cy="275" rx="'+(11+j*j*2.3)+'" ry="'+(4+j*j*.58)+'" opacity=".8"/>')+circle(240,202,8,light),
 cicada:()=>stroke('M239 296L201 187Q191 128 239 131Q287 128 278 187ZM212 170Q115 179 121 321Q217 270 212 170ZM268 170Q363 179 359 321Q263 270 268 170ZM199 154H280M215 214H264M222 241H258',1,dark),
 snow:()=>repeat(6,j=>turn(stroke('M240 225V98M193 123L240 168L286 123M215 107L240 130L265 107M211 166L240 194L270 166'),j*60)),
 waste:()=>repeat(22,j=>stroke('M29 '+(174+j*7)+'Q188 '+(123+j*7)+' 266 '+(223+j*4)+'T470 '+(133+j*8),.65)),
 bird,raven:bird,
 albatross:()=>stroke('M39 141Q177 154 241 212Q294 150 444 139L302 210L261 249L274 278L216 267L223 246L172 198Z',1,dark),
 scent:()=>repeat(18,j=>stroke('M236 319C70 249 392 '+(192+j*6)+' '+(175+j*4)+' 98',.67)),
 street:()=>repeat(8,j=>stroke('M'+(45+j*46)+' 307v-'+(78+rand()*95)+'l23 -23 23 23V307Z',.9,dark))+stroke('M38 307H435M240 307L65 408M253 307L389 406'),
 forest:()=>trees,dark:()=>trees+pines(173,350,2.4)+pines(335,345,2.2),
 mill:()=>stroke('M194 347L215 191L240 169L266 191L286 347Z',1,dark)+repeat(4,j=>turn(stroke('M240 225L145 124L165 102L237 184Z',1,accent),j*90)),
 oak,olive:oak,winter:()=>trees+h.snow(),
 whale:()=>stroke('M58 243Q150 164 258 229Q367 254 364 178L317 128Q350 123 379 147Q405 123 433 128L383 182C392 303 165 331 68 279Z',1,accent)+circle(122,248,4,dark),
 isle:()=>trees+stroke('M56 313Q237 264 416 313Z',1,dark),
 maze:()=>repeat(11,j=>turn(stroke('M'+(237+j*11)+' '+(230+j*11)+'h-'+(15+j*22)+'v-'+(19+j*22)+'h'+(23+j*22)+'v'+(27+j*22)),33)),
 mirror:()=>repeat(8,j=>'<ellipse cx="240" cy="220" rx="'+(82+j*2)+'" ry="'+(113+j*2)+'"/>')+stroke('M211 242L281 151M209 261L277 172'),
 library:()=>repeat(3,j=>repeat(12,i=>stroke('M'+(117+i*20)+' '+(141+j*61)+'v54h16v-54Z m0 11h16',.96,dark))),
 butterfly:()=>repeat(2,j=>'<g transform="translate('+(480*j)+' 0) scale('+(1-2*j)+' 1)">'+stroke('M240 236Q73 16 125 174Q136 227 181 236Q110 286 198 318Q227 318 240 236L220 166',1,'#e4b842')+repeat(9,i=>'<path stroke="#805634" d="M239 237Q141 198 '+(124+i*6)+' '+(131+i*12)+'"/>')+'</g>'),
 village:()=>trees+stroke('M125 302V236L164 198L209 236V302ZM202 302V221L248 175L297 221V301ZM296 302V264L321 237L346 264V302Z',1,dark),
 sock:()=>stroke('M170 102H261V236Q373 254 347 296T177 311Q146 304 170 236ZM170 122H261M170 141H261M174 185L192 165L210 185L227 165L252 185',1,dark),
 wave:()=>repeat(22,j=>stroke('M32 '+(239+j*4)+'Q86 '+(285+j*4)+' 166 '+(218+j*4)+'T308 '+(185+j*5)+'T451 '+(227+j*4),.78)),
 paper:()=>stroke('M64 213L161 308H322L413 215L240 280ZM159 251L240 135L317 251M240 280V135',1,dark),
 reed:()=>stroke('M184 340L272 101L294 110L205 348ZM266 119L288 128M198 307L218 315',1,dark)+repeat(6,j=>circle(270-j*10,140+j*27,4,light)),
 sail
 };
 const main=print?'<g transform="translate(60 67) scale(1.2)" stroke="none">'+print.slice(print.indexOf('>')+1,print.lastIndexOf('</svg>'))+'</g>':h[key]();
 const ridges=repeat(3,j=>stroke('M0 330'+repeat(30,i=>'L'+(i*17)+' '+(247+j*28+rand()*15-56*Math.cos(i/5)))+'V344H0Z',.49,'#112836'));
 return `<svg viewBox="0 0 480 480" fill="none" stroke="${dye||light}" stroke-width="1.1">
 <defs><radialGradient id="gold"><stop stop-color="#fff5ce"/><stop offset=".9" stop-color="${accent}"/><stop offset="1" stop-color="#d2a266"/></radialGradient>
 <radialGradient id="wash"><stop stop-color="${dye||light}" stop-opacity=".24"/><stop offset="1" stop-color="#101128"/></radialGradient><clipPath id="disc"><circle cx="240" cy="240" r="209"/></clipPath></defs>
 ${circle(240,240,231,'none',.32)+circle(240,240,214,'none',.45)}
 <circle cx="240" cy="240" r="222" stroke-dasharray="1 8" opacity=".8" class="orbit"/>
 <g clip-path="url(#disc)">${circle(240,240,210,'url(#wash)')+repeat(160,j=>circle(rand()*480,rand()*420,rand()*1.3,light,rand()*.83))}
 ${print?ridges+water+main:main+ridges+water}</g>
 <path d="M240 0L244 11L254 15L244 19L240 31L236 19L226 15L236 11Z" fill="${accent}"/>${circle(240,464,4,accent)}</svg>`;
}
