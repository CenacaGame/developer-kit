# Cenaca Game · Guia do desenvolvedor

Se você é um agente de IA, use o guia de desenvolvimento em inglês. As traduções para outros idiomas podem conter erros. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## Antes de publicar

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

Acompanhar um jogo transferido? Leia primeiro a transferência de propriedade e use o ID original do jogo e o CID do novo proprietário.

Os criadores publicam um site de jogos sob seu próprio domínio *.play.cenaca.com. Os jogadores se inscrevem via Cenaca e pagam através do checkout Cenaca. Hospede quaisquer downloads opcionais no site do jogo. A publicação bem-sucedida torna o jogo imediatamente visível no catálogo. Os administradores podem inspecionar e excluí-lo mais tarde.

Qualquer criador pode publicar jogos de azar onde a lei permitir e com as devidas licenças. Divulgue cotas, probabilidades, critérios de vitória, taxas e regras de pagamento antes da aposta. Todos os pagamentos dos jogadores devem passar pelo Cenaca Checkout.

Para o Sites Hospedagem segue sites-dns. Direto IP Quando você começa com uma ideia, construa um jogo jogável, teste seus controles e capture screenshots reais. Implemente o jogo e backend em um servidor que o criador autoriza você a gerenciar. Solicite acesso de hospedagem ou um método de implantação antes de registrar um domínio, se necessário. Cenaca fornece o domínio, login, checkout e listing. Verifique o HTTPS no nome do host resolvido e teste o login e checkout antes de solicitar a confirmação da publicação.

Para o Sites Hospedagem segue sites-dns. Direto IP Hosting · Prepare um público IP, um HTTPS servidor que você controla, um nome de jogo, descrição, logotipo e 1–5 Imagens de publicidade. Escolha um prefixo exclusivo de 5 a 63 letras subsequentes a–z. Quatro letras idênticas ou sucessivas de ascendência ou descida em qualquer lugar são reservadas. Não há limite diário para o número de prefixos que cada CID pode registrar. O registro sobrevive ao fechar o navegador.

Para o Sites Hospedagem segue sites-dns. Hospedagem IP direta · Publicação manual: em Conta → Domínios e DNS, registe ou reuse um domínio, depois defina seu IP público. Aguarde o estado resolvido. Configure o HTTPS para esse nome de host exato. Em Publicar jogo, selecione o domínio resolvido, complete a listagem e clique em Publicar agora. Abra Meus Jogos para editá-lo ou transferir.

Os códigos de idioma estão em /developer/manifest.json. Para o MCP, use os parâmetros language e section de get_integration_guide. Preserve os nomes dos campos da API e os exemplos de código.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

A transferência do jogo também transfere o domínio e as configurações de DNS para o CID de destino. Em Domínios e DNS, selecione Excluir domínio. Confira o nome completo e os jogos afetados. Excluir um domínio retira os jogos vinculados do catálogo e exclui os respectivos rascunhos. A permissão de publicação não autoriza o agente a excluir domínios. Cada domínio de jogo só pode ser registrado uma vez. Após a exclusão, ninguém poderá registrá-lo novamente.

## Conteúdo do jogo e requisitos de idade

Qualquer criador pode publicar jogos de azar, sem precisar de privilégios. A Cenaca e os criadores só podem oferecer ou divulgar esses jogos onde a lei permitir e desde que tenham as licenças necessárias. Ambos devem cumprir as leis dos locais onde operam e onde os jogadores se encontram.

Antes de aceitar apostas, divulgue as regras completas, as modalidades e os limites mínimo e máximo de aposta, as cotas, as probabilidades de cada resultado e de ganhar e como calculá-las, os critérios de vitória, derrota e empate, o cálculo e a distribuição dos prêmios, o retorno teórico ao jogador (RTP), quando aplicável, todas as taxas e as condições de liquidação e saque. Explique como tratar interrupções, erros, cancelamentos e disputas. Mantenha as regras acessíveis durante todo o jogo.

Se as probabilidades variarem conforme as ações dos jogadores, os dados em tempo real ou outros fatores, explique essas influências e o método de cálculo. Identifique claramente as estimativas e nunca as apresente como probabilidades exatas.

Os jogos devem seguir as regras divulgadas. É proibido informar cotas, probabilidades ou RTP falsos, manipular resultados ou números aleatórios ou alterar em segredo as chances de ganhar com base na identidade, no saldo, no histórico de ganhos e perdas ou nos depósitos do jogador. Não altere as cotas, as condições de vitória ou as regras de liquidação de apostas já aceitas. São proibidos jogadores, prêmios ou transações fictícios, condições de pagamento ocultas e promessas de lucro certo, capital garantido ou retorno sem risco.

Avise que o jogador pode perder todo o valor apostado. Impeça o acesso de quem tiver menos de 25 anos ou não atingir a idade mínima local, se for maior. Não incentive empréstimos para apostar, novas apostas para recuperar perdas nem gastos excessivos.

Para cada aposta, registre a versão das regras em vigor, as cotas, as probabilidades divulgadas, o valor confirmado pelo jogador, a fonte do resultado e o cálculo do pagamento. Analise desconexões, empates, cancelamentos e disputas pelas regras divulgadas antes da aposta. Nunca cobre taxas retroativas.

Reserve recursos para cobrir todos os prêmios antes de aceitar apostas ou inscrições. Após verificar os resultados, você pode creditar os prêmios no saldo do jogo conforme as regras publicadas. Não é necessário fazer uma transferência automática ao fim da partida. O período de observação de 72 horas dos pedidos comuns não altera o prazo dos saques.

Os pagamentos em dinheiro real dos jogadores devem passar pelo Cenaca Checkout oficial. O operador do jogo (criador) não pode cobrar em particular, pedir transferências diretas para carteiras, usar meios de cobrança de terceiros ou contornar o checkout oficial de qualquer outra forma.

Nos jogos que permitem saques, se quiser sacar, você deve fazer a solicitação em até 24 horas após a confirmação de cada recarga no jogo. Solicitações fora do prazo ainda são aceitas, mas a Cenaca não pode garantir uma análise rápida de eventuais disputas decorrentes do atraso. Os jogadores podem recarregar o saldo do jogo pelo Cenaca Checkout oficial. Se o jogo permitir saques, o criador deve iniciar o pagamento assim que o jogador solicitar o saque. O valor integral deve chegar ao saldo Cenaca do CID do jogador em até 24 horas após a solicitação original. Aprovar ou transmitir a transação não basta. A liquidação da plataforma não estende esse prazo. Cada recarga tem um prazo próprio. Novas recargas não reiniciam esse prazo. Uma solicitação tardia não isenta o criador da obrigação de pagar nem prorroga o prazo padrão de 72 horas para contestar o pedido, contado a partir da confirmação do pagamento. Se o prazo tiver expirado, entre em contato com o suporte e informe o ID do pedido.

