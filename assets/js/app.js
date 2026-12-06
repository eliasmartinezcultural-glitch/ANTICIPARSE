const MODULES = [
{id:"territorio",name:"Territorio y suelo",icon:"⌖",description:"Barrios, sectores, parajes, usos del suelo, expansión y límites de referencia.",scope:["Unidades territoriales y delimitaciones documentadas","Ocupación y usos del suelo","Expansión urbana y rural","Conectividad territorial y distancias","Zonas de riesgo y restricciones ambientales"]},
{id:"poblacion",name:"Población y hogares",icon:"◉",description:"Dinámica demográfica y condiciones agregadas, sin exponer personas ni hogares identificables.",scope:["Población por escala estadística disponible","Hogares y composición agregada","Estructura etaria y evolución","Indicadores sociales publicados","Brechas territoriales agregadas"]},
{id:"infraestructura",name:"Infraestructura",icon:"⌁",description:"Redes, equipamientos, conectividad y estado de la infraestructura básica.",scope:["Agua, saneamiento, electricidad y gas","Caminos, calles y drenajes","Riego y canales","Conectividad digital","Espacios públicos y equipamientos"]},
{id:"servicios",name:"Servicios y comercios",icon:"▦",description:"Oferta de servicios públicos, privados, profesionales y comerciales.",scope:["Salud, educación y transporte","Comercios y abastecimiento","Servicios profesionales y técnicos","Servicios municipales","Cobertura, horarios y accesibilidad"]},
{id:"instituciones",name:"Instituciones y comunidad",icon:"⌂",description:"Organizaciones, redes comunitarias, capacidades y espacios de participación.",scope:["Instituciones educativas y sanitarias","Clubes, asociaciones y cooperativas","Organizaciones culturales y sociales","Organismos públicos","Redes de colaboración"]},
{id:"economia",name:"Economía y producción",icon:"↗",description:"Actividad económica, producción regional, empleo y cadenas de valor.",scope:["Comercio y servicios","Chacras, cultivos y productores","Bodegas y agroindustria","Logística y proveedores","Empleo y capacidades productivas"]},
{id:"movilidad",name:"Movilidad y conectividad",icon:"⇄",description:"Desplazamientos agregados, accesibilidad y vínculos entre sectores.",scope:["Transporte público y privado","Movilidad laboral y educativa agregada","Tránsito y cargas","Accesibilidad peatonal y ciclista","Conexiones entre parajes y centralidades"]},
{id:"ambiente",name:"Ambiente y riesgos",icon:"♧",description:"Recursos naturales, calidad ambiental, amenazas y resiliencia territorial.",scope:["Agua, río y sistema de riego","Residuos y saneamiento ambiental","Arbolado y espacios verdes","Suelo, biodiversidad y aire","Amenazas, exposición y prevención"]},
{id:"cultura",name:"Cultura y patrimonio",icon:"✧",description:"Memoria local, patrimonio, expresiones culturales, saberes y turismo.",scope:["Patrimonio material e inmaterial","Artistas, oficios y saberes","Historia y memoria territorial","Espacios y circuitos culturales","Turismo de naturaleza y cultura"]},
{id:"proyectos",name:"Proyectos y obras",icon:"▤",description:"Iniciativas, obras, inversiones y acciones con seguimiento verificable.",scope:["Obras públicas y privadas publicadas","Proyectos comunitarios","Estado, etapa y responsables institucionales","Presupuesto y plazos cuando sean públicos","Resultados y evaluación"]},
{id:"indicadores",name:"Indicadores y análisis",icon:"∿",description:"Indicadores trazables, comparaciones temporales y relaciones entre dimensiones.",scope:["Definición y fórmula de cada indicador","Fuente, período y escala","Series temporales comparables","Brechas y relaciones espaciales","Hipótesis y oportunidades por validar"]}
];
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const domainList = $("#domain-list");
const moduleGrid = $("#module-grid");
const views = $$(".page-view");

function renderModules(){
  domainList.innerHTML = MODULES.map(m=>`<button class="domain-link" data-module="${m.id}">${m.name}</button>`).join("");
  moduleGrid.innerHTML = MODULES.map((m,i)=>`<button class="module-card" data-module="${m.id}"><div class="module-top"><span class="module-icon">${m.icon}</span><span class="module-index">0${i+1}</span></div><h3>${m.name}</h3><p>${m.description}</p><span class="module-status">○ PENDIENTE DE RELEVAMIENTO</span></button>`).join("");
}
function showView(name){
  views.forEach(v=>v.classList.toggle("active",v.id===`view-${name}`));
  $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  $("#sidebar").classList.remove("open");
  window.scrollTo({top:0,behavior:"smooth"});
}
function showModule(id){
  const m=MODULES.find(item=>item.id===id);
  if(!m)return;
  $("#detail-kicker").textContent="DIMENSIÓN DE ANÁLISIS";
  $("#detail-title").textContent=m.name;
  $("#detail-description").textContent=m.description;
  $("#detail-content").innerHTML=`<h3>Qué vamos a conocer</h3><ul>${m.scope.map(item=>`<li>${item}</li>`).join("")}</ul><h3>Condiciones para incorporar información</h3><ul><li>Identificar fuente y fecha de referencia.</li><li>Definir escala geográfica y cobertura.</li><li>Registrar método y responsable de verificación.</li><li>Asignar nivel de acceso y revisar posibles datos personales.</li></ul>`;
  showView("detalle");
}
renderModules();
document.addEventListener("click",event=>{
  const moduleButton=event.target.closest("[data-module]");
  if(moduleButton){showModule(moduleButton.dataset.module);return;}
  const viewButton=event.target.closest("[data-view]");
  if(viewButton){showView(viewButton.dataset.view);return;}
});
$("#back-home").addEventListener("click",()=>showView("inicio"));
$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
