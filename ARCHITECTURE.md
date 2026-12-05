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
- Capacidade inicial: 40 kg.
- Ultrapassar a capacidade não bloqueia a coleta: o personagem perde velocidade progressivamente conforme o peso excedente.
- O cálculo de velocidade deve ter limite mínimo para evitar que o personagem fique completamente imóvel.
- Itens acumulam sem limite individual por tipo; o limite prático é o peso total.
- Os pesos individuais dos itens ainda precisam ser definidos.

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

- Projetar a interface para telas móveis e desktop.
- Usar Pointer Events quando adequado para unificar toque e mouse.
- Não depender de recursos exclusivos de um navegador sem fallback.
- Testar em celular e computador quando possível.

## Armazenamento doméstico e economia

- A casa terá baús com capacidade limitada.
- Baús adicionais serão comprados prontos com moedas; não haverá fabricação de baús pelo jogador.
- Cada baú deve manter seus próprios itens e capacidade, separada da mochila do personagem.
- Capacidade e preço dos baús ainda serão definidos.
- A carteira do jogador receberá moedas por venda de recursos, recompensas de missões/tarefas e achados na exploração.

## Missões

- Separar missões principais narrativas de tarefas secundárias renováveis.
- NPCs, quadro da casa e diário mágico serão canais de oferta/consulta e acompanhamento.
- Regras de aceitação, atualização, renovação e recompensa ainda serão especificadas antes da implementação.

## Diário mágico

- O diário é um objeto do mundo e também uma interface para consultar missões e acontecimentos.
- Suas habilidades serão desbloqueadas ao encontrar fragmentos mágicos espalhados pela floresta.
- Habilidades previstas: detectar recursos raros próximos, revelar áreas ocultas do mapa, catalogar criaturas e revelar rastros/pistas antigas.
- Os fragmentos poderão aparecer em locais secretos, ser deixados por criaturas especiais ou ser encontrados em ruínas antigas. Existirão quatro tipos de fragmentos: Vida, Memória, Visão e Essência. Alguns tipos poderão contribuir para desbloquear mais de uma habilidade. A arquitetura deverá cadastrar os tipos e suas afinidades com habilidades de forma configurável, sem codificar relações ainda não definidas. Fragmentos poderão ser obtidos pela exploração, em locais secretos, de criaturas especiais, em ruínas antigas e como recompensas de missões. Fragmentos encontrados ficam guardados no inventário até serem usados. Para absorvê-los, o jogador deverá realizar um ritual em altares espalhados pela floresta. Os altares terão aparências diferentes relacionadas às regiões onde estão, poderão ser reutilizados após um período de recarga e poderão ser descobertos por exploração natural, seguindo pistas ou usando o diário mágico; não estarão todos marcados no mapa desde o início. Após cada ritual, o altar ficará em recarga por um dia do jogo (12 minutos reais). O ritual terá uma animação curta com partículas e efeitos mágicos. Cada ritual consumirá o fragmento e recursos naturais como custo adicional. Recursos exigidos e etapas do ritual ainda serão definidos.


## Interação e proteção dos altares

- A interface de um altar deve identificar os fragmentos compatíveis disponíveis no inventário do jogador.
- A compatibilidade deve ser configurável por altar/ritual, sem presumir afinidades ainda não definidas.
- A proteção é opcional por altar: alguns terão criaturas guardiãs e outros poderão estar desprotegidos.
- O ritual poderá ser interrompido pelo jogador. Interromper implica perder os recursos já oferecidos ao ritual; definir antes da implementação em que etapa os itens são efetivamente consumidos e se o fragmento segue a mesma regra.


## Guardiões e custos dos rituais

- Cada guardião deve ter comportamento configurável: agressivo ou neutro.
- As formas planejadas de superar um encontro são combate, furtividade ou acalmar o guardião. As condições específicas para cada alternativa ainda serão definidas.
- O custo de recursos naturais de um ritual será determinado pelo fragmento utilizado. Manter os custos em dados configuráveis por tipo de fragmento, sem fixar valores antes da definição do usuário.


## Regras adicionais dos guardiões

- Acalmar guardiões será definido individualmente por tipo/instância, permitindo métodos diferentes em vez de uma única mecânica universal.
- Guardiões derrotados são removidos permanentemente e não reaparecem.
- A furtividade deve considerar ruído: ações barulhentas podem revelar a posição do jogador ao guardião.
- Parâmetros de audição, fontes de ruído e métodos para acalmar cada guardião ainda não foram especificados.


## Variedade de guardiões

- Não usar uma escala universal de níveis de dificuldade para guardiões; definir atributos, comportamento e desafios individualmente.
- Acalmar um guardião libera o acesso ao altar protegido por ele.
- Acalmar não implica automaticamente recrutamento, aliança ou recompensa.
- O mundo poderá conter guardiões vinculados a altares e guardiões que vagam pela floresta.


## Perseguição, recompensas e comportamento noturno dos guardiões

