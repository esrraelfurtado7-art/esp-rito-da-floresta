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
- Capacidade inicial: **40 kg**.
- Mochilas/equipamentos poderão aumentar essa capacidade no futuro.
- Excesso de peso reduz progressivamente a velocidade, sem bloquear coleta e sem deixar o personagem completamente imóvel.
- Itens acumulam sem limite individual por tipo; o limite prático é o peso total.
- A interface será uma mochila visual.
- Abrir mochila: tecla I no PC e botão na tela no celular.
- Ao selecionar item: exibir detalhes e permitir usar, dividir quantidade e descartar.
- Descarte exige confirmação.

## 5. Qualidade dos recursos

- Cinco níveis: comum, incomum, raro, antigo e lendário.
- A qualidade deve refletir características reais do recurso/mundo, não apenas uma cor aleatória.
- Qualidade superior poderá significar menor peso por unidade e propriedades melhores.
- A qualidade não altera a quantidade de unidades obtidas por coleta.
- Recursos superiores surgem em regiões especiais e também como exemplares raros espalhados pelo mapa comum.
- Recursos especiais reaparecem somente após vários dias do jogo; intervalo exato pendente.
- Efeitos específicos e pesos exatos por tipo/qualidade ainda pendentes.

## 6. Ciclo de tempo e perigos

- Um dia completo dentro do jogo dura **12 minutos reais**.
- A transição dia/noite será gradual, alterando iluminação, cores e ambiente.
- A noite terá criaturas e perigos exclusivos, ausentes durante o dia.
- O jogador poderá fugir, se esconder ou enfrentar ameaças usando armas/equipamentos quando estiver preparado.
- A divisão exata entre duração do dia e da noite ainda não foi definida.

## 7. Morte e perda de recursos

- Ao morrer, o jogador retorna para casa.
- Perde apenas parte dos recursos que estava carregando, não tudo.
- A perda será uma porcentagem da quantidade de cada recurso.
- A porcentagem varia conforme a dificuldade ou o perigo que causou a morte.
- Valores e critérios exatos ainda pendentes.

## 8. Armazenamento e economia

- O jogador terá baús em casa, cada um com capacidade limitada.
- Baús adicionais serão **comprados prontos com moedas**; não serão fabricados pelo jogador.
- Capacidade por baú e preço ainda pendentes.
- Moedas poderão ser obtidas vendendo recursos, completando missões/tarefas e encontrando moedas durante a exploração.

## 9. Sistema de missões

- Missões principais conduzem a história.
- Tarefas secundárias renovam periodicamente; frequência e regras ainda pendentes.
- Missões poderão ser oferecidas por NPCs espalhados pela floresta, exibidas em um quadro na casa e registradas/acompanhadas no diário mágico.

## 10. Diário mágico

O diário é um objeto mágico do mundo, não apenas um menu. Além de registrar missões e acontecimentos, terá habilidades desbloqueadas gradualmente conforme a história avança.

Habilidades planejadas:
- Detectar recursos raros próximos.
- Revelar partes escondidas do mapa.
- Registrar criaturas e informações sobre elas.
- Mostrar rastros e pistas de acontecimentos antigos.

**Decisão de desbloqueio:** as habilidades serão liberadas ao encontrar fragmentos mágicos espalhados pela floresta. Os fragmentos mágicos poderão ser encontrados em locais secretos, deixados por criaturas especiais e descobertos em ruínas antigas. Existirão quatro tipos de fragmentos: **Vida, Memória, Visão e Essência**. Alguns tipos poderão contribuir para desbloquear mais de uma habilidade. As afinidades exatas entre tipos e habilidades, quantidades necessárias e requisitos específicos ainda serão definidos.

Os fragmentos poderão ser encontrados explorando a floresta, em locais secretos, como recompensas por derrotar ou encontrar criaturas especiais, em ruínas antigas e como recompensas de missões. Fragmentos encontrados ficam guardados no inventário até serem usados. Para absorvê-los, o jogador deverá realizar um **ritual em altares espalhados pela floresta**. Os altares terão aparências diferentes, relacionadas às regiões onde estão. Cada altar poderá ser usado novamente após um período de recarga. Eles não serão exibidos no mapa desde o início: poderão ser descobertos por exploração natural, seguindo pistas ou usando o diário mágico. Após um ritual, o altar ficará em recarga por **um dia do jogo** (12 minutos reais, conforme a duração definida para cada dia). O ritual terá uma animação curta com partículas e efeitos mágicos. Cada ritual consumirá o fragmento e recursos naturais como custo adicional. Os recursos exigidos e as etapas do ritual ainda serão definidos.

## 11. Plataforma e tecnologia

- Prioridade: celular Android em navegador.
- Compatibilidade desejada: computador.
- Publicação: GitHub Pages.
- Código: HTML, CSS e JavaScript puro.
- Renderização planejada: Canvas 2D.
- Sprites: arquivos PNG, incluindo spritesheets para animações.
- Evitar frameworks, bibliotecas e ferramentas que compliquem edição pelo celular.

## 12. Regras obrigatórias de trabalho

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

## 13. Economia de contexto

- Não leia todos os documentos em toda tarefa.
- Comece por este arquivo.
- Leia ARCHITECTURE.md para mudanças estruturais.
- Leia TASKS.md para saber o estado atual.
- Leia apenas os arquivos de código relacionados à tarefa.
- Consulte ROADMAP.md quando a tarefa envolver escopo futuro.
- Consulte CHANGELOG.md quando precisar entender decisões ou mudanças anteriores.

