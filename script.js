const questions=[
{cat:'🎉 VARIADAS',q:'Menciona algo que haces apenas te despiertas.',a:[['Revisar el celular',32],['Ir al baño',25],['Lavarse los dientes',18],['Preparar café',13],['Apagar la alarma',12]]},
{cat:'🍽️ COMIDA',q:'Menciona algo que nunca falta en una fiesta mexicana.',a:[['Tacos',30],['Música',24],['Pastel',18],['Refresco',16],['Botanas',12]]},
{cat:'🎄 NAVIDAD',q:'Menciona algo que ponemos en el árbol de Navidad.',a:[['Esferas',34],['Luces',27],['Estrella',17],['Listones',12],['Adornos',10]]},
{cat:'😂 FAMILIA',q:'¿Qué dice una mamá cuando la casa está hecha un desastre?',a:[['¡Recojan!',30],['¡Esto no es un hotel!',25],['¡Ahorita van!',18],['¡Siempre es lo mismo!',15],['¡Voy a tirar todo!',12]]},
{cat:'🎅 NAVIDAD',q:'Menciona un personaje típico de la Navidad.',a:[['Santa Claus',40],['Rodolfo el reno',22],['Duende',16],['El Grinch',13],['Reyes Magos',9]]},
{cat:'✈️ VARIADAS',q:'Menciona algo que llevas cuando sales de viaje.',a:[['Ropa',34],['Celular',25],['Cargador',18],['Cepillo de dientes',13],['Dinero',10]]},
{cat:'🍴 CENA NAVIDEÑA',q:'Menciona algo que se sirve en la cena de Navidad.',a:[['Pavo',31],['Tamales',24],['Pierna',19],['Ensalada de manzana',16],['Romeritos',10]]},
{cat:'🤣 MOMENTOS',q:'Menciona una excusa para llegar tarde.',a:[['Había tráfico',35],['Me quedé dormido',25],['No encontraba las llaves',16],['Se me hizo tarde',14],['Había mucha fila',10]]},
{cat:'🎁 NAVIDAD',q:'¿Qué puedes encontrar debajo del árbol de Navidad?',a:[['Regalos',55],['Papel de regalo',15],['Juguetes',12],['Bolsas',10],['Zapatos',8]]},
{cat:'👨‍👩‍👧‍👦 FAMILIA',q:'Menciona algo por lo que discute una familia en una reunión.',a:[['Política',26],['Quién lava los platos',23],['Herencias/dinero',20],['La música',17],['Quién se lleva las sobras',14]]},
{cat:'🥳 AÑO NUEVO',q:'Menciona algo que la gente hace para recibir el Año Nuevo.',a:[['Comer 12 uvas',36],['Abrazarse',24],['Brindar',18],['Usar ropa de color',12],['Hacer propósitos',10]]},
{cat:'🎄 NAVIDAD',q:'Menciona algo que puede arruinar el intercambio de regalos.',a:[['Que no lleven regalo',30],['Regalo repetido',24],['Que no guste',20],['Que alguien lo robe/cambie',15],['Olvidar a quién te tocó',11]]}
];
let order=[...questions.keys()],idx=0,scores={A:0,B:0},strikes=0,roundAwarded=false,revealed=new Set();
function render(){const q=questions[order[idx]];document.getElementById('roundLabel').textContent=`RONDA ${idx+1} DE ${questions.length}`;document.getElementById('category').textContent=q.cat;document.getElementById('question').textContent=q.q;document.getElementById('board').innerHTML='';q.a.forEach((a,i)=>{const el=document.createElement('div');el.className='answer '+(revealed.has(i)?'revealed':'hidden');el.innerHTML=`<span class="num">${i+1}</span><span class="word">${a[0]}</span><span class="pts">${a[1]}</span>`;el.onclick=()=>toggleAnswer(i);document.getElementById('board').appendChild(el)});update();syncAnswersPanel();}
function update(){document.getElementById('scoreA').textContent=scores.A;document.getElementById('scoreB').textContent=scores.B;document.getElementById('roundPoints').textContent=questions[order[idx]].a.reduce((s,a,i)=>s+(revealed.has(i)?a[1]:0),0);for(let i=0;i<3;i++)document.getElementById('x'+i).classList.toggle('on',i<strikes)}
function toggleAnswer(i){if(revealed.has(i))return;revealed.add(i);render();beep(660,.09)}
function revealAll(){questions[order[idx]].a.forEach((_,i)=>revealed.add(i));render();beep(780,.14)}
function addStrike(team){if(strikes<3){strikes++;update();beep(170,.2);if(strikes===3)showModal('¡Tres errores!','La ronda queda abierta para el robo del otro equipo. Revelen las respuestas y decidan quién se lleva los puntos.')}}
function resetStrikes(){strikes=0;update()}
function adjustScore(team,n){scores[team]=Math.max(0,scores[team]+n);update()}
function applyCustomScore(team){const field=document.getElementById('custom'+team);const raw=field.value.trim();if(!/^[+-]\d+$/.test(raw)){showModal('Formato no válido','Escribe un signo + o - seguido de una cantidad. Ejemplos: +25 o -15.');field.focus();return}const amount=Number(raw);if(!Number.isSafeInteger(amount)||amount===0){showModal('Cantidad no válida','Escribe una cantidad distinta de cero, por ejemplo +25 o -15.');field.focus();return}scores[team]=Math.max(0,scores[team]+amount);field.value='';update()}
function awardRound(team){if(roundAwarded){showModal('Ronda ya sumada','Esta ronda ya fue asignada. Pasa a la siguiente pregunta para continuar.');return}let pts=questions[order[idx]].a.reduce((s,a,i)=>s+(revealed.has(i)?a[1]:0),0);if(!pts){showModal('Todavía no hay puntos','Primero revela al menos una respuesta.');return}scores[team]+=pts;roundAwarded=true;update();showModal('¡Puntos para '+document.getElementById('name'+team).value+'!','Se sumaron '+pts+' puntos. ¡Que siga la competencia!')}
function nextQuestion(){if(idx===questions.length-1){const a=scores.A,b=scores.B;showModal(a===b?'¡EMPATE!':a>b?`🏆 ¡Gana ${document.getElementById('nameA').value}!`:`🏆 ¡Gana ${document.getElementById('nameB').value}!`,`Marcador final: ${document.getElementById('nameA').value} ${a} — ${b} ${document.getElementById('nameB').value}. ¡Gracias por jugar!`);return}idx++;revealed=new Set();strikes=0;roundAwarded=false;render()}
function resetGame(){if(!confirm('¿Seguro que quieres reiniciar todos los puntos y volver a la primera pregunta?'))return;idx=0;scores={A:0,B:0};strikes=0;revealed=new Set();roundAwarded=false;render()}
function showModal(t,m){document.getElementById('modalTitle').textContent=t;document.getElementById('modalText').textContent=m;document.getElementById('modal').classList.add('show')}
function closeModal(){document.getElementById('modal').classList.remove('show')}
function toggleFullscreen(){if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()}
function beep(freq,dur){try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=freq;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.07,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+dur);o.start();o.stop(c.currentTime+dur)}catch(e){}}
render();


