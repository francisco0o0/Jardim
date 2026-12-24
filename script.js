const $=s=>document.querySelector(s);
const MSG=["Para cada sorriso que você me proporcionou","Para cada momento bom que você me deu","Para cada lembrança que eu sempre vou guardar com carinho","Por todas as noites que você alegrou meu humor","Por cada momento difícil em que você esteve comigo","Por tudo que eu aprendi a sentir com você","Por todo o carinho que você me deu","Pela parte de mim que você tem guardada","Pelo tempo que nós passamos juntos","Por todo o amor que eu senti por você"];
// [x, y, tamanho] sobre cada botão da pintura (1672x941), 5 por grupo
const G=`62,850,70 190,842,70 135,705,62 88,585,55 33,508,42
265,680,62 188,590,55 150,555,42 372,697,45 410,780,55
550,858,45 490,803,40 462,752,22 345,745,28 232,770,30
677,642,30 731,650,28 756,610,24 797,667,30 725,695,24
825,628,24 891,624,24 888,702,28 853,690,22 915,672,22
945,700,22 968,712,22 997,697,22 1022,720,22 975,682,20
1212,743,30 1275,773,38 1242,702,24 1268,667,24 1292,655,32
1368,757,42 1402,708,42 1437,718,34 1435,625,30 1390,670,24
1528,808,70 1612,690,68 1530,625,62 1495,575,26 1461,560,28
1650,600,30 1580,660,24 1480,690,24 1455,770,28 1645,810,36`.split('\n').map(l=>l.split(' ').map(p=>p.split(',').map(Number)));
const petal='M0 0C-17-12-17-38 0-54C17-38 17-12 0 0Z';
const lily=`<g id="lily">${[0,120,240,60,180,300].map((a,i)=>`<g transform="rotate(${a})"><path d="${petal}" fill="url(#p)" stroke="#D65A85" stroke-width="1"/><path d="M0-4Q3-25 0-46" stroke="#AD496F" fill="none" opacity=".5"/><circle cx="${i%2?5:-5}" cy="-18" r="1.3" fill="#AD496F"/></g>`).join('')}${[-50,-15,20,55,160].map(a=>`<g transform="rotate(${a})"><path d="M0 0Q4-14 0-28" stroke="#A8BFA0" stroke-width="1.5" fill="none"/><ellipse cy="-29" rx="2" ry="4" fill="#874040"/></g>`).join('')}</g>`;
$('#svg').innerHTML=`<defs><radialGradient id="p" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="55"><stop stop-color="#FFF5F8"/><stop offset=".45" stop-color="#E88EAF"/><stop offset="1" stop-color="#F8BBD0"/></radialGradient><radialGradient id="glow"><stop offset=".3" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>${lily}</defs>`+
G.map((g,i)=>g.map(([x,y,s],j)=>`<g class="bud" data-g="${i}" transform="translate(${x} ${y})" style="--d:${j*.22}s"><circle class="halo" r="${Math.max(30,s)}"/><g transform="scale(${s/44}) rotate(${j*17-30}) scale(1 .9)"><use class="flower" href="#lily"/></g></g>`).join('')).join('');
// buquê: caules, folhas, lírios e laço
$('#bouquet').innerHTML=[[90,190],[170,90],[260,60],[350,95],[420,195],[150,210],[255,165],[355,215],[205,285],[310,290]].map(([x,y])=>`<path d="M250 440Q${(x+250)/2} 340 ${x} ${y}" stroke="#637D65" stroke-width="7" fill="none"/>`).join('')+
[-70,-40,40,70,-15,15].map(a=>`<path d="${petal}" fill="#A8BFA0" transform="translate(250 370) rotate(${a}) scale(1.1 3.6)"/>`).join('')+
[[90,190],[170,90],[260,60],[350,95],[420,195],[150,210],[355,215],[255,165],[205,285],[310,290]].map(([x,y],i)=>`<use href="#lily" transform="translate(${x} ${y}) rotate(${i*23-90}) scale(1.45)"/>`).join('')+
'<path d="M160 350L250 505 340 350Q250 410 160 350Z" fill="#FCE4EC"/><path d="M250 435C180 390 180 470 250 440C320 470 320 390 250 435L220 510M250 440L285 505" stroke="#D65A85" stroke-width="10" fill="none"/>';

