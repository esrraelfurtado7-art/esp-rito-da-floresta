# Roadmap

Este documento registra a direção planejada. Itens futuros não devem ser implementados sem respeitar o escopo atual e as decisões do usuário.

## Fase 0 — Base do projeto

- [x] Criar repositório público.
- [x] Registrar visão e regras de desenvolvimento.
- [x] Criar estrutura mínima HTML/CSS/JS.
- [x] Publicar a primeira página pelo GitHub Pages e confirmar abertura no celular.

## Fase 1 — Protótipo jogável

- [x] Exibir a área do jogo em Canvas.
- [x] Criar mapa provisório de floresta.
- [x] Criar personagem provisório do espírito da floresta.
- [x] Implementar movimentação por joystick e teclado.
- [x] Testar abertura no navegador do celular.
- [ ] Refinar câmera top-down 3/4 e interface.

## Fase 2 — Sobrevivência básica

- [ ] Definir catálogo de itens: madeira, pedra, folhas e grama, incluindo cinco níveis de qualidade.
- [ ] Criar sistema de inventário por peso, com capacidade inicial de 40 kg.
- [ ] Definir pesos e propriedades por tipo/qualidade.
- [ ] Criar recursos no mapa, incluindo regiões especiais e ocorrências raras no mapa comum.
- [ ] Implementar reaparecimento de recursos especiais após vários dias no jogo.
- [ ] Implementar interação e coleta respeitando o efeito de sobrepeso na velocidade.
- [ ] Criar interface de mochila/inventário.
- [ ] Implementar salvamento e carregamento local.

## Fase 3 — Arte e expansão

- [ ] Preparar pipeline de sprites PNG e spritesheets animadas.
- [ ] Substituir desenhos provisórios por arte pixel art.
- [ ] Adicionar novos recursos e áreas.
- [ ] Planejar crafting, cordas, equipamentos e mochilas.
- [ ] Planejar XP, níveis e habilidades.

## Fase 4 — Mundo vivo e progressão

- [ ] Implementar ciclo de dia/noite com dia de 12 minutos reais.
- [ ] Implementar transição visual gradual de dia/noite.
- [ ] Criar criaturas e perigos exclusivos do período noturno.
- [ ] Planejar e implementar fuga, esconderijo e combate com equipamentos para ameaças noturnas.
- [ ] Implementar retorno para casa e perda parcial variável de recursos ao morrer.
- [ ] Implementar baús domésticos com capacidade limitada.
- [ ] Implementar compra de baús adicionais com moedas.
- [ ] Implementar carteira/moedas do jogador.
- [ ] Implementar venda de recursos, recompensas de missões e moedas encontradas na exploração.

## Fase 5 — Missões e diário mágico

- [ ] Criar estrutura de missões principais ligadas à narrativa.
- [ ] Criar tarefas secundárias renováveis e definir suas regras.
- [ ] Implementar NPCs que oferecem missões.
- [ ] Implementar quadro de missões na casa.
- [ ] Implementar diário mágico para registrar missões e acontecimentos.
- [ ] Implementar habilidades do diário: detectar recursos raros, revelar áreas ocultas, catalogar criaturas e revelar rastros/pistas antigas.
- [ ] Implementar fragmentos mágicos em locais secretos, como recompensas de criaturas especiais e em ruínas antigas para desbloquear habilidades do diário.
- [ ] Definir afinidades entre os fragmentos Vida, Memória, Visão e Essência e as habilidades.
- [ ] Definir os recursos naturais exigidos e suas quantidades para cada ritual.
- [ ] Implementar recarga dos altares de um dia do jogo (12 minutos reais).
- [ ] Criar animação curta dos rituais com partículas e efeitos mágicos.
- [ ] Definir as etapas e condições para concluir os rituais nos altares.
- [ ] Definir quantidade necessária e condições específicas de desbloqueio.

- [ ] Criar interface do altar que liste fragmentos compatíveis disponíveis no inventário.
- [ ] Configurar quais altares terão criaturas guardiãs e quais ficarão desprotegidos.
- [ ] Implementar interrupção de ritual com perda dos recursos já oferecidos, após definir o momento de consumo.