Os criadores não podem atrasar pagamentos por falta de fundos ou por aguardarem a liquidação. Nunca exija recarga adicional, caução ou taxa de desbloqueio para liberar um saque.

Em caso de infração confirmada, conforme a gravidade e a lei aplicável, a Cenaca poderá limitar a divulgação, suspender recebimentos ou liquidações, descontar receitas dos pedidos afetados e indenizar os jogadores prejudicados conforme os termos, retirar o jogo do catálogo, recuperar o domínio da plataforma e remover os registros DNS, ou restringir ou revogar o direito de publicação. A Cenaca colaborará com as investigações das autoridades nos termos da lei.

Para os demais jogos, os criadores com privilégios não precisam apresentar à Cenaca comprovantes de autorização regional antes da publicação. As regras para jogos de azar são as mesmas para todos os criadores. Nenhum privilégio ou aprovação da plataforma substitui uma licença exigida por lei.

Marcando jogos para adultos “Somente adultos” na lista. Antes de exibir conteúdo para adultos no site do próprio jogo do criador, diga claramente que o jogo contém conteúdo para adultos e exige que os jogadores insiram sua idade. Bloqueie o acesso para uma idade ausente ou inválida, uma idade inferior a 25 anos ou uma idade abaixo de um mínimo local mais alto. Jogos que faltam no aviso ou idade de entrada serão eliminados. A exploração sexual de menores, imagens íntimas não consensuais e outros conteúdos ilegais são proibidos.

Antes de enviar um jogo ou uma atualização, manualmente ou por IA, verifique as licenças, as restrições regionais e de idade e o Cenaca Checkout. Nos jogos de azar, confira se as informações exibidas antes da aposta, incluindo cotas, probabilidades e critérios de vitória, correspondem ao funcionamento real do jogo. Interrompa o envio se houver omissões ou divergências. Em jogos para adultos, teste idade em branco, inválida, de 24 anos e permitida. Mantenha o conteúdo adulto oculto até a aprovação do acesso.

Se o saldo positivo após a penalidade for menor que a taxa de rede, o valor será doado integralmente ao endereço dessa taxa. O serviço e o criador recebem zero. Se for igual, a liquidação é normal.

## Publicar com um agente AI

Qualquer criador pode publicar jogos de azar onde a lei permitir e com as devidas licenças. Divulgue cotas, probabilidades, critérios de vitória, taxas e regras de pagamento antes da aposta. Todos os pagamentos dos jogadores devem passar pelo Cenaca Checkout.

Para os demais jogos, os criadores com privilégios não precisam apresentar à Cenaca comprovantes de autorização regional antes da publicação. As regras para jogos de azar são as mesmas para todos os criadores. Nenhum privilégio ou aprovação da plataforma substitui uma licença exigida por lei.

Antes de enviar um jogo ou uma atualização, manualmente ou por IA, verifique as licenças, as restrições regionais e de idade e o Cenaca Checkout. Nos jogos de azar, confira se as informações exibidas antes da aposta, incluindo cotas, probabilidades e critérios de vitória, correspondem ao funcionamento real do jogo. Interrompa o envio se houver omissões ou divergências. Em jogos para adultos, teste idade em branco, inválida, de 24 anos e permitida. Mantenha o conteúdo adulto oculto até a aprovação do acesso.

Para o Sites Hospedagem segue sites-dns. Direct IP Hosting · Conecte-se ao endpoint MCP abaixo. Inicializar, enviar a notificação inicializada, em seguida, solicitar ferramentas/list. Usar ferramentas/call com o nome exato da ferramenta e argumentos. Comece sem credenciais. Chamou begin_creator_authorization com game_nameO prefixo, domain_mode e server_ip. Usar existente para um domínio que já é de propriedade. As edições incluem o game_id original.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

Abra o exato verification_url, incluindo a sua consulta, no usuário habitual Cenaca Perfil do navegador. Se você se desligar, faça login lá; uma sessão existente continua imediatamente. Em Agente de conexão detalhes ler browser_receipt Privadamente, depois ligue finish_creator_authorization Com ele e o jogo device_code. O CLI local recebe o recibo automaticamente quando aberto no mesmo computador. leitura owner_cid da resposta . Abre a página inicial ou vota com device_code Apenas ele deixa a tarefa pendente. A tarefa expira em 10 minutos; o token do portador de um jogo dura uma hora. Nunca compartilhe nenhum segredo em bate-papo ou logs.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

Para o Sites Hospedagem segue sites-dns. Hospedagem IP direta · Chame prepare_domain_registration. Se already_registeredReaproveite o domínio. Caso contrário, envia a íntegra owner_cid e nome de host para o usuário e peça 'Registre este domínio sob este CID?’ Espere por um sim explícito, em seguida, ligue register_game_domain com confirmed_cid E essa confirmation_id. Chamou bind_game_domain. O estado da pesquisa a cada cinco segundos; apenas o estado = pronto pode ser selecionado. Pare depois de dez minutos e retome no mesmo domínio. Bind usa apenas o IP autorizado. Para alterar um alvo configurado, o proprietário usa Domains & DNS. Selecione o domínio antes de publicar. leitura category_options Os meios de comunicação existentes de get_publishing_contextManter a chave do servidor de jogos existente. Emite uma chave somente quando configurar um backend pela primeira vez.

Envie uma capa e de 1 a 5 imagens promocionais na ordem de exibição. Você também pode enviar um vídeo MP4 de até 64 MiB. A página mostra primeiro o vídeo, se disponível, ou a primeira imagem.

Use 16:10 para o cartão e a capa principal (por exemplo, 1920 × 1200 / 2560 × 1600 px) e 16:9 para imagens e vídeos promocionais (1080P (1920 × 1080) / 2K (2560 × 1440) px). O recorte é centralizado na exibição. Conteúdo mais estreito perde as bordas superior e inferior; conteúdo mais largo perde as laterais.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

Mantenha o título do jogo, o logotipo e os textos importantes inteiramente na metade superior da capa após o recorte. Em uma capa de 2560 × 1600 px, a borda inferior desses elementos deve ficar acima da linha de 800 px a partir do topo. A metade inferior tem um gradiente escuro sobre o qual aparecem o nome, o resumo e o preço do jogo.

