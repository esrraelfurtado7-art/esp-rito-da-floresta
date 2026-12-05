
## 2026-12-05 — Interação e guardiões dos altares

- Ao interagir com um altar, o jogador verá quais fragmentos podem ser usados nele.
- Alguns altares terão criaturas guardiãs; outros não terão guardião.
- O jogador poderá interromper um ritual, mas perderá os recursos já oferecidos.
- O momento exato do consumo dos itens e a regra específica para o fragmento ainda precisam ser detalhados.
# Changelog

Mudanças relevantes do projeto, da mais antiga para a mais recente.

## 2026-12-05 — Planejamento de missões e diário mágico

- Definidas missões principais ligadas à história e tarefas secundárias renováveis.
- Definidos três meios de receber e acompanhar missões: NPCs, quadro de missões na casa e diário mágico.
- Definido o diário como objeto mágico do mundo, com habilidades que evoluem conforme a história.
- Definidas quatro habilidades: detectar recursos raros próximos, revelar áreas escondidas do mapa, catalogar criaturas e mostrar rastros/pistas antigas.
- Definido que as habilidades do diário serão desbloqueadas ao encontrar fragmentos mágicos espalhados pela floresta.
- Fragmentos poderão ser encontrados em locais secretos, deixados por criaturas especiais e descobertos em ruínas antigas.
- Definidos quatro tipos de fragmentos: Vida, Memória, Visão e Essência. Alguns tipos poderão contribuir para mais de uma habilidade.
- Definidas as formas de obtenção: exploração, locais secretos, criaturas especiais, ruínas antigas e recompensas de missões.
- Definido que fragmentos encontrados ficam guardados no inventário até serem usados.
- Definido que a absorção ocorre por rituais em altares espalhados pela floresta.
- Definido que os altares terão aparências diferentes relacionadas às regiões onde estão.
- Definido que os altares poderão ser reutilizados após um período de recarga.
- Definido que os altares poderão ser descobertos por exploração natural, seguindo pistas ou usando o diário mágico.
- Definida recarga de um dia do jogo para os altares, equivalente a 12 minutos reais.
- Definida animação curta de ritual com partículas e efeitos mágicos.
- Definido que cada ritual consome o fragmento e também exige recursos naturais.
- Afinidades com habilidades, recursos exigidos e etapas dos rituais ainda pendentes.
- Essas decisões são de planejamento; nenhum sistema de missões ou diário foi implementado.

## 2026-12-05 — Economia e armazenamento

- Definido que baús adicionais serão comprados prontos com moedas, sem fabricação.
- Definidas três fontes de moedas: vender recursos, concluir missões/tarefas e encontrar moedas explorando a floresta.
- Capacidade e preço dos baús, assim como valores e frequência da economia, ainda pendentes.

## 2026-12-05 — Planejamento de itens e inventário

- Definidos os recursos iniciais: madeira, pedra, folhas de árvores e grama.
- Escolhido inventário baseado em peso, com capacidade máxima de carga de 40 kg.
- Excesso de peso reduz progressivamente a velocidade, sem bloquear a coleta.
- Itens acumulam sem limite individual por tipo; o peso total é o limitador.
- Interface planejada como mochila visual, com detalhes, uso, divisão e descarte mediante confirmação.
- Definidos cinco níveis de qualidade dos recursos: comum, incomum, raro, antigo e lendário.
- A qualidade não altera a quantidade coletada; poderá afetar peso por unidade e propriedades.
- Recursos superiores poderão surgir em regiões especiais e como ocorrências raras no mapa comum.
- Recursos especiais reaparecem após vários dias do jogo; intervalo exato pendente.
- Nenhum sistema de itens, inventário ou coleta foi implementado nesta etapa.

## 2026-12-05 — Ciclo de tempo e perigos

- Definido dia de jogo com duração de 12 minutos reais.
- Definida transição gradual de dia/noite.
- Definidas criaturas e perigos exclusivos da noite.
- Definidas fuga, esconderijo e combate equipado como formas futuras de lidar com ameaças noturnas.

## 2026-12-05 — Morte e armazenamento

- Definido retorno para casa após a morte, com perda apenas parcial dos recursos carregados.
- A perda será percentual e variável conforme o perigo; valores ainda pendentes.
- Definidos baús domésticos de capacidade limitada e compra de baús adicionais com moedas.