## 14. Estado atual

O protótipo de movimentação e mapa está implementado e o usuário confirmou que abriu e rodou no navegador do celular. Cadastro de itens, coleta, inventário, missões, diário mágico e salvamento ainda não foram implementados.


## 12. Regras de interação dos altares (planejamento)

- Ao interagir com um altar, o jogador verá quais fragmentos do inventário são compatíveis e podem ser usados nele.
- Alguns altares terão criaturas guardiãs; não será uma regra universal para todos os altares.
- O jogador poderá interromper um ritual iniciado, mas perderá os recursos que já ofereceu ao ritual. O custo exato e o momento em que os itens são consumidos ainda precisam ser especificados.


## 13. Guardiões e custos dos rituais (planejamento)

- Existem guardiões agressivos e guardiões neutros; nem todos reagem da mesma forma à presença do jogador.
- O jogador poderá lidar com guardiões de três maneiras: derrotá-los em combate, passar escondido ou encontrar uma forma de acalmá-los.
- O custo de um ritual varia conforme o fragmento utilizado, em vez de ser fixo para todos os altares.
- Os custos exatos e as condições para acalmar cada tipo de guardião ainda serão definidos.


## 14. Regras adicionais dos guardiões (planejamento)

- Cada guardião terá uma forma própria de ser acalmado; não haverá uma solução universal.
- Um guardião derrotado não reaparece.
- Ao tentar passar escondido, o jogador poderá ser percebido se fizer barulho.
- Regras de ruído, detecção e métodos individuais para acalmar cada guardião ainda serão detalhadas.


## 15. Progressão e presença dos guardiões (planejamento)

- Ao acalmar um guardião, ele permite que o jogador use o altar; não foi definido que ele se torne aliado nem que entregue recompensa.
- Guardiões não terão níveis padronizados de dificuldade. Cada um terá características e desafios próprios.
- Haverá guardiões que protegem altares e outros que vagam pela floresta.


## 16. Perseguição, recompensas e noite (planejamento)

- Guardiões errantes podem perseguir o jogador, mas apenas até uma distância limitada.
- Guardiões derrotados oferecem recompensas diferentes conforme a criatura; a recompensa poderá variar entre materiais naturais, fragmentos mágicos e itens exclusivos.
- Todos os guardiões ficam mais perigosos durante a noite.
- Distância de perseguição, mudanças noturnas e tabelas de recompensa ainda serão definidas individualmente.


## 17. Sinais, território e reação dos guardiões (planejamento)

- O jogador perceberá a proximidade dos guardiões por sons e ruídos da floresta.
- Guardiões terão territórios próprios, mas poderão sair deles.
- A reação ao perceber o jogador depende da personalidade de cada criatura; não haverá uma reação universal.


## 18. Rotina, estudo e distribuição regional dos guardiões (planejamento)

- Guardiões não dormem; permanecem ativos.
- O diário mágico poderá registrar informações sobre guardiões de duas formas: observando-os à distância e encontrando rastros ou vestígios deixados por eles.
- Algumas espécies de guardiões serão exclusivas de determinadas regiões da floresta.


## 19. Catalogação e comportamento ecológico das criaturas (planejamento)

- O diário mágico poderá catalogar criaturas observando-as à distância ou investigando rastros/vestígios.
- O tempo de observação necessário dependerá da raridade da criatura: criaturas mais raras exigirão observação mais longa.
- Ao analisar rastros, o diário revelará informações sobre a criatura, a direção seguida e uma distância aproximada.
- As criaturas terão comportamentos ecológicos complexos, incluindo caça, busca por alimento, proteção de filhotes, disputas territoriais e interações entre espécies.
- Detalhes, condições e variedade desses comportamentos serão definidos no projeto de cada criatura.
- Estas são decisões de planejamento; o sistema de catálogo e a inteligência das criaturas ainda não foram implementados.


## 20. Reações à observação e relações ecológicas (planejamento)

- A reação de uma criatura ao perceber que está sendo observada dependerá da espécie e da personalidade individual. Ela poderá ignorar o jogador, ficar desconfiada, fugir ou atacar.
- Rastros e vestígios desaparecerão com o tempo. A duração dependerá da criatura e das condições do ambiente; fatores como chuva poderão acelerar seu desaparecimento.
- Algumas espécies serão predadoras e poderão caçar e matar criaturas de outras espécies.
- Haverá disputas por presas e território.
- Também existirão espécies com relações cooperativas, incluindo proteção e ajuda mútua.
- Estas regras são planejamento; percepção, rastros e simulação ecológica ainda não foram implementados.


## 21. Reprodução, cadáveres e dinâmica populacional (planejamento)

- Cada espécie terá seu próprio ciclo de reprodução, com regras e condições específicas.
- Criaturas mortas deixarão corpos no cenário por um período; esses corpos poderão ser aproveitados por predadores e pelo jogador para obter materiais.
- A população das espécies mudará naturalmente conforme nascimentos, mortes, migração e disponibilidade de alimento.
- Criaturas poderão migrar entre regiões quando as condições locais mudarem.
- A escassez de alimento poderá reduzir populações e provocar deslocamentos.
- Algumas espécies poderão desaparecer de determinadas regiões se as condições ecológicas se tornarem desfavoráveis.
- Regras, tempos, limites populacionais e consequências específicas ainda serão definidos.
- Estes sistemas são planejamento e ainda não foram implementados.