Envie original_price e price como strings decimais em USD, com até seis casas e máximo de 1.000.000 cada. O preço original deve ser igual ou superior ao atual. Use price igual a 0 para acesso gratuito, inclusive em promoções com preço original positivo. Se positivo, o preço atual mínimo é 0,01. Verifique o direito de quem retorna na plataforma ou em /developer/v1/access/verify. Um acesso obtido gratuitamente dispensa pedido pago.

Só você pode ver seu histórico de compras. A confirmação da compra ou o primeiro início bem-sucedido de um jogo publicado enquanto o preço atual é zero concede acesso contínuo ao seu CID. O direito permanece após mudanças de preço ou de proprietário. Visitar a página, favoritar ou comprar itens no jogo não libera o jogo. Um jogo suspenso ou retirado pode continuar no histórico, indisponível para jogar.

O Staging tem até 50 MiB por criador. No momento de atingir a capacidade, os arquivos temporários carregados pela última vez há pelo menos 24 horas podem ser recuperados. Re-upload o original se um upload ID expirou. As imagens publicadas permanecem disponíveis. Carregar um logotipo (512 KiB máximo) e 1-5 imagens (1 MiB cada), PNG, JPEG ou WebP. Use upload_game_media uma vez por arquivo com kind=logo ou promoção e base64 bruto nos dados. Passar os IDs devolvidos como logo_upload e promotional_images:[{upload_id:...}. Para imagens promocionais existentes use {id:...}. Use 1-3 valores de categoria diferentes exatamente como retornado. Nome: até 80 caracteres; descrição: até 4000. Defina integration_confirmed=true somente após o teste e, em seguida, chame prepare_game_publication.

Antes EACH Publicação ou atualização, chamada prepare_game_publication Com a lista final completa. Enviar o real completo owner_cid, game_name e game_url no bate-papo e pergunte: ‘Publique este jogo abaixo deste CID“Esperar um novo sim explícito. O silêncio, uma confirmação de domínio anterior ou um lançamento anterior é insuficiente. Em seguida, chame publish_game com campos idênticos mais confirmed_cid e confirmation_id. Se ele diminuir, pare. Se os detalhes, a conta ou a sessão mudarem ou a confirmação de dez minutos expirar, prepare-se e peça novamente. Verifique publicado, game_id e revisão após a publicação.

```
POST /developer/mcp
Authorization: Bearer CREATOR_ACCESS_TOKEN
Content-Type: application/json

{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"prepare_domain_registration","arguments":{}}}
{"jsonrpc":"2.0","id":25,"method":"tools/call","params":{"name":"register_game_domain","arguments":{"confirmed_cid":"<confirmed full owner_cid>","confirmation_id":"<this action confirmation_id>"}}}
{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"bind_game_domain","arguments":{}}}
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"get_game_domain_status","arguments":{}}}
{"jsonrpc":"2.0","id":8,"method":"tools/call","params":{"name":"select_game_domain","arguments":{}}}

{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"upload_game_media","arguments":{"kind":"logo","data":"<base64>"}}}
{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"upload_game_media","arguments":{"kind":"promotion","data":"<base64>"}}}
{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"prepare_game_publication","arguments":{"game_name":"Tower Garden","description":"Build towers to defend the garden.","prefix":"towergarden","categories":["塔防"],"logo_upload":"<logo upload_id>","promotional_images":[{"upload_id":"<promotion upload_id>"}],"original_price":"6.00","price":"0","integration_confirmed":true}}}
{"jsonrpc":"2.0","id":31,"method":"tools/call","params":{"name":"publish_game","arguments":{"game_name":"Tower Garden","description":"Build towers to defend the garden.","prefix":"towergarden","categories":["塔防"],"logo_upload":"<logo upload_id>","promotional_images":[{"upload_id":"<promotion upload_id>"}],"original_price":"6.00","price":"0","integration_confirmed":true,"confirmed_cid":"<confirmed full owner_cid>","confirmation_id":"<this action confirmation_id>"}}}
{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"get_integration_status","arguments":{}}}
```

CLI alternativa (Node 20+): baixe publisher.mjs e publish-example.mjs juntos. Coloque o JSON abaixo ao lado de suas imagens, substitua a IP e os arquivos da amostra e execute os comandos na ordem. Defina CENACA_PUBLISH_STATE_DIR para um diretório privado por jogo fora do repositório e webroot. O passo-chave escreve game-server.env lá. Instale-o no backend confiável, teste login e checkout, em seguida, altere integration_confirmed para verdadeiro antes de enviar.

```
{
  "game_name": "Tower Garden",
  "description": "Build towers and defend the garden through twelve waves.",
  "prefix": "towergarden",
  "domain_mode": "new",
  "server_ip": "YOUR_PUBLIC_IP",
  "categories": [
    "塔防"
  ],
  "logo_file": "logo.png",
  "cover_file": "main-cover.webp",
  "promotional_files": [
    "garden.webp"
  ],
  "original_price": "6.00",
  "price": "0",
  "integration_confirmed": false
}
```

O CLI abre o navegador padrão no computador que o executa. Inscreva-se lá somente se necessário. Para um agente remoto, use o método de recepção do navegador/MCP acima no perfil do navegador do usuário. Para domínio e submeter, execute uma vez sem um CID para obter a pergunta; envie-o no chat e espere. Somente após a confirmação, reiniciar com o CID completo confirmado como último argumento. Se uma resposta for perdida, verifique o status do domínio ou get_integration_status antes de decidir se deve reiniciar.

```
# POSIX
export CENACA_PUBLISH_STATE_DIR="$HOME/.private/towergarden"
# PowerShell
$env:CENACA_PUBLISH_STATE_DIR = Join-Path $env:LOCALAPPDATA "CenacaPrivate/towergarden"

node publish-example.mjs check listing.json
node publish-example.mjs authorize listing.json
node publish-example.mjs domain listing.json
# After the user confirms registering this new domain in chat:
node publish-example.mjs domain listing.json FULL_CONFIRMED_CID
node publish-example.mjs key listing.json

node publish-example.mjs submit listing.json
# After the user separately confirms this publication in chat:
node publish-example.mjs submit listing.json FULL_CONFIRMED_CID
node publish-example.mjs status listing.json
```

## Conecte um jogo hospedado em Sites

Publicar o jogo em Sites. Registe ou selecione o seu próprio domínio Cenaca. Nas configurações de domínio personalizado do Site publicado, adicione o nome de host completo do jogo sem https:// ou um caminho. Mantenha os registros DNS emitidos para esse nome de host.

Em Domínios e DNS, selecione Configurar DNS → Conectar a Sites. Correspondem as linhas ao diálogo Sites: CNAME, TXT, TXT. Em cada linha, copie o nome do host na caixa esquerda e o valor na caixa direita. Se Sites mostrar apenas duas linhas, deixe o último par em branco. Salvar, em seguida, volte para Sites e confirme que você adicionou os registros. Apenas a etapa de autorização do agente precisa da URL original publicada do Site.

Para um agente, inicie uma sessão de criador com os campos abaixo. Confirme o CID completo antes do registro. Adicione o nome do host registado a este projeto usando o conector ou configurações do Criador de Sites. Passar seu validation_records inalterado para bind_game_domain. Para substituir um alvo existente, use prepare_sites_binding com esses registros, mostre o CID, os alvos antigos e novos ao proprietário e, em seguida, envie os mesmos registros e confirmação após a aprovação. Reaplique uma ligação idêntica em retry.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

Pesquisa a cada 5 segundos. Uma vez que dns_ready é verdadeiro, confirme os registros DNS em Sites ou atualize o status do domínio personalizado lá. Aguarde HTTPS e state=ready, abra o jogo usando o URL personalizado e selecione-o para publicação. Se estiver pendente, verifique os nomes exatos de TXT, valores e o status do certificado do provedor; retome com o mesmo domínio. Mantenha as credenciais e a verificação de pedidos em um backend confiável. A vinculação de domínio por si só não publica uma listagem. Confirme o CID separadamente antes da publicação. Ao liberar, remova o nome de host também do seu Site.

## Assumir um jogo existente após a transferência de propriedade

1. Conheça o jogo original. Na conta do novo proprietário → Meus jogos, abra Edit e copie o UUID após #games/ da URL. Registre a URL exata do jogo, o prefixo, a porta e o status atual da listagem. O mesmo ID de jogo, domínio, alvo DNS e compras de jogadores carregam. Uma listagem ao vivo permanece ao vivo; uma listagem de projeto ou suspensa mantém seu status. A transferência revoga a chave de jogo do antigo proprietário, AI Grants e sessões de login do jogo. As contas de hospedagem, o código-fonte, o acesso ao servidor e a base de dados de pedidos do jogo devem ser entregues separadamente.

2. Inicie uma nova autorização de criador para esse UUID. Para um domínio gerenciado use domain_mode="existing" e seu prefixo atual. Omite server_ip para um domínio já configurado. Porta de fornecimento apenas para uma porta HTTPS não padrão. Para uma lista de legado suportada em um host externo, forneça seu game_id e game_url exato armazenado sem um prefixo gerenciado. Substitua todos os valores de amostra abaixo. Abra o exato verification_url no perfil do navegador do novo proprietário e verifique o CID Mostra aqui .

```
{
  "name": "begin_creator_authorization",
  "arguments": {
    "game_id": "<original-game-uuid>",
    "game_name": "<existing title>",
    "game_type": "online",
    "prefix": "towergarden",
    "domain_mode": "existing",
    "game_url": "https://towergarden.play.cenaca.com/"
  }
}
```

3. Na mesma tarefa de navegador registrado, obtenha browser_receipt dos detalhes da conexão do Agente. Passe-o em privado com o matching device_code Dois finish_creator_authorization. Um resultado pendente significa esperar o intervalo de retorno (normalmente 5 segundos); a tarefa expira após 10 minutos. Na aprovação, use access_token como o portador para get_publishing_context. Comparação owner_cid, game_id, game_url e, para um domínio gerenciado, domain.game e domain.state (pronto). Mostre o CID completo e o jogo ao usuário e confirme o destinatário pretendido antes de alterar as credenciais. Se algo diferir, pare e reabre uma nova tarefa com a conta correta. Reautorizar após o token expirar (uma hora) ou sair do navegador.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. No backend confiável, inspecione server_key_configured. Se falso, chame issue_game_server_key com rotate=false uma vez. O retorno dos vendedores server_key Em particular, como CENACA_GAME_KEY Ao lado do original CENACA_GAME_ID, atualize cada instância de backend do jogo e recarregue o serviço. Mantenha o banco de dados existente de ordens e cumprimento. A chave é devolvida somente na emissão. Se já configurado, reutilize a chave instalada do novo proprietário. Se ele estiver faltando, perdido ou a resposta de emissão está terminada, leia o contexto e peça ao proprietário antes de rotar = verdadeiro; a rotação invalida sessões de jogo ativas. Mantenha as chaves, tokens e recibos fora do chat, edições de cliente, Git e logs. Se o proprietário não tiver acesso ao host do jogo, informe que a instalação de backend está pendente.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

Opção CLI no computador do novo proprietário: use os argumentos do exemplo de início como handover.json. Use um novo CENACA_PUBLISH_STATE_DIR privado fora do projeto e da raiz da web. Com publisher.mjs e publish-example.mjs juntos, execute a autorização e, em seguida, o status. Depois de confirmar o CID, execute a chave somente quando server_key_configured for false. Instale o game-server.env privado resultante no backend autorizado; continue com o passo 5.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. Verifique a URL do jogo público. Use um novo login do jogador, troque o novo código pela nova chave via /developer/v1/access/exchangeEm seguida, ligue /developer/v1/access/verify. Verifique a ID do jogo, CID do jogador e bandeira permitida. Para jogos pagos, verifique se um comprador existente retém o acesso e uma conta não paga permanece bloqueada. Onde o checkout é usado, siga a seção de pagamentos com pedidos de teste somente; verifique a pesquisa de pedidos e entrega idempotent sem conceder itens reais ou enviar fundos. Finalmente, leia get_integration_status e confirme o estado de listagem esperado. Relate o ID do jogo, CID, URL, cheques passados e qualquer coisa não verificada. server_key_configured=true só prova que a plataforma emitiu uma chave.

Se a autorização devolver 401/403, verifique o CID assinado, o recibo da tarefa e a expiração do token. Para 404/409, verifique o UUID original, prefixo, URL, port e proprietário de domínio em Meus jogos e Domínios e DNS. Se o HTTPS falhar, verifique o alvo DNS existente, certificado e serviço de jogo antes de alterar qualquer coisa. Uma transferência por si só não requer registro de domínio, vinculação, upload de imagem ou publish_game. Mantenha o status de projeto ou suspensão e use o canal de suporte para uma suspensão. Se o novo proprietário pedir separadamente para alterar e publicar a lista, siga a seção de publicação e obtenha uma nova confirmação para essa ação.

## Jogador login e acesso

Use gateway.mjs com gateway-nginx.conf, ou implemente os mesmos cheques em seu backend. Configuração GAME_URL Para o registro exato HTTPS URL, CENACA_GAME_ID e CENACA_GAME_KEY em seu servidor. Ligue o gateway e o backend do jogo ao loopback. Proteja páginas de jogos, APIs, ativos e downloads opcionais na origem. O proxy HTTPS público deve substituir os cabeçalhos de identidade de entrada. Mantenha os cookies somente para hospedeiros, HttpOnly e Secure.

Para cada login, gerar um novo estado vinculado ao navegador e S256 PKCE verifier/challenge. Envie o navegador para /authorize. Em /cenaca/callback comparar estado e trocar o código de uso único e verificador no servidor. Verifique o token de acesso para o jogo solicitado e o CID atual em solicitações protegidas. Permita jogar somente quando permitido = verdadeiro. Uma sessão não reconhecida ou expirada requer login; um jogo bloqueado exige que o jogador a desbloqueie no Cenaca. Nunca confie em um endereço, CID ou bandeira de sucesso fornecido pelo navegador.

```
POST /developer/v1/access/exchange   {"code":"…","verifier":"…"}
POST /developer/v1/access/verify     {"access_token":"…"}
Authorization: Bearer GAME_SERVER_KEY
```

```
GAME_URL=https://towergarden.play.cenaca.com/
CENACA_GAME_ID=<game_id>
CENACA_GAME_KEY=<server_key>
CENACA_ORDERS_DB=/var/lib/towergarden/orders.sqlite

/__cenaca/start → /authorize → /__cenaca/callback
POST /developer/v1/access/verify → allowed + player.cid + game
```

## Checkout, recibos e cumprimento

Os pagamentos em dinheiro real dos jogadores devem passar pelo Cenaca Checkout oficial. O operador do jogo (criador) não pode cobrar em particular, pedir transferências diretas para carteiras, usar meios de cobrança de terceiros ou contornar o checkout oficial de qualquer outra forma.

A assinatura de login só verifica sua identidade. A cada compra, confira o jogo, o item e o valor no checkout oficial da Cenaca e confirme com sua senha de segurança. O pagamento sai do saldo disponível do CID atual.

Nos jogos que permitem saques, se quiser sacar, você deve fazer a solicitação em até 24 horas após a confirmação de cada recarga no jogo. Solicitações fora do prazo ainda são aceitas, mas a Cenaca não pode garantir uma análise rápida de eventuais disputas decorrentes do atraso. Os jogadores podem recarregar o saldo do jogo pelo Cenaca Checkout oficial. Se o jogo permitir saques, o criador deve iniciar o pagamento assim que o jogador solicitar o saque. O valor integral deve chegar ao saldo Cenaca do CID do jogador em até 24 horas após a solicitação original. Aprovar ou transmitir a transação não basta. A liquidação da plataforma não estende esse prazo. Cada recarga tem um prazo próprio. Novas recargas não reiniciam esse prazo. Uma solicitação tardia não isenta o criador da obrigação de pagar nem prorroga o prazo padrão de 72 horas para contestar o pedido, contado a partir da confirmação do pagamento. Se o prazo tiver expirado, entre em contato com o suporte e informe o ID do pedido.

Os criadores não podem atrasar pagamentos por falta de fundos ou por aguardarem a liquidação. Nunca exija recarga adicional, caução ou taxa de desbloqueio para liberar um saque.

Confirme o CID do destinatário e use o endereço fixo de depósito atual na rede escolhida. Confira o valor líquido após as taxas da Relay. Um envio errado não quita a dívida. O criador assume perdas e custos de recuperação.

Consulte o CID novamente antes de pagar. Em cada rede, tokens indica os tokens aceitos e settlementToken o token creditado após taxas. Endereços antigos mantêm a moeda original. Confira novamente se o endereço ou a moeda mudar. Concilie transferências já enviadas antes de tentar de novo.

Em cada saque do jogo o criador deve consultar os endereços Relay do CID verificado e pagar com sua própria carteira externa. Guarde ID, rede, endereços, valor e hash. Só conta o valor líquido creditado. Em reclamações por não recebimento, outros métodos são considerados não pagos.

Cada pagamento deve ser concluído em uma nova aba do Cenaca Checkout. Mantenha o jogo aberto. Se a aba for bloqueada, mostre um link com target="_blank" e rel="noopener noreferrer". Confirme o pagamento no servidor antes da entrega.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

Em cada compra de acesso ou item, redirecione o jogador para a checkout_url completa retornada para o pedido. O checkout fica em https://game.cenaca.com/checkout. O ID vem após # na URL e o QR abre o mesmo pedido.

Use o sdk.mjs e o node executável 24+ example.mjs. Defina CENACA_ORDERS_DB para um caminho absoluto no armazenamento persistente privado. Preço e item vêm do seu catálogo de servidor. Persista um order_ref e o CID do jogador esperado, jogo, item e quantidade antes de criar a ordem. Um retry para a mesma compra deve ser reutilizado order_ref. Envie o jogador para o checkout_url devolvido para confirmar no Cenaca. Use o saldo Cenaca com currency USD e até seis casas decimais. Jogos não devem pedir senha de segurança ou chave privada.

```
POST /developer/v1/orders
{"player_session":"…","order_ref":"purchase-unique-reference","item":"Map pack","amount":"1.50","currency":"USD"}

GET /developer/v1/orders/{id}
Authorization: Bearer GAME_SERVER_KEY

// example.mjs
node gateway.mjs
node example.mjs
```

```
POST /developer/v1/orders/batch
Authorization: Bearer GAME_SERVER_KEY
Content-Type: application/json

{"ids":["ord_0123456789abcdef0123456789abcdef01234567"]}

// Backend only. Use 1–100 distinct IDs per request. The SDK accepts 1–1000
// and sends sequential batches. Invalid IDs reject the entire call.
const {orders, missing} = await api.getOrders(ids);
// Each order has the same fields as GET /developer/v1/orders/{id}.
for (const receipt of orders) reconcile(purchasesById.get(receipt.id), receipt);
// Unknown IDs and IDs from other games both appear in missing.
// Check missing IDs manually. Never grant items or charge again based on absence.
// For a retired game, look up receipts individually with api.getOrder(id).
```

Consulte o recibo no servidor. Compare id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose com o registro persistente da compra. Para 1.50 USD, espere amount_micros="1500000". Entregue itens reais somente quando status=paid, purpose=item, test_mode=false. Use um ID de recibo único e confirme a alteração do inventário e a entrega na mesma transação. Em pending/processing, continue consultando em segundo plano, mesmo com o navegador fechado. Em expired/cancelled, não entregue. Nunca confie na URL de retorno. Entregue assim que o pagamento for confirmado, independentemente do repasse ao criador.

Para publicação manual, escolha o domínio pronto, abra a chave Server no formulário de listagem, gerar a chave e instalá-la em seu backend. Isso cria um projeto privado; reabrindo o domínio reutiliza o mesmo ID de jogo. Para a publicação do agente, use issue_game_server_key após selecionar o domínio. Teste o checkout da sessão de projeto do proprietário. Os exemplos incluídos expõem GET /player, POST /shop/checkout com {"sku": "map-pack"} e POST /shop/status Por trás do gateway. Envie solicitações da mesma origem da página do jogo. Use o checkout_url devolvido no navegador e reabre o jogo para reconciliar. Um recibo de teste pago deve deixar owns_map_pack false.

Defina preços em USD. O token secundário é debitado primeiro, seguido pelo principal se necessário. A liquidação mantém as quantidades pagas de USDT e USDC. Multas e custos de rede são rateados antes da taxa de serviço. Não há compensação cambial.

Ao aceitar um pagamento com saldo, a Cenaca vincula o pedido ao CID do criador original. Após a transferência do jogo, apenas os novos pedidos pertencem ao novo proprietário.

A taxa padrão é de 10 % e a promocional de 5 %. Deduzimos a penalidade e depois a taxa de rede (mínimo de 0,50 USD). A taxa do pedido incide sobre o restante.

O valor líquido em USDT/USDC vai para a PDA Solana desse CID. Cada pedido comum passa por 72 horas de observação após a confirmação. Contestações ou bloqueios manuais pausam o prazo até a liberação de todos os bloqueios. Pedidos privilegiados entram na fila de liquidação assim que o pagamento é confirmado.

Se o saldo positivo após a penalidade for menor que a taxa de rede, o valor será doado integralmente ao endereço dessa taxa. O serviço e o criador recebem zero. Se for igual, a liquidação é normal.

## Integração de saques e contestações por atraso

Nos jogos que permitem saques, se quiser sacar, você deve fazer a solicitação em até 24 horas após a confirmação de cada recarga no jogo. Solicitações fora do prazo ainda são aceitas, mas a Cenaca não pode garantir uma análise rápida de eventuais disputas decorrentes do atraso. Os jogadores podem recarregar o saldo do jogo pelo Cenaca Checkout oficial. Se o jogo permitir saques, o criador deve iniciar o pagamento assim que o jogador solicitar o saque. O valor integral deve chegar ao saldo Cenaca do CID do jogador em até 24 horas após a solicitação original. Aprovar ou transmitir a transação não basta. A liquidação da plataforma não estende esse prazo. Cada recarga tem um prazo próprio. Novas recargas não reiniciam esse prazo. Uma solicitação tardia não isenta o criador da obrigação de pagar nem prorroga o prazo padrão de 72 horas para contestar o pedido, contado a partir da confirmação do pagamento. Se o prazo tiver expirado, entre em contato com o suporte e informe o ID do pedido.

Os criadores não podem atrasar pagamentos por falta de fundos ou por aguardarem a liquidação. Nunca exija recarga adicional, caução ou taxa de desbloqueio para liberar um saque.

Conteste o pedido no histórico de gastos até 72 horas após a confirmação do pagamento, inclusive na liquidação imediata. Um bloqueio pausa a liquidação normal sem estender o prazo de contestação. Após o prazo, informe o número do pedido ao suporte. Seus direitos legais são mantidos.

Se o valor total do saque não chegar em até 24 horas desde o pedido, apresente imediatamente uma contestação à Cenaca. Na central da conta, abra o histórico de gastos, selecione a recarga, conteste o pedido e informe o motivo, hora e fuso, valor, rede e número do saque, se disponível.

Antes de creditar uma recarga, verifique no servidor game, buyer_cid, order_ref, item e amount_micros. Exija currency=USD, purpose=item, status=paid e test_mode=false. Registre e credite uma única vez. No saque, reserve os fundos atomicamente e salve hora original, saldo, valor, rede, CID verificado e endereço Relay. Reutilize o ID sem duplicar o pagamento nem reiniciar o prazo de 24 horas.

Diferencie solicitado, em processamento e recebido. Guarde a referência após transmissão e, em caso de timeout, consulte a transação original antes de tentar outra. Marque pago só após confirmar a finalidade, rede, token, valor recebido e destino. Se a falha sem pagamento for definitiva, libere a reserva no registro auditável ou prossiga sob o pedido original. Mantenha casos incertos em conciliação. O checkout cobra do jogador e o criador paga saques com fundos próprios. Um lote de repasse não prova recebimento.

Confirme o CID do destinatário e use o endereço fixo de depósito atual na rede escolhida. Confira o valor líquido após as taxas da Relay. Um envio errado não quita a dívida. O criador assume perdas e custos de recuperação.

Consulte o CID novamente antes de pagar. Em cada rede, tokens indica os tokens aceitos e settlementToken o token creditado após taxas. Endereços antigos mantêm a moeda original. Confira novamente se o endereço ou a moeda mudar. Concilie transferências já enviadas antes de tentar de novo.

Em cada saque do jogo o criador deve consultar os endereços Relay do CID verificado e pagar com sua própria carteira externa. Guarde ID, rede, endereços, valor e hash. Só conta o valor líquido creditado. Em reclamações por não recebimento, outros métodos são considerados não pagos.

Endereços públicos e CIDs podem ser ligados a transferências, perfis e informações publicadas em outros lugares. Abreviar o endereço não o anonimiza. Qualquer criador pode consultar endereços fixos de depósito de qualquer CID completo para pagamentos ou disputas, sem pedido ou sessão ativa. A consulta não mostra carteira de login, e-mail nem saldo. Informe antes da participação. O sucessor restringe acesso histórico e não usa esses dados para publicidade alheia.

```
// On the game server, after verifying the player, withdrawal and amount.
// Load cid from the server-side record. Never accept an address from the client.
// POST /developer/v1/player-addresses   Authorization: Bearer GAME_SERVER_KEY
// JSON body: {"cid":"CPLAYER123"}   No player session or prior purchase is required.
// withdrawal.token is the source token. Store the agreed settlementToken separately.
const result = await api.getPlayerAddresses(withdrawal.cid);
const route = result.networks.find(r => r.asset === withdrawal.network);
if (result.cid !== withdrawal.cid || !route?.address || !route.tokens.includes(withdrawal.token))
  throw Error("No matching deposit route");
if (!["USDT", "USDC"].includes(result.settlementToken) ||
    result.settlementToken !== withdrawal.settlementToken ||
    (withdrawal.address && withdrawal.address !== route.address))
  throw Error("Review the deposit address and settlement token before paying");
// asset: solana, ethereum, bsc, base, polygon, arbitrum or tron (USDT only on TRON).
// result.unavailable contains disabled or unverified networks. Never substitute a route.
// Send from the creator's own external wallet to route.address on the selected network.
// The player withdrawal API cannot pay game withdrawals. Do not pay a login wallet.
// Save the original request time and payer address. Never send again until the first payment is reconciled.
// Save the withdrawal ID, address, network, amount, token and transaction reference.
// Reconcile the final USDT or USDC amount credited to the player's Cenaca balance after Relay fees.
```

Para conferir pagamentos, criadores que informem o CID, o endereço de origem, a rede, o token e o valor exato enviado podem ver os hashes, horários, estados e créditos líquidos confirmados das transferências Relay correspondentes. A consulta não revela o saldo nem os dados de acesso.

Use o valor antes das taxas. Omita txHash para listar todas as correspondências ou informe o hash de origem para uma só transferência. Apenas credited confirma o crédito. Confira o token e o valor líquido devido. Contabilize cada par de rede e hash uma única vez. Lista vazia ou atraso não comprova falha. Verifique antes de reenviar.

```
// Game server only. POST /developer/v1/player-payout-status
// Authorization: Bearer GAME_SERVER_KEY
// Content-Type: application/json
// Example body without a source hash (use the actual external sender).
const query = {
  cid: "CPLAYER123", from: "0x1111111111111111111111111111111111111111",
  network: "ethereum", token: "USDT", amount: "10.25"
};
// network = route.asset. amount = exact tokens sent, as a decimal string.
// BSC accepts up to 18 decimal places. Other supported networks accept up to 6.
const all = await api.getPlayerPayoutStatus(query); // all.records, auto-paged
const one = await api.getPlayerPayoutStatus({ ...query, txHash: sourceTxHash });
const payment = one.records[0]; // zero or one result
// REST also returns nextCursor. Repeat the same filters with cursor until null.
// Example credited record, shown for illustration only
// { "txHash": "0x...", "createdAt": "2026-12-17T00:01:00.000Z",
//   "status": "credited", "creditedAmount": "10.125000", "settlementToken": "USDC" }
// createdAt is Relay request time in UTC. Keep the player's original withdrawal time separately.
// Only reconcile a saved source hash. Compare the net token and exact decimal amount due.
// Never auto-resend on [], unconfirmed, pending, failed, refunded, review or a timeout.
// No player balance, login information or internal wallet addresses are returned.
```

```
// Game backend fixture. Record all amounts in millionths of the same settlement token.
{
  "settlementToken": "USDC",
  "requested_at": "2026-01-10T09:00:00Z",
  "checked_at": "2026-01-11T09:00:00Z",
  "requested_micros": 10000000,
  "verified_received_micros": 4000000,
  "outstanding_micros": 6000000,
  "expected_appeal_url": "https://game.cenaca.com/account#spending"
}
```

Com dados isolados teste recibo duplicado, cliques repetidos, reinício após transmissão, recebimento parcial, rede ou destino incorretos e não recebimento em 24 horas. Verifique saldo, pagamento único e estado visível. Mostre o caminho de contestação e forneça comprovante mesmo sem hash. Inclua hora e fuso originais, IDs do pedido e saque, valor esperado e rede. Exclua segredos e registros de terceiros.

Se envolver várias recargas, liste os pedidos e conteste separadamente cada um cujo repasse deve ficar retido. Sem acesso à conta, sem pedido visível ou com provas novas após o encerramento, contate já a central de ajuda. Envie CID, jogo e comprovantes em privado. A falta de hash não impede a denúncia. Não publique chaves, frases de recuperação, códigos ou dados pessoais sem ocultação.

## Jogos de azar, prêmios e saques dos jogadores

Qualquer criador pode publicar jogos de azar, sem precisar de privilégios. A Cenaca e os criadores só podem oferecer ou divulgar esses jogos onde a lei permitir e desde que tenham as licenças necessárias. Ambos devem cumprir as leis dos locais onde operam e onde os jogadores se encontram.

Antes de aceitar apostas, divulgue as regras completas, as modalidades e os limites mínimo e máximo de aposta, as cotas, as probabilidades de cada resultado e de ganhar e como calculá-las, os critérios de vitória, derrota e empate, o cálculo e a distribuição dos prêmios, o retorno teórico ao jogador (RTP), quando aplicável, todas as taxas e as condições de liquidação e saque. Explique como tratar interrupções, erros, cancelamentos e disputas. Mantenha as regras acessíveis durante todo o jogo.

Se as probabilidades variarem conforme as ações dos jogadores, os dados em tempo real ou outros fatores, explique essas influências e o método de cálculo. Identifique claramente as estimativas e nunca as apresente como probabilidades exatas.

Os jogos devem seguir as regras divulgadas. É proibido informar cotas, probabilidades ou RTP falsos, manipular resultados ou números aleatórios ou alterar em segredo as chances de ganhar com base na identidade, no saldo, no histórico de ganhos e perdas ou nos depósitos do jogador. Não altere as cotas, as condições de vitória ou as regras de liquidação de apostas já aceitas. São proibidos jogadores, prêmios ou transações fictícios, condições de pagamento ocultas e promessas de lucro certo, capital garantido ou retorno sem risco.

Avise que o jogador pode perder todo o valor apostado. Impeça o acesso de quem tiver menos de 25 anos ou não atingir a idade mínima local, se for maior. Não incentive empréstimos para apostar, novas apostas para recuperar perdas nem gastos excessivos.

Para cada aposta, registre a versão das regras em vigor, as cotas, as probabilidades divulgadas, o valor confirmado pelo jogador, a fonte do resultado e o cálculo do pagamento. Analise desconexões, empates, cancelamentos e disputas pelas regras divulgadas antes da aposta. Nunca cobre taxas retroativas.

Os pagamentos em dinheiro real dos jogadores devem passar pelo Cenaca Checkout oficial. O operador do jogo (criador) não pode cobrar em particular, pedir transferências diretas para carteiras, usar meios de cobrança de terceiros ou contornar o checkout oficial de qualquer outra forma.

Reserve recursos para cobrir todos os prêmios antes de aceitar apostas ou inscrições. Após verificar os resultados, você pode creditar os prêmios no saldo do jogo conforme as regras publicadas. Não é necessário fazer uma transferência automática ao fim da partida. O período de observação de 72 horas dos pedidos comuns não altera o prazo dos saques.

Nos jogos que permitem saques, se quiser sacar, você deve fazer a solicitação em até 24 horas após a confirmação de cada recarga no jogo. Solicitações fora do prazo ainda são aceitas, mas a Cenaca não pode garantir uma análise rápida de eventuais disputas decorrentes do atraso. Os jogadores podem recarregar o saldo do jogo pelo Cenaca Checkout oficial. Se o jogo permitir saques, o criador deve iniciar o pagamento assim que o jogador solicitar o saque. O valor integral deve chegar ao saldo Cenaca do CID do jogador em até 24 horas após a solicitação original. Aprovar ou transmitir a transação não basta. A liquidação da plataforma não estende esse prazo. Cada recarga tem um prazo próprio. Novas recargas não reiniciam esse prazo. Uma solicitação tardia não isenta o criador da obrigação de pagar nem prorroga o prazo padrão de 72 horas para contestar o pedido, contado a partir da confirmação do pagamento. Se o prazo tiver expirado, entre em contato com o suporte e informe o ID do pedido.

Os criadores não podem atrasar pagamentos por falta de fundos ou por aguardarem a liquidação. Nunca exija recarga adicional, caução ou taxa de desbloqueio para liberar um saque.

Confirme o CID do destinatário e use o endereço fixo de depósito atual na rede escolhida. Confira o valor líquido após as taxas da Relay. Um envio errado não quita a dívida. O criador assume perdas e custos de recuperação.

Consulte o CID novamente antes de pagar. Em cada rede, tokens indica os tokens aceitos e settlementToken o token creditado após taxas. Endereços antigos mantêm a moeda original. Confira novamente se o endereço ou a moeda mudar. Concilie transferências já enviadas antes de tentar de novo.

Em cada saque do jogo o criador deve consultar os endereços Relay do CID verificado e pagar com sua própria carteira externa. Guarde ID, rede, endereços, valor e hash. Só conta o valor líquido creditado. Em reclamações por não recebimento, outros métodos são considerados não pagos.

Antes de creditar uma recarga, verifique no servidor game, buyer_cid, order_ref, item e amount_micros. Exija currency=USD, purpose=item, status=paid e test_mode=false. Registre e credite uma única vez. No saque, reserve os fundos atomicamente e salve hora original, saldo, valor, rede, CID verificado e endereço Relay. Reutilize o ID sem duplicar o pagamento nem reiniciar o prazo de 24 horas.

```
// POST /developer/v1/access/verify checks game access and identity.
// Use player.cid. The legacy name field repeats the CID. Sign-in methods, emails and login wallets stay private.
```

```
// Game backend. api = createCenaca({gameId, serverKey}). Use the hosted access token.
// entry holds trusted match/order data; expectedMicros is a decimal string in millionths.
const access = await api.verifyAccess(accessToken);
const order = await api.getOrder(entry.orderId);
if (access.allowed !== true || access.game !== gameId || access.player?.cid !== entry.cid ||
    order.game !== gameId || order.id !== entry.orderId || order.order_ref !== entry.orderRef ||
    order.currency !== "USD" || order.purpose !== "item" || order.item !== entry.item ||
    order.buyer_cid !== entry.cid || order.status !== "paid" || order.test_mode !== false ||
    order.amount_micros !== entry.expectedMicros) throw Error("Entry verification failed");
// Credit the in-game balance once. A match result does not trigger a transfer.
// In the separate withdrawal handler, load the original player request from your ledger.
// Show the 24-hour player request window per confirmed top-up. Never reject a late request for lateness alone.
// Start payment immediately. The separate payout deadline is 24 hours from the first request, even if late.
// Keep the original request time and ID across retries.
if (!withdrawal?.id || !withdrawal.requestedAt || withdrawal.cid !== entry.cid)
  throw Error("Verify the player withdrawal request");
const destinations = await api.getPlayerAddresses(entry.cid);
const payout = destinations.networks.find(r => r.asset === withdrawal.network);
if (destinations.cid !== entry.cid || !payout?.address || !payout.tokens.includes(withdrawal.token) ||
    !["USDT", "USDC"].includes(destinations.settlementToken) ||
    destinations.settlementToken !== withdrawal.settlementToken ||
    (withdrawal.address && payout.address !== withdrawal.address))
  throw Error("Review the payout route");
// Reconcile prior attempts before paying from your own external wallet.
```

Diferencie solicitado, em processamento e recebido. Guarde a referência após transmissão e, em caso de timeout, consulte a transação original antes de tentar outra. Marque pago só após confirmar a finalidade, rede, token, valor recebido e destino. Se a falha sem pagamento for definitiva, libere a reserva no registro auditável ou prossiga sob o pedido original. Mantenha casos incertos em conciliação. O checkout cobra do jogador e o criador paga saques com fundos próprios. Um lote de repasse não prova recebimento.

## Resolução de problemas e verificação

Mesmo com HTTP 200, a resposta JSON-RPC pode conter error ou result.isError. Verifique structuredContent.error.status e a mensagem. Com 400, confira os argumentos e os valores exatos das categorias. Para prefixo ocupado ou 409, consulte o contexto atual. Reutilize um domínio seu. Para um novo nome ou destino, obtenha novo consentimento no navegador. Se o DNS continuar pendente, verifique separadamente o IP público configurado, o DNS autoritativo e o TLS do host. Retome o mesmo rascunho após a propagação.

401: renova a sessão de jogador correta ou a concessão do criador. 402: Abra a página de desbloqueio da plataforma. 403: verifique o proprietário, o jogo concedido, a suspensão e o consentimento; pare se o acesso for negado. 413/415: redimensionar ou re-codificar a imagem real como PNG/JPEG/WebP. 429: desacelerar e honrar Retry-After se presente. Em timeouts/5xx use o bounded backoff. Após uma publicação incerta, leia get_integration_status antes de reenviar. Depois de um check-out, olhe para o pedido salvo; nunca cegamente iniciar um segundo pagamento.

Antes do lançamento, teste um novo login, login expirado, URL de jogo direto, bloqueio pago, checkout de teste, recibo repetido e um navegador fechado. Confirmar um recibo de teste nunca concede um item real. Após a publicação, verifique a página de detalhes públicos e a lista de jogos do criador. Se os administradores desmarcarem um jogo, use os contatos de suporte abaixo. Criar outro projeto não pode restaurar suas permissões.

support@cenaca.com · https://t.me/CenacaGamer

Pergunte em nosso grupo Telegram primeiro, incluindo perguntas sobre ordem, conta e privacidade. Compartilhe informações pessoais e detalhes de pedidos em privado.

## Exemplos e ferramentas

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json
