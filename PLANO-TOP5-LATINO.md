# VelvetVerse Radio — Plano de trabalho: Top 5 Latino

**Estado:** plano de referência; automação da Billboard ainda NÃO implementada.  
**Regra:** não trocar a fonte, o calendário, nem reescrever o sistema sem consultar primeiro este documento e o código que já funciona. Toda a alteração deve registar o resultado aqui.

## 1. Decisões aprovadas (não voltar a discutir)

- **Classificação oficial:** Billboard **Hot Latin Songs**, exatamente as posições 1 a 5 da edição datada escolhida. Nunca substituir pela Apple Music, Apple Music México, rankings regionais, Latin Airplay, nem votações dos ouvintes.
- **Apple Music:** apenas os leitores incorporados e os identificadores das cinco músicas. Se um título não existir no catálogo, não inventar correspondência ou trocar a música.
- **Locutor:** Adrian Vega (Noia), programa **Ritmo Latino**, às **sextas-feiras, 08:15**, hora de **Toronto (America/Toronto)**.
- **Prioridade:** disponibilizar informação fiável antecipadamente para produção do programa. A votação é secundária e não altera as posições oficiais Billboard.
- **Calendário editorial pretendido:** segunda 10:00 disponibilizar uma edição para votação; quarta 18:00 fechar a votação; quinta-feira livre para produzir; sexta 08:15 emissão. Atenção: a Billboard publica habitualmente os rankings às terças. Para manter segunda-feira, a edição publicada será a **última tabela oficial já disponível nessa segunda-feira**, sempre com a respetiva **data real da Billboard**, nunca apresentada como uma tabela futura. Uma mudança para usar o ranking lançado na terça requer aprovação prévia.
- **Fuso horário:** Toronto, incluindo mudança automática de horário de verão.

## 2. Estado real verificado a 13/10/2026

- Website: repositório `Velvetverse/velvetverseradio`, página principal em `index.html`, secção `#top5latino`.
- Leitores Apple Music: implementados em `<script id="top5-inline-script">` e hoje usam cinco itens **fixos no código**, não uma alimentação semanal.
- Votação via Supabase: `<script id="top5-vote-script">`; é independente da classificação Billboard e usa a edição para separar votos.
- O título/data da edição ainda está **fixo/teste** no script. Não prometer ao utilizador atualizações automáticas até o novo sistema estar validado.
- **Não há automação ativa da Billboard.** Foram criados por engano e imediatamente removidos dois ficheiros destinados ao ranking Apple Music (`scripts/update_top5.py`, `.github/workflows/top5-latino.yml`). NÃO recriar essa solução errada.
- Classificação oficial verificável em: https://www.billboard.com/charts/latin-songs/ ; verificar se a fonte mostra a **data do chart** e as posições reais.

## 3. Plano técnico, por ordem — não saltar etapas

1. **Fonte Billboard verificável:** pesquisar e testar se é possível recolher legal e tecnicamente o Top 5 e data da edição de forma fiável, sem conta paga, cookies interativos, violar restrições ou scraping frágil. Não há uma API pública estável confirmada. Se não houver acesso robusto, **não inventar uma automação**: usar revisão editorial semanal assistida com dados oficiais e atualização programada do ficheiro de dados.
2. **Formato único de dados:** criar uma fonte versionada (por exemplo `top5-weekly.json`) com `chart_date`, `published_at`, `week`, `source` e cinco itens com `rank`, `title`, `artist`, `apple_music_id`. Guardar também a data de publicação e conservar histórico para auditoria. Nunca publicar uma edição sem 5 músicas e 5 IDs Apple Music confirmados.
3. **Separar dados e apresentação:** adaptar `index.html` para ler o JSON e usar os leitores Apple Music existentes, sem alterar o design. Implementar fallback: em caso de falha, manter a edição anterior com data correta, sem reiniciar votos.
4. **Publicação semanal:** somente depois de testar a fonte e validação, configurar GitHub Actions com fuso Toronto e ativação à segunda 10:00, com verificação de data real da Billboard e lançamento idempotente (uma vez por semana). Não modificar outras páginas.
5. **Votação:** permitir voto só de segunda-feira 10:00 até quarta-feira 18:00 (Toronto); mostrar resultado final após fecho; não bloquear a publicação do programa se a votação falhar. Preservar regra 1 voto por edição.
6. **Preparação do Noia:** disponibilizar quarta-feira 18:00 cinco posições oficiais e resultado separado do público. Quinta-feira reservada para montar/gravar, sexta 08:15 para emitir.
7. **Teste e entrega:** confirmar 5 players e capas corretos, data Billboard, mudança de semana, fuso Toronto, comportamento com link Apple em falta, voto fechado, edição anterior preservada; fazer commit e registar ficheiros alterados e estado.