## 22. Decomposição, coleta de corpos e simulação ecológica (planejamento)

- O tempo que um corpo permanece no cenário dependerá da espécie, do ambiente e da ação de outros animais, incluindo predadores e decompositores.
- O jogador poderá interagir diretamente com corpos e coletar materiais manualmente; ferramentas não serão obrigatórias para a coleta básica.
- A simulação do ecossistema será híbrida: criaturas próximas ao jogador terão simulação detalhada; regiões distantes usarão cálculos simplificados por região para preservar o desempenho, especialmente em celulares.
- A simulação distante deverá atualizar resultados ecológicos relevantes, como população, reprodução, mortes, migração, alimentação e decomposição, sem manter cada criatura distante em atualização individual por frame.
- Tempos de decomposição, materiais específicos e limites de simulação ainda serão definidos.
- Estas são decisões de planejamento; corpos, coleta de cadáveres e simulação ecológica ainda não foram implementados.


## 23. Decompositores e ciclo de nutrientes (planejamento)

- A quantidade de materiais obtida de um corpo será determinada pela espécie da criatura.
- A quantidade não dependerá da forma da morte nem do estado de conservação do corpo.
- O ecossistema terá um sistema amplo de decompositores, com diferentes espécies e funções ecológicas.
- Ao final da decomposição, o corpo deixará restos, ossos e materiais que ainda poderão ser coletados.
- A decomposição devolverá nutrientes ao solo, podendo influenciar a vegetação da região.
- Espécies de decompositores, funções, materiais, tempos e efeitos sobre a vegetação ainda serão definidos.
- Estas regras são planejamento; decompositores, decomposição e ciclo de nutrientes ainda não foram implementados.


## 24. Visibilidade dos decompositores e influência do solo (planejamento)

- Alguns decompositores serão visíveis no cenário; outros serão microscópicos ou viverão debaixo da terra.
- A disponibilidade de nutrientes poderá alterar crescimento, densidade e aparência da vegetação.
- Algumas espécies de plantas terão exigências específicas de solo e só poderão crescer quando as condições forem adequadas.
- O jogador poderá interferir no ciclo: remover e transportar matéria orgânica e utilizá-la para melhorar o solo e cultivar plantas.
- Tipos de matéria orgânica, regras de transporte, condições de solo e espécies vegetais ainda serão definidos.
- Estas regras são planejamento; decompositores, fertilidade do solo e cultivo ainda não foram implementados.


## 25. Cultivo de plantas (planejamento)

- O jogador poderá obter sementes de três formas: encontrando-as durante a exploração, comprando-as de NPCs e também conseguindo sementes a partir de plantas cultivadas.
- O cultivo poderá acontecer em qualquer lugar do mundo onde as condições do solo permitirem; não ficará restrito à área da casa ou a locais especiais predeterminados.
- O crescimento das plantas dependerá de água, nutrientes, clima, estação e características específicas de cada espécie vegetal.
- As condições exatas, espécies cultiváveis, obtenção de sementes, tempos de crescimento e parâmetros ambientais ainda serão definidos.
- Estas são decisões de planejamento; plantio, sementes e crescimento de plantas ainda não foram implementados.


## 26. Água, irrigação e plantas adultas (planejamento)

- O jogador poderá obter água buscando em rios, lagos e fontes naturais, além de construir poços e coletar água em recipientes.
- A irrigação começará manualmente, planta por planta; sistemas de irrigação poderão ser desbloqueados posteriormente.
- Plantas adultas poderão produzir recursos, mas precisarão de cuidados e poderão morrer com o tempo se suas necessidades não forem atendidas.
- Frequência de rega, tipos de recipientes, construção de poços, desbloqueios de irrigação, cuidados, produção e causas/tempos de morte ainda serão definidos.
- Estas são decisões de planejamento; água, irrigação e cultivo ainda não foram implementados.


## 27. Estágios, fertilização e reprodução vegetal (planejamento)

- As plantas terão estágios de vida: semente, broto, jovem, adulta e velha.
- O jogador poderá melhorar o cultivo com matéria orgânica e fertilizantes especiais, que poderão ser encontrados ou fabricados.
- Cada espécie vegetal terá seu próprio método de reprodução; não haverá uma regra universal de produção de sementes.
- Os estágios, efeitos e receitas dos fertilizantes, e os métodos reprodutivos de cada espécie ainda serão definidos.
- Estas são decisões de planejamento; estágios, fertilização e reprodução vegetal ainda não foram implementados.


## 28. Saúde das plantas e clima (planejamento)

- Plantas poderão sofrer doenças naturais, pragas e infecções relacionadas ao ambiente.
- O clima poderá afetar o cultivo por chuva, seca, frio, calor e eventos especiais, incluindo tempestades, geadas e períodos prolongados de seca.
- O jogador poderá tratar plantas doentes com tratamentos específicos para cada problema.
- Será possível recuperar plantas em estado crítico, quase mortas, desde que o jogador aplique o tratamento adequado.
- Doenças, pragas, tratamentos, condições climáticas, limites de recuperação e efeitos por espécie ainda serão definidos.
- Estes sistemas ainda não foram implementados.