## 2026-12-05 — Primeiro protótipo

- Criada a página inicial do jogo.
- Criado layout responsivo com joystick virtual.
- Implementado mapa de floresta provisório em Canvas.
- Implementada movimentação por joystick e teclado.
- Personagem atual é um sprite provisório desenhado por código.
- Usuário confirmou que o protótipo abriu e rodou no navegador do celular.

## 2026-12-05 — Base do projeto

- Criado o repositório e a documentação inicial.
- Registrada a visão do RPG de sobrevivência em pixel art.
- Definido desenvolvimento mobile-first com HTML, CSS e JavaScript puro.
- Registradas regras para continuidade do trabalho entre diferentes IAs.

## 2026-12-05 — Comportamento dos guardiões e custos dos rituais

- Definidos guardiões agressivos e neutros.
- O jogador poderá derrotar, evitar furtivamente ou acalmar os guardiões.
- O custo de recursos naturais de cada ritual será determinado pelo fragmento utilizado.
- Condições para acalmar guardiões e valores dos custos ainda pendentes.

## 2026-12-05 — Regras adicionais dos guardiões

- Cada guardião terá uma forma própria de ser acalmado.
- Guardiões derrotados não reaparecem.
- Durante a furtividade, barulho pode fazer o guardião perceber o jogador.
- Métodos individuais de acalmar, regras de audição e fontes de ruído ainda serão detalhados.

## 2026-12-05 — Progressão e presença dos guardiões

- Acalmar um guardião permite usar o altar que ele protege.
- Guardiões terão características próprias, sem níveis universais de dificuldade.
- Alguns guardiões protegem altares e outros vagam pela floresta.

## 2026-12-05 — Perseguição, recompensas e perigo noturno dos guardiões

- Guardiões errantes poderão perseguir o jogador até uma distância limitada.
- Recompensas variam conforme a criatura e podem incluir materiais naturais, fragmentos mágicos ou itens exclusivos.
- Todos os guardiões ficam mais perigosos durante a noite.
- Parâmetros individuais de perseguição, recompensas e alterações noturnas ainda pendentes.

## 2026-12-05 — Percepção e território dos guardiões

- A proximidade dos guardiões será indicada por sons e ruídos da floresta.
- Guardiões terão territórios próprios, mas poderão sair deles.
- A reação ao detectar o jogador dependerá da personalidade de cada criatura.

## 2026-12-05 — Rotina e descoberta dos guardiões

- Definido que guardiões não dormem e permanecem ativos.
- O diário mágico poderá registrar informações observando criaturas à distância ou encontrando rastros e vestígios.
- Algumas espécies de guardiões serão exclusivas de regiões específicas da floresta.
## 2026-12-05 — Catalogação e ecologia das criaturas

- Definido que o tempo de observação necessário para catalogar uma criatura dependerá de sua raridade.
- Definido que analisar rastros revelará informações da criatura, direção seguida e distância aproximada.
- Definido que as criaturas terão comportamentos ecológicos complexos: caçar, procurar alimento, proteger filhotes, disputar território e interagir com outras espécies.
- Tempos, precisão dos rastros e comportamentos específicos por espécie ainda serão detalhados.
- Nenhum desses sistemas foi implementado nesta etapa.

## 2026-12-05 — Reações e relações ecológicas

- Definido que a reação à observação dependerá da espécie e da personalidade: ignorar, desconfiar, fugir ou atacar.
- Definido que rastros desaparecem com o tempo, conforme a criatura e o ambiente; chuva poderá acelerar o desaparecimento.
- Definida a existência de predadores que caçam e matam outras criaturas, disputas por presas e território, e espécies que cooperam e se protegem.
- Parâmetros e relações específicas ainda serão detalhados.
- Nenhum desses sistemas foi implementado nesta etapa.

## 2026-12-05 — Reprodução e dinâmica populacional

- Definido que cada espécie terá seu próprio ciclo de reprodução.
- Definido que corpos de criaturas mortas permanecerão no cenário e poderão ser aproveitados por predadores e pelo jogador para obter materiais.
- Definida população dinâmica, afetada por nascimentos, mortes, migração e disponibilidade de alimento.
- Definida a possibilidade de espécies desaparecerem de regiões específicas quando as condições ecológicas forem desfavoráveis.
- Parâmetros e regras individuais ainda serão detalhados.
- Nenhum desses sistemas foi implementado nesta etapa.