- Guardiões errantes devem ter um limite configurável de perseguição; ao atingir o limite, deixam de perseguir e retornam ao comportamento definido.
- Recompensas são configuradas por criatura e podem incluir materiais naturais, fragmentos mágicos ou itens exclusivos.
- Durante a noite, todos os guardiões ficam mais perigosos. O ajuste pode envolver atributos ou comportamento, mas valores e mudanças específicas ainda precisam ser definidos.


## Percepção e comportamento territorial dos guardiões

- Usar sinais sonoros/ambientais para indicar a proximidade de guardiões ao jogador.
- Cada guardião terá um território associado, mas sua lógica poderá permitir que se afaste dele.
- A reação ao detectar o jogador será definida pela personalidade/configuração individual do guardião, podendo variar entre criaturas.


## Rotina e descoberta de informações dos guardiões

- Guardiões permanecem ativos e não possuem rotina de sono.
- O diário mágico poderá obter dados sobre criaturas por observação à distância e por investigação de rastros/vestígios. O tipo e a quantidade de informação obtida por cada método ainda serão definidos.
- O catálogo de criaturas deve permitir distribuição regional, incluindo espécies exclusivas de regiões específicas.


## Catalogação e simulação ecológica de criaturas

- O sistema de catálogo deverá aceitar dois métodos de descoberta: observação direta à distância e análise de rastros/vestígios.
- A observação terá um requisito de tempo configurável por criatura e influenciado por sua raridade. Não fixar durações antes de definir os valores.
- A análise de rastros deverá fornecer três saídas: informações sobre a criatura, direção de deslocamento e distância aproximada.
- Os rastros precisam guardar dados suficientes para estimar direção e distância sem revelar uma posição exata obrigatória.
- Criaturas deverão usar comportamentos configuráveis, como caçar, procurar alimento, proteger filhotes, disputar território e interagir com outras espécies.
- Evitar uma IA única e rígida: comportamentos e relações devem poder variar por espécie e indivíduo.
- Planejar atualização eficiente desses comportamentos para dispositivos móveis, evitando simular decisões complexas em todos os frames.
- Esses pontos definem a arquitetura desejada, não funcionalidades já implementadas.


## Reações à observação, rastros e relações entre espécies

- A resposta à observação deve ser configurável por espécie e personalidade individual: ignorar, desconfiar, fugir ou atacar.
- A detecção do observador deverá considerar as características da criatura; não presumir uma reação universal.
- Rastros terão tempo de permanência variável conforme a criatura e o ambiente.
- Condições ambientais, como chuva, poderão acelerar a degradação ou remoção dos rastros.
- A simulação ecológica deverá permitir predação, caça e morte entre espécies, além de disputas por alimento e território.
- O sistema também deverá suportar relações cooperativas, como ajuda mútua e proteção entre indivíduos ou espécies.
- Relações e comportamentos devem ser configuráveis, evitando regras fixas iguais para todas as criaturas.
- Duração exata dos rastros, parâmetros de percepção e relações específicas ainda serão definidos. Esses recursos não estão implementados.


## Reprodução, corpos e dinâmica populacional

- Cada espécie deverá possuir parâmetros próprios de reprodução, em vez de um ciclo universal.
- Corpos de criaturas mortas poderão permanecer no mundo por tempo configurável e servir como fonte de alimento para predadores ou materiais coletáveis pelo jogador.
- O sistema populacional deverá atualizar quantidades por espécie e região considerando nascimentos, mortes, migração e disponibilidade de alimento.
- A migração deverá permitir deslocamento entre regiões em resposta às condições locais, especialmente escassez de alimento.
- Populações regionais poderão diminuir até desaparecer localmente; evitar tratar isso como extinção global automática.
- Planejar limites, frequências de atualização e simulação simplificada para manter o desempenho em celulares.
- Os parâmetros de reprodução, permanência dos corpos, migração e limites populacionais ainda serão definidos. Nada disso está implementado.


## Simulação ecológica e corpos (planejamento)

- Usar simulação híbrida por distância: entidades próximas recebem atualização individual detalhada; regiões distantes são atualizadas por cálculos agregados e simplificados.
- A troca entre simulação detalhada e regional deve preservar estados importantes das criaturas e evitar duplicar ou perder indivíduos ao cruzar o limite de distância.
- A simulação regional deve considerar, em intervalos adequados, população, reprodução, mortalidade, migração, disponibilidade de alimento e relações entre espécies.
- Corpos permanecem no mundo por duração variável conforme espécie, ambiente e interação de predadores/decompositores.
- A coleta básica de materiais dos corpos será feita por interação direta do jogador, sem exigir ferramenta obrigatória.
- Definir limites de entidades, frequência de atualização e transições de LOD antes da implementação, priorizando desempenho em dispositivos móveis.
- Nenhum desses sistemas está implementado atualmente.


## Decompositores e ciclo de nutrientes (planejamento)

