# Arquitetura inicial

## Objetivo técnico

Manter uma base pequena, fácil de editar pelo celular e que possa crescer sem misturar todos os sistemas em um único arquivo.

## Tecnologias

- HTML: estrutura da página e área do jogo.
- CSS: layout, adaptação a telas e interface.
- JavaScript: lógica, renderização e sistemas.
- Canvas 2D: renderização do mundo e dos sprites.
- localStorage: primeiro mecanismo de salvamento local.

## Estrutura planejada

```text
/
├── index.html
├── README.md
├── AI_CONTEXT.md
├── ARCHITECTURE.md
├── ROADMAP.md
├── TASKS.md
├── CHANGELOG.md
├── styles/
│   └── main.css
├── src/
│   ├── main.js
│   ├── game.js
│   ├── input/
│   ├── world/
│   ├── entities/
│   ├── systems/
│   └── ui/
└── assets/
    ├── sprites/
    ├── items/
    ├── tiles/
    └── audio/
```

Essa é uma estrutura planejada, não uma declaração de que todos esses arquivos já existem. Criar pastas e módulos conforme forem necessários.

## Princípios de implementação

1. Separar entrada, atualização do jogo, renderização e interface.
2. Usar controles por toque sem impedir o funcionamento com teclado e mouse no computador.
3. Manter resolução lógica do jogo independente do tamanho físico da tela.
4. Evitar loops, cálculos e efeitos desnecessários por frame.
5. Manter dados do mundo separados da apresentação sempre que isso simplificar a expansão.
6. Isolar o salvamento em um módulo próprio quando o sistema for implementado.
7. Não criar abstrações complexas antes de existir necessidade real.

## Itens e inventário

O inventário será baseado em peso:
- O cadastro de itens define identificador, nome, descrição, categoria, peso por unidade e referência visual.
- A quantidade de cada item é armazenada no inventário.
- O peso total é calculado a partir das quantidades e pesos individuais.
- A capacidade máxima pertence ao personagem/equipamento, não a cada item.
- Ultrapassar a capacidade não bloqueia a coleta: o personagem perde velocidade progressivamente conforme o peso excedente.
- O cálculo de velocidade deve considerar o peso total e a capacidade, com limite mínimo para evitar que o personagem fique completamente imóvel.
- O sistema deve permitir adicionar e remover itens e calcular o efeito do peso na movimentação.
- Capacidade inicial de carga definida: 40 kg.
Inventário: itens acumulam em quantidades sem limite individual por tipo; o limite prático é o peso total carregado. Os pesos individuais dos itens ainda precisam ser definidos.

Itens iniciais planejados: madeira, pedra, folhas de árvores e grama.

## Sprites e animações

- Usar imagens PNG armazenadas em assets/sprites e assets/items.
- Spritesheets podem conter vários frames organizados em uma grade.
- O carregador de imagens e o sistema de animação devem ser separados da lógica de inventário.
- Desenhar pixel art com imageSmoothingEnabled desativado para preservar bordas nítidas.
- Não assumir tamanho de frame ou quantidade de frames até os assets serem definidos.

## Ciclo principal

1. Capturar entradas do jogador.
2. Atualizar movimento e estado das entidades.
3. Atualizar sistemas do mundo e interações.
4. Renderizar cenário, entidades, sprites e interface.

## Salvamento

A primeira versão deverá usar localStorage, com:
- versão do formato do save;
- posição do jogador;
- recursos e inventário;
- dados mínimos necessários para continuar.

O código deverá tratar dados ausentes ou inválidos sem travar o jogo. Não armazenar dados desnecessários.

## Compatibilidade

- Projetar primeiro para orientação paisagem ou retrato conforme a interface definida durante a implementação.
- Usar Pointer Events quando adequado para unificar toque e mouse.
- Não depender de recursos exclusivos de um navegador sem fallback.
- Testar em celular e computador quando possível.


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

Baús adicionais são adquiridos prontos por meio de compra com moedas do jogo; não existe fabricação de baús pelo jogador. Preço e economia ainda pendentes.

## Economia e obtenção de moedas

As moedas do jogo podem ser obtidas por venda de recursos, conclusão de missões/tarefas e descobertas durante a exploração. A economia deverá permitir comprar baús prontos e outros itens futuramente.

## Sistema de missões

A estrutura terá uma linha de missões principais ligada à narrativa e tarefas secundárias renováveis para atividades e recompensas. Os critérios de renovação e a frequência ainda precisam ser especificados.

## Recebimento e acompanhamento de missões

NPCs podem oferecer missões; o quadro na casa apresenta tarefas disponíveis; e o diário mágico registra missões aceitas, objetivos e acontecimentos para consulta. Detalhes de interface e regras de atualização serão definidos durante o projeto do sistema.

## Diário mágico

O diário é um objeto mágico integrado à narrativa. Além de registrar e acompanhar missões e acontecimentos, terá habilidades desbloqueáveis conforme a progressão da história. A lista de habilidades e seus efeitos permanece pendente.

## Habilidades do diário mágico

O diário poderá desenvolver quatro funções: detectar recursos raros nas proximidades, revelar áreas ocultas do mapa, catalogar criaturas e suas informações, e revelar rastros/pistas de acontecimentos antigos. As funções serão liberadas gradualmente pela história. A ordem e os gatilhos de desbloqueio permanecem pendentes.