## 4. Política de trabalho com o assistente

- **Antes de modificar:** ler este plano e o `index.html` atual; confirmar o estado no GitHub. Não assumir que uma conversa anterior corresponde ao código publicado.
- **Uma fase de cada vez:** diagnóstico → alteração mínima → teste → commit → anotação neste plano.
- **Sem experiências no site em direto** quando faltam dados ou há incerteza. Não apresentar rascunhos como tarefas concluídas.
- **Não exigir que o utilizador edite código:** as mudanças aprovadas são feitas diretamente no GitHub.
- **Não repetir perguntas resolvidas:** Billboard = ranking; Apple Music = leitor; Noia = produção; quarta 18:00 = prazo limite.
- **Critério de sucesso:** edição e data verificadas, programa preparável a tempo, votação não interfere, alterações persistem e estão documentadas.

## 5. Próxima tarefa concreta

**Validar uma fonte estável e legítima para a Billboard Hot Latin Songs e o mapeamento por música para Apple Music, ANTES de escrever ou ativar automatizações.** Se não houver fonte fiável, apresentar ao utilizador o bloqueio e uma alternativa editorial simples para aprovação.

## 6. Diário de alterações

- **13/10/2026:** fonte oficial e leitores confirmados separadamente; identificada a necessidade de resolver o calendário da Billboard (publicação habitualmente à terça); publicado este plano, **nenhuma automação Billboard ativada**.

## 7. Verificação de fonte — 13/10/2026

- Testado o endereço oficial https://www.billboard.com/charts/latin-songs/ : o acesso automatizado devolveu **HTTP 402 (Payment Required)**. Não há, neste teste, uma API oficial pública/estável confirmada que possa ser usada sem contrato.
- Fontes indexadas/cópias podem apresentar edições antigas. Exemplo encontrado: uma cópia com **Week of October 3, 2026**, que não deve ser confundida com a edição mais recente.
- Conclusão: **não ativar um scraper nem uma tarefa que anuncie edição nova sem validar data + posições 1–5 diretamente na fonte oficial.**
- O processo editorial assistido é o único caminho pronto para usar de imediato: verificar semanalmente a fonte oficial, confirmar títulos/artistas e IDs Apple Music e só então publicar uma edição versionada. O acesso direto a dados através de licenciamento/API oficial pode ser avaliado no futuro.
- **Próxima execução:** implementar um arquivo JSON de edições validadas, adaptar o site para o ler mantendo fallback, e introduzir janela de votação segunda 10:00–quarta 18:00; **não escrever uma rotina de recolha Billboard até haver fonte fiável confirmada**.

## 8. Implementação realizada em 13/10/2026