- A quantidade-base de materiais recuperáveis de um corpo será configurada por espécie; não será modificada pela causa da morte ou conservação do corpo.
- Projetar decompositores como entidades/espécies ecológicas distintas, com funções próprias no processamento de matéria orgânica.
- Ao concluir a decomposição, substituir o corpo por restos persistentes, como ossos e outros materiais coletáveis.
- A decomposição deverá gerar retorno de nutrientes ao solo e permitir efeitos ecológicos sobre a vegetação local.
- Separar dados de espécies, estágios de decomposição, materiais residuais e efeitos no solo em configurações editáveis.
- Tempos, espécies, funções e intensidade dos efeitos ainda precisam ser definidos. Nenhum desses sistemas está implementado.


## Decompositores visíveis, solo e cultivo (planejamento)

- Modelar decompositores em diferentes escalas: entidades visíveis no mundo e processos não visíveis diretamente, como organismos microscópicos ou subterrâneos.
- O estado do solo deverá influenciar crescimento, densidade e aparência da vegetação.
- Cada espécie vegetal poderá declarar requisitos de solo para germinação e crescimento.
- Permitir que o jogador remova e transporte matéria orgânica e a aplique ao solo para alterar suas condições e apoiar o cultivo.
- Manter nutrientes, propriedades do solo, requisitos vegetais e matéria orgânica como dados configuráveis.
- Definir tipos de matéria, limites de transporte e parâmetros de fertilidade antes da implementação. Nenhum desses sistemas está implementado.


## Cultivo de plantas (planejamento)

- O sistema de cultivo deverá permitir plantar em qualquer local onde o solo atenda aos requisitos da espécie vegetal, sem restringir o jogador a uma área fixa.
- Sementes poderão ser encontradas na exploração, compradas de NPCs e obtidas de plantas cultivadas.
- O crescimento deverá considerar água, nutrientes, clima, estação e parâmetros próprios de cada espécie.
- Representar requisitos e estágios de crescimento como dados configuráveis por espécie, evitando regras fixas espalhadas pelo código.
- Integrar o cultivo ao sistema de solo e matéria orgânica, sem presumir que qualquer solo aceite qualquer planta.
- Espécies, parâmetros ambientais, estágios, tempos e regras de obtenção de sementes ainda serão definidos. Nada disso está implementado.


## Água, irrigação e ciclo de plantas adultas (planejamento)

- Prever duas fontes de água para o jogador: coleta em rios, lagos e fontes naturais; e água obtida por poços construídos e armazenada em recipientes.
- A primeira versão de irrigação será manual, com interação individual por planta.
- Sistemas de irrigação automatizados ou abrangentes poderão ser desbloqueados em etapas posteriores da progressão.
- Plantas adultas poderão produzir recursos ao longo do tempo, mas sua sobrevivência dependerá de cuidados e das condições ambientais.
- Modelar necessidades, produção, saúde e morte por espécie, com parâmetros configuráveis; não assumir uma regra idêntica para todas as plantas.
- Recipientes, poços, custos, frequência de rega, sistemas desbloqueáveis e parâmetros de produção/mortalidade ainda serão definidos. Nada disso está implementado.


## Estágios, fertilização e reprodução vegetal (planejamento)

- Representar o ciclo de vida das plantas com estágios configuráveis: semente, broto, jovem, adulta e velha.
- Permitir melhorar as condições de cultivo com matéria orgânica e fertilizantes especiais.
- Fertilizantes especiais poderão ser encontrados no mundo ou fabricados pelo jogador; suas receitas e efeitos serão definidos por tipo.
- A reprodução deverá ser configurada por espécie vegetal, permitindo métodos diferentes em vez de presumir que todas as plantas adultas geram sementes.
- Manter estágios, requisitos, fertilizantes e métodos reprodutivos em dados por espécie/tipo para facilitar expansão.
- Durações, transições, efeitos, receitas e regras de reprodução ainda serão definidos. Nada disso está implementado.


## Saúde das plantas e clima (planejamento)

- Cada espécie vegetal deverá poder definir vulnerabilidades, doenças, pragas e infecções ambientais.
- O estado de saúde da planta deverá considerar condições do ambiente e eventos climáticos: chuva, seca, frio, calor, tempestades, geadas e secas prolongadas.
- O sistema de tratamento deverá relacionar problemas específicos a tratamentos adequados, em vez de usar uma cura universal.
- Plantas em estado crítico poderão ser recuperadas por tratamento correto; definir limites e condições por espécie/problema.
- Manter doenças, vulnerabilidades, tratamentos e tolerâncias climáticas como dados configuráveis.
- Frequências, efeitos, receitas/obtenção dos tratamentos e regras de recuperação ainda serão definidos. Nada disso está implementado.


## Preparação do solo, cercas e danos às plantações (planejamento)