## 2026-12-05 — Decomposição, coleta de corpos e simulação ecológica

- Definido que a permanência dos corpos dependerá da espécie, do ambiente e da ação de predadores e decompositores.
- Definido que o jogador poderá coletar materiais dos corpos por interação direta, sem ferramenta obrigatória para a coleta básica.
- Definida simulação híbrida do ecossistema: detalhada perto do jogador e simplificada por região nas áreas distantes.
- Tempos, materiais, limites e frequência de atualização ainda serão detalhados.
- Nenhum desses sistemas foi implementado nesta etapa.


## 2026-12-05 — Decompositores e ciclo de nutrientes

- Definido que a quantidade de materiais recuperáveis de um corpo depende da espécie, não da causa da morte ou do estado de conservação.
- Definido um sistema amplo de decompositores, com diferentes espécies e funções ecológicas.
- Definido que corpos totalmente decompostos deixam restos, ossos e materiais coletáveis.
- Definido que a decomposição devolve nutrientes ao solo e pode influenciar a vegetação regional.
- Espécies, materiais, tempos e efeitos específicos ainda serão detalhados.
- Nenhum desses sistemas foi implementado nesta etapa.


## 2026-12-05 — Solo, decompositores e interferência do jogador

- Definido que parte dos decompositores será visível e parte microscópica ou subterrânea.
- Definido que nutrientes do solo poderão alterar crescimento, densidade e aparência da vegetação.
- Definidas exigências específicas de solo para algumas espécies vegetais.
- Definido que o jogador poderá remover e transportar matéria orgânica para melhorar o solo e cultivar plantas.
- Tipos de matéria orgânica, condições do solo e parâmetros de cultivo ainda serão detalhados.
- Nenhum desses sistemas foi implementado nesta etapa.
## 2026-12-05 — Planejamento de cultivo

- Definido que sementes poderão ser encontradas na exploração, compradas de NPCs e obtidas a partir de plantas cultivadas.
- Definido que será possível cultivar em qualquer local onde o solo seja adequado.
- Definido que o crescimento dependerá de água, nutrientes, clima, estação e características específicas de cada planta.
- Espécies, requisitos, tempos e parâmetros de cultivo ainda serão detalhados.
- Nenhum sistema de sementes ou cultivo foi implementado nesta etapa.

## 2026-12-05 — Água, irrigação e plantas adultas

- Definido que água poderá ser coletada em rios, lagos e fontes naturais, ou obtida por poços construídos e recipientes.
- Definida irrigação manual planta por planta como forma inicial, com sistemas de irrigação desbloqueáveis posteriormente.
- Definido que plantas adultas poderão produzir recursos, mas precisarão de cuidados e poderão morrer com o tempo.
- Parâmetros de água, poços, irrigação, cuidados e produção ainda serão detalhados.
- Nenhum desses sistemas foi implementado nesta etapa.

## 2026-12-05 — Estágios e reprodução das plantas

- Definidos cinco estágios vegetais: semente, broto, jovem, adulta e velha.
- Definido uso de matéria orgânica e fertilizantes especiais, encontrados ou fabricados.
- Definido que cada espécie terá seu próprio método de reprodução.
- Durações, receitas, efeitos e métodos individuais ainda serão detalhados.
- Nenhum desses sistemas foi implementado nesta etapa.

## 2026-12-05 — Saúde das plantas e clima

- Definido que plantas podem sofrer doenças naturais, pragas e infecções ambientais.
- Definido que chuva, seca, frio, calor, tempestades, geadas e secas prolongadas podem afetar o cultivo.
- Definidos tratamentos específicos para cada problema e a possibilidade de recuperar plantas em estado crítico.
- Regras por espécie, efeitos climáticos e tratamentos ainda serão detalhados.
- Sistemas ainda não implementados.

## 2026-12-05 — Preparação do solo e proteção das plantações

- Definido que o jogador poderá preparar o terreno com enxada e remover ervas daninhas.
- Definida a construção de diferentes cercas e proteções.
- Definido que animais poderão comer, pisotear e destruir plantações conforme a espécie.
- Ferramentas, materiais, eficácia e regras específicas ainda serão detalhados.
- Sistemas ainda não implementados.

## 2026-12-05 — Colheita e produção vegetal