- [ ] Implementar guardiões com comportamentos agressivos e neutros.
- [ ] Implementar combate, furtividade e formas de acalmar guardiões.
- [ ] Configurar custos de recursos naturais por tipo de fragmento usado no ritual.

- [ ] Criar métodos individuais para acalmar cada tipo de guardião.
- [ ] Implementar detecção de ruído pelos guardiões durante a furtividade.
- [ ] Garantir que guardiões derrotados não reapareçam.

- [ ] Configurar guardiões individualmente, sem escala universal de níveis.
- [ ] Implementar liberação de altar após acalmar seu guardião.
- [ ] Distribuir guardiões de altar e guardiões errantes pelo mundo.

- [ ] Implementar perseguição limitada para guardiões errantes.
- [ ] Configurar recompensas específicas para cada guardião.
- [ ] Aumentar o perigo dos guardiões durante a noite.

- [ ] Criar sinais sonoros/ambientais de proximidade dos guardiões.
- [ ] Implementar territórios para guardiões com possibilidade de deslocamento para fora deles.
- [ ] Configurar reações individuais dos guardiões ao detectar o jogador.

- [ ] Implementar guardiões sem rotina de sono.
- [ ] Permitir catalogar criaturas por observação à distância e por rastros/vestígios.
- [ ] Distribuir espécies exclusivas em regiões específicas da floresta.


## Complementos planejados — catálogo e ecologia

- [ ] Definir tempos de observação conforme a raridade das criaturas.
- [ ] Definir dados e precisão apresentados pelo diário ao analisar rastros.
- [ ] Projetar comportamentos ecológicos individuais por espécie, incluindo caça, alimentação, proteção de filhotes, disputas territoriais e interações entre espécies.
- [ ] Implementar catalogação por observação e análise de rastros.
- [ ] Implementar rastros que indiquem informações, direção e distância aproximada.
- [ ] Implementar simulação ecológica eficiente para celulares.


## Complementos planejados — relações ecológicas

- [ ] Configurar reações à observação conforme espécie e personalidade.
- [ ] Definir duração dos rastros e influência do ambiente/clima em seu desaparecimento.
- [ ] Definir relações de predação, competição e cooperação entre espécies.
- [ ] Implementar reações de criaturas ao jogador que as observa.
- [ ] Implementar degradação de rastros conforme tempo e condições ambientais.
- [ ] Implementar caça, disputas territoriais e relações cooperativas entre criaturas.


## Complementos planejados — população e reprodução

- [ ] Definir ciclos de reprodução e condições por espécie.
- [ ] Definir duração dos corpos no cenário e materiais que poderão ser obtidos.
- [ ] Definir limites populacionais por espécie e região.
- [ ] Definir regras de migração e resposta à escassez de alimento.
- [ ] Implementar reprodução e nascimento.
- [ ] Implementar corpos aproveitáveis por predadores e jogador.
- [ ] Implementar dinâmica populacional regional, migração e desaparecimento local de espécies.


## Complementos planejados — decomposição e simulação híbrida

- [ ] Definir tempos de decomposição e materiais obtidos por espécie.
- [ ] Definir interação de coleta manual dos corpos.
- [ ] Definir distância e critérios para alternar entre simulação individual e regional.
- [ ] Definir frequência de atualização e variáveis ecológicas calculadas nas regiões distantes.
- [ ] Implementar decomposição influenciada por espécie, ambiente e outros animais.
- [ ] Implementar coleta manual de materiais dos corpos.
- [ ] Implementar simulação híbrida com foco em desempenho mobile.


## Complementos planejados — decompositores e ciclo de nutrientes

- [ ] Definir espécies de decompositores e suas funções ecológicas.
- [ ] Definir materiais residuais por espécie de criatura.
- [ ] Definir estágios e duração da decomposição.
- [ ] Definir efeitos dos nutrientes sobre solo e vegetação.
- [ ] Implementar decompositores e decomposição de corpos.
- [ ] Implementar restos e materiais coletáveis após a decomposição.
- [ ] Implementar retorno de nutrientes ao solo e efeitos na vegetação.


## Complementos planejados — solo e cultivo