- O cultivo deverá oferecer ações de preparação do terreno, incluindo uso de enxada e remoção de ervas daninhas.
- Diferentes tipos de cercas e proteções poderão ser construídos; cada tipo poderá ter materiais, custos e eficácia próprios.
- Animais poderão interagir com plantações e causar danos conforme espécie e comportamento: alimentação, pisoteio ou destruição.
- A proteção deverá considerar o tipo de ameaça e não garantir imunidade universal; eficácia e regras serão configuráveis.
- Ferramentas, materiais, custos, tipos de cerca, resistência e comportamentos de dano ainda serão definidos. Nada disso está implementado.


## Colheita, ciclos de produção e qualidade dos cultivos (planejamento)

- A interação com uma planta pronta para colher deverá executar a colheita automaticamente.
- O comportamento de produção deverá ser configurável por espécie vegetal, permitindo ciclos distintos sem pressupor que todas produzem uma única vez ou continuamente.
- A qualidade do cultivo deverá considerar múltiplos fatores: condições do solo, clima, fertilizantes, cuidados e condições especiais.
- Os efeitos e pesos de cada fator, os resultados possíveis de qualidade e os ciclos de cada espécie ainda serão definidos.
- Manter as regras por espécie em dados configuráveis. Nada disso está implementado.


## Diversidade e melhoramento vegetal (planejamento)

- O catálogo deverá suportar 50 ou mais espécies vegetais, adicionadas gradualmente ao longo do desenvolvimento.
- Cada espécie poderá ter múltiplas funções: crafting, alimentação, construção, poções, decoração e efeitos especiais.
- Planejar cruzamento entre espécies compatíveis para gerar novas variedades, inclusive raras.
- Modelar espécies, compatibilidade e características herdáveis por dados, permitindo ampliar o catálogo sem reescrever a lógica central.
- Regras de hereditariedade, condições de cruzamento, resultados, raridade e desbloqueios ainda serão definidos.
- O catálogo amplo será desenvolvido progressivamente; não faz parte do conteúdo inicial do protótipo. Nada disso está implementado.
## Catálogo botânico e descoberta de espécies (planejamento)

O sistema de plantas deverá permitir descoberta por exploração, compra de sementes com NPCs, missões, cruzamentos e locais secretos. A definição de espécie deverá comportar habitats e biomas exclusivos, requisitos ambientais, propriedades, raridade e utilidades. O diário mágico deverá manter um catálogo botânico com nome, imagem, utilidades, propriedades, habitat, raridade e descobertas. Manter os dados de cada espécie separados da lógica de crescimento e da interface para permitir expansão gradual para 50 ou mais espécies. Nada disso está implementado ainda.
## Estudo progressivo do catálogo botânico (planejamento)

O registro de uma planta no diário mágico exige interação e observação, não apenas encontrá-la. As informações da espécie serão reveladas gradualmente conforme o jogador a estuda. Para espécies já descobertas, o diário poderá indicar bioma, condições ambientais necessárias e pistas de localização. Projetar o registro para armazenar progresso de estudo por espécie e separar esse progresso das regras de descoberta e da apresentação da interface. Requisitos e etapas detalhadas ainda serão definidos; sistema não implementado.
## Raridade e comportamento vegetal (planejamento)

A distribuição de plantas raras deverá responder às mudanças ambientais: uma espécie pode desaparecer de uma região e continuar existindo em outras. Algumas plantas terão comportamento dinâmico, reagindo ao horário, clima, presença do jogador e criaturas próximas. O catálogo incluirá espécies perigosas, como venenosas, carnívoras, parasitas e plantas capazes de atacar ou prender criaturas. Manter distribuição, comportamento e efeitos específicos configuráveis por espécie. Regras detalhadas ainda serão definidas; sistema não implementado.
## Interação, defesa e domesticação vegetal (planejamento)

Qualquer planta poderá ser destruída pelo jogador. As respostas defensivas serão configuradas por espécie e poderão incluir fuga, fechamento, ataque ou liberação de substâncias defensivas. O jogador também poderá domesticar e cultivar plantas perigosas, inclusive raras, mediante requisitos específicos de cada espécie. A arquitetura deverá manter interações, defesas e requisitos de domesticação configuráveis por espécie, sem presumir que todas as plantas compartilham os mesmos comportamentos. Sistemas ainda não implementados.
## Domesticação, companheirismo e evolução vegetal (planejamento)

A domesticação deverá considerar cuidados contínuos durante um período. O comportamento posterior será configurável por espécie: algumas plantas poderão permanecer no local, enquanto outras poderão acompanhar o jogador e oferecer ajuda ou proteção. Plantas domesticadas também poderão evoluir, adquirir características novas e sofrer mutações. A implementação deverá suportar requisitos, comportamentos e caminhos de evolução específicos por espécie, sem tratar todas as plantas como iguais. Regras detalhadas e implementação pendentes.
## Mutações e plantas companheiras autônomas (planejamento)

