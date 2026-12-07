import {parseCsv} from './csv.mjs';
const countries=new Set(['El Salvador','República Dominicana','Perú']);
const text=(v,k)=>{const s=String(v??'').trim();if(!s)throw Error('Falta '+k);return s;};
function value(v){if(v==null||String(v).trim()==='')return null;const s=String(v).trim();if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s)||!Number.isFinite(Number(s)))throw Error('Valor numérico inválido: '+s);return Number(s);}
const metrics={
 Water:{required:['Parcela','Período','Fuente','Déficit neto (mm)','Riego bruto estimado (m³)'],territory:'Parcela',period:'Período',source:'Fuente',category:'Agua',fields:[['Precipitación efectiva (mm)','precipitacion_efectiva','mm','estimación'],['Déficit neto (mm)','deficit_hidrico','mm','estimación'],['Riego bruto estimado (m³)','demanda_riego','m³','estimación'],['Aporte declarado (m³)','aporte_pozo','m³','declarado','Fuente del aporte'],['Cobertura de riego (%)','cobertura_riego','%','estimación'],['Riego no cubierto (m³)','riego_no_cubierto','m³','estimación']]},
 FoodSecurity:{required:['Comunidad','Fecha','Método','Hogares encuestados','Hogares en inseguridad','Proporción muestral (%)','Fuente'],territory:'Comunidad',period:'Fecha',source:'Fuente',dimension:'Método',category:'Seguridad alimentaria',fields:[['Hogares encuestados','hogares_encuestados','hogares','declarado'],['Hogares en inseguridad','hogares_inseguros_muestra','hogares','declarado'],['Proporción muestral (%)','inseguridad_muestral','%','estimación muestral']]},
 Climate:{required:['Estación','Variable','Unidad','Modelo','Fechas evaluadas','Pares','Error absoluto medio','Raíz del error cuadrático medio','Sesgo','Fuentes'],territory:'Estación',period:'Fechas evaluadas',source:'Fuentes',category:'Clima',fields:[['Pares','pares_evaluados','pares','validación'],['Error absoluto medio','mae',null,'validación'],['Raíz del error cuadrático medio','rmse',null,'validación'],['Sesgo','sesgo',null,'validación']]},
 AgroEconomy:{required:['Territorio','Cultivo','Fecha','Producción (kg)','Fuente'],territory:'Territorio',period:'Fecha',source:'Fuente',dimension:'Cultivo',category:'Economía agrícola',fields:[['Producción (kg)','produccion_registrada','kg','declarado']]},
 Risk:{required:['Territorio','Amenaza','Período','Población expuesta','Superficie (ha)','Probabilidad (%)','Fuente'],territory:'Territorio',period:'Período',source:'Fuente',dimension:'Amenaza',category:'Riesgo',fields:[['Población expuesta','poblacion_expuesta','personas','estimación'],['Superficie (ha)','superficie_expuesta','ha','estimación'],['Probabilidad (%)','probabilidad_amenaza','%','estimación']]}
};
export const supported=['Water','Forecast','FoodSecurity','Climate','AgroEconomy','Risk','Satellite'];
function countryOf(r,context){const c=text(r.pais??r['país']??r['País']??context.country,'país');if(!countries.has(c))throw Error('País no admitido');return c;}
function record(r,context,fields){return {country:countryOf(r,context),project:context.project,file:context.file??'',...fields};}
export function importIndicators(csv,context){
 const project=context.project;if(!supported.includes(project))throw Error('Proyecto no compatible');
 if(project==='Forecast'){
  return parseCsv(csv,['pais','territorio','cultivo','periodo','tipo','produccion_kg','fuente_rendimientos','fuente_observada']).flatMap(r=>{
   const kind=text(r.tipo,'tipo'),observed=kind==='observada';
   if(!['mínima','promedio','máxima','observada'].includes(kind))throw Error('Escenario de producción inválido');
   const v=value(r.produccion_kg);if(v===null)return [];
   if(v<0)throw Error('Producción negativa');
   const base={category:'Agricultura',territory:text(r.territorio,'territorio'),period:text(r.periodo,'período'),dimension:text(r.cultivo,'cultivo'),nature:observed?'observación declarada':'escenario',source:text(observed?r.fuente_observada:r.fuente_rendimientos,'fuente')};
   const result=[record(r,context,{...base,indicator:'produccion_'+kind,unit:'kg',value:v})];
   const money=value(r.valor_bruto);if(money!==null){if(!['USD','DOP','PEN'].includes(r.moneda)||money<0)throw Error('Valor económico o moneda inválida');result.push(record(r,context,{...base,indicator:'valor_bruto_'+kind,unit:r.moneda,value:money,nature:'valoración estimada'}));}
   return result;
  });
 }
 if(project==='Satellite'){
  const territory=text(context.territory,'territorio asociado a la consulta satelital');
  return parseCsv(csv,['escena','fecha_utc','nubosidad_escena_pct','fuente','consulta','recuperado_utc']).flatMap(r=>{
   const v=value(r.nubosidad_escena_pct);if(v===null)return [];if(v<0||v>100)throw Error('Nubosidad fuera de rango');
   return [record(r,context,{category:'Observación satelital',territory,period:text(r.fecha_utc,'fecha UTC'),dimension:text(r.escena,'escena'),indicator:'nubosidad_escena',unit:'%',value:v,nature:'metadato de escena, no parcela',source:text(r.fuente,'fuente')+' | '+text(r.consulta,'consulta')+' | '+text(r.recuperado_utc,'recuperado UTC')})];
  });
 }
 const d=metrics[project];
 return parseCsv(csv,d.required).flatMap(r=>{
  const dimension=project==='Climate'?text(r.Variable,'variable')+' / '+text(r.Modelo,'modelo'):d.dimension?text(r[d.dimension],d.dimension):'';
  const base={category:d.category,territory:text(r[d.territory],'territorio'),period:text(r[d.period],'período'),dimension};
  return d.fields.flatMap(([column,indicator,unit,nature,sourceField])=>{
   const v=value(r[column]);if(v===null)return [];
   const u=unit??text(r.Unidad,'unidad');
   if(project!=='Climate'&&u==='%'&&(v<0||v>100))throw Error('Porcentaje fuera de rango');
   return [record(r,context,{...base,indicator,unit:u,value:v,nature,source:project==='Water'&&['cobertura_riego','riego_no_cubierto'].includes(indicator)?text(r[d.source],'fuente')+' | '+text(r['Fuente del aporte'],'fuente del aporte'):text(r[sourceField??d.source],'fuente')})];
  });
 });
}
export function consolidate(existing,incoming){
 const map=new Map();
 for(const r of [...existing,...incoming]){
  const key=JSON.stringify([r.country,r.project,r.territory,r.period,r.dimension,r.indicator,r.unit,r.nature]);
  const old=map.get(key);
  if(old){if(old.value!==r.value||old.source!==r.source)throw Error('Conflicto de evidencia: '+r.project+' / '+r.territory+' / '+r.indicator);continue;}
  map.set(key,r);
 }
 return [...map.values()];
}
export function filterIndicators(rows,filters={}){
 return rows.filter(r=>['country','project','territory','period','category'].every(k=>!filters[k]||r[k]===filters[k]));
}
export function summary(rows){
 return {records:rows.length,countries:new Set(rows.map(r=>r.country)).size,projects:new Set(rows.map(r=>r.project)).size,territories:new Set(rows.map(r=>JSON.stringify([r.country,r.territory]))).size};
}
export const exportFields=['country','project','category','territory','period','dimension','indicator','unit','value','nature','source','file'];