- [x] Definir obtenção de sementes por exploração, compra de NPCs e plantas cultivadas.
- [x] Definir cultivo em qualquer local cujo solo seja adequado.
- [x] Definir crescimento condicionado por água, nutrientes, clima, estação e espécie.
- [ ] Definir espécies cultiváveis e requisitos individuais.
- [ ] Definir produção/obtenção de sementes a partir de plantas cultivadas.
- [ ] Definir estágios, duração e parâmetros ambientais do crescimento.
- [x] Definir fontes de água naturais e poços com recipientes.
- [x] Definir irrigação manual inicial e sistemas desbloqueáveis posteriormente.
- [x] Definir produção por plantas adultas, necessidade de cuidados e possibilidade de morte.
- [ ] Definir parâmetros de água, poços, irrigação, cuidados e produção.
- [x] Definir estágios vegetais de semente a velha.
- [x] Definir fertilização com matéria orgânica e fertilizantes especiais.
- [x] Definir reprodução específica por espécie vegetal.
- [ ] Definir durações, transições, efeitos dos fertilizantes e métodos reprodutivos.
- [x] Definir doenças, pragas e infecções ambientais nas plantas.
- [x] Definir impactos climáticos e eventos extremos no cultivo.
- [x] Definir tratamentos específicos e recuperação de plantas em estado crítico.
- [ ] Detalhar doenças, efeitos climáticos, tratamentos e limites de recuperação.
- [x] Definir preparação do solo, incluindo enxada e remoção de ervas daninhas.
- [x] Definir diferentes cercas e proteções construíveis.
- [x] Definir danos às plantações por animais.
- [ ] Detalhar ferramentas, materiais, proteções e regras de dano por espécie.
- [x] Definir colheita automática por interação.
- [x] Definir ciclos de produção variáveis por espécie.
- [x] Definir qualidade influenciada por solo, clima, fertilizantes e cuidados.
- [ ] Detalhar ciclos, regras de colheita e cálculo de qualidade.
- [x] Definir catálogo amplo com meta de 50 ou mais espécies adicionadas gradualmente.
- [x] Definir múltiplas utilidades para as plantas.
- [x] Definir cruzamento vegetal para criar variedades raras.
- [ ] Planejar espécies iniciais, compatibilidade, hereditariedade e resultados dos cruzamentos.

- [ ] Definir categorias e propriedades da matéria orgânica.
- [ ] Definir fertilidade do solo e condições exigidas por cada espécie vegetal.
- [ ] Definir regras de remoção, transporte e aplicação de matéria orgânica.
- [ ] Implementar decompositores visíveis e processos microscópicos/subterrâneos.
- [ ] Implementar estados do solo que influenciam vegetação.
- [ ] Implementar coleta e transporte de matéria orgânica.
- [ ] Implementar melhoria do solo e cultivo de plantas com requisitos específicos.
## Complementos planejados — descoberta e catálogo botânico

- [x] Definir descoberta de espécies por exploração, NPCs, missões, cruzamentos e locais secretos.
- [x] Definir espécies exclusivas de biomas e regiões com condições ambientais específicas.
- [x] Definir catálogo botânico completo no diário mágico.
- [ ] Definir espécies, habitats, propriedades e regras de descoberta.
- [ ] Implementar registro e consulta de plantas no diário mágico.
## Complementos planejados — estudo botânico

- [x] Definir registro de plantas por interação e observação.
- [x] Definir revelação gradual das informações conforme o estudo.
- [x] Definir pistas de localização com bioma e condições necessárias.
- [ ] Definir requisitos, duração e etapas do estudo por espécie.
- [ ] Implementar progresso de estudo e informações progressivas no diário.
- [ ] Implementar pistas de localização para espécies descobertas.
## Complementos planejados — raridade e comportamento vegetal

- [x] Definir desaparecimento regional de plantas raras por mudanças ambientais.
- [x] Definir comportamentos vegetais condicionados por horário, clima, jogador e criaturas.
- [x] Definir espécies perigosas: venenosas, carnívoras, parasitas e capazes de atacar ou prender criaturas.
- [ ] Detalhar condições ambientais, distribuição regional e comportamentos por espécie.
- [ ] Implementar distribuição dinâmica e comportamentos das plantas.
## Complementos planejados — interação e domesticação vegetal