As mutações deverão ser determinadas por fatores ambientais, incluindo clima e condições do solo. Plantas companheiras terão comportamento autônomo, sem sistema de comandos diretos do jogador. Sua sobrevivência deverá considerar ameaças externas, doenças, cuidados recebidos e envelhecimento. Regras e parâmetros serão configuráveis por espécie; critérios concretos e implementação permanecem pendentes.
## Funções e comportamento de plantas companheiras (planejamento)

Cada espécie companheira deverá possuir funções características, com possibilidade de compartilhar algumas habilidades com outras espécies. Reações a situações perigosas dependerão tanto da espécie quanto da personalidade individual. O jogador poderá manter apenas uma companheira ativa por vez. A arquitetura deverá permitir definir capacidades e respostas individualmente por espécie e personalidade. Regras de troca e detalhes das habilidades permanecem pendentes; sistema não implementado.
## Vínculo mágico com plantas companheiras (planejamento)

O relacionamento entre jogador e companheira deverá ser representado por níveis de vínculo, influenciados pela convivência e pelos cuidados. Esses níveis poderão liberar habilidades e comportamentos exclusivos. A morte da companheira não precisa encerrar definitivamente a possibilidade de recuperar o vínculo: deverá existir uma mecânica especial baseada em ritual ou fragmento mágico. A implementação deverá manter vínculo, desbloqueios e recuperação como sistemas configuráveis. Regras detalhadas ainda pendentes.
## Personalidade e emoções das plantas companheiras (planejamento)

O comportamento deverá combinar tendências definidas pela espécie com traços individuais próprios. A personalidade não será totalmente fixa: experiências, convivência, mutações e eventos mágicos poderão alterá-la. Estados emocionais serão comunicados por animações, sons e reações contextuais ao ambiente e ao jogador. A arquitetura deverá separar traços persistentes, estados emocionais temporários e regras comportamentais por espécie. Detalhes e implementação pendentes.
## Comunicação e percepção da companheira (planejamento)

A comunicação entre jogador e companheira deverá combinar gestos, sons e sinais mágicos. A companheira poderá perceber o estado emocional do jogador e reagir de forma coerente com sua espécie e personalidade. Durante a exploração, poderá procurar e encontrar recursos, criaturas, segredos e objetos raros de forma autônoma. A implementação deverá considerar limites, frequência, contexto e balanceamento das descobertas, além de meios claros de comunicação. Detalhes e implementação pendentes.

## Plantas companheiras — descoberta e comunicação (planejamento)

- A camada de comportamento autônomo deverá emitir sinais de descoberta por som, movimento e indicadores visuais.
- Descobertas de locais secretos poderão ser registradas no diário mágico sem exigir aviso imediato ao jogador.
- O resultado de uma descoberta de item raro deverá depender do item: entrega direta à mochila ou indicação de localização para coleta manual.
- A lógica de descoberta, inventário, diário e apresentação deverá permanecer desacoplada para permitir regras específicas por espécie e categoria de item.
- Critérios, limites, frequência e implementação ainda pendentes.

## Exploração autônoma da companheira (planejamento)

- A exploração deverá ter alcance limitado em relação ao jogador, com retorno automático como comportamento esperado.
- Quando o jogador estiver em outra região, a companheira poderá gerar descobertas por simulação simplificada, sem exigir atualização individual contínua.
- O estado da companheira deverá contemplar possíveis incidentes: perdida, presa ou ferida, com fluxo de recuperação/resgate.
- A implementação deverá integrar-se à simulação híbrida do mundo e preservar desempenho em dispositivos móveis.
- Distâncias, intervalos, probabilidades, estados e procedimentos de resgate ainda pendentes.

## Resgate e recuperação da companheira (planejamento)

- O diário mágico deverá oferecer um mecanismo de rastreamento da companheira perdida, integrado ao estado de exploração.
- O tratamento deverá selecionar meios naturais ou mágicos conforme o ferimento e suas regras específicas.
- O resgate de aprisionamento deverá permitir interação direta do jogador para libertar a companheira.
- Estados de saúde, rastreamento, aprisionamento e recuperação devem ser representados separadamente para facilitar expansão.
- Regras clínicas fictícias, itens, custos e implementação ainda pendentes.

## Saúde e resistência das plantas companheiras (planejamento)

- Ferimentos deverão aplicar limitações temporárias de movimento ou comportamento, sem sequelas permanentes.
- A recuperação deverá restaurar integralmente as condições anteriores da companheira.
- A resistência física será um conjunto de atributos influenciado por evolução, alimentação especial e mutações.
- Efeitos, duração, atributos e implementação ainda pendentes.

## Alimentação das plantas companheiras (planejamento)

- O sistema deverá permitir alimentação autônoma por busca de recursos no ambiente e alimentação direta oferecida pelo jogador.
- A base alimentar será compartilhada entre todas as espécies, sem dietas exclusivas.
- A alimentação poderá contribuir para a evolução e melhorar atributos específicos da companheira.
- Catálogo de alimentos, valores nutricionais, frequência, efeitos e balanceamento ainda pendentes.

## Fome e conhecimento alimentar das companheiras (planejamento)

