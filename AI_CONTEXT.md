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

O primeiro protótipo deve conter:
- movimentação;
- mapa explorável;
- cadastro de itens e recursos;
- coleta de recursos;
- inventário por peso;
- salvamento local.

Não adicionar missões obrigatórias, combate ou sistemas grandes sem decisão explícita do usuário.

## 4. Itens e inventário definidos

Recursos iniciais:
- Madeira.
- Pedra.
- Folhas de árvores.
- Grama, planejada como matéria-prima para cordas futuramente.

Modelo de inventário escolhido: **por peso**, não por slots.
- Cada item terá peso individual configurável.
- O inventário calcula o peso total carregado.
- O personagem terá uma capacidade máxima de carga.
- Mochilas/equipamentos poderão aumentar essa capacidade no futuro.

Os pesos e a capacidade inicial ainda precisam ser definidos. Não assumir valores como definitivos.

## 5. Plataforma e tecnologia

- Prioridade: celular Android em navegador.
- Compatibilidade desejada: computador.
- Publicação: GitHub Pages.
- Código: HTML, CSS e JavaScript puro.
- Renderização planejada: Canvas 2D.
- Sprites: arquivos PNG, incluindo spritesheets para animações.
- Evitar frameworks, bibliotecas e ferramentas que compliquem edição pelo celular.

## 6. Regras obrigatórias de trabalho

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

## 7. Economia de contexto

Para economizar tokens:
- Não leia todos os documentos em toda tarefa.
- Comece por este arquivo.
- Leia ARCHITECTURE.md para mudanças estruturais.
- Leia TASKS.md para saber o estado atual.
- Leia apenas os arquivos de código relacionados à tarefa.
- Consulte ROADMAP.md quando a tarefa envolver escopo futuro.
- Consulte CHANGELOG.md apenas quando precisar entender decisões ou mudanças anteriores.

## 8. Estado atual

O protótipo de movimentação e mapa está implementado e o usuário confirmou que abriu e rodou no navegador do celular. Cadastro de itens, coleta e inventário ainda não foram implementados.


Interface do inventário: mochila visual, com os itens organizados dentro dela.

A mochila será aberta pela tecla I no PC e por um botão na tela em dispositivos móveis.

Ao selecionar um item na mochila, a interface exibirá seus detalhes e permitirá usar, dividir a quantidade ou descartar itens.

O descarte de itens exige confirmação do jogador antes de remover qualquer quantidade do inventário.

Os recursos terão qualidades/raridades ligadas às suas características reais no mundo, não atribuídas aleatoriamente apenas por cor. A escala terá cinco níveis: comum, incomum, raro, antigo e lendário. Os efeitos de cada nível ainda serão definidos.


A qualidade também poderá influenciar o peso: recursos de qualidade superior serão mais eficientes e poderão pesar menos por unidade. Os valores exatos e a aplicação por tipo de recurso ainda serão definidos.
A qualidade não altera a quantidade de unidades obtidas em uma coleta. Ela influencia apenas o peso por unidade e as propriedades do recurso.

A geração dos recursos de qualidade superior seguirá dois caminhos: regiões especiais da floresta terão maior concentração desses recursos, e exemplares especiais também poderão aparecer espalhados pelo mapa comum.

Recursos especiais reaparecem somente após vários dias dentro do jogo. A duração exata do intervalo de reaparecimento ainda será definida.

Um dia completo dentro do jogo terá duração de 12 minutos reais. Esse ciclo será usado como referência para dia/noite e para temporizadores de reaparecimento de recursos.

A transição entre dia e noite será gradual, com mudanças na iluminação, nas cores e no ambiente visual da floresta.

A noite terá impacto na exploração: criaturas e perigos específicos surgirão durante a noite e não estarão presentes durante o dia.

O jogador poderá lidar com os perigos noturnos de duas formas: fugir e se esconder, ou enfrentar criaturas usando armas e equipamentos quando estiver preparado.

Ao morrer, o jogador retorna para casa e perde apenas parte dos itens coletados que estava carregando; não perde todo o inventário. A perda será calculada como uma porcentagem da quantidade de cada recurso carregado. Essa porcentagem será variável conforme a dificuldade ou o perigo responsável pela morte. Os valores e critérios exatos ainda serão definidos.

## Armazenamento em casa

O jogador terá baús em sua casa para guardar recursos fora do inventário carregado. Cada baú terá capacidade limitada. Será possível construir ou obter baús adicionais para ampliar o espaço total de armazenamento. A capacidade exata de cada baú e os custos de construção ainda serão definidos.

## Aquisição de baús

Os baús adicionais serão comprados prontos usando moedas do jogo. Não serão fabricados pelo jogador. O preço dos baús e as formas de obter moedas ainda serão definidos.

## Economia e obtenção de moedas

O jogador poderá obter moedas de três formas: vender recursos coletados, cumprir missões/tarefas e encontrar moedas durante a exploração da floresta.

## Sistema de missões

O jogo terá os dois tipos: missões principais que conduzem a história e tarefas secundárias que renovam periodicamente. Frequência e regras de renovação ainda serão definidas.

## Recebimento e acompanhamento de missões

As missões serão apresentadas pelos três meios: NPCs espalhados pela floresta, um quadro de missões na casa do jogador e um diário mágico que registra missões e acontecimentos. O diário também servirá para acompanhar o progresso.

## Diário mágico

O diário será um objeto mágico do mundo, não apenas um menu. Suas habilidades serão desbloqueadas conforme a história avança. As habilidades específicas e seus efeitos ainda serão definidos.

## Habilidades do diário mágico

As habilidades previstas para o diário são: detectar recursos raros próximos, revelar partes escondidas do mapa, registrar criaturas e informações sobre elas e mostrar rastros/pistas de acontecimentos antigos. Todas serão desbloqueadas gradualmente conforme a progressão da história; a ordem e os requisitos ainda serão definidos.