- [x] Definir que qualquer planta pode ser destruída.
- [x] Definir respostas defensivas variáveis por espécie.
- [x] Definir domesticação e cultivo de plantas perigosas, inclusive raras, com requisitos específicos.
- [ ] Detalhar ferramentas, resistências, defesas e requisitos de domesticação.
- [ ] Implementar destruição, defesa e domesticação de plantas.
## Complementos planejados — domesticação e evolução vegetal

- [x] Definir domesticação por cuidados durante um período.
- [x] Definir plantas companheiras que podem ajudar ou proteger o jogador.
- [x] Definir evolução, novas características e mutações em plantas domesticadas.
- [ ] Detalhar requisitos, espécies companheiras, funções e regras de evolução/mutação.
- [ ] Implementar domesticação, companheirismo e evolução vegetal.
## Complementos planejados — mutações e plantas companheiras

- [x] Definir mutações influenciadas por ambiente, clima e solo.
- [x] Definir mortalidade de plantas companheiras por ameaças, doenças, falta de cuidados e envelhecimento.
- [x] Definir comportamento autônomo das plantas companheiras.
- [ ] Detalhar fatores de mutação, necessidades, longevidade e comportamentos por espécie.
- [ ] Implementar mutações, mortalidade e autonomia vegetal.
## Complementos planejados — plantas companheiras

- [x] Definir funções próprias por espécie e algumas habilidades compartilhadas.
- [x] Definir reações ao perigo conforme espécie e personalidade.
- [x] Definir limite de uma companheira ativa por jogador.
- [ ] Detalhar habilidades, personalidades e regras de troca.
- [ ] Implementar sistema de plantas companheiras.
## Complementos planejados — vínculo com plantas companheiras

- [x] Definir níveis de vínculo por convivência e cuidados.
- [x] Definir desbloqueio de habilidades e comportamentos exclusivos.
- [x] Definir recuperação do vínculo por ritual ou fragmento mágico após a morte.
- [ ] Detalhar níveis, desbloqueios, rituais e custos.
- [ ] Implementar vínculo e recuperação mágica.
## Complementos planejados — personalidade e emoções

- [x] Definir tendências por espécie e personalidade individual.
- [x] Definir mudanças de personalidade por experiências, convivência, mutações e eventos mágicos.
- [x] Definir expressão emocional por animações, sons e reações contextuais.
- [ ] Detalhar traços, emoções, gatilhos e mudanças.
- [ ] Implementar personalidade e expressão emocional.
## Complementos planejados — comunicação e exploração da companheira

- [x] Definir comunicação por gestos, sons e sinais mágicos.
- [x] Definir percepção das emoções do jogador.
- [x] Definir exploração autônoma para encontrar recursos, criaturas, segredos e objetos raros.
- [ ] Detalhar sinais, reações, limites e frequência das descobertas.
- [ ] Implementar comunicação e exploração autônoma.

## Complementos planejados — descobertas da planta companheira

- [x] Definir sinais de descoberta por sons, movimentos e sinais visuais.
- [x] Definir registro de locais secretos no diário mágico sem aviso imediato obrigatório.
- [x] Definir que a companheira poderá trazer alguns itens raros e indicar a localização de outros.
- [ ] Definir categorias de itens transportáveis e itens que exigem coleta manual.
- [ ] Definir frequência, limites, avisos e regras de registro das descobertas.
- [ ] Implementar comunicação de descobertas, registro no diário e entrega/indicação de itens.

## Complementos planejados — expedições da planta companheira

- [x] Definir alcance médio de exploração e retorno esperado.
- [x] Definir descobertas em regiões distantes por simulação simplificada.
- [x] Definir riscos de perda, aprisionamento, ferimentos e necessidade de resgate.
- [ ] Definir distância, duração e frequência das expedições.
- [ ] Definir riscos ambientais e condições para incidentes.
- [ ] Definir localização, recuperação e resgate da companheira.
- [ ] Implementar exploração regional simplificada e incidentes de expedição.

## Complementos planejados — resgate da planta companheira

- [x] Definir rastreamento da companheira perdida pelo diário mágico.
- [x] Definir tratamento natural ou mágico conforme o ferimento.
- [x] Definir libertação por interação direta do jogador.
- [ ] Detalhar ferimentos, recursos medicinais, tratamentos e custos mágicos.
- [ ] Detalhar tipos de aprisionamento e interações de resgate.
- [ ] Implementar rastreamento, tratamento e resgate da companheira.

