# Arte da Clareira dos Vagalumes

As duas folhas foram geradas no ChatGPT Image Generator para este projeto. Os recortes foram convertidos em PNG com transparência, filtro nearest-neighbor e âncoras na base. O jogo carrega somente as folhas compactas.

- `espirito.png`: 16 quadros de 32 × 32. Linhas (a partir de zero): baixo, esquerda (espelhada para direita), cima e coleta. As colunas são os quadros da animação. A pose de espera usa o segundo quadro e um movimento leve.
- `floresta.png`: 9 quadros de 64 × 64. Linha 1: carvalho, pinheiro, rocha. Linha 2: galho, pedras soltas, grama. Linha 3: folhas, cogumelos, samambaia.
- Para recortar novas folhas, veja `tools/recortar-sprites.cjs`. A ferramenta opcional usa Node.js e Sharp; não são necessários para rodar o jogo.
- `solo.png`: quatro texturas de 32 × 32 recortadas de uma terceira folha gerada no ChatGPT. Ordem: grama, terra batida, musgo e chão na borda do caminho. Bordas suavizadas com costura periódica; o renderizador mistura texturas e monta o chão uma vez em um canvas auxiliar.
- Para reprocessar a folha de chão: `node tools/recortar-solo.cjs folha-de-solo.png`.
