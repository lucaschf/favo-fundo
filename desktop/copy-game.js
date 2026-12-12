// Copia o jogo de ../jogar para ./game antes de empacotar.
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'jogar');
const dst = path.join(__dirname, 'game');
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
console.log('Jogo copiado para', dst);
