import { label, number } from './csv.mjs';

export function analyze(input) {
    const keys = new Set();
    const rows = input.map((row, i) => {
        const fields = ['territorio', 'periodo', 'indicador', 'unidad'].map(key => label(row, key, i));
        const identity = JSON.stringify(fields);
        if (keys.has(identity)) throw new Error('Indicador territorial repetido en el registro ' + (i + 1));
        keys.add(identity);
        const [baseline, actual, target] = ['linea_base', 'actual', 'meta'].map(key => number(row, key, i, { min: -Infinity }));
        const delta = actual - baseline;
        const goal = target - baseline;
        const attainment = goal === 0 ? 'Meta igual a línea base' : delta / goal * 100;
        return [...fields, baseline, actual, target, delta, attainment, label(row, 'fuente', i)];
    });
    return {
        columns: ['Territorio', 'Período', 'Indicador', 'Unidad', 'Línea base', 'Actual', 'Meta',
            'Cambio desde línea base', 'Avance hacia meta (%)', 'Fuente'],
        rows, summary: rows.length + ' indicadores AFCIA/WFP con trazabilidad',
    };
}