## 29. Preparação do solo, cercas e danos às plantações (planejamento)

- O jogador poderá preparar terrenos com enxada, remover ervas daninhas e realizar outras etapas de preparação antes do plantio.
- Será possível construir diferentes tipos de cercas e proteções para as áreas de cultivo.
- Animais poderão prejudicar plantações de acordo com a espécie e seu comportamento, incluindo comer plantas, pisotear e destruir cultivos.
- Ferramentas, materiais, receitas, tipos de proteção, eficácia e regras de dano por espécie ainda serão definidos.
- Estes sistemas ainda não foram implementados.


## 30. Colheita, ciclos de produção e qualidade dos cultivos (planejamento)

- A colheita será feita automaticamente ao interagir com a planta, sem exigir uma sequência manual de ações.
- O ciclo de produção dependerá de cada espécie vegetal; não haverá uma regra universal. Espécies poderão ter ciclos e comportamentos de produção diferentes.
- A qualidade das plantações poderá ser influenciada pelo solo, clima, fertilizantes, cuidados e condições especiais de cultivo.
- Regras de colheita, ciclos individuais, níveis de qualidade e efeitos dos fatores ambientais ainda serão definidos.
- Estes sistemas ainda não foram implementados.


## 31. Diversidade e melhoramento vegetal (planejamento)

- O jogo terá muitas espécies vegetais, com meta de 50 ou mais espécies adicionadas gradualmente.
- As plantas poderão oferecer diferentes utilidades: recursos de crafting, alimentos, materiais de construção, ingredientes para poções, decoração e efeitos especiais.
- Haverá um sistema de cruzamento entre espécies compatíveis para criar novas variedades, incluindo variedades raras.
- Compatibilidade, métodos de cruzamento, hereditariedade, requisitos, resultados e ritmo de desbloqueio ainda serão definidos.
- A meta de quantidade é gradual e não significa que todas as espécies estarão presentes no protótipo inicial.
- Estes sistemas ainda não foram implementados.
## 30. Descoberta e catálogo de plantas (planejamento)

- O jogador poderá descobrir novas espécies por exploração, compra de sementes com NPCs, missões, cruzamentos e descoberta de locais secretos.
- Algumas plantas serão exclusivas de biomas ou regiões e dependerão de condições ambientais específicas.
- O diário mágico terá um catálogo botânico completo, registrando nome, imagem, utilidades, propriedades, habitat, raridade e descobertas.
- Regras de descoberta, espécies, biomas, propriedades e dados exibidos por espécie ainda serão detalhados.
- Estas decisões são planejamento; descoberta e catalogação botânica ainda não foram implementadas.
## 31. Estudo e informações do catálogo botânico (planejamento)

- Para registrar uma planta no diário mágico, o jogador deverá interagir com ela e observá-la; apenas encontrá-la não basta.
- As informações sobre cada espécie serão reveladas gradualmente conforme o jogador a estuda.
- O diário poderá indicar onde encontrar espécies já descobertas, mostrando bioma, condições necessárias e pistas de localização.
- Duração e requisitos do estudo, etapas de revelação e precisão das pistas ainda serão definidos.
- Estas decisões são planejamento; estudo e catálogo botânico ainda não foram implementados.
## 32. Raridade, comportamento e perigos vegetais (planejamento)

- Plantas raras poderão desaparecer de uma região devido a mudanças ambientais, mas poderão sobreviver em outras regiões.
- Algumas plantas terão comportamentos dinâmicos e reagirão ao horário, clima, presença do jogador e criaturas próximas.
- Existirão plantas perigosas, incluindo espécies venenosas, carnívoras, parasitas e espécies capazes de atacar ou prender criaturas.
- Regras de migração/dispersão, gatilhos de comportamento, perigos e interações por espécie ainda serão definidos.
- Estas decisões são planejamento; comportamento vegetal e plantas perigosas ainda não foram implementados.
## 33. Destruição, defesa e domesticação de plantas (planejamento)

- O jogador poderá destruir qualquer planta.
- Algumas plantas poderão se defender do jogador, fugindo, fechando-se, atacando ou liberando substâncias defensivas, conforme a espécie.
- O jogador poderá domesticar e cultivar plantas perigosas, inclusive espécies raras, desde que cumpra os requisitos específicos de cada espécie.
- Ferramentas, resistência, métodos de defesa, requisitos de domesticação e riscos ainda serão definidos.
- Estas decisões são planejamento; destruição, defesa e domesticação vegetal ainda não foram implementadas.
## 34. Domesticação e evolução de plantas (planejamento)

- A domesticação será feita cuidando da planta durante um período, em vez de depender apenas de um item instantâneo.
- Algumas plantas domesticadas poderão acompanhar o jogador.
- Plantas domesticadas poderão ter funções de apoio, como ajudar ou proteger o jogador, conforme a espécie.
- Plantas domesticadas poderão evoluir, desenvolver características novas e sofrer mutações.
- Duração e etapas da domesticação, espécies que acompanham o jogador, funções de apoio, condições de evolução e regras de mutação ainda serão definidas.
- Estas mecânicas ainda não foram implementadas.
## 35. Mutações, mortalidade e controle de plantas companheiras (planejamento)

