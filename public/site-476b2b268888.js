'use strict'
const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s)
const nav=$('nav'),menu=$('.menu')
function toggleMenu(show){nav.classList.toggle('open',show);menu.setAttribute('aria-expanded',show)}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
const ribbon=$('.stripLine').cloneNode(true)
ribbon.setAttribute('aria-hidden','true')
$('.track').append(ribbon)
all('.plan li').forEach(li=>li.insertAdjacentHTML('afterbegin','<svg class="icon" aria-hidden="true"><use href="#check"/></svg>'))
if(/^https?:$/.test(location.protocol)){
 const ld=document.createElement('script')
 ld.type='application/ld+json'
 ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'BuildyWeb',url:new URL('.',location.href).href})
 document.head.append(ld)
}
const designs=[
 {id:'ruasete',name:'Rua Sete',brand:'RUA SETE',area:'Barbearia',type:'Consulta de horários',title:'Corte clássico.<br>Estilo próprio.',cta:'Ver serviços',cover:2,sub:'Corte, barba e acabamento',section:'Escolha o serviço',action:'Revisar horário',option:'Período de preferência',options:['Manhã','Tarde','Noite'],date:'Data de preferência',summary:'Pedido de horário',items:[
 [5,'Corte',40,'Tesoura, máquina e finalização · 40 min'],
 [3,'Barba',30,'Toalha quente e navalha · 30 min'],
 [1,'Corte + barba',65,'Atendimento completo · 1h10']
 ]},
 {id:'amora',name:'Doce Amora',brand:'Doce Amora',area:'Confeitaria',type:'Encomendas sob medida',title:'Uma fatia<br>de carinho.',cta:'Escolher meu bolo',cover:8,sub:'Confeitaria artesanal',section:'Escolha seu sabor',action:'Revisar encomenda',option:'Tamanho do bolo',options:['1 kg','1,5 kg','2 kg'],factor:[1,1.5,2],date:'Retirada desejada',summary:'Sua encomenda',items:[
 [6,'Cacau intenso',86,'Massa de chocolate e brigadeiro cremoso'],
 [7,'Doce de leite',79,'Massa amanteigada e recheio de doce de leite'],
 [8,'Frutas vermelhas',98,'Creme de baunilha, morango e framboesa']
 ]},
 {id:'brisa',name:'Brisa',brand:'BRISA',area:'Calçados',type:'Catálogo por tamanho',title:'No seu<br>ritmo.',cta:'Ver coleção',cover:17,sub:'Coleção Movimento',section:'Encontre seu par',action:'Revisar escolha',option:'Numeração BR',options:['36','37','38','39','40','41','42','43'],summary:'Seu par',items:[
 [17,'Sprint',249,'Vermelho • Tecido respirável'],
 [19,'Fluxo',279,'Branco e laranja • Solado leve'],
 [18,'Origem',229,'Caramelo • Acabamento em camurça']
 ]},
 {id:'chapa',name:'Chapa 18',brand:'CHAPA 18',area:'Hamburgueria',type:'Cardápio digital',title:'Fome de<br>verdade.',cta:'Abrir cardápio',cover:27,sub:'Hambúrguer artesanal',section:'Escolha seu lanche',action:'Revisar pedido',option:'Acompanhamento',options:['Só o lanche','Com fritas','Fritas + suco'],extra:[0,8,14],summary:'Seu pedido',items:[
 [26,'Clássico',24,'Carne na chapa, queijo, alface e tomate'],
 [28,'Duplo da casa',34,'Dois hambúrgueres, queijo e cebola roxa'],
 [29,'Cheddar',28,'Carne, cheddar cremoso e molho da casa']
 ]}
]
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const arrow='<svg class="icon" aria-hidden="true"><use href="#up"/></svg>'
const preview=$('#preview'),demo=$('#demo')
const pics={1:'assets/1.jpg',2:'assets/2.jpg',3:'assets/3.jpg',5:'assets/5.jpg',6:'assets/6.jpg',7:'assets/7.jpg',8:'assets/8.jpg',17:'assets/17.jpg',18:'assets/18.jpg',19:'assets/19.jpg',26:'assets/26.jpg',27:'assets/27.jpg',28:'assets/28.jpg',29:'assets/29.jpg'}
function hero(d){
 return `<span class="scene ${d.id}">
 <img loading="lazy" class="mainPhoto" src="${pics[d.cover]}" alt="">
 <span class="vignette"></span><span class="miniNav"><b>${d.brand}</b><span>${d.area}</span></span>
 <span class="shortCopy"><span class="sceneTag">${d.sub}</span><b class="miniTitle">${d.title}</b><span class="miniButton">${d.cta} <span aria-hidden="true"><svg class="icon explore-arrow"><use href="#up"/></svg></span></span></span>
 </span>`
}
$('#gallery').innerHTML=designs.map(d=>`<button class="work" data-key="${d.id}" aria-label="Abrir demonstração de ${d.name}, ${d.area}">
 <span class="panel">${hero(d)}</span><span class="caption between"><span><b>${d.name}</b><small>${d.type}</small></span><span class="go">Abrir site ${arrow}</span></span></button>`).join('')
