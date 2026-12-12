# Favo Fundo

Jogo de plataforma 2D no navegador: um urso com um lançador de orbes de sol atravessa ilhas flutuantes, cavernas e o interior de uma colmeia, junta favos de mel e enfrenta vespas, larvas, besouros e três chefões.

## Jogar

Abra `index.html` por um servidor (por exemplo, GitHub Pages). Abrir o arquivo direto do disco não funciona, porque o jogo carrega as imagens com `fetch`.

```bash
python3 -m http.server 8000
```

## Controles

- ← → andar, ↓ abaixar
- Espaço ou ↑ pular
- X ou J atirar
- P pausa, F tela cheia, M música, N pula a fase
- No celular aparecem botões na tela
- Controle de Xbox: analógico ou direcional anda (para baixo agacha), A pula, X/B/RT atira, Start pausa, View pula a fase

Na tela inicial, ← → escolhem a fase. No link, `#fase-7` começa na fase 7 e `#hora-12` fixa o céu ao meio-dia.