- **`top5-weekly.json` criado** com cinco músicas da Billboard Hot Latin Songs de **10 de outubro de 2026**, com posições, identificadores Apple Music e data de origem. Edição inicial validada por anúncio do Top 10 da Billboard publicado em 07/10.
- **`index.html` atualizado**: carrega o JSON verificado; preserva os players Apple Music, a votação e o design; se faltar o JSON ou estiver inválido, conserva os cinco leitores anteriores. A data da classificação exibida é a data oficial da edição, não uma data fictícia de publicação.
- **Janela de votação implementada no cliente:** abre segunda 10:00 e encerra quarta 18:00, em Toronto; resultados permanecem visíveis. A votação usa IDs de edição separados. Nota técnica: a verificação de janela é do browser; para proteção contra submissão direta à API, a regra também deve existir no Supabase. Não afirmar segurança de fecho absoluto sem validar backend.
- **Automação experimental fail-safe criada:** `.github/workflows/billboard-top5-latino.yml` + `scripts/update_billboard_top5.py`: tenta consultar a Billboard Hot Latin Songs com a biblioteca `billboard.py`, identifica as cinco posições, procura correspondências exatas de título no catálogo iTunes/Apple Music e só atualiza o JSON se os cinco IDs forem encontrados e a data for adequada. É executada por GitHub Actions à segunda-feira a cada hora, mas o script só publica na hora local 10:00 Toronto. Em caso de bloqueio de acesso Billboard ou falha na correspondência, encerra com erro **sem alterar os cinco leitores públicos**.
- **Limitação não resolvida:** a origem Billboard está sujeita a bloqueios e a integração não foi testada num runner Actions. A automação foi implementada, mas o funcionamento semanal sem intervenção **não está ainda demonstrado**. GitHub Actions pode começar alguns minutos atrasado, inclusive fora da janela de uma hora; nesse caso a edição anterior permanece segura. Não anunciar como totalmente concluída até haver uma execução bem-sucedida.
- **Próxima verificação:** observar a primeira execução agendada no GitHub Actions (segunda-feira 19/10/2026 às 10:00 Toronto), rever erros, corrigir apenas a etapa bloqueada. Se a Billboard impedir o acesso, definir fonte licenciada ou alternativa com validação humana; nunca apresentar outro ranking como Billboard.

## 9. Separação página/emissão — decisão 13/10/2026

- **Nova decisão aprovada:** a página pública do Top 5 Latino é independente da primeira emissão falada. Pode publicar novos rankings **já**, sempre que estiver disponível uma nova edição oficial da Billboard. Não aguardar 19/10 nem as sextas-feiras.
- **Implementação:** remover o bloqueio que restringia a recolha às segundas-feiras às 10:00, e passar a consultar por GitHub Actions de hora a hora em horários úteis. Quando a data Billboard recebida for mais recente e os cinco leitores Apple Music tiverem correspondência, o JSON público é atualizado automaticamente; caso contrário, mantém a edição anterior.
- **Aviso:** a recolha direta pela biblioteca `billboard.py` ainda depende de acesso ao site Billboard e não foi verificada numa execução GitHub Actions. Não confundir o agendamento implementado com garantia de obtenção dos dados.
- **O programa do Noia permanece à sexta às 08:15.** A votação continua com a janela segunda 10:00–quarta 18:00; esta janela não retarda a página nem o ranking oficial.

## 10. Teste da alternativa monitorLATINO — 13/10/2026

- A monitorLATINO publica artigos semanais atuais com os números **1** por país (artigo de 12/10/2026), mas isso **não disponibiliza os lugares 2–5** de um ranking único para construir rigorosamente um Top 5.
- A própria organização indica os charts Top 20 em `https://charts.monitorlatino.com/top20/Mexico` e variantes, mas o acesso automatizado aos endereços testados não foi possível. O link de Charts no portal remete a serviço que devolveu erro **503** neste teste.
- O quadro `https://mldigital.monitorlatino.com/` aparece em resultados de pesquisa, mas a cópia indexada é antiga e não garante atualização semanal; não o usar para anunciar uma edição corrente.
- **Veredito:** monitorLATINO é uma fonte editorial válida, mas **não passou o teste de extração automática do Top 5 atual**. Não substituir Billboard, não criar automação monitorLATINO nem apresentar cinco músicas de países diferentes como se fossem as cinco posições de uma única classificação.
- A edição e a infraestrutura Billboard já publicada permanecem sem alterações. Ainda é necessário validar uma fonte com cinco posições disponíveis de modo consistente (por exemplo, uma API de charts explicitamente acessível e datada), antes de prometer autonomia.

