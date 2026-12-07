import { label, number } from './csv.mjs';

const allowedCountries = new Set(['El Salvador', 'República Dominicana', 'Perú']);

export function analyze(input, defaultCountry) {
    const keys = new Set();
    const rows = input.map((row, i) => {
        const fields = ['territorio', 'periodo', 'indicador', 'unidad'].map(key => label(row, key, i));
        const country = Object.hasOwn(row, 'pais') ? label(row, 'pais', i) : defaultCountry;
        if (!allowedCountries.has(country)) throw new Error('País inválido en el registro ' + (i + 1));
        const identity = JSON.stringify([country, ...fields]);
        if (keys.has(identity)) throw new Error('Indicador territorial repetido en el registro ' + (i + 1));
        keys.add(identity);
        const [baseline, actual, target] = ['linea_base', 'actual', 'meta'].map(key => number(row, key, i, { min: -Infinity }));
        const delta = actual - baseline;
        const goal = target - baseline;
        const attainment = goal === 0 ? 'Meta igual a línea base' : delta / goal * 100;
        return [country, ...fields, baseline, actual, target, delta, attainment, label(row, 'fuente', i)];
    });
    return {
        columns: ['País', 'Territorio', 'Período', 'Indicador', 'Unidad', 'Línea base', 'Actual', 'Meta',
            'Cambio desde línea base', 'Avance hacia meta (%)', 'Fuente'],
        rows, summary: rows.length + ' indicadores AFCIA/WFP · ' + new Set(rows.map(row => row[0])).size + ' países',
    };
}