- O sistema permitirá que a companheira consuma alimento mesmo sem estar com fome.
- A ausência prolongada de alimentação poderá causar doença e, se persistir, levar à morte.
- O diário mágico deverá registrar e revelar informações sobre os alimentos mais adequados e seus efeitos.
- Medidores, intervalos, doenças, tratamentos e dados revelados pelo diário ainda precisam ser especificados.

## Preferências e preparo de alimentos das companheiras (planejamento)

- Preferências alimentares terão uma camada por espécie e outra individual, permitindo variação entre companheiras da mesma espécie.
- A fome será comunicada por animações, sons e aproximação do jogador.
- O sistema de culinária/alimentos especiais deverá usar receitas e ingredientes, incluindo ingredientes raros, para produzir efeitos especiais.
- Catálogo de preferências, linguagem visual/sonora, receitas e efeitos ainda pendentes.

## Vínculo entre jogador e plantas companheiras (planejamento)

- O vínculo deverá considerar múltiplas interações positivas: alimentação regular, brincadeiras, cuidados e exploração conjunta.
- A seleção de alimentos deverá respeitar preferências da espécie e do indivíduo, permitindo recusa de alimentos indesejados.
- A negligência poderá reduzir o vínculo gradualmente.
- Eventos, pesos das interações, limites, taxas e efeitos de vínculo ainda pendentes.

## Progressão do vínculo das plantas companheiras (planejamento)

- Representar o vínculo como progresso contínuo, sem faixas ou níveis fixos.
- Marcos de progresso poderão liberar habilidades, comportamentos especiais, mutações e possibilidades de evolução.
- O valor máximo do vínculo deverá liberar uma habilidade exclusiva e uma transformação especial.
- Fórmula, marcos, conteúdo dos desbloqueios e efeitos ainda pendentes.

## Transformação especial das plantas companheiras (planejamento)

- Cada espécie poderá ter uma transformação visual própria, com intensidade variável entre mudanças sutis e alterações completas.
- A transformação será um estado permanente após o desbloqueio, sem alternância ou reversão.
- A nova forma deverá conceder poderes e comportamentos exclusivos.
- Requisitos, apresentação visual, poderes e regras específicas por espécie ainda pendentes.



## Morte, legado e recuperação da companheira (planejamento)

- A morte da companheira não apaga definitivamente sua transformação especial nem sua história: ambos poderão ser recuperados junto com ela por meio de um ritual.
- Após a morte, o jogador poderá encontrar e domesticar outra companheira normalmente; a possibilidade de uma nova companheira não depende de recuperar a anterior.
- A companheira morta poderá deixar sementes ou materiais próprios de sua espécie.
- Ainda precisam ser especificados os requisitos/custos/local do ritual e os itens deixados por cada espécie.
- Não implementado.


## Ritual de recuperação da companheira (planejamento)

- A recuperação será realizada em um altar construído pelo jogador.
- O ritual exigirá fragmentos mágicos, recursos naturais e um item único associado à espécie da companheira.
- A companheira recuperada preservará suas memórias, mas poderá desenvolver mudanças em sua personalidade.
- Requisitos de construção/uso do altar, custos específicos por espécie e regras de mudança de personalidade ainda serão definidos.
- Não implementado.


## Altar construído pelo jogador (planejamento)

- O jogador poderá construir o altar em qualquer local que tenha espaço adequado.
- O altar terá uma única versão, sem níveis ou melhorias.
- O altar poderá ser destruído; o jogador poderá reconstruí-lo reunindo os materiais necessários.
- Requisitos de terreno/espaço, materiais, causas de destruição e custos de reconstrução ainda serão definidos.
- Não implementado.

## Proteção e acesso ao altar construído pelo jogador (planejamento)

- A proteção do altar será feita por estruturas físicas construídas pelo jogador, como cercas e barreiras.
- Criaturas não terão interação de ataque ou destruição contra o altar.
- O acesso de uso será exclusivo do jogador; NPCs e criaturas não poderão utilizar o altar.
- Tipos de proteção, materiais, custos e requisitos ainda pendentes.
- Não implementado.

## Requisitos de construção do altar (planejamento)

- A construção deverá validar uma área de tamanho maior, previamente preparada pelo jogador.
- Não haverá restrição por tipo de terreno: o altar poderá ser construído em qualquer terreno, desde que a área seja adequada e preparada.
- A receita combinará materiais básicos e materiais raros.
- Dimensões, preparação, validação espacial e receita exata ainda pendentes.
- Não implementado.

## Preparação da área, tamanho e materiais raros do altar (planejamento)

- A preparação da área terá três etapas: limpeza de obstáculos/vegetação, nivelamento do terreno e instalação de uma base de construção.
- O jogador poderá escolher o tamanho do altar/área construída, em vez de usar uma dimensão única fixa.
- Materiais raros poderão vir de exploração, criaturas especiais, missões e locais secretos.
- Dimensões válidas, custos conforme tamanho, ferramentas e materiais da base ainda pendentes.
- Não implementado.

