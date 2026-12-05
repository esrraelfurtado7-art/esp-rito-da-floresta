# Contexto principal para IAs

Este arquivo é a referência rápida para qualquer IA que continuar o desenvolvimento de **Espírito da Floresta**.

## 1. Objetivo

Construir um RPG de sobrevivência 2D em HTML, CSS e JavaScript puro, executado no navegador. O desenvolvimento começa pelo celular e poderá migrar para um computador sem exigir reestruturação.

## 2. Identidade do jogo

- Gênero: RPG de sobrevivência.
- Arte: pixel art.
- Cenário: floresta medieval.
- Câmera: top-down 3/4.
- Personagem: criatura original, um espírito da floresta.
- Mundo: exploração livre, mapa pequeno no protótipo e arquitetura expansível.
- Combate: não implementar inicialmente.
- Progressão planejada: híbrida, com XP/níveis/habilidades e equipamentos/crafting.

## 3. Escopo inicial confirmado

O primeiro protótipo deve conter somente:
- movimentação;
- mapa explorável;
- coleta de recursos;
- inventário básico;
- salvamento local.

Não adicionar missões obrigatórias, combate ou sistemas grandes sem decisão explícita do usuário.

## 4. Plataforma e tecnologia

- Prioridade: celular Android em navegador.
- Compatibilidade desejada: computador.
- Publicação: GitHub Pages.
- Código: HTML, CSS e JavaScript puro.
- Evitar frameworks, bibliotecas e ferramentas que compliquem edição pelo celular.

## 5. Regras obrigatórias de trabalho

1. Antes de editar, leia este arquivo e os documentos diretamente relacionados à tarefa.
2. Inspecione o código existente antes de propor ou fazer mudanças.
3. Faça somente as alterações necessárias para a tarefa solicitada.
4. Não remova nem reescreva sistemas existentes sem necessidade e sem explicar o motivo.
5. Evite duplicar funções, dados ou sistemas.
6. Priorize desempenho, controles e legibilidade em telas pequenas.
7. Não instale dependências sem justificativa concreta.
8. Não invente funcionalidades já implementadas. Confira os arquivos.
9. Teste o que for possível e informe claramente o que não foi testado.
10. Atualize TASKS.md, CHANGELOG.md e os documentos afetados ao concluir mudanças relevantes.
11. Ao encerrar, escreva um resumo curto do estado atual e indique o próximo passo recomendado.
12. Se faltar uma decisão importante do usuário, faça uma pergunta objetiva em vez de presumir.

## 6. Economia de contexto

Para economizar tokens:
- Não leia todos os documentos em toda tarefa.
- Comece por este arquivo.
- Leia ARCHITECTURE.md para mudanças estruturais.
- Leia TASKS.md para saber o estado atual.
- Leia apenas os arquivos de código relacionados à tarefa.
- Consulte ROADMAP.md quando a tarefa envolver escopo futuro.
- Consulte CHANGELOG.md apenas quando precisar entender decisões ou mudanças anteriores.

## 7. Estado atual

O repositório foi iniciado com a documentação. A implementação do jogo ainda não deve ser considerada existente até que os arquivos de código sejam criados e testados.