- Definida colheita automática ao interagir com a planta.
- Definido que o ciclo de produção varia conforme a espécie vegetal.
- Definida qualidade dos cultivos influenciada por solo, clima, fertilizantes, cuidados e condições especiais.
- Regras detalhadas e valores ainda serão planejados.
- Sistemas ainda não implementados.

## 2026-12-05 — Diversidade e melhoramento vegetal

- Definida meta de 50 ou mais espécies vegetais, adicionadas gradualmente.
- Definidas utilidades variadas: crafting, alimentos, construção, poções, decoração e efeitos especiais.
- Definido cruzamento de espécies compatíveis para criar variedades, inclusive raras.
- Compatibilidade, hereditariedade e regras de cruzamento ainda serão planejadas.
- Sistemas ainda não implementados.
## 2026-12-05 — Descoberta e catálogo botânico

- Definidas cinco formas de descoberta de espécies: exploração, compra com NPCs, missões, cruzamentos e locais secretos.
- Definidas plantas exclusivas de biomas e regiões, condicionadas por características ambientais.
- Definido catálogo botânico completo no diário mágico, com nome, imagem, utilidades, propriedades, habitat, raridade e descobertas.
- Métodos, espécies, habitats e campos detalhados ainda serão especificados.
- Nenhum desses sistemas foi implementado nesta etapa.
## 2026-12-05 — Estudo progressivo do catálogo botânico

- Definido que registrar uma planta exige interação e observação.
- Definida revelação gradual das informações conforme o jogador estuda cada espécie.
- Definido que o diário indicará bioma, condições necessárias e pistas de localização de plantas descobertas.
- Requisitos, duração, etapas e precisão das pistas ainda serão detalhados.
- Sistemas ainda não implementados.
## 2026-12-05 — Raridade e comportamento vegetal

- Definido que plantas raras podem desaparecer de regiões por mudanças ambientais, permanecendo em outras regiões.
- Definido que algumas plantas reagem ao horário, clima, presença do jogador e criaturas próximas.
- Definida a existência de plantas venenosas, carnívoras, parasitas e espécies que atacam ou prendem criaturas.
- Condições, comportamentos e efeitos específicos ainda serão detalhados.
- Sistemas ainda não implementados.
## 2026-12-05 — Interação e domesticação vegetal

- Definido que qualquer planta poderá ser destruída pelo jogador.
- Definidas defesas possíveis conforme a espécie: fugir, fechar-se, atacar ou liberar substâncias defensivas.
- Definido que plantas perigosas, inclusive raras, poderão ser domesticadas e cultivadas mediante requisitos específicos.
- Ferramentas, resistências, defesas e requisitos ainda serão detalhados.
- Sistemas ainda não implementados.
## 2026-12-05 — Domesticação e evolução vegetal

- Definido que a domesticação exige cuidar da planta durante determinado período.
- Definido que algumas plantas domesticadas poderão acompanhar o jogador e ajudar ou protegê-lo.
- Definido que plantas domesticadas poderão evoluir, desenvolver características novas e sofrer mutações.
- Regras específicas por espécie ainda serão planejadas; mecânicas não implementadas.
## 2026-12-05 — Mutações e plantas companheiras

- Definido que mutações serão influenciadas pelo ambiente, clima e solo.
- Definido que plantas companheiras podem morrer por perigos externos, doenças, falta de cuidados ou envelhecimento.
- Definido que plantas companheiras agirão autonomamente, sem comandos diretos do jogador.
- Critérios por espécie e implementação ainda pendentes.
## 2026-12-05 — Funções e comportamento de plantas companheiras

- Definido que cada espécie terá funções próprias, com algumas habilidades compartilhadas.
- Definido que reações ao perigo dependerão da espécie e da personalidade individual.
- Definido limite de uma planta companheira ativa por jogador.
- Detalhes de habilidades, personalidades e troca ainda serão planejados; sistema não implementado.
## 2026-12-05 — Vínculo mágico com plantas companheiras

- Definido vínculo com níveis, desenvolvido por convivência e cuidados.
- Definido que o vínculo pode desbloquear habilidades e comportamentos exclusivos.
- Definida possibilidade de recuperar o vínculo após a morte da companheira por ritual ou fragmento mágico.
- Regras e implementação ainda pendentes.
## 2026-12-05 — Personalidade e emoções das plantas companheiras