- Mutações vegetais serão influenciadas pelo ambiente, clima e condições do solo.
- Plantas companheiras poderão morrer por ataques e perigos externos, doenças, falta de cuidados ou envelhecimento.
- Plantas companheiras agirão por conta própria; o jogador não dará comandos diretos.
- Critérios de mutação, necessidades de cuidado, longevidade, doenças e comportamentos autônomos ainda serão definidos por espécie.
- Estas mecânicas ainda não foram implementadas.
## 36. Funções e comportamento de plantas companheiras (planejamento)

- Cada espécie de planta companheira terá funções próprias, e algumas habilidades poderão ser compartilhadas entre espécies.
- A reação ao perigo será determinada pela espécie e pela personalidade individual da planta.
- O jogador poderá ter apenas uma planta companheira ativa por vez.
- Regras para trocar a companheira, habilidades compartilhadas, funções específicas e reações individuais ainda serão definidas.
- Estas mecânicas ainda não foram implementadas.
## 37. Vínculo mágico com plantas companheiras (planejamento)

- A relação entre jogador e planta companheira terá níveis de vínculo, desenvolvidos pela convivência e pelos cuidados.
- O vínculo poderá desbloquear habilidades e comportamentos exclusivos da companheira.
- Se a companheira morrer, o jogador poderá tentar recuperar o vínculo por meio de um ritual ou fragmento mágico.
- Requisitos, níveis, habilidades exclusivas, custo e condições para recuperar o vínculo ainda serão definidos.
- Estas mecânicas ainda não foram implementadas.
## 38. Personalidade e emoções das plantas companheiras (planejamento)

- Cada espécie terá tendências comportamentais próprias, mas cada indivíduo terá uma personalidade única.
- A personalidade poderá mudar conforme experiências e convivência, além de mutações e eventos mágicos.
- As companheiras poderão demonstrar emoções por animações, sons e reações ao ambiente e ao jogador.
- Traços, estados emocionais, gatilhos, mudanças de personalidade e recursos audiovisuais ainda serão definidos.
- Estas mecânicas ainda não foram implementadas.
## 39. Comunicação e percepção da companheira (planejamento)

- O jogador poderá se comunicar com a planta companheira por gestos, sons e sinais mágicos.
- A companheira poderá perceber as emoções do jogador e reagir a elas.
- Durante a exploração, poderá encontrar recursos, criaturas, segredos e objetos raros por conta própria.
- Gestos, sinais, alcance da percepção emocional, frequência de descobertas, limites e recompensas ainda serão definidos.
- Estas mecânicas ainda não foram implementadas.

## Plantas companheiras — comunicação e descobertas (planejamento)

- A companheira comunica descobertas por sons, movimentos e sinais visuais.
- Ela poderá encontrar locais secretos sem o jogador perceber imediatamente; essas descobertas serão registradas no diário mágico.
- Ao encontrar itens raros, o comportamento dependerá do item: alguns poderão ser trazidos pela companheira, enquanto outros terão apenas a localização indicada ao jogador.
- Regras de registro no diário, tipos de sinal, critérios para trazer ou marcar itens e implementação ainda serão definidos.
- Estas decisões são planejamento; comunicação e exploração autônoma ainda não foram implementadas.

## Plantas companheiras — alcance e riscos da exploração (planejamento)

- A companheira poderá se afastar até uma distância média do jogador e depois retornar.
- Poderá encontrar coisas enquanto o jogador estiver em outra região, usando exploração/simulação simplificada.
- Durante explorações, poderá se perder conforme distância e ambiente, ficar presa, ferida ou precisar ser resgatada.
- Distância, duração, risco, frequência de atualização e regras de resgate ainda serão definidos.
- Estas decisões são planejamento; exploração autônoma ainda não foi implementada.

## Resgate e recuperação de plantas companheiras (planejamento)

- O diário mágico poderá rastrear uma companheira perdida e ajudar o jogador a encontrá-la.
- Ferimentos serão tratados conforme o tipo: por meios naturais com plantas/recursos medicinais ou por magia.
- Uma companheira presa poderá ser libertada por interação direta do jogador, sem exigir ferramenta ou habilidade especial como regra geral.
- Tipos de ferimento, receitas/tratamentos, custos mágicos, situações de aprisionamento e detalhes de interação ainda serão definidos.
- Estas decisões são planejamento; rastreamento e resgate ainda não foram implementados.

## Ferimentos e resistência das plantas companheiras (planejamento)

- Ferimentos não deixarão sequelas: a companheira poderá se recuperar completamente.
- Enquanto estiver ferida, continuará se movimentando, mas com limitações.
- A resistência física poderá ser melhorada por evolução, alimentação especial e mutações.
- Tipos de ferimento, limitações, recuperação, alimentos especiais e parâmetros de resistência ainda serão definidos.
- Estas decisões são planejamento; saúde e resistência das companheiras ainda não foram implementadas.

## Alimentação das plantas companheiras (planejamento)

- A alimentação poderá ocorrer das duas formas: a companheira poderá encontrar alimento no ambiente automaticamente e o jogador também poderá oferecer comida.
- Todas as espécies poderão consumir os mesmos alimentos; não haverá dietas exclusivas por espécie.
- A alimentação poderá influenciar a evolução, melhorando atributos específicos.
- Alimentos disponíveis, frequência, efeitos por alimento, atributos afetados e regras de evolução ainda serão definidos.
- Estas decisões são planejamento; alimentação das companheiras ainda não foi implementada.

## Fome e descoberta de alimentos das companheiras (planejamento)

