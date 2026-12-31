/* Gatinho do dia: 12 ilustrações, cada uma com seu nome. A frase também muda a cada dia. */
(()=>{
const NOMES=['Paçoca','Nuvem','Cacau','Jabuticaba','Pitanga','Canela','Pingo','Algodão','Café','Caramelo','Biscoito','Farofa'];
const FRASES=['veio torcer por você.','guardou um lugar no jardim.','acha que você está ótima hoje.','só vai cochilar depois do seu treino.','ronrona a cada flor nova.','lembra: água também é treino.','está orgulhoso de você ter aparecido.','promete não derrubar os halteres.','se alongou antes de você.','quer ver esse jardim florido.','diz que devagar também vale.','trouxe sorte na patinha.','vai fiscalizar o descanso.'];
window.gato=dia=>{const n=dia%NOMES.length;return{nome:NOMES[n],frase:FRASES[dia%FRASES.length],src:`img/gato-${n}.webp`}};
})();