const KEY='jardim-anny';
const fresh=()=>({done:0,bloom:false,bouquet:false,letter:false});
let save=fresh();try{save={...save,...JSON.parse(localStorage.getItem(KEY))}}catch{}
let step=save.done,timers=[];
const store=o=>{Object.assign(save,o);save.revealed=MSG.slice(0,save.done);try{localStorage.setItem(KEY,JSON.stringify(save))}catch{}};
const later=(f,t)=>timers.push(setTimeout(f,t));

function paint(){document.querySelectorAll('.bud').forEach(b=>{const g=+b.dataset.g,n=g===step;b.classList.toggle('open',g<step);b.classList.toggle('next',n);n?b.setAttribute('tabindex',0):b.removeAttribute('tabindex');b.setAttribute('role','button');b.setAttribute('aria-label','Lírio do grupo '+(g+1))})}
function say(t){const m=$('#msg');m.hidden=true;void m.offsetWidth;m.textContent=t;m.hidden=!t}
function focusGroup(){const g=G[Math.min(step,9)],x=g.reduce((a,p)=>a+p[0],0)/5;$('#scroll').scrollTo({left:x/1672*$('#stage').clientWidth-innerWidth/2,behavior:'smooth'})}
function open(b){if(!b||+b.dataset.g!==step)return;const i=step++;store({done:Math.max(save.done,step)});paint();say(MSG[i]);
 if(step<10)later(focusGroup,4500);else later(bloom,7000)}
function bloom(){say('');document.body.classList.add('bloomed');store({bloom:true});$('#scroll').scrollTo({left:($('#stage').clientWidth-innerWidth)/2,behavior:'smooth'});later(showBouquet,6500)}
function showBouquet(){$('#final').hidden=false;$('#gift').hidden=false;store({bouquet:true})}
function openLetter(){$('#letter').hidden=false;store({letter:true});setTimeout(()=>$('#env').classList.add('opened'),100)}
function restore(){step=save.done;paint();if(save.bouquet){document.body.classList.add('bloomed');showBouquet()}else if(step===10)later(save.bloom?showBouquet:bloom,2000),save.bloom&&document.body.classList.add('bloomed');else focusGroup()}

$('#svg').onclick=e=>open(e.target.closest('.bud'));
$('#svg').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(e.target.closest('.bud'))}};
const au=$('#music');au.volume=.6;
const label=()=>$('#play').textContent=au.paused?'Tocar':'Pausar';au.onplay=au.onpause=label;
$('#play').onclick=()=>au.paused?au.play():au.pause();
$('#vol').oninput=e=>au.volume=e.target.value; // no iPhone, o volume é o dos botões do aparelho
$('#enter').onclick=()=>{au.play().catch(label);$('#intro').classList.add('gone');$('nav').hidden=false;restore()};
$('#surprise').onclick=openLetter;
$('#close').onclick=()=>{$('#letter').hidden=true;$('#env').classList.remove('opened')};
$('#see').onclick=()=>$('#final').hidden=true;
$('#gift').onclick=()=>{$('#final').hidden=false};
$('#memo').onclick=()=>{$('#list').innerHTML=MSG.slice(0,save.done).map(t=>`<li>${t}</li>`).join('')||'<li>Toque em um lírio para começar.</li>';$('#book').showModal()};
$('#ok').onclick=()=>$('#book').close();
$('#replay').onclick=()=>{timers.forEach(clearTimeout);step=0;document.body.classList.remove('bloomed');$('#final').hidden=true;say('');paint();focusGroup()};
let sure=false;$('#reset').onclick=e=>{if(!sure){sure=true;e.target.textContent='Toque de novo para apagar tudo';return}try{localStorage.removeItem(KEY)}catch{}location.reload()};
for(let i=0;i<12;i++){const p=document.createElement('i');p.style.cssText=`left:${Math.random()*100}vw;animation-duration:${12+Math.random()*12}s;animation-delay:-${Math.random()*20}s`;$('#petals').append(p)}
paint();
