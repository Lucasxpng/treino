/* Desenhos próprios deste projeto: figura feminina dos exercícios e gatinho do dia. */
(()=>{
const L=(pts,w,c,o)=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o?` opacity="${o}"`:''}/>`;
const C=(x,y,r,c,x2='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
const R=(x,y,w,h,c=EQ,r=4,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${x2}/>`;
const SK='#c98a68',SK2='#a86f52',HA='#4a2a2e',TOP='var(--ac)',LG='var(--leg)',LG2='var(--leg2)',EQ='var(--eq)',MT='var(--metal)';
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];

/* h cabeça, s ombro, p quadril, k joelho, f pé, e cotovelo, m mão; sufixo 2 = lado de trás.
   t = direção do rabo de cavalo, toe = direção do pé. */
function moca(q){
  const toe=q.toe||[9,1],toe2=q.toe2||toe,t=q.t||[-1,.5];
  const leg=(s,k,f,c,d)=>L([s,k],13,c)+L([k,f],10,c)+L([f,[f[0]+d[0],f[1]+d[1]]],8,'var(--shoe)');
  const arm=(s,e,m,c)=>L([s,e,m],7,c)+C(m[0],m[1],4,c);
  const s1=q.sa||q.s,s2=q.sb||q.s,p1=q.pa||q.p,p2=q.pb||q.p;
  const [hx,hy]=q.h;
  const tail=`<path d="M${hx+t[0]*7} ${hy+t[1]*7-4}q${t[0]*16} ${t[1]*6-4} ${t[0]*13-t[1]*3} ${t[1]*14+9}" fill="none" stroke="${HA}" stroke-width="8" stroke-linecap="round"/>`;
  const face=q.front
    ?C(hx,hy,11,HA)+C(hx,hy+2,9,SK)+`<path d="M${hx-9} ${hy}q2-10 9-9q8-1 9 9q-8-1-11-6q-2 5-7 6z" fill="${HA}"/>`+C(hx-3.5,hy+2,1.3,HA)+C(hx+3.5,hy+2,1.3,HA)+`<path d="M${hx-3} ${hy+6}q3 2.5 6 0" stroke="${HA}" stroke-width="1.2" fill="none" stroke-linecap="round"/>`
    :C(hx,hy,10.5,SK)+`<path d="M${hx-10.5} ${hy+3}C${hx-14} ${hy-15} ${hx+12} ${hy-17} ${hx+10} ${hy-3}C${hx+3} ${hy-3} ${hx-2} ${hy-6} ${hx-3} ${hy+1}C${hx-4} ${hy+7} ${hx-9} ${hy+8} ${hx-10.5} ${hy+3}z" fill="${HA}"/>`;
  return (q.k2?leg(p2,q.k2,q.f2,LG2,toe2):'')+(q.e2?arm(s2,q.e2,q.m2,SK2):'')
    +(q.front?tail:'')
    +L([q.s,q.p],15,SK)+L([q.s,mix(q.s,q.p,.6)],17,TOP)+L([mix(q.s,q.p,.82),q.p],17,LG)
    +(q.front?L([s1,s2],10,TOP)+L([p1,p2],12,LG):'')
    +leg(p1,q.k,q.f,LG,toe)+(q.front?'':tail)+face+(q.e?arm(s1,q.e,q.m,SK):'');
}
/* visão de frente: espelha o lado esquerdo */
function frente(q){
  const m=p=>[200-p[0],p[1]],sw=q.sw||11,hw=q.hw||7;
  return moca({front:1,toe:[-5,0],toe2:[5,0],t:[1,.4],...q,sa:[q.s[0]-sw,q.s[1]+2],sb:[q.s[0]+sw,q.s[1]+2],pa:[q.p[0]-hw,q.p[1]],pb:[q.p[0]+hw,q.p[1]],k2:m(q.k),f2:m(q.f),e2:m(q.e),m2:m(q.m)});
}
const halter=([x,y],v)=>v?L([[x,y-7],[x,y+7]],4,MT)+R(x-8,y-12,16,7,EQ,3)+R(x-8,y+5,16,7,EQ,3)
  :L([[x-8,y],[x+8,y]],4,MT)+R(x-12,y-7,7,14,EQ,3)+R(x+5,y-7,7,14,EQ,3);
const anilha=([x,y],r=19)=>C(x,y,r,EQ,'opacity=".55"')+C(x,y,r,'none',`stroke="${EQ}" stroke-width="4"`)+C(x,y,4,MT);
const cabo=(a,b)=>L([a,b],2,MT)+C(a[0],a[1],4,MT);

