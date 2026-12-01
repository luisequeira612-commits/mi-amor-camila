const reasons = [
"Me haces feliz.","Me encanta tu personalidad.","Me tratas con mucho cariño.","Tenemos muchas cosas en común.","Me alegra saber que me amas.","Me gusta hablar contigo.","Haces especiales mis días normales.","Me gusta conocerte cada día más.","Me haces sonreír.","Me ilusiona nuestro futuro.",
"Contigo puedo compartir mis pensamientos.","Me gusta cómo eres.","Valoro el cariño que me das.","Me encanta nuestra conexión.","Me gusta aprender cosas de ti.","Me haces sentir querido.","Me alegra recibir tus mensajes.","Disfruto nuestras conversaciones.","Me gusta que podamos acercarnos poco a poco.","Eres alguien muy especial para mí.",
"Me gusta pensar en nosotros.","Me emociona lo que estamos construyendo.","Me gusta compartir mis días contigo.","Tu presencia me alegra.","Me encanta descubrir nuestras coincidencias.","Me gusta escucharte.","Me importa cómo te sientes.","Quiero verte cumplir tus sueños.","Me gusta hacerte sonreír.","Me nace cuidarte.",
"Me gusta la confianza que vamos creando.","Me encanta cuando hablamos de cualquier cosa.","Me gusta que seas parte de mi vida.","Me haces mirar el futuro con ilusión.","Me gusta dedicarte tiempo.","Me encanta saber de ti.","Me gusta compartir momentos contigo.","Me haces sentir afortunado.","Me gusta la forma en que conectamos.","Me importa nuestra historia.",
"Me gusta imaginar nuevas experiencias contigo.","Me encanta que seas tú misma.","Me gusta la alegría que me das.","Me haces querer ser mejor compañero.","Me gusta construir recuerdos contigo.","Me encanta cuando coincidimos en algo.","Me gusta que podamos aprender juntos.","Me importa cuidar lo que tenemos.","Me gusta tenerte presente.","Me encanta decirte mi amor.",
"Me gusta pensar en nuestro primer encuentro.","Me alegra que TikTok nos haya cruzado.","Me gusta cómo una charla se volvió algo especial.","Me encanta que nos hayamos acercado.","Me gusta que podamos hablar en privado.","Me importan tus palabras.","Me gusta compartir mis buenas noticias contigo.","Quiero acompañarte en los días complicados.","Me gusta celebrar tus logros.","Me encanta imaginarte sonriendo.",
"Me gusta que tengamos sueños por compartir.","Me hace feliz elegirte cada día.","Me gusta la ternura de nuestros momentos.","Me encanta cuando me cuentas tus cosas.","Me gusta descubrir lo que te hace feliz.","Me importa respetar tus tiempos.","Me gusta que seas parte de mis planes.","Me encanta pensar en un hogar contigo.","Me ilusiona la idea de casarme contigo.","Me emociona imaginar nuestra familia.",
"Me gusta que podamos hablar con sinceridad.","Me encanta tu manera de tratarme.","Me gusta que podamos reír juntos.","Me haces sentir acompañado.","Me gusta conocer tus gustos.","Me importa tu tranquilidad.","Me encanta que seas mi persona especial.","Me gusta imaginar viajes contigo.","Me ilusionan las pequeñas cosas que viviremos.","Me gusta pensar en nuestras futuras fotos.",
"Me encanta que esta historia sea nuestra.","Me gusta tener motivos para escribirte.","Me haces valorar más los detalles.","Me gusta demostrarte mi cariño.","Me importa que te sientas amada.","Me encanta poder decirte lo que siento.","Me gusta que cada día podamos acercarnos más.","Me ilusiona seguir creando nuestra historia.","Me haces agradecer que nos hayamos conocido.","Porque eres tú, mi amor.",
"Porque me inspiras a cuidar lo que sentimos.","Me gusta compartir contigo incluso los momentos sencillos.","Quiero seguir encontrando nuevas razones para sonreír contigo.","Me encanta que podamos crear algo que sea solo nuestro.","Me gusta la ilusión que despiertas en mí.","Me importa que podamos crecer sin dejar de apoyarnos.","Me haces sentir que vale la pena construir algo bonito.","Me gusta imaginar todas las conversaciones que aún tendremos.","Quiero seguir sumando momentos felices a nuestra historia.","Porque cada día encuentro algo nuevo que apreciar de ti."
];
const promises = [
"Escucharte con atención.","Hablarte con respeto, incluso al estar en desacuerdo.","Ser honesto contigo.","Cuidar la confianza que construyamos.","Tomar en serio tus sentimientos.","Respetar tus límites.","No burlarme de tus inseguridades.","Hablar de los problemas sin insultos.","Reconocer cuando me equivoque.","Pedirte perdón con sinceridad.",
"Valorar tu tiempo.","Apoyar tus metas.","Celebrar tus logros.","Acompañarte cuando tengas un día difícil.","Preguntarte cómo estás y escucharte de verdad.","No dar por sentado tu cariño.","Ser claro con mis intenciones.","Compartir contigo mis pensamientos.","Respetar tus decisiones.","Cuidar nuestras conversaciones.",
"Buscar soluciones contigo.","No usar el silencio para castigarte.","Darte espacio cuando lo necesites.","Ser paciente mientras aprendemos juntos.","Hablarte con cariño.","Cuidar los detalles pequeños.","Recordar las cosas que son importantes para ti.","No comparar nuestra relación con otras.","Construir confianza con hechos.","Ser responsable de mis palabras.",
"Decirte la verdad aunque sea difícil.","No prometer lo que no puedo cumplir.","Cumplir los acuerdos que hagamos.","Hacer tiempo para nosotros.","Respetar tus opiniones.","Escuchar antes de sacar conclusiones.","No minimizar lo que sientes.","Celebrar tus alegrías contigo.","Acompañarte sin intentar controlarte.","Cuidar nuestra privacidad.",
"Resolver los desacuerdos con calma.","No dejar que el orgullo hable por mí.","Reconocer tus esfuerzos.","Agradecer tus muestras de cariño.","Ser considerado contigo.","Apoyarte sin apagar tu independencia.","Compartir responsabilidades.","Mantener una comunicación sincera.","Aprender de nuestros errores.","Elegirte con intención cada día.",
"Preguntar en vez de asumir.","Respetar tus amistades y tus espacios.","Ser leal a nuestra relación.","Cuidar la manera en que te hablo.","No esconder asuntos importantes.","Tener detalles sin esperar algo a cambio.","Animarte cuando dudes de ti.","Recordarte lo valiosa que eres.","Escuchar tus sueños.","Compartir también mis preocupaciones.",
"Hablar de nuestro futuro con honestidad.","Tomar decisiones importantes en equipo.","Respetar nuestros ritmos.","No presionarte para sentir o hacer algo.","Ser constante en mi cariño.","Proteger el tiempo que compartimos.","Buscar momentos para reír juntos.","Aprender cómo te gusta recibir cariño.","No dejar conversaciones importantes pendientes por orgullo.","Ser justo cuando tengamos diferencias.",
"Reconocer lo bueno que aportas a mi vida.","Cuidar la relación también en los días normales.","Ser comprensivo cuando estés cansada.","Preguntar cómo puedo ayudarte.","Respetar tus cambios y tu crecimiento.","Darte tranquilidad con mis acciones.","No jugar con tus sentimientos.","Hablar con madurez de lo que nos preocupa.","Mantener vivos nuestros pequeños rituales.","Hacer planes que nos ilusionen a ambos.",
"Construir un hogar desde el respeto, si llega ese día.","Seguir conociéndote sin creer que ya lo sé todo.","Acompañar tus proyectos cuando me lo permitas.","Ser agradecido por lo que compartimos.","Cuidar la confianza incluso cuando no estés presente.","No convertir un desacuerdo en una competencia.","Buscar tiempo de calidad contigo.","Ser transparente sobre mis decisiones.","Recordar que somos un equipo.","No dejar de demostrarte cariño.",
"Aprender a amar mejor contigo.","Tratarte con ternura en lo cotidiano.","Respetar lo que nos hace diferentes.","Cuidar nuestros sueños compartidos.","Hablar contigo antes de tomar decisiones que nos afecten.","Estar dispuesto a mejorar.","No olvidar que el amor también se demuestra.","Construir contigo una relación sana.","Seguir eligiendo el diálogo y el respeto.","Hacer lo posible por cuidar este amor."
];
function fillList(id, arr, label){
  const container=document.getElementById(id);
  if(!container)return;
  const fragment=document.createDocumentFragment();
  arr.forEach((value,index)=>{
    const item=document.createElement("div");
    item.className=id==="reasons"?"reason":"promise";
    const number=document.createElement("span");
    number.textContent=label+" "+(index+1);
    item.append(number,document.createTextNode(value));
    fragment.append(item);
  });
  container.replaceChildren(fragment);
}
fillList('reasons',reasons,'Razón');fillList('promises',promises,'Promesa');
const start = new Date('2026-10-30T00:00:00-06:00');
function updateCounter(){let diff=Math.max(0,Date.now()-start.getTime());let d=Math.floor(diff/86400000);diff%=86400000;let h=Math.floor(diff/3600000);diff%=3600000;let m=Math.floor(diff/60000);let s=Math.floor((diff%60000)/1000);document.getElementById('days').textContent=d;document.getElementById('hours').textContent=String(h).padStart(2,'0');document.getElementById('minutes').textContent=String(m).padStart(2,'0');document.getElementById('seconds').textContent=String(s).padStart(2,'0')}
updateCounter();
const surprises=["Me alegra que nuestros caminos se hayan encontrado. 💜","No tienes que hacer nada especial para ser importante para mí.","Quiero seguir descubriendo el mundo contigo, poquito a poquito.","Tu cariño hace que mis días sean más bonitos.","Hay muchos recuerdos que todavía nos esperan.","Gracias por formar parte de mi vida.","Hoy también tengo una razón para sonreír: tú.","Ojalá nunca te falten motivos para sentirte querida."];
document.getElementById('surpriseBtn').addEventListener('click',()=>{const el=document.getElementById('surpriseText');let next=surprises[Math.floor(Math.random()*surprises.length)];if(el.textContent===next)next=surprises[(surprises.indexOf(next)+1)%surprises.length];el.textContent=next});
const questions=[{q:'¿Dónde nos conocimos?',a:['En Instagram','En TikTok','En un juego'],c:1},{q:'¿Por dónde empezamos a acercarnos más?',a:['En un grupo de WhatsApp','En una llamada de trabajo','En una clase'],c:0},{q:'¿Qué fecha marca el comienzo oficial de nuestra relación?',a:['30 de octubre de 2026','14 de febrero de 2026','1 de noviembre de 2026'],c:0},{q:'¿Cuál es nuestra canción especial?',a:['Solo','You & Me','Mantra'],c:1}];let qi=0,score=0,answered=false,finished=false;const progress=document.getElementById('quizProgress'),nextButton=document.getElementById('nextQuestion');function renderQ(focusAnswer=false){const q=questions[qi];finished=false;answered=false;document.getElementById('question').textContent=q.q;progress.textContent='Pregunta '+(qi+1)+' de '+questions.length+' · Aciertos: '+score;document.getElementById('feedback').textContent='';nextButton.hidden=true;nextButton.textContent=qi===questions.length-1?'Ver resultado':'Siguiente pregunta';const answerContainer=document.getElementById('answers');const answerButtons=document.createDocumentFragment();q.a.forEach((value,index)=>{const answerButton=document.createElement("button");answerButton.type="button";answerButton.dataset.i=String(index);answerButton.textContent=value;answerButtons.append(answerButton)});answerContainer.replaceChildren(answerButtons);answerContainer.querySelectorAll("button").forEach(b=>b.addEventListener('click',()=>{if(answered)return;answered=true;document.querySelectorAll('#answers button').forEach(x=>{x.disabled=true;const selected=Number(x.dataset.i)===Number(b.dataset.i);if(Number(x.dataset.i)===q.c)x.classList.add('is-correct');else if(selected)x.classList.add('is-incorrect')});const ok=Number(b.dataset.i)===q.c;if(ok)score++;progress.textContent='Pregunta '+(qi+1)+' de '+questions.length+' · Aciertos: '+score;document.getElementById('feedback').textContent=ok?'¡Muy bien! 💜':'Casi. La respuesta que guardamos es: '+q.a[q.c]+'.';nextButton.hidden=false;nextButton.focus()}));if(focusAnswer)document.querySelector('#answers button')?.focus()}nextButton.addEventListener('click',()=>{if(finished){qi=0;score=0;renderQ(true);return}if(qi<questions.length-1){qi++;renderQ(true);return}finished=true;document.getElementById('question').textContent='¡Terminaste!';progress.textContent='Juego completado';document.getElementById("answers").replaceChildren();document.getElementById('feedback').textContent='Tu resultado: '+score+' de '+questions.length+' respuestas correctas. 💜';nextButton.textContent='Jugar otra vez';document.getElementById('question').focus()});renderQ();
document.getElementById('sharePage').addEventListener('click',async()=>{
  const data={title:'Mi amor, Camila 💜',text:'Quiero compartir contigo este pequeño universo hecho con cariño.',url:window.location.href};
  const status=document.getElementById('shareStatus');
  const button=document.getElementById('sharePage');
  button.disabled=true;
  try{
    if(navigator.share){await navigator.share(data);status.textContent='Gracias por compartir este pedacito de nosotros. 💜'}
    else if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(data.url);status.textContent='Enlace copiado. Ya puedes compartirlo. 💜'}
    else{status.textContent='Puedes copiar el enlace desde la barra de direcciones de tu navegador.'}
  }catch(error){
    if(error&&error.name==='AbortError'){status.textContent='No se compartió el enlace.'}
    else{status.textContent='No se pudo compartir automáticamente. Puedes copiar el enlace desde tu navegador.'}
  }finally{button.disabled=false}
});
// Indicar en la navegación la sección que se está leyendo.
if ("IntersectionObserver" in window) {
  const sectionLinks=[...document.querySelectorAll('.navlinks a[href^="#"]')];
  let activeSectionHref="";
  const sectionObserver=new IntersectionObserver(entries=>{
    const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
    if(!visible.length)return;
    const current="#"+visible[0].target.id;
    if(current===activeSectionHref)return;
    activeSectionHref=current;
    sectionLinks.forEach(link=>{
      if(link.getAttribute("href")===current)link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
    const activeLink=sectionLinks.find(link=>link.getAttribute("href")===current);
    const nav=document.querySelector(".navlinks");
    if(activeLink&&nav&&window.matchMedia("(max-width:700px)").matches&&nav.scrollWidth>nav.clientWidth){
      const linkRect=activeLink.getBoundingClientRect();
      const navRect=nav.getBoundingClientRect();
      const target=nav.scrollLeft+linkRect.left-navRect.left-(nav.clientWidth-linkRect.width)/2;
      nav.scrollTo({left:Math.max(0,Math.min(target,nav.scrollWidth-nav.clientWidth)),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
    }
  },{rootMargin:"-130px 0px -60% 0px",threshold:0});
  sectionLinks.forEach(link=>{
    const section=document.querySelector(link.getAttribute("href"));
    if(section)sectionObserver.observe(section);
  });
  }
const topLink=document.querySelector(".top");
function updateTopLink(){topLink.hidden=window.scrollY<480}
window.addEventListener("scroll",updateTopLink,{passive:true});
updateTopLink();

/* Abrir la carta desde un sobre; el texto original permanece dentro del diálogo. */
const loveEnvelope=document.getElementById("openLoveLetter");
const loveDialog=document.getElementById("loveLetterDialog");
function closeDialog(dialog){if(dialog?.open&&typeof dialog.close==="function")dialog.close();else dialog?.removeAttribute("open")}
function openLoveLetter(){
  if(!loveEnvelope||!loveDialog)return;
  loveEnvelope.classList.add("is-opening");
  const delay=window.matchMedia("(prefers-reduced-motion: reduce)").matches?0:420;
  window.setTimeout(()=>{if(typeof loveDialog.showModal==="function")loveDialog.showModal();else loveDialog.setAttribute("open","");},delay);
}
loveEnvelope?.addEventListener("click",openLoveLetter);
["closeLoveLetter","finishLoveLetter"].forEach(id=>document.getElementById(id)?.addEventListener("click",()=>closeDialog(loveDialog)));
loveDialog?.addEventListener("click",event=>{if(event.target===loveDialog)closeDialog(loveDialog)});
loveDialog?.addEventListener("close",()=>loveEnvelope?.classList.remove("is-opening"));

/* Visor reutilizable: los marcos siguen vacíos hasta que existan fotos reales. */
const albumDialog=document.getElementById("albumDialog");
const albumTitle=document.getElementById("albumDialogTitle");
const albumText=document.getElementById("albumDialogText");
const albumVisual=document.getElementById("albumDialogVisual");
document.querySelectorAll(".photo-open").forEach(card=>card.addEventListener("click",()=>{
  const title=card.dataset.photoTitle||"Un recuerdo nuestro";
  const image=card.querySelector("img");
  albumTitle.textContent=title;
  albumVisual.replaceChildren();
  if(image){
    const enlarged=document.createElement("img");
    enlarged.src=image.currentSrc||image.src;
    enlarged.alt=image.alt||title;
    albumVisual.append(enlarged);
    albumText.textContent=card.dataset.photoDescription||"Un recuerdo para guardar con cariño. 💜";
  }else{
    albumVisual.textContent=card.querySelector("span")?.textContent||"♡";
    albumText.textContent="Este espacio está esperando una fotografía real de ustedes. Cuando tengan ese recuerdo, podrá ocupar este lugar. 💜";
  }
  if(typeof albumDialog.showModal==="function")albumDialog.showModal();else albumDialog.setAttribute("open","");
}));
["closeAlbumDialog","finishAlbumDialog"].forEach(id=>document.getElementById(id)?.addEventListener("click",()=>closeDialog(albumDialog)));
albumDialog?.addEventListener("click",event=>{if(event.target===albumDialog)closeDialog(albumDialog)});

/* La cápsula solo se desbloquea al llegar al primer aniversario en Nicaragua. */
const anniversaryDate=new Date("2027-10-30T00:00:00-06:00");
const capsuleCountdown=document.getElementById("capsuleCountdown");
const capsuleButton=document.getElementById("openCapsule");
const capsuleDialog=document.getElementById("capsuleDialog");
function updateCapsule(){
  const remaining=anniversaryDate.getTime()-Date.now();
  if(remaining<=0){
    capsuleCountdown.textContent="Ha llegado nuestro primer aniversario. ♡";
    capsuleButton.disabled=false;
    capsuleButton.textContent="Abrir nuestra cápsula del tiempo 💌";
    return;
  }
  capsuleButton.disabled=true;
  const days=Math.floor(remaining/86400000);
  const hours=Math.floor((remaining%86400000)/3600000);
  const minutes=Math.floor((remaining%3600000)/60000);
  const seconds=Math.floor((remaining%60000)/1000);
  capsuleCountdown.textContent="Se abrirá en "+days+" días, "+hours+" h, "+minutes+" min y "+seconds+" s.";
}
function updateLiveDisplays(){
  if(document.hidden)return;
  updateCounter();
  updateCapsule();
}
updateLiveDisplays();
window.setInterval(updateLiveDisplays,1000);
document.addEventListener("visibilitychange",()=>{
  if(!document.hidden)updateLiveDisplays();
});

// Mantener una sola carta desplegada a la vez.
document.querySelectorAll(".letter-card").forEach(card=>{
  card.addEventListener("toggle",()=>{
    if(!card.open)return;
    document.querySelectorAll(".letter-card").forEach(other=>{
      if(other!==card)other.open=false;
    });
  });
});
capsuleButton?.addEventListener("click",()=>{
  if(Date.now()<anniversaryDate.getTime())return;
  if(typeof capsuleDialog.showModal==="function")capsuleDialog.showModal();else capsuleDialog.setAttribute("open","");
});
["closeCapsule","finishCapsule"].forEach(id=>document.getElementById(id)?.addEventListener("click",()=>closeDialog(capsuleDialog)));
capsuleDialog?.addEventListener("click",event=>{if(event.target===capsuleDialog)closeDialog(capsuleDialog)});