- A companheira poderá comer mesmo sem estar com fome, sem uma restrição rígida que impeça a alimentação.
- Se ficar muito tempo sem se alimentar, poderá adoecer e, caso a falta de alimento continue, morrer.
- O diário mágico será o meio de descobrir quais alimentos são melhores para cada companheira e seus efeitos.
- Limites de consumo, duração até adoecer, progressão da doença, recuperação e efeitos específicos dos alimentos ainda serão definidos.
- Estas decisões são planejamento; fome, alimentação e doenças das companheiras ainda não foram implementadas.

## Preferências e preparo de alimentos das companheiras (planejamento)

- Cada espécie terá preferências alimentares próprias, e cada indivíduo também poderá desenvolver gostos particulares.
- A fome será comunicada por animações, sons e aproximação da companheira ao jogador.
- O jogador poderá preparar alimentos especiais usando receitas, ingredientes raros e combinações com efeitos especiais.
- Preferências específicas, sinais de fome, receitas, ingredientes e efeitos ainda serão definidos.
- Estas decisões são planejamento; preferências individuais e preparo de alimentos ainda não foram implementados.

## Vínculo entre jogador e plantas companheiras (planejamento)

- O vínculo será construído por alimentação regular, brincadeiras, cuidados e exploração em conjunto.
- A companheira poderá recusar alimentos dos quais não goste, considerando suas preferências.
- O vínculo poderá diminuir lentamente quando o jogador negligenciar a companheira.
- Ações específicas, valores, ritmo de ganho/perda e efeitos do vínculo ainda serão definidos.
- Estas decisões são planejamento; vínculo e recusa alimentar ainda não foram implementados.

## Progressão do vínculo das plantas companheiras (planejamento)

- O vínculo será um valor contínuo, sem níveis fixos.
- O aumento do vínculo poderá desbloquear habilidades, comportamentos especiais, mutações e formas de evolução.
- Ao atingir o vínculo máximo, a companheira desbloqueará uma habilidade exclusiva e uma transformação especial.
- Escala numérica, requisitos, desbloqueios intermediários, habilidade exclusiva e transformação ainda serão definidos.
- Estas decisões são planejamento; progressão do vínculo ainda não foi implementada.

## Transformação especial das plantas companheiras (planejamento)

- A transformação visual dependerá da espécie: algumas companheiras terão mudanças sutis, enquanto outras poderão mudar completamente.
- A transformação será permanente após ser desbloqueada e não poderá ser revertida.
- A transformação concederá poderes e comportamentos exclusivos.
- Aparência por espécie, poderes, comportamentos e condições exatas para desbloqueio ainda serão definidos.
- Estas decisões são planejamento; transformações especiais ainda não foram implementadas.



## Complementos planejados — morte e legado da companheira

- [x] Definir que a transformação especial e sua história poderão ser recuperadas junto com a companheira por meio de um ritual.
- [x] Permitir que o jogador tenha uma nova companheira normalmente após a morte da anterior.
- [x] Definir que a companheira poderá deixar sementes ou materiais de sua própria espécie ao morrer.
- [ ] Definir requisitos, custos e local do ritual de recuperação.
- [ ] Definir quais sementes ou materiais cada espécie deixa.
- [ ] Implementar morte, legado e recuperação mágica da companheira.
- Estas regras são planejamento; nenhum desses sistemas foi implementado.


## Complementos planejados — ritual de recuperação da companheira

- [x] Definir que a recuperação poderá ocorrer em um altar construído pelo jogador.
- [x] Definir custo com fragmentos mágicos, recursos naturais e um item único ligado à espécie.
- [x] Definir retorno com memória preservada e possibilidade de mudanças na personalidade.
- [ ] Definir requisitos de construção do altar e regras para sua utilização.
- [ ] Definir fragmentos, recursos e item único exigidos por espécie.
- [ ] Definir quais mudanças de personalidade podem ocorrer após a recuperação.
- [ ] Implementar altar construível e ritual de recuperação.
- Estas regras são planejamento; não estão implementadas.


## Complementos planejados — altar construído pelo jogador

- [x] Definir construção do altar em qualquer local com espaço adequado.
- [x] Definir altar sem níveis ou melhorias.
- [x] Definir que o altar pode ser destruído e reconstruído com os materiais necessários.
- [ ] Definir espaço, terreno e materiais necessários para construção.
- [ ] Definir causas e regras de destruição e custo de reconstrução.
- [ ] Implementar construção, destruição e reconstrução do altar.
- Estas regras são planejamento; não estão implementadas.

## Proteção e uso do altar construído pelo jogador (planejamento)

- O jogador poderá construir cercas e barreiras físicas ao redor do altar para protegê-lo.
- Criaturas não poderão atacar nem destruir o altar.
- Apenas o jogador poderá utilizar o altar; NPCs e criaturas não poderão realizar rituais nele.
- Tipos de barreiras, materiais, custos e requisitos de construção ainda serão definidos.
- Estas regras são planejamento; proteção e uso do altar ainda não foram implementados.

## Requisitos de construção do altar (planejamento)

- O altar exigirá uma área maior, que deverá ser preparada pelo jogador antes da construção.
- Poderá ser construído em qualquer tipo de terreno; o terreno não será restrito a categorias específicas, desde que a área possa ser preparada e tenha espaço suficiente.
- A construção exigirá uma combinação de materiais básicos e raros.
- Dimensões da área, etapas de preparação e lista/quantidade de materiais ainda serão definidas.
- Estas regras são planejamento; construção do altar ainda não foi implementada.

