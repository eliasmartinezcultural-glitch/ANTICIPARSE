/* SITCHA · Cartografía y observatorio de medios. Catálogo editorial versionado en JSON. */
(function(){
  "use strict";
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function renderMedia(data){
    const host=document.getElementById("sitcha-media-feed");if(!host)return;
    const items=(data&&Array.isArray(data.publications))?data.publications:[];
    if(!items.length){host.innerHTML='<article class="panel empty-forecast">No hay publicaciones disponibles en el catálogo.</article>';return;}
    host.innerHTML=items.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(p=>'<article class="panel media-card"><div class="media-card-top"><span class="media-source">'+esc(p.source)+' · '+esc(p.source_type.replaceAll("_"," "))+'</span><span class="media-date">'+new Date(p.date+"T12:00:00").toLocaleDateString("es-AR")+'</span></div><div class="media-tags"><span>'+esc(p.topic)+'</span><span>'+esc(p.stage.replaceAll("_"," "))+'</span></div><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><div class="media-status">'+esc(p.status)+'</div><p><strong>Qué verificar:</strong> '+esc(p.verification)+'</p><a href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">Consultar publicación original ↗</a></article>').join("");
    host.dataset.cutoff=data.metadata?.cutoff_date||"";
  }
  function renderMap(){
    const el=document.getElementById("sitcha-real-map");if(!el)return;
    if(!window.L){el.innerHTML='<div class="empty-forecast">No se pudo cargar la biblioteca cartográfica. Abrí el mapa directamente en OpenStreetMap.</div>';return;}
    if(el.dataset.ready==="1")return;
    const map=L.map(el,{scrollWheelZoom:false}).setView([-38.625,-68.30],12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>'}).addTo(map);
    L.marker([-38.625,-68.30]).addTo(map).bindPopup("<strong>San Patricio del Chañar</strong><br>Referencia geográfica aproximada. No representa límites oficiales.");
    el.dataset.ready="1";setTimeout(()=>map.invalidateSize(),180);
    document.querySelectorAll('[data-view="territorio"]').forEach(b=>b.addEventListener("click",()=>setTimeout(()=>map.invalidateSize(),250)));
    window.addEventListener("resize",()=>map.invalidateSize());
  }
  async function init(){
    renderMap();
    const host=document.getElementById("sitcha-media-feed");
    if(host){try{const response=await fetch("data/observatorio-medios.json");if(!response.ok)throw new Error("HTTP "+response.status);renderMedia(await response.json());}catch(error){console.error("SITCHA observatorio:",error);host.innerHTML='<article class="panel empty-forecast"><strong>Catálogo temporalmente no disponible</strong>Revisar data/observatorio-medios.json.</article>';}}
    const refresh=document.getElementById("media-refresh");if(refresh)refresh.addEventListener("click",async()=>{try{const response=await fetch("data/observatorio-medios.json?refresh="+Date.now());if(!response.ok)throw new Error("HTTP "+response.status);renderMedia(await response.json());}catch(error){console.error(error);}});
    document.querySelectorAll('[data-view="territorio"]').forEach(b=>b.addEventListener("click",()=>setTimeout(renderMap,100)));
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();