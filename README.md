# Favo Fundo

Jogo de plataforma 2D: um urso com um lançador de orbes de sol atravessa ilhas flutuantes, cavernas e o interior de uma colmeia, junta favos de mel e enfrenta vespas, larvas, besouros e três chefões.

- **Página do jogo:** https://lucaschf.github.io/favo-fundo/
- **Jogar no navegador:** https://lucaschf.github.io/favo-fundo/jogar/
- **Windows, Linux e Android:** [Releases](https://github.com/lucaschf/favo-fundo/releases)
- **Novidades de cada versão:** [CHANGELOG.md](CHANGELOG.md)

## Estrutura

| Pasta | O que tem |
|---|---|
| `index.html`, `assets/` | Página de apresentação |
| `jogar/` | O jogo (HTML, sprites, fontes) |
| `desktop/` | App de desktop com Electron, que empacota a pasta `jogar/` |
| `.github/workflows/release.yml` | Gera os instaladores de Windows e Linux a cada tag `v*` |

## Rodar localmente

O jogo carrega as imagens com `fetch`, então precisa de um servidor:

```bash
python3 -m http.server 8000
```

## App de desktop

```bash
cd desktop
npm install
npm start
```

Para gerar os pacotes: `npm run dist:linux` (AppImage e .deb) e `npm run dist:win` (instalador e portátil; no Linux exige wine). Para publicar uma versão nova, escreva o que mudou numa seção `## [X.Y.Z]` do `CHANGELOG.md` e dispare o workflow `release.yml` com a versão (ou envie uma tag `vX.Y.Z`): o GitHub Actions monta os arquivos e cria a release com essas notas.

## Controles

- ← → andar, ↓ abaixar, Espaço ou ↑ pular, X ou J atirar
- P ou Esc abre o menu (reiniciar fase, música, efeitos, idioma, tela cheia), F tela cheia (F11 no app), M música, L troca o idioma na tela inicial
- Controle de Xbox: analógico ou direcional anda (para baixo agacha), A pula, X/B/RT atira, Start pausa
- No celular aparecem botões na tela