/* cada exercício: f = posição (0 início, 1 movimento) */
const EX={
'Barbell-Hip-Thrust':f=>{const p=f?[108,96]:[100,126];
  return R(34,98,40,12)+L([[42,110],[42,138]],6,EQ)+L([[66,110],[66,138]],6,EQ)
  +moca({h:[52,82],s:[70,92],p,k:f?[146,96]:[134,100],f:[148,136],e:f?[88,104]:[84,112],m:[p[0]-2,p[1]-10],t:[-1,.8]})
  +anilha([p[0],p[1]-9],18)},
'Stiff-Legged-Dumbbell-Deadlift':f=>moca(f
  ?{h:[134,64],s:[120,73],p:[82,84],k:[98,110],f:[103,136],e:[121,94],m:[122,113],k2:[92,110],f2:[96,136],t:[-1,-.3]}
  :{h:[101,27],s:[100,45],p:[99,82],k:[101,109],f:[101,136],e:[102,68],m:[105,89],k2:[95,109],f2:[94,136]})
  +halter(f?[122,114]:[105,90]),
'Split-Squat-with-Dumbbells':f=>{const s=f?[106,68]:[106,42],m=[s[0]+3,s[1]+45];
  return R(30,104,36,10)+L([[38,114],[38,138]],6,EQ)+L([[58,114],[58,138]],6,EQ)
  +moca({h:[s[0]+3,s[1]-17],s,p:f?[100,102]:[103,78],k:f?[132,108]:[115,107],f:[120,136],k2:f?[88,130]:[88,108],f2:[56,99],toe2:[-8,2],e:[s[0]+1,s[1]+23],m})+halter(m)},
'Thigh-Abductor':f=>{const k=f?[60,108]:[88,112],ft=f?[66,136]:[87,136];
  return R(78,52,44,56,EQ,14,'opacity=".45"')+R(70,104,60,12)+L([[100,116],[100,138]],8,EQ)
  +frente({h:[100,78],s:[100,84],p:[100,101],k,f:ft,e:[80,98],m:[91,109],t:[1,-.6]})
  +`<path d="M146 40q16 14 12 36m-7-7l7 8 6-9" fill="none" stroke="var(--ac)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
  +[k[0]-11,200-k[0]+3].map(x=>R(x,k[1]-13,8,26,MT)).join('')},
'Lying-Leg-Curls':f=>{const ft=f?[128,52]:[174,96],r=f?[ft[0]-8,ft[1]+2]:[ft[0]-1,ft[1]-8];
  return R(52,100,92,11)+L([[62,111],[62,138]],6,EQ)+L([[132,111],[132,138]],6,EQ)+L([[140,96],r],4,MT)
  +moca({h:[42,82],s:[60,90],p:[105,91],k:[138,95],f:ft,e:[58,108],m:[46,110],toe:f?[8,-2]:[5,7],t:[-.4,1]})
  +C(r[0],r[1],7,MT)},
'Wide-Grip-Lat-Pulldown':f=>{const m=f?[66,66]:[56,20],e=f?[64,92]:[68,42];
  return L([[100,2],[100,m[1]]],2,MT)+R(78,108,44,10)+L([[100,118],[100,138]],8,EQ)
  +frente({h:[100,52],s:[100,69],p:[100,104],k:[87,114],f:[84,137],e,m,t:[1,.6]})
  +L([[m[0]-14,m[1]+5],[m[0],m[1]],[200-m[0],m[1]],[214-m[0],m[1]+5]],4,MT)+R(68,101,64,9,EQ)},
'Seated-Cable-Rows':f=>{const m=f?[84,88]:[118,82];
  return R(44,112,66,10)+L([[52,122],[52,138]],6,EQ)+L([[100,122],[100,138]],6,EQ)+R(150,88,9,34)+L([[176,40],[176,138]],7,EQ)+cabo([176,96],m)
  +moca({h:[f?68:80,52],s:[f?68:78,70],p:[72,105],k:[110,88],f:[141,106],toe:[4,-8],e:f?[52,94]:[97,84],m})+L([[m[0],m[1]-6],[m[0],m[1]+6]],5,MT)},
'Leverage-Incline-Chest-Press':f=>{const m=f?[118,48]:[88,76];
  return L([[52,62],[74,110]],13,EQ)+R(66,112,36,10)+L([[82,122],[82,138]],7,EQ)+L([[168,138],m],5,MT)+C(168,134,6,EQ)
  +moca({h:[56,50],s:[66,70],p:[84,106],k:[118,106],f:[121,136],e:f?[94,66]:[66,96],m})+C(m[0],m[1],6,EQ)},
'Dumbbell-Shoulder-Press':f=>{const m=f?[82,18]:[64,52],e=f?[72,46]:[64,82];
  return R(82,56,36,60,EQ,12,'opacity=".45"')+R(72,110,56,11)+L([[100,121],[100,138]],8,EQ)
  +frente({h:[100,52],s:[100,70],p:[100,108],k:[82,116],f:[80,137],e,m})+halter(m)+halter([200-m[0],m[1]])},
'Dumbbell-Bicep-Curl':f=>{const m=f?[119,52]:[105,91];
  return moca({h:[101,27],s:[100,45],p:[99,82],k:[101,109],f:[101,136],k2:[95,109],f2:[94,136],e:[101,69],m})+halter(m)},
'Triceps-Pushdown---Rope-Attachment':f=>{const m=f?[112,93]:[127,60];
  return L([[170,6],[170,138]],7,EQ)+L([[170,8],[134,8]],5,EQ)+cabo([134,10],m)
  +moca({h:[104,28],s:[100,46],p:[95,82],k:[100,109],f:[99,136],k2:[93,109],f2:[90,136],e:[104,70],m})+L([[m[0]-4,m[1]+9],m,[m[0]+5,m[1]+8]],4,HA)},
'Plank':f=>R(20,136,165,5,EQ,2,'opacity=".6"')+moca(f
  ?{h:[48,102],s:[64,108],p:[107,116],k:[136,123],f:[165,130],toe:[2,6],e:[64,131],m:[44,132],t:[-.2,1]}
  :{h:[48,100],s:[64,108],p:[106,110],k:[124,132],f:[154,128],toe:[8,2],e:[64,131],m:[44,132],t:[-.2,1]}),
'Leg-Press':f=>{const ft=f?[134,66]:[108,88];
  return L([[24,70],[78,132]],14,EQ)+R(66,128,34,10)+L([[82,136],[176,44]],5,MT,.6)
  +moca({h:[38,72],s:[50,88],p:[78,120],k:f?[104,92]:[79,86],f:ft,toe:[-5,-6],k2:[108,112],f2:[122,135],toe2:[8,1],e:[64,112],m:[80,128]})
  +L([[ft[0]-12,ft[1]-18],[ft[0]+19,ft[1]+13]],9,EQ)},
'Plie-Dumbbell-Squat':f=>{const d=f?26:0,m=[96,88+d];
  return frente({h:[100,24+d],s:[100,42+d],p:[100,78+d],hw:8,k:f?[60,106]:[76,107],f:[58,137],toe:[-9,0],toe2:[9,0],e:[82,66+d],m})+halter([100,97+d],1)},
'Side-Leg-Raises':f=>R(16,135,172,6,EQ,3,'opacity=".6"')+moca({h:[34,108],s:[52,118],p:[100,121],k2:[132,127],f2:[165,129],toe2:[8,2],
  k:f?[129,98]:[134,117],f:f?[161,78]:[169,119],toe:[7,f?-3:3],e2:[34,130],m2:[26,114],e:[70,108],m:[80,130],t:[-.3,1]}),
'Single-Leg-Leg-Extension':f=>{const ft=f?[147,92]:[113,130];
  return L([[56,44],[62,102]],13,EQ)+R(56,102,56,10)+L([[80,112],[80,138]],8,EQ)
  +moca({h:[67,34],s:[66,53],p:[73,95],k:[111,95],f:ft,toe:f?[3,-8]:[9,2],k2:[104,101],f2:[100,132],e:[72,76],m:[80,100]})
  +C(ft[0]+(f?-4:8),ft[1]-(f?9:7),7,MT)},
'Standing-Calf-Raises':f=>{const y=f?-10:0;
  return R(96,128,40,11)+L([[142,40+y],[142,138]],6,EQ)+L([[104,44+y],[142,46+y]],5,EQ)
  +moca({h:[101,19+y],s:[100,37+y],p:[99,74+y],k:[100,99+y],f:[99,123+y],toe:f?[6,9]:[10,1],k2:[95,99+y],f2:[93,123+y],e:[110,56+y],m:[116,44+y]})}
};
window.desenho=(nome,f)=>`<svg viewBox="0 -8 200 158" aria-hidden="true">${R(8,139,184,3,EQ,1.5,'opacity=".35"')}${EX[nome](f)}</svg>`;

/* ---------- gatinho do dia ---------- */
const PELO=[['#f2a65a','#d9833a','l'],['#9aa0ad','#777e8d','l'],['#3d3a45','#3d3a45',''],['#fbf7f0','#fbf7f0',''],['#e9cfa6','#d2b183','l'],['#3d3a45','#fbf7f0','s'],['#fbf7f0','#f2a65a','c'],['#efe2cf','#6d5248','m']];
const NOMES=['Paçoca','Jujuba','Mingau','Canela','Pipoca','Amora','Biscoito','Pitanga','Nuvem','Cacau','Tapioca','Farofa','Mel','Ameixa','Pudim','Cookie','Lua','Caramelo','Fubá','Jabuticaba','Café','Marmelada','Pingo','Sushi','Quindim','Hortelã','Brigadeiro','Milho','Fiapo','Romeu','Julieta'];
const FRASES=['veio torcer por você.','guardou um lugar no jardim.','acha que você está ótima hoje.','só vai cochilar depois do seu treino.','ronrona a cada flor nova.','lembra: água também é treino.','está orgulhoso de você ter aparecido.','promete não derrubar os halteres.','se alongou antes de você.','quer ver esse jardim florido.','diz que devagar também vale.','trouxe sorte na patinha.','vai fiscalizar o descanso.'];
window.gato=(dia,feliz)=>{
  const [c,c2,m]=PELO[dia%PELO.length],ac=dia%5,T='stroke="var(--fio)" stroke-width="1.5"';
  const marcas={l:`<path d="M44 22v9M50 20v11M56 22v9" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>`,
    s:`<path d="M50 36C40 46 36 60 50 64C64 60 60 46 50 36z" fill="${c2}"/><ellipse cx="50" cy="84" rx="12" ry="13" fill="${c2}"/>`,
    c:`<path d="M24 40Q22 16 30 18L46 28Q42 46 24 46z" fill="${c2}"/><path d="M76 44Q80 18 70 18L58 26Q60 40 76 44z" fill="#3d3a45"/>`,
    m:`<ellipse cx="50" cy="52" rx="17" ry="14" fill="${c2}" opacity=".85"/><path d="M29 36L27 19L40 27zM71 36L73 19L60 27z" fill="${c2}"/>`,'':''}[m];
  const olho=c==='#3d3a45'?'#ffd75e':'#2f2a33';
  const olhos=feliz?`<path d="M35 46q5-6 10 0M55 46q5-6 10 0" stroke="${olho}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    :`<g class="olhos">${C(40,45,4,olho)}${C(60,45,4,olho)}${C(41.5,43.5,1.3,'#fff')}${C(61.5,43.5,1.3,'#fff')}</g>`;
  const extra=['',
    `<path d="M24 31Q50 18 76 31" stroke="var(--ac)" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    `<path d="M50 68L37 61V77zM50 68L63 61V77z" fill="var(--ac)"/>${C(50,69,4,'var(--sun)')}`,
    `<g transform="translate(72 26)">${[0,72,144,216,288].map(a=>`<ellipse cy="-5" rx="4" ry="5" fill="var(--li)" transform="rotate(${a})"/>`).join('')}${C(0,0,3,'var(--sun)')}</g>`,
    `<g transform="translate(50 92)">${L([[-14,0],[14,0]],4,'var(--metal)')}${R(-20,-8,8,16,'var(--ac)',3)}${R(12,-8,8,16,'var(--ac)',3)}</g>`][ac];
  return {nome:NOMES[dia%NOMES.length],frase:FRASES[dia%FRASES.length],svg:`<svg viewBox="0 0 100 100" aria-hidden="true">
<path class="rabo" d="M70 90Q94 90 88 66" stroke="${m==='m'?c2:c}" stroke-width="9" fill="none" stroke-linecap="round"/>
<ellipse cx="50" cy="80" rx="25" ry="19" fill="${c}" ${T}/>
<path d="M23 42L22 10L44 24Q50 23 56 24L78 10L77 42Q80 68 50 68Q20 68 23 42z" fill="${c}" ${T}/>
<path d="M27 28L27 17L36 23zM73 28L73 17L64 23z" fill="#f2a2a8"/>${marcas}${olhos}
<path d="M47 53h6l-3 3.5z" fill="#e5737f"/><path d="M50 56q-3 5-7 2M50 56q3 5 7 2" stroke="${m==='m'?'#fff':olho}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
<path d="M32 53L15 50M32 57L16 60M68 53L85 50M68 57L84 60" stroke="var(--fio)" stroke-width="1.2" stroke-linecap="round"/>
<ellipse cx="39" cy="96" rx="8" ry="4" fill="${m==='s'?c2:c}" ${T}/><ellipse cx="61" cy="96" rx="8" ry="4" fill="${m==='s'?c2:c}" ${T}/>${extra}</svg>`};
};
})();