## Complementos planejados — saúde e resistência das companheiras

- [x] Definir recuperação completa sem sequelas permanentes.
- [x] Definir limitações de movimento durante ferimentos.
- [x] Definir resistência melhorável por evolução, alimentação especial e mutações.
- [ ] Detalhar ferimentos, limitações e recuperação.
- [ ] Definir alimentos especiais e atributos de resistência.
- [ ] Definir efeitos de evolução e mutações.
- [ ] Implementar saúde, ferimentos temporários e resistência.

## Complementos planejados — alimentação das companheiras

- [x] Definir alimentação autônoma e oferecida pelo jogador.
- [x] Definir alimentos compartilhados entre espécies.
- [x] Definir influência da alimentação sobre atributos na evolução.
- [ ] Criar catálogo de alimentos e efeitos.
- [ ] Definir frequência e necessidades alimentares.
- [ ] Definir atributos e regras de evolução afetados.
- [ ] Implementar o sistema de alimentação.

## Complementos planejados — fome e conhecimento alimentar

- [x] Permitir que a companheira coma sem estar com fome.
- [x] Definir doença e risco de morte por falta prolongada de alimento.
- [x] Definir descoberta de alimentos adequados pelo diário mágico.
- [ ] Definir frequência, limites e intervalos de alimentação.
- [ ] Definir progressão da fome, doenças e recuperação.
- [ ] Definir informações alimentares registradas no diário.
- [ ] Implementar fome, consequências e catálogo alimentar.

## Complementos planejados — preferências e alimentos especiais

- [x] Definir preferências alimentares por espécie e por indivíduo.
- [x] Definir sinais de fome por animações, sons e aproximação.
- [x] Definir receitas com ingredientes raros e efeitos especiais.
- [ ] Definir preferências e variações individuais.
- [ ] Planejar sinais visuais e sonoros de fome.
- [ ] Criar receitas, ingredientes raros e efeitos.
- [ ] Implementar preferências e preparo de alimentos especiais.

## Complementos planejados — vínculo com companheiras

- [x] Definir fontes de ganho de vínculo.
- [x] Definir recusa alimentar por preferência.
- [x] Definir perda gradual de vínculo por negligência.
- [ ] Definir ações, taxas e efeitos do vínculo.
- [ ] Definir comunicação de recusa alimentar.
- [ ] Implementar vínculo e comportamento alimentar relacionado.

## Complementos planejados — progressão do vínculo

- [x] Definir vínculo contínuo, sem níveis fixos.
- [x] Definir desbloqueios de habilidades, comportamentos, mutações e evolução.
- [x] Definir habilidade exclusiva e transformação especial no vínculo máximo.
- [ ] Definir escala, fórmula e marcos de progresso.
- [ ] Planejar os desbloqueios intermediários.
- [ ] Criar habilidade exclusiva e transformação especial.
- [ ] Implementar progressão contínua do vínculo.

## Complementos planejados — transformação especial

- [x] Definir mudanças visuais variáveis por espécie.
- [x] Definir transformação permanente e irreversível.
- [x] Definir poderes e comportamentos exclusivos.
- [ ] Projetar formas transformadas por espécie.
- [ ] Definir poderes e comportamentos exclusivos.
- [ ] Definir requisitos para desbloquear a transformação.
- [ ] Implementar transformações especiais.



## Expansão planejada — morte e legado das companheiras

- Definir o ritual que recupera a companheira, sua transformação especial e sua história.
- Definir sementes e materiais deixados por cada espécie ao morrer.
- Implementar o legado material e a recuperação ritual.
- Permitir domesticar outra companheira normalmente após uma morte.


## Expansão planejada — ritual de recuperação da companheira

- Definir construção, materiais e funcionamento do altar do jogador.
- Definir fragmentos, recursos naturais e item único exigidos para cada espécie.
- Definir possíveis mudanças de personalidade após a recuperação, preservando as memórias.
- Implementar altar construível e ritual de recuperação.


## Expansão planejada — altar construído pelo jogador

- Definir requisitos de espaço, terreno e materiais para construir o altar.
- Definir causas de destruição e materiais necessários para reconstruí-lo.
- Implementar construção, destruição e reconstrução do altar.