## Preparação da área e tamanho do altar (planejamento)

- Antes de construir, o jogador deverá limpar a área, nivelar o terreno e instalar uma base de construção.
- O tamanho da área/altar não será único e fixo: o jogador poderá escolher o tamanho.
- A escolha de tamanho deverá respeitar espaço disponível e requisitos de construção, ainda a definir.
- Materiais raros para a construção poderão ser obtidos explorando a floresta, encontrando criaturas especiais, completando missões e descobrindo locais secretos.
- Dimensões permitidas, custos por tamanho, etapas e materiais da base ainda serão definidos.
- Estas regras são planejamento; preparação e construção ainda não foram implementadas.

## Regras adicionais do altar construído pelo jogador (planejamento)

- O tamanho escolhido para o altar altera apenas sua aparência; não muda quantidade nem poder dos rituais.
- Depois de construído, o altar não poderá ser movido. Para mudar sua localização, o jogador deverá destruí-lo e construir outro.
- A base terá uma aparência padrão, sem personalização de estilo ou combinação de materiais.
- Estas regras ainda são planejamento e não foram implementadas.

## Processo de construção do altar (planejamento)

- A construção do altar terá uma animação própria, em vez de acontecer instantaneamente.
- O jogador precisará de ferramentas específicas para construir o altar; essas ferramentas deverão ser fabricadas.
- A construção poderá ser interrompida e retomada, mas os materiais já entregues/colocados ficarão expostos e poderão ser perdidos.
- Ferramentas exigidas, etapas, duração da animação, condições de retomada e regras de perda dos materiais ainda serão definidos.
- Estas regras são planejamento e ainda não foram implementadas.

## Ferramentas e proteção durante a construção do altar (planejamento)

- Ferramentas específicas para construir o altar serão fabricadas em diferentes estações de trabalho, conforme o tipo de ferramenta.
- Materiais expostos em uma construção interrompida poderão ser perdidos tanto por ação de criaturas quanto por danos causados pelo clima.
- O jogador não poderá proteger uma construção inacabada com cobertura temporária, cercas ou outras estruturas. Enquanto estiver interrompida, ficará exposta.
- Quais ferramentas exigem cada estação, receitas, danos climáticos e regras de perda ainda serão definidos.
- Estas regras são planejamento e ainda não foram implementadas.


## Desgaste de ferramentas e expansão da construção (planejamento)

- Ferramentas utilizadas na construção terão desgaste com o uso e poderão quebrar completamente.
- O sistema de durabilidade, condições de quebra e formas de reparo ainda será definido.
- O jogador poderá construir outras estruturas além do altar, incluindo casas, pontes, cercas e estações de trabalho.
- Regras, materiais, receitas, ferramentas e etapas de construção de cada estrutura ainda serão definidos.
- Estes sistemas são planejamento e ainda não foram implementados.


## Reparo de ferramentas e permanência das construções (planejamento)

- Ferramentas poderão ser reparadas manualmente ou em uma estação, dependendo do tipo.
- Quando uma ferramenta quebrar, ficará inutilizada, mas poderá ser reconstruída usando parte dos materiais necessários para fabricar uma nova.
- Construções serão permanentes: não terão desgaste nem precisarão de manutenção. Só deixarão de existir se o jogador decidir destruí-las.
- Receitas de reparo/reconstrução e regras específicas por ferramenta ainda serão definidas.
- Estas regras são planejamento e ainda não foram implementadas.

## Sistema geral de construção (planejamento)

- O jogador escolherá uma estrutura e entrará em um modo de construção com uma prévia visual transparente da estrutura posicionada no mundo, antes de confirmar.
- As estruturas poderão ser giradas livremente antes da construção; a rotação não ficará limitada a quatro direções.
- As regras de proximidade entre estruturas dependerão do tipo de estrutura e de seus requisitos. Não haverá uma distância mínima universal.
- As condições exatas de posicionamento, colisão, espaço livre e requisitos específicos serão definidas por estrutura.
- Estas decisões são planejamento; o modo de construção geral ainda não foi implementado.

## Controles e validação do modo de construção (planejamento)

- Para posicionar uma estrutura, o jogador tocará no ponto desejado do mapa; a prévia transparente aparecerá nesse local.
- A rotação será controlada por botões que giram a estrutura gradualmente.
- Quando o posicionamento não atender aos requisitos da estrutura, a prévia ficará vermelha e a construção não poderá ser confirmada.
- Estes controles e validações ainda não foram implementados.

## Confirmação e cancelamento da construção (planejamento)

- Cada toque no botão de rotação girará a estrutura em **90 graus**.
- O jogador poderá cancelar o modo de construção por um botão próprio de cancelar.
- A construção será confirmada por um botão explícito com o texto "Construir".
- Estas decisões ainda não foram implementadas.

## Ajustes da prévia e consumo de materiais (planejamento)

- Depois de posicionar a prévia, o jogador poderá movê-la novamente tocando em outro ponto do mapa, sem precisar cancelar o modo de construção.
- A prévia mostrará somente o contorno da estrutura; não exibirá uma área adicional de ocupação.
- Ao confirmar a construção, os materiais necessários serão consumidos automaticamente da mochila do jogador.
- Estas regras ainda não foram implementadas.

