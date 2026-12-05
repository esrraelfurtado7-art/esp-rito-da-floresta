# Arquitetura inicial

## Objetivo técnico

Manter uma base pequena, fácil de editar pelo celular e que possa crescer sem misturar todos os sistemas em um único arquivo.

## Tecnologias

- HTML: estrutura da página e área do jogo.
- CSS: layout, adaptação a telas e interface.
- JavaScript: lógica, renderização e sistemas.
- Canvas 2D: renderização do mundo e dos sprites, quando a implementação começar.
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

## Ciclo principal planejado

1. Capturar entradas do jogador.
2. Atualizar movimento e estado das entidades.
3. Atualizar sistemas do mundo.
4. Renderizar cenário, personagem e interface.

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