## Regras de tamanho, movimentação e aparência do altar (planejamento)

- O tamanho selecionado pelo jogador afeta somente a aparência do altar.
- Altar construído não pode ser movido; para reposicioná-lo, deve ser destruído e reconstruído em outro local.
- A base utiliza aparência padrão, sem opções de personalização.
- Não implementar efeitos de gameplay vinculados ao tamanho. Sistema ainda não implementado.

## Processo de construção do altar (planejamento)

- Construção apresentada por animação, não instantânea.
- Exige ferramentas específicas fabricadas pelo jogador.
- Pode ser interrompida e retomada; materiais já colocados ficam expostos e sujeitos a perda.
- Detalhes de ferramentas, etapas, duração, retomada e condições de perda permanecem pendentes.
- Sistema ainda não implementado.

## Ferramentas e proteção da construção do altar (planejamento)

- Ferramentas específicas serão fabricadas em diferentes estações de trabalho, de acordo com a ferramenta.
- Materiais deixados em uma construção interrompida ficam expostos a criaturas e ao clima, podendo ser perdidos.
- Não haverá estruturas temporárias de proteção para construções inacabadas.
- Receitas, estações exigidas e regras de dano/perda ainda pendentes. Sistema não implementado.


## Durabilidade de ferramentas e estruturas construíveis (planejamento)

- Ferramentas de construção sofrem desgaste durante o uso e podem quebrar.
- Fórmula de durabilidade, limiares de quebra e reparo ainda pendentes.
- O sistema de construção deverá comportar diferentes categorias de estruturas, incluindo casas, pontes, cercas e estações de trabalho, além do altar.
- Receitas, materiais, requisitos espaciais e regras específicas serão definidos por estrutura.
- Não implementado.


## Reparo de ferramentas e permanência das construções (planejamento)

- O reparo será definido por ferramenta: algumas poderão ser reparadas manualmente, outras exigirão uma estação.
- Ferramentas quebradas ficam inutilizadas e poderão ser reconstruídas com parte dos materiais de fabricação.
- Construções não terão durabilidade, degradação ou manutenção; permanecem no mundo até serem destruídas pelo jogador.
- Receitas e regras individuais de reparo/reconstrução ainda pendentes.
- Não implementado.

## Sistema geral de construção (planejamento)

O sistema de construção deverá permitir que o jogador selecione uma estrutura e posicione uma prévia transparente no mundo antes de confirmar a construção. A prévia deverá acompanhar o posicionamento escolhido e permitir rotação livre, sem limitar o jogador a quatro orientações.

A validação do posicionamento será orientada pelos requisitos de cada estrutura. Restrições de proximidade, espaço livre e compatibilidade com outras estruturas poderão variar conforme o tipo de construção; evitar uma regra global de distância mínima. Os critérios específicos serão definidos junto às receitas e requisitos de cada estrutura.

Este desenho ainda é conceitual e não representa funcionalidades implementadas.

### Controles e validação do modo de construção (planejamento)

O posicionamento será feito tocando no ponto desejado do mapa. A prévia transparente deverá aparecer na posição indicada. A rotação será feita por botões dedicados, que giram a estrutura gradualmente, preservando a possibilidade de rotação livre.

A validação do local será visual e obrigatória: quando a posição ou orientação não atender aos requisitos da estrutura, a prévia ficará vermelha e a confirmação será bloqueada. Os critérios de validade serão específicos de cada estrutura. Estes comportamentos ainda não foram implementados.

### Confirmação e cancelamento da construção (planejamento)

Os botões de rotação aplicarão incrementos de 90 graus por toque. O modo de construção terá um botão próprio para cancelar o posicionamento. Para confirmar, o jogador deverá acionar um botão explícito identificado como "Construir"; esse botão permanecerá bloqueado enquanto a prévia estiver em uma posição inválida. Ainda não implementado.

### Ajustes da prévia e consumo de materiais (planejamento)

Durante o modo de construção, o jogador poderá reposicionar a prévia tocando em outro ponto do mapa, mantendo o modo ativo. A visualização exibirá somente o contorno da estrutura, sem uma área adicional de ocupação. Na confirmação, os materiais exigidos pela receita serão retirados automaticamente da mochila do jogador. A validação deverá verificar tanto o posicionamento quanto a disponibilidade dos materiais antes de permitir a construção. Ainda não implementado.

### Feedback e fluxo de construção (planejamento)

A validação de uma construção deverá informar os materiais ausentes e suas quantidades. Após concluir uma estrutura, o modo não continuará automaticamente selecionado para construir outra igual: o jogador deverá selecionar a estrutura novamente. A execução da construção será dividida em etapas manuais realizadas pelo jogador. Ainda será necessário definir quais são essas etapas, como serão apresentadas e em que momento cada material será consumido. Não implementado.

### Execução e interrupção da construção (planejamento)

