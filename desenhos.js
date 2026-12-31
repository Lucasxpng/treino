/* Gatinho do dia, desenhado em SVG. */
(()=>{
const L=(pts,w,c,o)=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o?` opacity="${o}"`:''}/>`;
const C=(x,y,r,c,x2='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${x2}/>`;
const R=(x,y,w,h,c=EQ,r=4,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${x2}/>`;
const EQ='var(--eq)';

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