- Definido que cada espécie terá tendências próprias, mas cada indivíduo terá personalidade única.
- Definido que experiências, convivência, mutações e eventos mágicos poderão mudar a personalidade.
- Definido que emoções serão expressas por animações, sons e reações ao ambiente e ao jogador.
- Detalhes e implementação ainda pendentes.
## 2026-12-05 — Comunicação e exploração autônoma da companheira

- Definida comunicação por gestos, sons e sinais mágicos.
- Definido que a companheira poderá perceber as emoções do jogador e reagir a elas.
- Definido que poderá encontrar recursos, criaturas, segredos e objetos raros durante a exploração.
- Regras de funcionamento e implementação ainda pendentes.

## 2026-12-05 — Descobertas da planta companheira

- Definidos sinais de descoberta por sons, movimentos e sinais visuais.
- Definido que locais secretos podem ser descobertos sem aviso imediato e registrados no diário mágico.
- Definido que itens raros poderão ser trazidos ou apenas indicados, conforme o item.
- Critérios específicos e implementação ainda pendentes.

## 2026-12-05 — Alcance e riscos da exploração da companheira

- Definido alcance médio de exploração, com retorno esperado.
- Definida possibilidade de encontrar coisas em outras regiões por simulação simplificada.
- Definidos riscos de se perder, ficar presa, ferida ou precisar de resgate.
- Parâmetros e implementação ainda pendentes.

## 2026-12-05 — Resgate e recuperação da companheira

- Definido rastreamento de companheira perdida pelo diário mágico.
- Definido tratamento por recursos medicinais ou magia conforme o ferimento.
- Definida libertação por interação direta quando a companheira estiver presa.
- Regras detalhadas e implementação ainda pendentes.

## 2026-12-05 — Saúde e resistência das plantas companheiras

- Definida recuperação completa, sem sequelas permanentes.
- Definido que a companheira continua se movimentando com limitações enquanto ferida.
- Definida melhoria de resistência por evolução, alimentação especial e mutações.
- Parâmetros e implementação ainda pendentes.

## 2026-12-05 — Alimentação das plantas companheiras

- Definida alimentação tanto por busca autônoma quanto por oferta do jogador.
- Definida uma base alimentar compartilhada entre todas as espécies.
- Definida influência da alimentação na evolução, com melhoria de atributos específicos.
- Catálogo e regras detalhadas ainda pendentes.

## 2026-12-05 — Fome e descoberta de alimentos das companheiras

- Definido que a companheira poderá comer mesmo sem estar com fome.
- Definido que a falta prolongada de alimento poderá causar doença e, depois, morte.
- Definido o diário mágico como meio de descobrir os melhores alimentos e seus efeitos.
- Parâmetros e implementação ainda pendentes.

## 2026-12-05 — Preferências e preparo de alimentos das companheiras

- Definidas preferências alimentares próprias de cada espécie e gostos individuais.
- Definido que a fome será comunicada por animações, sons e aproximação do jogador.
- Definido preparo de alimentos especiais por receitas, ingredientes raros e efeitos especiais.
- Detalhes e implementação ainda pendentes.

## 2026-12-05 — Vínculo entre jogador e plantas companheiras

- Definido que alimentação, brincadeiras, cuidados e exploração conjunta fortalecem o vínculo.
- Definida a possibilidade de recusar alimentos conforme preferências.
- Definida redução gradual do vínculo em caso de negligência.
- Regras detalhadas e implementação ainda pendentes.

## 2026-12-05 — Progressão do vínculo das companheiras

- Definido vínculo contínuo, sem níveis fixos.
- Definidos desbloqueios de habilidades, comportamentos especiais, mutações e evolução conforme o vínculo.
- Definidos uma habilidade exclusiva e uma transformação especial ao atingir o vínculo máximo.
- Fórmula, marcos e conteúdos ainda pendentes.

## 2026-12-05 — Transformação especial das companheiras

- Definida transformação visual variável conforme a espécie.
- Definido que a transformação será permanente e irreversível.
- Definidos poderes e comportamentos exclusivos após a transformação.
- Detalhes e implementação ainda pendentes.



## Planejamento — morte e legado da companheira

- Transformação especial e história poderão ser recuperadas junto com a companheira por ritual.
- O jogador poderá obter outra companheira normalmente após a morte da anterior.
- A companheira poderá deixar sementes ou materiais de sua própria espécie.
- Requisitos e custos do ritual, além dos itens deixados por espécie, permanecem pendentes.


