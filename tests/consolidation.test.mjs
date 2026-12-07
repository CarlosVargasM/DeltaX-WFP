import test from 'node:test';
import assert from 'node:assert/strict';
import {importIndicators,consolidate,filterIndicators,summary} from '../consolidation.mjs';
const csv='país,Parcela,Período,Fuente,Déficit neto (mm),Riego bruto estimado (m³)\nPerú,A,2026-01,fuente de prueba,50,1000';
test('Water preserves country, territory and distinct units',()=>{
 const rows=importIndicators(csv,{project:'Water',file:'fixture.csv'});
 assert.equal(rows.length,2);assert.equal(rows[0].country,'Perú');assert.equal(rows[1].unit,'m³');
 assert.equal(summary(rows).records,2);
 assert.equal(filterIndicators(rows,{country:'El Salvador'}).length,0);
 assert.equal(consolidate(rows,rows).length,2);
 assert.throws(()=>consolidate(rows,[{...rows[0],value:99}]),/Conflicto/);
});
test('Forecast separates observations and scenarios without inventing absent data',()=>{
 const header='pais,territorio,cultivo,periodo,tipo,produccion_kg,fuente_rendimientos,fuente_observada';
 const rows=importIndicators(header+'\nEl Salvador,A,cacao,2026,máxima,5000,estudio,\nEl Salvador,A,cacao,2026,observada,,estudio,',{project:'Forecast'});
 assert.equal(rows.length,1);assert.equal(rows[0].nature,'escenario');
});
test('Satellite requires association and does not claim parcel clouds',()=>{
 const csv='escena,fecha_utc,nubosidad_escena_pct,fuente,consulta,recuperado_utc\nS1,2026-01-01T00:00:00Z,10,STAC,consulta,2026-01-02T00:00:00Z';
 assert.throws(()=>importIndicators(csv,{project:'Satellite',country:'Perú'}),/territorio/);
 const r=importIndicators(csv,{project:'Satellite',country:'Perú',territory:'A'})[0];assert.equal(r.nature,'metadato de escena, no parcela');
});
