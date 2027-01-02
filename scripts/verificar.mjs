// Corre unitarios y E2E en paralelo y muestra solo fallas y resumen. Uso: npm run verificar
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const CARPETA_LOGS = 'e2e/resultados';
const MAX_LINEAS_FALLA = 25;
const MAX_LINEAS_CLAUDE = 60;
const COLORES_ANSI = /\x1b\[[0-9;]*[A-Za-z]/g;

const TAREAS = [
  { nombre: 'unitarios', script: 'test -- --watch=false --browsers=ChromeHeadless', resumen: /TOTAL: .*|Executed \d+ of \d+ .*secs\)/g, falla: /FAILED$|Expected|\[ERROR\]|error TS|Error:|\.spec\.ts:\d+/ },
  { nombre: 'e2e', script: 'run e2e', resumen: /^PASS \d+ FAIL \d+/gm, falla: /\| FAIL \||\[ERROR\]|error TS|Error:/ }
];

function correr({ nombre, script, resumen, falla }) {
  return new Promise(resolver => {
    const inicio = Date.now();
    let salida = '';
    const proceso = spawn(`npm ${script}`, { shell: true, env: { ...process.env, NG_CLI_ANALYTICS: 'false' } });
    for (const flujo of [proceso.stdout, proceso.stderr]) flujo.on('data', datos => (salida += datos));
    proceso.on('close', codigo => {
      const texto = salida.replace(COLORES_ANSI, '');
      const log = `${CARPETA_LOGS}/${nombre}.log`;
      writeFileSync(log, texto);

      const segundos = Math.round((Date.now() - inicio) / 1000);
      console.log(`${codigo === 0 ? 'OK   ' : 'FALLA'} ${nombre} (${segundos}s): ${texto.match(resumen)?.at(-1) ?? 'sin resumen'}`);
      if (codigo !== 0) {
        const lineas = [...new Set(texto.split(/[\r\n]+/).filter(linea => falla.test(linea)))];
        console.log(lineas.slice(0, MAX_LINEAS_FALLA).map(linea => `  ${linea.trim().slice(0, 300)}`).join('\n'));
        console.log(`  Detalle completo: ${log}`);
      }
      resolver(codigo === 0);
    });
  });
}

mkdirSync(CARPETA_LOGS, { recursive: true });
const resultados = await Promise.all(TAREAS.map(correr));

const lineasClaude = readFileSync('CLAUDE.md', 'utf8').trimEnd().split('\n').length;
if (lineasClaude > MAX_LINEAS_CLAUDE) console.log(`AVISO CLAUDE.md tiene ${lineasClaude} líneas (máximo ${MAX_LINEAS_CLAUDE}): pasar detalle a docs/ia`);

process.exitCode = resultados.every(Boolean) ? 0 : 1;
