# Tarefas

## Concluído

- [x] Definir gênero, estilo visual e cenário.
- [x] Definir câmera top-down 3/4.
- [x] Definir protagonista como espírito da floresta.
- [x] Definir exploração livre e mapa inicial pequeno.
- [x] Definir ausência de combate no primeiro protótipo.
- [x] Definir escopo inicial: movimento, mapa, coleta, inventário e save.
- [x] Criar repositório público no GitHub.
- [x] Criar documentação inicial.
- [x] Criar index.html, styles/main.css e src/main.js.
- [x] Implementar mapa provisório e movimentação por joystick/teclado.
- [x] Confirmar que o protótipo abre e roda no navegador do celular.
- [x] Definir os quatro recursos iniciais: madeira, pedra, folhas e grama.
- [x] Escolher inventário baseado em peso.
- [x] Definir que excesso de peso reduz progressivamente a velocidade, sem bloquear coleta.

## Próximas tarefas

- [x] Definir capacidade inicial de carga: 40 kg.
- [ ] Definir pesos por unidade dos itens.
- [x] Definir acúmulo de itens sem limite individual por tipo; o peso total limita a carga.
- [ ] Criar cadastro de itens e dados dos recursos.
- [ ] Preparar carregamento de sprites PNG e spritesheets animadas.
- [ ] Criar interface de inventário por peso.
- [ ] Criar recursos no mapa e sistema de coleta.
- [ ] Implementar salvamento e carregamento local.

## Em andamento

Planejamento do sistema de itens, inventário por peso e pipeline de sprites. Nenhum desses sistemas está implementado ainda.

## Observações

Não marcar uma tarefa como concluída sem verificar o resultado. Se algo não foi testado, registrar isso.

- [x] Definir interface do inventário como mochila visual, com itens organizados dentro dela.

- [x] Definir abertura da mochila: tecla I no PC e botão na tela no celular.

- [x] Definir ações dos itens na mochila: ver detalhes, usar, dividir e descartar.

- [x] Definir confirmação antes de descartar itens da mochila.

- [x] Definir raridade/qualidade dos recursos com base em características reais, não em cores aleatórias.
- [x] Definir cinco níveis de qualidade: comum, incomum, raro, antigo e lendário.
- [ ] Definir os efeitos de cada nível de qualidade nos recursos.

- [x] Definir que recursos de qualidade superior poderão pesar menos por unidade.
- [ ] Definir os pesos por qualidade e por tipo de recurso.

- [x] Definir que a qualidade não altera a quantidade obtida por coleta.
- [ ] Definir propriedades específicas afetadas pela qualidade.

- [x] Definir geração de recursos superiores em regiões especiais e também como ocorrências raras espalhadas pelo mapa comum.

- [x] Definir reaparecimento de recursos especiais somente após vários dias no jogo.
- [ ] Definir a duração exata do intervalo de reaparecimento.

- [x] Definir duração de um dia no jogo: 12 minutos reais.

- [x] Definir transição gradual de dia/noite com mudanças de iluminação, cores e ambiente visual.

- [x] Definir que a noite terá criaturas e perigos exclusivos, ausentes durante o dia.

- [x] Definir formas de lidar com perigos noturnos: fuga, esconderijo e combate com armas/equipamentos quando preparado.

- [x] Definir consequência da morte: retornar para casa e perder apenas parte dos itens coletados, não o inventário inteiro.
- [x] Definir critério da perda ao morrer: aplicar uma porcentagem à quantidade de cada recurso carregado.
- [x] Definir que a porcentagem perdida ao morrer será variável conforme a dificuldade ou o perigo que causou a morte.
- [ ] Definir os percentuais e critérios exatos de perda por tipo de perigo.

- [x] Definir armazenamento em casa com baús de capacidade limitada.
- [x] Definir que baús adicionais poderão ser construídos para ampliar o armazenamento.
- [ ] Definir capacidade por baú e custos de construção.

- [x] Definir que baús adicionais serão comprados prontos com moedas do jogo, em vez de fabricados.
- [ ] Definir preço dos baús e formas de obter moedas.

- [x] Definir fontes de moedas: venda de recursos, missões/tarefas e achados durante a exploração.
- [ ] Projetar sistema de moedas, valores de venda, recompensas de missões e frequência de achados.

- [x] Definir missões principais ligadas à história e tarefas secundárias renováveis.
- [ ] Definir frequência e regras de renovação das tarefas secundárias.
- [ ] Planejar objetivos, recompensas e progressão das missões principais.

- [x] Definir três meios de interação com missões: NPCs, quadro de missões na casa e diário mágico.
- [ ] Especificar regras de oferta, aceitação e atualização das missões no diário.

- [x] Definir o diário como objeto mágico com habilidades desbloqueadas pela progressão da história.
- [ ] Definir habilidades do diário, efeitos e condições de desbloqueio.

- [x] Definir conjunto de habilidades do diário: detectar recursos raros, revelar áreas ocultas, catalogar criaturas e revelar rastros/pistas antigas.
- [ ] Definir ordem, requisitos e ritmo de desbloqueio das habilidades do diário.