## Feedback e fluxo de construção — decisões (planejamento)

- Se faltarem materiais, a interface mostrará quais recursos estão faltando e as quantidades necessárias.
- Depois de concluir uma construção, para construir outra estrutura o jogador deverá selecionar a estrutura novamente; não haverá repetição automática mantendo a seleção.
- A construção será realizada por etapas manuais executadas pelo jogador, em vez de ser instantânea ou apenas aguardar um temporizador.
- As etapas específicas e os materiais consumidos em cada etapa ainda serão definidos.
- Estas regras ainda não foram implementadas.

## Execução e interrupção da construção — decisões (planejamento)

- Cada etapa manual será executada tocando em um botão de ação.
- O jogador poderá interromper uma construção e retomá-la depois.
- Todos os materiais necessários serão consumidos no início da construção, quando ela for iniciada.
- Como a construção pode ser retomada, o progresso das etapas concluídas deverá ser preservado após a interrupção.
- Ainda falta definir como o jogador retoma uma obra, como ela aparece no mundo e o que acontece se o jogador destruir uma obra inacabada.
- Estas regras ainda não foram implementadas.

## Continuação — retomada e remoção de construções inacabadas

- Para retomar uma construção inacabada, o jogador deverá se aproximar e usar o botão de interação que aparece nas proximidades.
- Construções inacabadas serão representadas no cenário por materiais e ferramentas espalhados no local.
- O jogador poderá destruir uma construção inacabada e recuperar parte dos materiais.
- A quantidade recuperada e as regras de perda ainda serão definidas.
- Estas decisões são de planejamento; não implementar como funcionalidades existentes.

### Padrões provisórios — destruição de obras inacabadas

Para evitar decisões pequenas interrompendo o planejamento, ficam adotados estes padrões iniciais, ajustáveis durante os testes:
- A recuperação de materiais será variável conforme o progresso da obra: quanto mais etapas concluídas, maior a parte recuperada. A fórmula exata será definida na implementação.
- Ferramentas usadas na obra poderão ser recolhidas no local; ferramentas danificadas poderão exigir reparo. Não será necessário recolher cada ferramenta para conseguir retomar a obra.
- A identificação será principalmente visual, pelos materiais e ferramentas espalhados. O botão contextual de interação aparecerá quando o jogador estiver próximo.

## Catálogo inicial de estruturas construíveis (planejamento aprovado)

O catálogo será expandido gradualmente, começando por estruturas funcionais essenciais.

**Estruturas básicas**
- Bancada de trabalho: fabricar ferramentas e objetos básicos.
- Baú: armazenar recursos e objetos.
- Fogueira: iluminação, aquecimento e preparo de alimentos.
- Casa: abrigo e ponto de retorno após a morte.

**Estruturas de exploração**
- Cercas e portões.
- Pontes.
- Poços.
- Armazenamentos externos.
- Altares mágicos.
- Abrigos menores.

**Estruturas de cultivo**
- Canteiros.
- Composteiras.
- Reservatórios de água.
- Proteções para plantações.
- Sistemas de irrigação.

**Estruturas avançadas**
- Estações especializadas de fabricação.
- Fornos.
- Bancadas de alquimia.
- Estruturas mágicas.
- Construções especiais desbloqueadas pela história.

O catálogo é uma lista inicial de planejamento, não uma lista de sistemas já implementados. A prioridade é implementar poucas estruturas com funções reais e ampliar o catálogo conforme os sistemas do jogo evoluírem.

## Receitas iniciais das estruturas básicas (planejamento)

Receitas-base aprovadas para balanceamento inicial:
- **Bancada de trabalho:** 12 madeiras, 6 pedras e 4 folhas.
- **Baú:** 10 madeiras e 4 gramas.
- **Fogueira:** 8 pedras e 5 madeiras.
- **Casa:** 60 madeiras, 30 pedras, 20 gramas e 15 folhas.

As quantidades são provisórias e poderão ser ajustadas durante os testes. Funções: bancada para fabricar ferramentas e objetos básicos; baú para armazenamento; fogueira para iluminação, aquecimento e preparo de alimentos; casa como abrigo e ponto de retorno após a morte.

A progressão não poderá criar dependência circular: ferramentas básicas necessárias para construir a bancada deverão estar disponíveis antes dela, por meio de ferramentas iniciais ou fabricação manual. A solução detalhada será definida no sistema de fabricação.

Estas receitas são planejamento e ainda não estão implementadas.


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


## Implementação inicial — coleta e ferramentas

- Coleta manual de pequenos recursos no chão: madeira/galhos, pedras, folhas e grama.
- Árvores exigem machadinha improvisada e fornecem 6 madeiras por corte.
- Depósitos rochosos exigem picareta improvisada e fornecem 4 pedras por extração.
- Receitas: machadinha = 3 madeiras + 2 pedras + 2 gramas; picareta = 3 madeiras + 3 pedras + 2 gramas.
- Ferramentas improvisadas começam com 20 usos e quebram ao esgotar a durabilidade.
- Interação: tecla E ou botão contextual no celular; mochila por I/botão; fabricação por C/botão.
- Estado atual da implementação: coleta, ferramentas e interface básica adicionadas ao protótipo. Inventário ainda não tem capacidade por peso nem salvamento persistente.