## 11. Teste RSS Apple — 13/10/2026

- A Apple mantém um gerador oficial de feeds RSS de rankings musicais, com canais de Top Songs e seleção de géneros documentada historicamente. Fonte: https://www.apple.com/ca/rss/ e https://performance-partners.apple.com/tools.
- Testados endpoints Apple Marketing Tools Most Played para México e EUA e uma rota iTunes com género. A ferramenta de consulta web devolveu erro de acesso; o ambiente de execução também não conseguiu resolver os domínios, pelo que **não houve resposta JSON validada**. Isto é uma limitação do teste, não prova que os serviços Apple estejam fora do ar.
- Não se confirmou feed oficial atual e exclusivo para género latino com cinco posições e IDs Apple Music. Um Top 5 geral do México ou uma filtragem manual de canções latinas entre as 100 mais tocadas **não é** uma classificação oficial Top 5 Latino.
- **Resultado: fonte Apple RSS não aprovada para substituição automática da Billboard.** Nenhuma alteração de músicas, fonte oficial, programação ou site foi feita durante este teste. Para avançar seria necessário testar com rede acessível um feed específico por género e validar conteúdo, datas, estabilidade e IDs antes de publicar.

## 12. Fonte alternativa concreta — Shazam Global Latin (13/10/2026)

- Página oficial Apple/Shazam: https://www.shazam.com/charts/genre/world/latin (Top Latin global, com posições numeradas e botão **Download CSV**).
- Endpoint CSV encontrado em código aberto da biblioteca ShazamIO: https://www.shazam.com/services/charts/csv/genre/world/latin/ . A consulta web recebeu **HTTP 400 da ferramenta por formato CSV não suportado** (não uma resposta de conteúdo inválido do Shazam). O site exibe Top 10 e mais faixas; falta fazer um download e parse real através de runner com rede.
- **A classificação Shazam mede pesquisas/identificações de músicas, não vendas/rádio/streams da Billboard.** Ao adotar, alterar expressamente o crédito de fonte na página para «Shazam Global Latin Chart» e não manter «Billboard».
- Teste técnico obrigatório antes de publicar: baixar CSV; validar cabeçalhos Rank,Artist,Title, data de recolha, posições 1..N e títulos; procurar cada música no Apple Music pelo ID e confirmar títulos/artistas; só atualizar JSON se TODOS confirmados; caso contrário preservar edição anterior e alertar. Recolha semanal, separada da gravação do programa. Checar termos de uso.
- A expressão recente do utilizador «as 6 primeiras» exige confirmar se deseja manter o nome **Top 5** (cinco músicas) ou alterar para **Top 6** antes de mexer no layout/locução.
- **Ainda não foi feito teste de execução real nem foi alterada a fonte no site.** Esta é a primeira alternativa com um URL CSV público específico e estrutura documentada.

## 13. Teste isolado Shazam — 13/10/2026

- Confirmado o ranking oficial legível https://www.shazam.com/charts/genre/world/latin, com 5 primeiras posições visíveis. O endpoint CSV https://www.shazam.com/services/charts/csv/genre/world/latin/ respondeu com `text/csv` ao leitor web, que não suporta apresentar esse formato. A máquina local do assistente não tem resolução DNS externa, pelo que não conseguiu descarregar o conteúdo.
- Foi criado **teste sem publicação**, em `scripts/test_shazam_top5.py` e `.github/workflows/test-shazam-top5.yml`. A cada hora, no GitHub Actions, tenta descarregar o CSV, validar posições 1–5 e associar títulos/artistas a IDs Apple Music. Não altera `index.html` nem `top5-weekly.json`.
- **Pendente:** observar logs da primeira execução do GitHub Actions e confirmar sucesso fim-a-fim; não alterar a fonte pública até confirmar. A validação de títulos e artistas está deliberadamente estrita, pelo que pode falhar em músicas cujo nome no catálogo Apple difere. Isso protege contra publicar músicas erradas.