// Panel integrado: no usa ventanas emergentes, compatible con Brave y Safari móvil.
let answersHidden=false;
function openAnswersTab(){
 const panel=document.getElementById('answersPanel'); if(!panel)return;
 answersHidden=false; panel.classList.add('show'); panel.setAttribute('aria-hidden','false');
 document.body.classList.add('answers-open'); syncAnswersPanel();
}
function closeAnswersPanel(){
 const panel=document.getElementById('answersPanel'); if(!panel)return;
 panel.classList.remove('show'); panel.setAttribute('aria-hidden','true');
 document.body.classList.remove('answers-open');
}
function toggleAnswersVisibility(){answersHidden=!answersHidden;syncAnswersPanel();}
function syncAnswersPanel(){
 const panel=document.getElementById('answersPanel'); if(!panel)return;
 const q=questions[order[idx]];
 document.getElementById('answersTitle').textContent=`Respuestas de la ronda ${idx+1}`;
 document.getElementById('answersQuestion').textContent=q.q;
 const list=document.getElementById('answersList'); list.innerHTML='';
 q.a.forEach((a,i)=>{
  const li=document.createElement('li');
  const n=document.createElement('span'); n.className='number'; n.textContent=i+1;
  const answer=document.createElement('span'); answer.className='answer-text'; answer.textContent=a[0];
  const pts=document.createElement('strong'); pts.className='points'; pts.textContent=`${a[1]} pts`;
  li.append(n,answer,pts); list.appendChild(li);
 });
 list.classList.toggle('is-hidden',answersHidden);
 document.getElementById('answersToggle').textContent=answersHidden?'Revelar respuestas':'Esconder las respuestas';
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAnswersPanel();});