## Complementos planejados — proteção e acesso ao altar construído pelo jogador

- [x] Definir proteção do altar por cercas e barreiras físicas.
- [x] Definir que criaturas não podem atacar ou destruir o altar.
- [x] Definir uso exclusivo pelo jogador, sem acesso de NPCs ou criaturas.
- [ ] Definir tipos, materiais, custos e requisitos das proteções.
- [ ] Implementar construção das proteções e restrições de acesso.

## Complementos planejados — requisitos de construção do altar

- [x] Definir área maior e preparação prévia pelo jogador.
- [x] Definir possibilidade de construção em qualquer tipo de terreno.
- [x] Definir combinação de materiais básicos e raros.
- [ ] Definir dimensões e etapas de preparação da área.
- [ ] Definir materiais e quantidades exigidos.
- [ ] Implementar preparação do terreno e construção do altar.

## Complementos planejados — preparação e tamanho do altar

- [x] Definir limpeza da área, nivelamento e instalação de base.
- [x] Definir escolha de tamanho pelo jogador.
- [x] Definir materiais raros obtidos por exploração, criaturas especiais, missões e locais secretos.
- [ ] Definir dimensões permitidas e custos por tamanho.
- [ ] Definir ferramentas, etapas e materiais da base.
- [ ] Implementar preparação e construção configurável do altar.

## Complementos — regras do altar

- [x] Definir tamanho como escolha apenas visual.
- [x] Definir reposicionamento somente por destruição e reconstrução.
- [x] Definir base com aparência padrão, sem personalização.
- [ ] Implementar as regras no sistema de construção.

## Complementos — processo de construção do altar

- [x] Definir construção com animação.
- [x] Definir ferramentas específicas fabricadas pelo jogador.
- [x] Definir interrupção/retomada com materiais expostos e sujeitos a perda.
- [ ] Definir ferramentas e receitas.
- [ ] Definir etapas, duração e animações.
- [ ] Definir regras de retomada e perda de materiais.
- [ ] Implementar o processo de construção.

## Complementos — ferramentas e proteção da construção

- [x] Definir fabricação de ferramentas em diferentes estações.
- [x] Definir perda de materiais expostos por criaturas e clima.
- [x] Definir ausência de proteção temporária para construções inacabadas.
- [ ] Definir ferramentas, estações e receitas.
- [ ] Definir regras de danos e perdas.
- [ ] Implementar o sistema.


## Complementos planejados — ferramentas e estruturas construíveis

- [x] Definir desgaste e possibilidade de quebra das ferramentas.
- [x] Definir construção de casas, pontes, cercas e estações de trabalho.
- [ ] Definir durabilidade, quebra e reparo das ferramentas.
- [ ] Definir receitas, materiais e requisitos por estrutura.
- [ ] Implementar sistema de durabilidade e reparo.
- [ ] Implementar construção das diferentes estruturas.


## Complementos planejados — reparo e permanência

- [x] Definir reparo manual ou em estação conforme a ferramenta.
- [x] Definir reconstrução de ferramentas quebradas com parte dos materiais.
- [x] Definir construções permanentes, sem desgaste ou manutenção automática.
- [ ] Definir ferramentas reparáveis manualmente e ferramentas que exigem estação.
- [ ] Definir receitas e materiais de reparo/reconstrução.
- [ ] Implementar reparo e reconstrução de ferramentas.
- [ ] Implementar permanência das estruturas no mundo.

## Sistema geral de construção

Planejamento definido:
- Modo de construção com prévia transparente antes da confirmação.
- Rotação livre das estruturas.
- Restrições de proximidade e posicionamento específicas por tipo de estrutura.

Próximos passos:
- Definir critérios de espaço, colisão e posicionamento para cada estrutura.
- Projetar os controles de construção para celular e PC.
- Implementar o modo de construção e validar os posicionamentos conforme os requisitos individuais.

### Controles e validação do modo de construção

Decisões definidas:
- Posicionar a prévia tocando no ponto desejado do mapa.
- Girar a estrutura gradualmente por botões.
- Exibir a prévia em vermelho e bloquear a confirmação quando o posicionamento for inválido.

Próximos passos:
- Definir incremento/velocidade de rotação e critérios de validade por estrutura.
- Implementar os controles por toque e a validação visual.