## Planejamento — ritual de recuperação da companheira

- A recuperação será feita em um altar construído pelo jogador.
- O ritual exigirá fragmentos mágicos, recursos naturais e um item único ligado à espécie.
- A companheira retornará com as memórias preservadas, mas poderá apresentar mudanças na personalidade.
- Custos, requisitos e efeitos específicos ainda serão detalhados.


## Planejamento — altar construído pelo jogador

- O altar poderá ser construído em qualquer local com espaço adequado.
- Terá uma única versão, sem melhorias.
- Poderá ser destruído e reconstruído com os materiais necessários.
- Requisitos de construção e regras de destruição/reconstrução permanecem pendentes.

## 2026-12-05 — Proteção e acesso ao altar construído pelo jogador

- Definida proteção por cercas e barreiras físicas construídas pelo jogador.
- Definido que criaturas não poderão atacar nem destruir o altar.
- Definido que apenas o jogador poderá utilizar o altar; NPCs e criaturas não terão acesso aos rituais.
- Tipos de proteção, materiais, custos e implementação permanecem pendentes.

## 2026-12-05 — Requisitos de construção do altar

- Definida a necessidade de uma área maior, preparada pelo jogador.
- Definida construção possível em qualquer tipo de terreno, desde que haja espaço adequado e preparação.
- Definida receita que combina materiais básicos e raros.
- Dimensões, etapas e quantidades de materiais ainda pendentes.

## 2026-12-05 — Preparação da área e tamanho do altar

- Definida preparação em três etapas: limpar, nivelar e instalar uma base de construção.
- Definido que o jogador poderá escolher o tamanho do altar, em vez de usar um tamanho fixo.
- Definidas quatro fontes de materiais raros: exploração, criaturas especiais, missões e locais secretos.
- Dimensões, custos e materiais exatos ainda pendentes.

## 2026-12-05 — Regras adicionais do altar

- Definido que o tamanho escolhido altera somente a aparência, sem efeitos nos rituais.
- Definido que o altar não pode ser movido; para mudar de local, deve ser destruído e reconstruído.
- Definida aparência padrão da base, sem personalização.

## 2026-12-05 — Processo de construção do altar

- Definida construção com animação.
- Definida exigência de ferramentas específicas fabricadas pelo jogador.
- Definida possibilidade de interromper e retomar a construção, com materiais expostos sujeitos a perda.
- Detalhes operacionais permanecem pendentes.

## 2026-12-05 — Ferramentas e proteção da construção do altar

- Definido que ferramentas específicas serão fabricadas em diferentes estações, conforme o tipo.
- Definido que materiais expostos podem ser perdidos por criaturas e pelo clima.
- Definido que construções interrompidas não poderão ser protegidas por coberturas, cercas ou outras estruturas temporárias.


## 2026-12-05 — Durabilidade de ferramentas e expansão da construção

- Definido que ferramentas sofrem desgaste durante o uso e podem quebrar.
- Definido que o jogador poderá construir casas, pontes, cercas e estações de trabalho, além do altar.
- Fórmulas de durabilidade, reparos e regras de construção por estrutura permanecem pendentes.


## 2026-12-05 — Reparo de ferramentas e permanência das construções

- Definido que ferramentas poderão ser reparadas manualmente ou em estações, conforme o tipo.
- Ferramentas quebradas ficam inutilizadas, mas poderão ser reconstruídas usando parte dos materiais de fabricação.
- Definido que construções não sofrem desgaste nem exigem manutenção; só são removidas se o jogador as destruir.
- Receitas e regras individuais ainda pendentes.

## 2026-12-05 — Planejamento do sistema geral de construção

- Definido modo de construção com prévia transparente da estrutura antes da confirmação.
- Definida rotação livre das estruturas durante o posicionamento.
- Definido que as restrições de proximidade variam conforme a estrutura e seus requisitos, sem distância mínima universal.
- Nenhuma funcionalidade de construção foi implementada nesta atualização; decisões registradas como planejamento.

## 2026-12-05 — Controles do modo de construção

- Definido posicionamento da prévia por toque no ponto desejado do mapa.
- Definida rotação por botões de giro gradual.
- Definido feedback visual vermelho e bloqueio da construção quando o local não atender aos requisitos.
- Decisões registradas como planejamento; implementação ainda pendente.