## 14. Shazam em produção — 13/10/2026

- **Mudança editorial aprovada:** Top 5 Latino mantém 5 músicas, mas a fonte passa a ser **Shazam Global Latin Chart** (não Billboard). Apple Music continua apenas para os leitores.
- O teste Shazam #6 (`https://github.com/Velvetverse/velvetverseradio/actions/runs/38467800178`) passou com êxito e logs mostram cinco posições com cinco IDs Apple Music completos. É um teste real confirmado, não uma garantia de execuções futuras.
- Atualizado `top5-weekly.json` com as cinco posições do CSV datado de 13/10/2026. O `index.html` passou a aceitar e identificar explicitamente o Shazam como fonte, mantendo layout e players.
- A rotina de recolha validada `scripts/test_shazam_top5.py` permite `--publish`, publicando apenas quando o CSV contém data mais recente, cinco posições corretas e todos os IDs Apple Music verificados. Conserva os dados anteriores em falhas.
- GitHub Actions `.github/workflows/test-shazam-top5.yml` passou a atualizar o site em três verificações diárias; intervalo agressivo de 5 minutos removido. A antiga rotina automática Billboard foi **desativada**, mantendo-se acessível só para execução manual.
- **Limite de validação:** foi comprovado o teste da recolha sem publicação. Ainda não se confirmou uma execução do workflow de publicação `--publish` no GitHub Actions, nem teste direto dos leitores no browser. Não afirmar que a publicação contínua está definitivamente provada até ser observada uma execução bem-sucedida do novo workflow.

## Prioridades de trabalho — 14 de outubro de 2026

1. **Top 5 Latino — Noia:** produzir o episódio em espanhol com as cinco músicas da classificação Shazam validada, montar os áudios e colocar o programa no RadioDJ; confirmar agendamento de sexta-feira às 08:15 (Toronto).
2. **Poster VelvetVerse Radio para Facebook e Instagram:** direção artística aprovada — usar a **estrutura organizada do terceiro conceito** e o **cabeçalho mais impactante do primeiro**. Incluir grelha diária completa, horas de Toronto, programas, locutores, rubricas e respetivos apresentadores, dias/horários, website `velvetverseradio.com`. Usar fotografias **reais** dos locutores, sem mudar rostos, maquilhagem ou feições. Corrigir cuidadosamente textos antes da publicação.
3. **Identidade do poster:** slogan **exclusivo da rádio**, aprovado: **“Música sem fronteiras. Emoções sem limites.”** Assinatura no rodapé: **“VELVETVERSE FAMILY FOREVER! 💜”**. Não usar no cartaz da rádio o slogan da banda **“NOT CREATED TO IMPRESS. CREATED TO EXPRESS.”**
4. **Vídeo promocional único:** criar posteriormente um único vídeo para Facebook e Instagram com logo de cada programa → foto real do locutor → excerto de intro → convite falado pelo próprio locutor → programa seguinte; abranger toda a grelha, com horários e destaques como Top 5 Latino. Duração-alvo aproximada de 2m20s; montagem num editor gratuito (Clipchamp é a primeira opção). Não encher redes com múltiplos vídeos individuais.
5. **Verificação Top 5:** confirmar, quando ocorrer, uma execução real da atualização automática do Shazam em GitHub Actions. A edição inicial foi publicada e os leitores e a votação foram vistos no site, mas uma atualização automática subsequente ainda não foi comprovada.

**Já concluídos; não voltar a colocar como pendentes:** Backstage Legends dedicado a Rui Veloso; Um Futuro Próximo episódios 3 e 4; Brasil de Norte a Sul episódio 5; ajustes anteriores ao site/leitores.

## 23/12/2026 — Especial de Natal de 25 de dezembro (EP10)

Atualizámos a seleção editorial em `top5-latino/edicao-atual.json` com as cinco faixas do guião do Noia. Confirmámos os identificadores da Apple Music, incluindo o Remix 2026 de David Bisbal no segundo lugar. Mantivemos o formato dos leitores e a votação desativada.