### Confirmação e cancelamento da construção

Decisões definidas:
- Cada toque de rotação gira 90 graus.
- Cancelamento por botão próprio.
- Confirmação por botão "Construir", bloqueado em posições inválidas.

Próximo passo: implementar esses controles junto à prévia e à validação do posicionamento.

### Reposicionamento e materiais da construção

Decisões definidas:
- Reposicionar a prévia com novo toque no mapa.
- Mostrar somente o contorno da estrutura.
- Consumir automaticamente os materiais da mochila ao confirmar a construção.

Próximos passos:
- Definir feedback de falta de materiais.
- Implementar reposicionamento, contorno, validação de materiais e consumo na confirmação.

### Feedback e etapas da construção

Decisões definidas:
- Informar materiais faltantes e respectivas quantidades.
- Exigir nova seleção da estrutura para cada construção.
- Executar construções por etapas manuais.

Próximos passos:
- Definir as etapas de construção e os custos de cada uma.
- Definir quando os materiais são consumidos.
- Planejar e implementar a interface e o fluxo por etapas.

### Execução e interrupção da construção

Decisões definidas:
- Cada etapa é executada por botão de ação.
- Obras podem ser interrompidas e retomadas, preservando o progresso.
- Todos os materiais são consumidos no início da obra.

Próximos passos:
- Definir como retomar uma obra inacabada.
- Definir regras para destruição de obras incompletas.
- Implementar persistência do progresso e execução por etapas.

## Sistema de construção — retomada e obras inacabadas

Decisões de planejamento:
- Retomar uma obra ao se aproximar e acionar o botão contextual de interação.
- Representar obras inacabadas com materiais e ferramentas espalhados no local.
- Permitir destruir obras inacabadas e recuperar parte dos materiais.

Pendências:
- Definir distância e interface da interação contextual.
- Definir regras e quantidade de materiais recuperados.
- Implementar representação, retomada e destruição de obras inacabadas.

### Padrões iniciais para obras interrompidas

- Recuperação parcial de materiais proporcional ao progresso da construção.
- Ferramentas recuperáveis no local; ferramentas danificadas podem precisar de reparo.
- Identificação visual pelos materiais e ferramentas, com botão contextual por proximidade.
- Deixar fórmula de recuperação e distâncias exatas para implementação e balanceamento.

## Catálogo de estruturas construíveis

Primeiro catálogo aprovado:
- **Básicas:** bancada de trabalho, baú, fogueira e casa.
- **Exploração:** cercas, portões, pontes, poços, armazenamento externo, altares mágicos e abrigos menores.
- **Cultivo:** canteiros, composteiras, reservatórios, proteções e irrigação.
- **Avançadas:** estações especializadas, fornos, alquimia, estruturas mágicas e construções ligadas à história.

Ordem de trabalho:
1. Definir funções, receitas e requisitos das estruturas prioritárias.
2. Implementar poucas estruturas básicas completas.
3. Expandir por categoria conforme os sistemas dependentes estiverem prontos.

## Receitas das primeiras estruturas

Receitas-base provisórias:
- Bancada de trabalho: 12 madeiras, 6 pedras e 4 folhas.
- Baú: 10 madeiras e 4 gramas.
- Fogueira: 8 pedras e 5 madeiras.
- Casa: 60 madeiras, 30 pedras, 20 gramas e 15 folhas.

Funções prioritárias: fabricação básica, armazenamento, iluminação/aquecimento/preparo de alimentos e abrigo/ponto de retorno.

Próximos passos:
1. Definir ferramentas básicas disponíveis antes da bancada para evitar dependência circular.
2. Balancear custos e pesos dos materiais.
3. Implementar fabricação e as quatro estruturas em etapas, começando pela bancada e pelo baú.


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


## Protótipo — coleta e ferramentas

- [x] Implementar coleta manual de recursos simples.
- [x] Implementar árvores e depósitos rochosos como fontes que exigem ferramentas.
- [x] Implementar fabricação manual de ferramentas improvisadas.
- [x] Implementar durabilidade e quebra inicial das ferramentas.
- [ ] Validar controles e equilíbrio no Android.
- [ ] Integrar peso, capacidade e penalidade por sobrepeso.
- [ ] Adicionar salvamento local e reaparecimento de recursos.