Cada etapa será concluída por meio de um botão de ação. O jogador poderá interromper uma obra e retomá-la posteriormente, mantendo as etapas já concluídas. A receita completa será debitada da mochila no início da construção, não etapa por etapa. O sistema precisará persistir o estado da obra inacabada e distinguir obras iniciadas de locais apenas marcados por uma prévia. A forma de retomar a obra e as regras para destruir uma construção incompleta ainda precisam ser definidas. Não implementado.

## Fluxo de retomada e remoção de obras (planejamento)

- Uma obra interrompida mantém seu progresso e poderá ser retomada por interação contextual: ao se aproximar, o jogador verá um botão para continuar.
- A representação visual de uma obra inacabada será composta por materiais e ferramentas espalhados no local, em vez de uma estrutura fantasma ou uma construção parcialmente montada.
- O jogador poderá destruir uma obra inacabada e recuperar parte dos materiais. A fração recuperada, os materiais elegíveis e as perdas ainda precisam ser especificados.
- Essas regras descrevem o comportamento desejado; não significam que o sistema esteja implementado.

### Padrões provisórios — obras interrompidas

Para detalhes de baixo impacto, adotar inicialmente:
- Recuperação parcial de materiais proporcional ao progresso da obra, com fórmula a definir na implementação.
- Ferramentas permanecem recuperáveis no local; ferramentas danificadas podem exigir reparo.
- Materiais e ferramentas espalhados identificam visualmente a obra. A interação contextual aparece ao se aproximar.
Esses padrões podem ser ajustados durante testes, sem bloquear o planejamento por detalhes menores.

## Catálogo inicial de estruturas (planejamento)

Organizar as estruturas por função e liberar sua implementação gradualmente:

- **Básicas:** bancada de trabalho, baú, fogueira e casa.
- **Exploração:** cercas, portões, pontes, poços, armazenamento externo, altares mágicos e abrigos menores.
- **Cultivo:** canteiros, composteiras, reservatórios, proteções de plantio e irrigação.
- **Avançadas:** estações especializadas, fornos, bancadas de alquimia, estruturas mágicas e construções ligadas à história.

A primeira prioridade é entregar um conjunto pequeno de estruturas com funções completas. Evitar criar muitas estruturas decorativas ou sem utilidade antes que os sistemas correspondentes existam. Esta organização é planejamento; não representa implementação atual.

## Receitas iniciais das estruturas básicas (planejamento)

Receitas provisórias para o primeiro balanceamento:

| Estrutura | Materiais |
|---|---|
| Bancada de trabalho | 12 madeiras, 6 pedras, 4 folhas |
| Baú | 10 madeiras, 4 gramas |
| Fogueira | 8 pedras, 5 madeiras |
| Casa | 60 madeiras, 30 pedras, 20 gramas, 15 folhas |

Funções previstas: fabricação básica na bancada; armazenamento limitado no baú; iluminação, aquecimento e preparo de alimentos na fogueira; abrigo e ponto de retorno após a morte na casa.

As receitas ainda são valores iniciais de balanceamento, não dados implementados. O sistema de fabricação deverá evitar dependência circular: ferramentas básicas exigidas para construir a bancada precisam estar disponíveis antes da bancada, por ferramentas iniciais ou fabricação manual.


## Ferramentas básicas iniciais

Decisão definida:
- Antes de construir a bancada, o jogador poderá fabricar manualmente ferramentas improvisadas, sem estação.
- Galhos/pequenos pedaços de madeira e pedras soltas poderão ser recolhidos diretamente do chão; folhas e grama também poderão ser coletadas sem ferramenta.
- A machadinha improvisada permitirá obter madeira de árvores.
- A picareta improvisada permitirá extrair pedra de depósitos rochosos.
- Receita da machadinha improvisada: 3 madeiras, 2 pedras e 2 gramas.
- Receita da picareta improvisada: 3 madeiras, 3 pedras e 2 gramas.
- As ferramentas terão durabilidade e poderão quebrar; valores de durabilidade serão definidos no balanceamento.
- A bancada continuará necessária para fabricar ferramentas melhores e equipamentos avançados.

Pendências:
- Definir durabilidade, velocidade de coleta e rendimento por ferramenta.
- Implementar coleta manual, fabricação improvisada e uso das ferramentas.


## Primeira implementação de coleta e ferramentas

- Recursos de chão são entidades simples com posição, tipo, quantidade e estado ativo.
- Árvores e depósitos rochosos são fontes de recursos que exigem a ferramenta correspondente.
- A interação procura o alvo ativo mais próximo dentro do alcance.
- Inventário e ferramentas usam dados simples em memória nesta primeira etapa.
- A interface oferece interação contextual, visualização da mochila e fabricação manual de ferramentas improvisadas.
- Durabilidade inicial provisória: 20 usos por ferramenta; madeira por árvore: 6; pedra por depósito: 4.
- Esta etapa não implementa ainda peso/capacidade, respawn de recursos, persistência ou sistema geral de construção.