function openDemo(d){
 $('#demoName').textContent=d.name+' · Demonstração'
 const single=d.id==='ruasete'
 const dt=new Date()
 const minDate=[dt.getFullYear(),String(dt.getMonth()+1).padStart(2,'0'),String(dt.getDate()).padStart(2,'0')].join('-')
 demo.className=d.id
 demo.innerHTML=`<div class="inner">
 <button class="panel" id="browse" aria-label="${d.cta}">${hero(d)}</button>
 <div class="store" id="products">
 <div class="wide between"><h2>${d.section}</h2><span>01 / 02</span></div>
 <div class="inventory">${d.items.map(([pic,name,price,desc],i)=>`<button class="product" type="button" aria-pressed="${i===0}" data-item="${i}"><img alt="" src="${pics[pic]}"><span class="info"><b>${name}</b><span>${desc}</span><strong>${money(price)}${d.factor?' / kg':''}</strong></span><span class="tick" aria-hidden="true">✓</span></button>`).join('')}</div>
 <form id="custom">
 <div class="wide between"><h2>${single?'Quando quer ir?':'Do seu jeito'}</h2><span>02 / 02</span></div>
 <div class="personalize">
 <div class="leftForm"><fieldset><legend>${d.option}</legend><div class="options">${d.options.map((o,i)=>`<button type="button" aria-pressed="${i===0}" data-opt="${i}">${o}${d.extra?.[i]?' + '+money(d.extra[i]):''}</button>`).join('')}</div></fieldset>
 ${d.date?`<label for="when">${d.date}</label><input type="date" id="when" min="${minDate}" value="${minDate}" required>`:''}
 ${single?'':'<div class="qty">Quantidade <div class="row"><button type="button" id="minus" aria-label="Diminuir quantidade">−</button><output id="count">1</output><button type="button" id="plus" aria-label="Aumentar quantidade">+</button></div></div>'}</div>
 <div class="bill"><div class="receipt"><img id="selection" alt=""><div><small>${d.summary}</small><p id="desc"></p></div></div>
 <div class="between billTotal">Total <output id="total"></output></div>
 <button class="confirm" type="submit">${d.action} <span aria-hidden="true">→</span></button>
 <section hidden id="result" tabindex="-1"><h3>Mensagem pronta</h3><p id="msg"></p><button type="button" id="edit">Alterar seleção</button></section>
 <small>Projeto de demonstração. Nenhuma mensagem, reserva ou cobrança será feita.</small></div>
 </div></form>
 </div>
 </div>`
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 const go=el=>el.scrollIntoView({behavior:reduce?'instant':'smooth',block:'start'})
 $('#browse').onclick=()=>go($('#products'))
 let index=0,opt=0,qty=1
 const result=$('#result'),confirm=$('.confirm')
 function update(){
  const [pic,name,price]=d.items[index]
  const spec=d.options[opt]
  const date=$('#when')?.value
  const day=date?date.split('-').reverse().join('/'):''
  const total=money((price*(d.factor?.[opt]??1)+(d.extra?.[opt]??0))*qty)
  const summary=(single?'':qty+' × ')+name+' · '+spec+(day?' · '+day:'')
  if(!single){
   $('#count').textContent=qty
   $('#minus').disabled=qty===1;$('#plus').disabled=qty>=20
  }
  $('#selection').src=pics[pic]
  $('#desc').textContent=summary
  $('#total').textContent=total
  $('#msg').textContent=single?'Oi! Tem horário para '+name.toLowerCase()+' no dia '+day+' ('+spec.toLowerCase()+')?':'Oi! Tenho interesse em '+summary+'. O total ficou em '+total+'. Pode confirmar a disponibilidade?'
  confirm.hidden=false;result.hidden=true
  all('.product').forEach((el,i)=>el.setAttribute('aria-pressed',i===index))
  all('[data-opt]').forEach((el,i)=>el.setAttribute('aria-pressed',i===opt))
 }
 all('.product').forEach((el,i)=>el.onclick=()=>{index=i;update();if(matchMedia('(max-width:680px)').matches)go($('#custom'))})
 all('[data-opt]').forEach((el,i)=>el.onclick=()=>{opt=i;update()})
 if(!single){
  $('#plus').onclick=()=>{qty=Math.min(qty+1,20);update()}
  $('#minus').onclick=()=>{qty=Math.max(qty-1,1);update()}
 }
 if(d.date)$('#when').oninput=update
 $('#custom').onsubmit=e=>{e.preventDefault();update();result.hidden=false;confirm.hidden=true;result.focus({preventScroll:true});go(result)}
 $('#edit').onclick=()=>{update();go($('#products'))}
 update()
 if(!preview.open)preview.showModal()
 demo.scrollTop=0
}
function showRoute(){
 const project=designs.find(d=>location.hash==='#site-'+d.id)
 if(project)openDemo(project)
 else if(preview.open)preview.close()
}
all('.work').forEach(w=>w.onclick=()=>{
 history.pushState({portfolio:true},'','#site-'+w.dataset.key)
 showRoute()
})
function backToGallery(){
 if(history.state?.portfolio)history.back()
 else{history.replaceState(null,'','#projetos');preview.close();$('#projetos').scrollIntoView()}
}
$('#close').onclick=backToGallery
preview.addEventListener('cancel',e=>{e.preventDefault();backToGallery()})
window.addEventListener('popstate',showRoute)
showRoute()