## 2026-12-05 — Confirmação e cancelamento da construção

- Definida rotação em incrementos de 90 graus por toque.
- Definido botão próprio para cancelar o modo de construção.
- Definida confirmação por botão explícito "Construir".
- Decisões registradas como planejamento; implementação ainda pendente.

## 2026-12-05 — Reposicionamento e materiais da construção

- Definido que a prévia poderá ser reposicionada com outro toque no mapa.
- Definida visualização somente pelo contorno da estrutura.
- Definido consumo automático dos materiais necessários a partir da mochila ao confirmar.
- Decisões registradas como planejamento; implementação ainda pendente.

## 2026-12-05 — Feedback e etapas da construção

- Definido que a interface informa quais materiais faltam e suas quantidades.
- Definido que o jogador precisa selecionar novamente a estrutura para iniciar outra construção.
- Definido que a construção acontece por etapas manuais realizadas pelo jogador.
- Detalhes das etapas e consumo de materiais permanecem pendentes; nada foi implementado.

## 2026-12-05 — Execução e interrupção da construção

- Definido botão de ação para executar cada etapa manual.
- Definido que obras podem ser interrompidas e retomadas com o progresso preservado.
- Definido consumo de todos os materiais no início da construção.
- Forma de retomada e destruição de obras incompletas ainda pendente; implementação não iniciada.

## Planejamento — retomada e destruição de construções inacabadas

- Definido que obras interrompidas serão retomadas por um botão de interação exibido quando o jogador estiver próximo.
- Definido que obras inacabadas serão representadas por materiais e ferramentas espalhados no local.
- Definido que o jogador poderá destruir obras inacabadas e recuperar parte dos materiais; a quantidade recuperada ainda será especificada.
- Registro de planejamento. Nenhuma funcionalidade foi implementada nesta atualização.

## Padrões provisórios para obras interrompidas

- Adotada recuperação de materiais proporcional ao progresso da obra, deixando a fórmula para o balanceamento.
- Ferramentas poderão ser recuperadas no local e reparadas se estiverem danificadas.
- A obra será identificada visualmente pelos materiais e ferramentas espalhados; a interação contextual aparece por proximidade.
- São padrões iniciais ajustáveis durante os testes, registrados para evitar perguntas sobre detalhes de baixo impacto.

## Planejamento — catálogo inicial de estruturas

- Aprovado catálogo inicial organizado em estruturas básicas, de exploração, cultivo e avançadas.
- Definida a prioridade de implementar poucas estruturas funcionais primeiro e expandir gradualmente.
- Registro de planejamento; nenhuma estrutura nova foi implementada nesta atualização.

## 2026-12-05 — Receitas iniciais das estruturas básicas

- Definidas receitas-base provisórias para bancada de trabalho, baú, fogueira e casa.
- Definidas as funções principais das quatro estruturas prioritárias.
- Registrada a necessidade de evitar dependência circular: ferramentas básicas para construir a bancada devem existir antes dela.
- Quantidades sujeitas a balanceamento; nenhuma receita ou estrutura foi implementada nesta atualização.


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


## Coleta e ferramentas básicas — protótipo

- Adicionados recursos recolhíveis no chão e fontes de madeira/pedra que exigem ferramentas.
- Adicionadas receitas e fabricação manual de machadinha e picareta improvisadas.
- Adicionada durabilidade de 20 usos por ferramenta, com quebra.
- Adicionados controles de interação, mochila e fabricação para celular e teclado.
- Implementação inicial em memória; peso, salvamento e respawn ficam para etapas posteriores.

## Clareira dos Vagalumes — atualização visual

- Pixel art gerada no ChatGPT: cogumelo aventureiro animado, dois tipos de árvore, rochas, itens recolhíveis e vegetação.
- Caminhada em quatro direções, pose de espera e animação de coleta. Profundidade por posição vertical, trilha, partículas e destaque interativo.
- Câmera proporcional em retrato e paisagem, HUD com botões de toque e suporte à preferência por menos movimento.
- Mantidos mapa, receitas, rendimento e durabilidade. A recompensa agora preserva o aviso de quebra de ferramenta.
- A trilha e a clareira usam texturas de grama, terra e musgo da terceira folha gerada, com transições pré-calculadas.
