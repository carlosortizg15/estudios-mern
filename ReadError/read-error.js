#!/usr/bin/env node
'use strict';

function readAllStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => {
      data += chunk;
    });
    process.stdin.on('end', () => resolve(data));
    process.stdin.on('error', () => resolve(data));
  });
}

async function main() {
  const argText = process.argv.slice(2).join(' ').trim();
  const text = argText ? argText : (process.stdin.isTTY ? '' : (await readAllStdin()).trim());

  if (text.includes('MODULE_NOT_FOUND')) {
    process.stdout.write(
      ['1. El archivo no existe en esta carpeta.', '2. No has guardado el archivo.', '3. Escribiste mal el nombre.'].join(
        '\n'
      ) + '\n'
    );
    return;
  }

  process.stdout.write('Error desconocido, intenta buscar en Google\n');
}

main().catch(() => {
  process.stdout.write('Error desconocido, intenta buscar en Google\n');
  process.exitCode = 1;
});

