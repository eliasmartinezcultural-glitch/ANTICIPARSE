const fs = require("node:fs");
const path = require("node:path");
const file = path.join(process.cwd(), "data", "inteligencia-territorial.json");
const data = JSON.parse(fs.readFileSync(file, "utf8"));
const errors = [];
const warnings = [];
const unique = (items, label) => {
  const ids = items.map(x => x.id).filter(Boolean);
  const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (duplicates.length) errors.push(label + ": IDs duplicados: " + [...new Set(duplicates)].join(", "));
};
const sourceIds = new Set((data.sources || []).map(x => x.id));
const checkSources = (items, label, getIds) => (items || []).forEach(item => {
  for (const id of getIds(item)) if (!sourceIds.has(id)) errors.push(label + " " + (item.id || item.name || item.title || "sin ID") + ": fuente inexistente " + id);
});
["sources","indicators","series","projects","opportunities"].forEach(key => {
  if (!Array.isArray(data[key])) errors.push(key + ": debe ser una lista");
  else unique(data[key], key);
});
if (!data.metadata || !/^\d{4}-\d{2}-\d{2}$/.test(data.metadata.cutoff_date || "")) errors.push("metadata.cutoff_date: falta fecha ISO YYYY-MM-DD");
if (!data.sources?.length) errors.push("No hay fuentes registradas");
(data.sources || []).forEach(s => {
  if (!s.id || !s.name || !s.institution) errors.push("Fuente incompleta: " + (s.id || "sin ID"));
  if (!/^https?:\/\//.test(s.url || "")) warnings.push("Fuente sin URL HTTP(S): " + (s.id || s.name));
});
checkSources(data.indicators, "Indicador", x => x.source_id ? [x.source_id] : []);
checkSources(data.projects, "Proyecto", x => x.source_id ? [x.source_id] : []);
checkSources(data.series, "Serie", x => x.source_id ? [x.source_id] : []);
checkSources(data.opportunities, "Hipótesis", x => x.source_ids || []);
(data.series || []).forEach(s => {
  if (!Array.isArray(s.years) || !Array.isArray(s.values) || s.years.length !== s.values.length) errors.push("Serie " + s.id + ": años y valores deben tener igual longitud");
  if ((s.values || []).some(v => typeof v !== "number" || !Number.isFinite(v))) errors.push("Serie " + s.id + ": valor no numérico");
});
(data.indicators || []).forEach(i => {
  if (typeof i.value !== "number" || !Number.isFinite(i.value)) errors.push("Indicador " + i.id + ": valor inválido");
});
const works = data.provincial_works_2026;
if (works?.items) {
  const sum = works.items.reduce((n, x) => n + Number(x.budget_ars || 0), 0);
  if (Math.abs(sum - Number(works.total_budget_ars || 0)) > 1) errors.push("Obras provinciales: suma de renglones no coincide con total declarado (" + sum + " vs " + works.total_budget_ars + ")");
}

const geoFile = path.join(process.cwd(), "data", "cartografia-referencias.geojson");
try {
  const geo = JSON.parse(fs.readFileSync(geoFile, "utf8"));
  if (geo.type !== "FeatureCollection" || !Array.isArray(geo.features)) errors.push("cartografia-referencias.geojson: FeatureCollection inválida");
  (geo.features || []).forEach((f, i) => {
    const c = f.geometry?.coordinates;
    if (f.geometry?.type !== "Point" || !Array.isArray(c) || c.length !== 2 || c.some(n => typeof n !== "number" || !Number.isFinite(n)) || Math.abs(c[0]) > 180 || Math.abs(c[1]) > 90) errors.push("GeoJSON: geometría o coordenadas inválidas en feature " + i);
    if (f.properties?.verified_geometry !== true) warnings.push("GeoJSON: geometría de referencia no verificada independientemente (" + (f.properties?.id || i) + ")");
  });
} catch (e) { errors.push("No se pudo validar cartografia-referencias.geojson: " + e.message); }
const mediaFile = path.join(process.cwd(), "data", "observatorio-medios.json");
try {
  const media = JSON.parse(fs.readFileSync(mediaFile, "utf8"));
  if (!Array.isArray(media.publications)) errors.push("observatorio-medios.json: publications debe ser una lista");
  else {
    unique(media.publications, "publications");
    media.publications.forEach(p => {
      if (!p.id || !p.title || !p.source || !p.date || !p.status || !/^https?:\\/\\//.test(p.url || "")) errors.push("Publicación incompleta o URL inválida: " + (p.id || "sin ID"));
    });
  }
} catch (e) { errors.push("No se pudo validar observatorio-medios.json: " + e.message); }
const jobs = data.employment_series;
if (jobs && jobs.periods.length !== jobs.values.length) errors.push("employment_series: períodos y valores tienen distinta longitud");
if (data.monthly_finance_2026 && !Array.isArray(data.monthly_finance_2026)) errors.push("monthly_finance_2026 debe ser una lista");
if (errors.length) {
  console.error("\nSITCHA · VALIDACIÓN FALLIDA");
  errors.forEach(e => console.error("ERROR: " + e));
  process.exit(1);
}
console.log("SITCHA · VALIDACIÓN CORRECTA");
console.log("Fuentes: " + data.sources.length + " | Indicadores: " + data.indicators.length + " | Series: " + data.series.length + " | Proyectos: " + data.projects.length + " | Hipótesis: " + data.opportunities.length);
warnings.forEach(w => console.warn("ADVERTENCIA: " + w));
