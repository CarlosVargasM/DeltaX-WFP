const receipt = document.querySelector('#verify-receipt');
const file = document.querySelector('#verify-file');
const button = document.querySelector('#verify-button');
const status = document.querySelector('#verify-status');
const supported = new Set(['TerritorialImpact', 'LiDAR', 'Soil', 'MarketAccess', 'Insurance', 'Biodiversity', 'CO2']);
let generation = 0;

function reset() {
    generation += 1;
    status.textContent = '';
}

receipt.addEventListener('input', reset);
file.addEventListener('input', reset);
button.addEventListener('click', async () => {
    reset();
    const request = generation;
    try {
        if (!globalThis.crypto?.subtle) throw new Error('Abre la aplicación desde HTTPS o localhost.');
        const [record] = receipt.files;
        const [selected] = file.files;
        if (!record || record.size > 64_000 || !selected || selected.size > 32_000_000) {
            throw new Error('Selecciona una ficha JSON de hasta 64 kB y un CSV de hasta 32 MB.');
        }
        const [json, bytes] = await Promise.all([record.text(), selected.arrayBuffer()]);
        const data = JSON.parse(json);
        const fingerprint = /^[a-f0-9]{64}$/;
        if (data?.version !== 1 || !supported.has(data.proyecto) || !fingerprint.test(data.sha256_entrada) ||
            (data.proyecto !== 'CO2' && !fingerprint.test(data.sha256_resultados))) {
            throw new Error('Ficha DeltaX inválida o versión no compatible.');
        }
        const raw = await crypto.subtle.digest('SHA-256', bytes);
        if (generation !== request) return;
        const digest = Array.from(new Uint8Array(raw), byte => byte.toString(16).padStart(2, '0')).join('');
        const original = digest === data.sha256_entrada;
        const result = digest === data.sha256_resultados;
        const matches = [original && 'entrada', result && 'resultados'].filter(Boolean);
        status.textContent = matches.length ?
            data.proyecto + ' · Coincide con la huella de ' + matches.join(' y ') + '.' :
            'El archivo no coincide con las huellas registradas en la ficha.';
    } catch (error) {
        if (generation === request) {
            status.textContent = error instanceof SyntaxError ? 'La ficha no contiene JSON válido.' : error.message;
        }
    }
});
