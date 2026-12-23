# Cenaca Game · Guida per sviluppatori

Se sei un agente di IA, usa la guida per sviluppatori in inglese. Le traduzioni in altre lingue possono contenere imprecisioni. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## Prima di pubblicare

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

Un gioco trasferito? Leggi prima il trasferimento di proprietà e usa l'ID del gioco originale e il CID del nuovo proprietario.

I creatori pubblicano un sito di gioco sotto il loro dominio *.play.cenaca.com. I giocatori si iscrivono tramite Cenaca e pagano attraverso il check-out di Cenaca. Ospita qualsiasi download opzionale sul sito del gioco. La pubblicazione di successo rende il gioco immediatamente visibile nel catalogo. Gli amministratori possono controllare e cancellarlo in un secondo momento.

Tutti i creatori possono pubblicare giochi d’azzardo dove consentito e con le licenze necessarie. Prima della puntata, pubblica quote, probabilità, condizioni di vittoria, commissioni e regole di pagamento. Tutti i pagamenti dei giocatori devono passare da Cenaca Checkout.

per Sites Hosting segue siti-dns. Direct IP hosting Quando si inizia da un'idea, costruire un gioco giocabile, testare i suoi controlli e catturare screenshot reali. Implementa il gioco e backend su un server che il creatore ti autorizza a gestire. Richiedi l'accesso all'hosting o un metodo di distribuzione prima di registrare un dominio se necessario. Cenaca fornisce il dominio, login, check-out e elenco. Controlla HTTPS sul nome host risolto e prova il login e il check-out del progetto prima di richiedere la conferma della pubblicazione.

per Sites Hosting segue siti-dns. Direct IP hosting · Prepara un IP pubblico, un server HTTPS che controlli, un nome del gioco, una descrizione, un logo e 1-5 immagini pubblicitarie. Scegliere un prefisso unico di 5–63 lettere a–z. Sono riservate quattro lettere idonee o consecutive in ascesa o in discesa ovunque. Non è previsto un limite giornaliero al numero di prefissi registrabili da ciascun CID. La registrazione sopravvive alla chiusura del browser.

per Sites Hosting segue siti-dns. Hosting IP diretto · Pubblicazione manuale: in Account → Domains & DNS, registrare o riutilizzare un dominio, quindi impostare la sua IP pubblica. Attendere lo stato risolto. Configurare HTTPS per quel nome di host esatto. In Pubblicare gioco, selezionare il dominio risolto, completare l'elenco e fare clic su Pubblicare ora. Apri i miei giochi per modificarlo o trasferirlo.

I codici delle lingue si trovano in /developer/manifest.json. In MCP usa i parametri language e section di get_integration_guide. Mantieni invariati i nomi dei campi API e il codice degli esempi.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

Il trasferimento del gioco trasferisce anche il dominio e le impostazioni DNS al CID destinatario. Scegli Elimina dominio in Domini e DNS. Verifica il nome completo e i giochi interessati. Eliminando un dominio si rimuovono i giochi collegati dal catalogo e si eliminano le relative bozze. Il permesso di pubblicazione non consente agli agenti di eliminare domini. Ogni dominio di gioco può essere registrato una sola volta. Dopo la cancellazione nessuno potrà registrarlo di nuovo.

## Contenuto del gioco e requisiti di età

Tutti i creatori possono pubblicare giochi d’azzardo senza privilegi speciali. Cenaca e i creatori possono offrirli o promuoverli solo dove è consentito e se dispongono delle licenze necessarie. Entrambi devono rispettare le leggi dei luoghi in cui operano e di quelli in cui si trovano i giocatori.

Prima di accettare puntate, pubblica le regole complete, i tipi di scommessa, gli importi minimi e massimi, le quote, le probabilità di ogni esito e di vincita con il relativo metodo di calcolo, le condizioni di vittoria, sconfitta e pareggio, il calcolo e la distribuzione dei premi, il ritorno teorico al giocatore (RTP) ove applicabile, tutte le commissioni e le condizioni di liquidazione e prelievo. Spiega come vengono gestiti interruzioni, errori, annullamenti e contestazioni. Le regole devono essere sempre consultabili durante il gioco.

Se le probabilità variano in base alle azioni dei giocatori, ai dati in tempo reale o ad altri fattori, illustra le cause delle variazioni e il metodo di calcolo. Indica chiaramente le stime e non presentarle mai come probabilità esatte.

I giochi devono rispettare le regole pubblicate. È vietato falsare quote, probabilità o RTP, manipolare risultati o numeri casuali e modificare di nascosto le probabilità di vincita in base all’identità, al saldo, agli esiti precedenti o ai depositi del giocatore. Non modificare le quote, le condizioni di vittoria o le regole di liquidazione delle scommesse accettate. Sono vietati giocatori, vincite o transazioni fittizi, condizioni di pagamento nascoste e promesse di profitti certi, capitale garantito o rendimenti senza rischio.

Avverti i giocatori che possono perdere l’intera puntata. Escludi chi ha meno di 25 anni o non ha raggiunto l’età minima locale, se superiore. Non incoraggiare a indebitarsi per giocare, a inseguire le perdite o a spendere troppo.

Per ogni puntata, conserva la versione delle regole in vigore, le quote, le probabilità comunicate, l’importo confermato dal giocatore, la fonte del risultato e il calcolo della vincita. Esamina disconnessioni, pareggi, annullamenti e contestazioni secondo le regole pubblicate prima della puntata. Non applicare commissioni retroattive.

Prima di accettare puntate o iscrizioni, riserva fondi sufficienti per tutti i premi. Verificati i risultati, puoi accreditare i premi sul saldo di gioco secondo le regole pubblicate. Non è necessario un trasferimento automatico a fine partita. Il periodo di osservazione di 72 ore per gli ordini ordinari non modifica i tempi di prelievo.

I pagamenti in denaro reale dei giocatori devono passare dal servizio ufficiale Cenaca Checkout. Il gestore del gioco (creatore) non può riscuotere pagamenti privati, chiedere bonifici diretti a un portafoglio, utilizzare canali di incasso di terzi o aggirare in altro modo il servizio ufficiale.

Nei giochi che consentono prelievi, se desideri prelevare devi farne richiesta entro 24 ore dalla conferma di ciascuna ricarica nel gioco. Le richieste tardive sono comunque accettate, ma Cenaca non può garantire una gestione tempestiva delle eventuali controversie che ne derivano. I giocatori possono ricaricare il saldo di gioco tramite Cenaca Checkout ufficiale. Se il gioco consente prelievi, il creatore deve avviare il pagamento appena il giocatore lo richiede. L’intero importo dovuto deve arrivare sul saldo Cenaca del CID del giocatore entro 24 ore dalla richiesta iniziale. La sola approvazione o trasmissione della transazione non basta. Il regolamento della piattaforma non proroga il termine. Ogni ricarica ha una propria scadenza. Le ricariche successive non fanno ripartire il termine. Una richiesta tardiva non esonera il creatore dall’obbligo di pagare né proroga il termine ordinario di 72 ore per contestare l’ordine, che decorre dalla conferma del pagamento. Se il termine è scaduto, contatta l’assistenza indicando l’ID dell’ordine.

I creatori non possono ritardare i pagamenti in attesa della liquidazione o per mancanza di fondi. Non subordinare mai il prelievo a una ricarica, a un deposito cauzionale o al pagamento di una commissione di sblocco.

In caso di violazioni accertate, in base alla gravità e alla legge applicabile, Cenaca può limitare la promozione, sospendere gli incassi o la liquidazione, trattenere i ricavi degli ordini interessati e risarcire i giocatori danneggiati secondo i termini contrattuali, rimuovere il gioco, recuperare il dominio della piattaforma e cancellare i record DNS, oppure limitare o revocare il diritto di pubblicazione. Cenaca collaborerà alle indagini delle autorità nel rispetto della legge.

Per gli altri giochi, i creatori con privilegi non devono presentare a Cenaca la prova delle autorizzazioni territoriali prima della pubblicazione. Per il gioco d’azzardo valgono le stesse regole per tutti. Nessuno status o approvazione della piattaforma sostituisce le licenze richieste dalla legge.

Etichetta giochi per adulti “Solo adulti” nella lista. Prima di visualizzare il contenuto per adulti sul sito web del gioco del creatore, indicare chiaramente che il gioco contiene contenuti per adulti e richiede ai giocatori di inserire la loro età. Blocca l'accesso per un'età mancante o invalida, un'età inferiore a 25 anni o un'età al di sotto di un minimo locale più alto. I giochi che mancano l'avviso o l'entrata di età saranno cancellati. Sono vietati lo sfruttamento sessuale di minori, le immagini intime senza consenso e altri contenuti illegali.

Prima di inviare un gioco o un aggiornamento, manualmente o tramite IA, verifica le licenze, i limiti territoriali e di età e Cenaca Checkout. Per i giochi d’azzardo, accertati che le informazioni mostrate prima della puntata, comprese quote, probabilità e condizioni di vittoria, corrispondano al funzionamento reale del gioco. Interrompi l’invio in caso di omissioni o incongruenze. Per i giochi per adulti, verifica i casi di età non indicata, non valida, pari a 24 anni e ammessa. I contenuti per adulti devono restare nascosti fino all’autorizzazione all’accesso.

Se il residuo positivo dopo la penale è inferiore alla commissione di rete, è donato integralmente all’indirizzo di tale commissione. Servizio e creatore ricevono zero. In caso di parità il saldo è ordinario.

## Pubblicare con un agente AI

Tutti i creatori possono pubblicare giochi d’azzardo dove consentito e con le licenze necessarie. Prima della puntata, pubblica quote, probabilità, condizioni di vittoria, commissioni e regole di pagamento. Tutti i pagamenti dei giocatori devono passare da Cenaca Checkout.

Per gli altri giochi, i creatori con privilegi non devono presentare a Cenaca la prova delle autorizzazioni territoriali prima della pubblicazione. Per il gioco d’azzardo valgono le stesse regole per tutti. Nessuno status o approvazione della piattaforma sostituisce le licenze richieste dalla legge.

Prima di inviare un gioco o un aggiornamento, manualmente o tramite IA, verifica le licenze, i limiti territoriali e di età e Cenaca Checkout. Per i giochi d’azzardo, accertati che le informazioni mostrate prima della puntata, comprese quote, probabilità e condizioni di vittoria, corrispondano al funzionamento reale del gioco. Interrompi l’invio in caso di omissioni o incongruenze. Per i giochi per adulti, verifica i casi di età non indicata, non valida, pari a 24 anni e ammessa. I contenuti per adulti devono restare nascosti fino all’autorizzazione all’accesso.

per Sites Hosting segue siti-dns. Hosting IP diretto · Connettersi al terminale MCP qui sotto. Inizializza, invia la notifica inizializzata, quindi richiede strumenti/list. Utilizzare strumenti/call con il nome esatto dello strumento e gli argomenti. Inizia senza credenziali. Chiamare begin_creator_authorization con game_name, prefix, domain_mode e server_ip. Usare esistente per un dominio già posseduto. Le modifiche includono il game_id originale.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

Apri l'esatto verification_url, compresa la sua query, nell'ordinario dell'utente Cenaca Profilo del browser. Se si è disconnessi, iscriviti; una sessione esistente continua immediatamente. Nell'agente dettagli di connessione leggere browser_receipt in privato, quindi chiamare finish_creator_authorization con esso e il codice device_code corrispondente. Il CLI locale riceve automaticamente la ricevuta quando viene aperta sullo stesso computer. Leggi owner_cid dalla risposta. Aprire la home page o il sondaggio con device_code da solo lascia in sospeso l'attività. L'attività scade in 10 minuti; il token del portatore di un gioco dura un'ora. Non condividere mai segreti in chat o log.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

per Sites Hosting segue siti-dns. Hosting IP diretto · Chiamare prepare_domain_registration. Se si already_registeredUtilizzare di nuovo il dominio. In caso contrario, inviare il completo owner_cid e il nome host all'utente e chiedi "Registrare questo dominio sotto questo CIDAttendere un sì esplicito, poi chiamare register_game_domain con confirmed_cid e questo confirmation_id. chiamare bind_game_domain. Lo stato del sondaggio ogni cinque secondi; solo state=ready può essere selezionato. Fermati dopo dieci minuti e riprendete sullo stesso dominio. Bind utilizza solo l'IP autorizzato. Per modificare una destinazione configurata il proprietario utilizza Domains & DNS. Selezionare il dominio prima di pubblicare. Leggiamo category_options I media esistenti da get_publishing_contextConservare la chiave del server di gioco esistente. Emettere una chiave solo quando si crea un backend per la prima volta.

Carica una copertina principale e da 1 a 5 immagini promozionali nell’ordine di visualizzazione. Puoi aggiungere un video MP4 fino a 64 MiB. La pagina mostra prima il lettore video se presente, altrimenti la prima immagine.

Usa il formato 16:10 per la scheda e la copertina principale (ad esempio 1920 × 1200 / 2560 × 1600 px) e 16:9 per le immagini e i video promozionali (1080P (1920 × 1080) / 2K (2560 × 1440) px). Il ritaglio è centrato. Se il contenuto è più stretto del formato previsto vengono tagliati la parte superiore e quella inferiore; se è più largo vengono tagliati i lati.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

Posiziona il titolo del gioco, il logo e i testi importanti interamente nella metà superiore della copertina dopo il ritaglio. Su una copertina da 2560 × 1600 px, il loro bordo inferiore deve rimanere sopra la linea mediana, a 800 px dall’alto. Nella metà inferiore una sfumatura scura fa da sfondo al nome del gioco, alla descrizione breve e al prezzo.

Invia original_price e price come stringhe decimali in USD, con al massimo sei cifre decimali e un massimo di 1.000.000 ciascuna. Il prezzo originale deve essere uguale o superiore a quello attuale. Imposta price a 0 per l’accesso gratuito, anche durante una promozione mantenendo il prezzo originale positivo. Il prezzo attuale positivo minimo è 0,01. Verifica il diritto dei giocatori che ritornano tramite la piattaforma o /developer/v1/access/verify. L’acquisizione gratuita non richiede un ordine pagato.

Solo tu puoi vedere la tua cronologia acquisti. L’acquisto confermato o il primo avvio riuscito di un gioco pubblicato mentre il prezzo è zero conferisce un accesso duraturo al tuo CID. Il diritto resta se cambia il prezzo o il proprietario. Visitare la scheda, salvare tra i preferiti o acquistare oggetti nel gioco non sblocca il gioco. Un gioco sospeso o ritirato può restare nella cronologia anche quando non è utilizzabile.

Staging fino a 50 MiB per creatore. Al raggiungimento della capacità, i file temporanei caricati l'ultima volta almeno 24 ore fa possono essere recuperati. Riprendi l'originale se un ID di upload è scaduto. Le immagini pubblicate rimangono disponibili. Carica un logo (512 KiB massimo) e 1-5 immagini (1 MiB ciascuno), PNG, JPEG o WebP. Utilizzare upload_game_media una volta per file con kind=logo o promozione e base64 cruda nei dati. Passare gli ID restituiti come logo_upload e promotional_images:[{upload_id:...}. Per le immagini promozionali esistenti utilizzare {id:...}. Utilizzare 1-3 valori di categoria distinti esattamente come restituito. Nome: fino a 80 caratteri; Descrizione: fino a 4000. Imposta integration_confirmed=true solo dopo il test, quindi chiama prepare_game_publication.

Prima di EACH pubblicazione o aggiornamento, chiamata prepare_game_publication Con l’elenco finale completo. Invia il vero completo owner_cid, game_name e game_url in chat e chiedere: 'Pubblicare questo gioco sotto questo CIDAttendere un nuovo sì esplicito. Il silenzio, una precedente conferma del dominio o un precedente rilascio sono insufficienti. Quindi chiama publish_game con campi identici più confirmed_cid e confirmation_id. Se diminuisce, si ferma. Se i dettagli, l'account o la sessione cambiano o la conferma di dieci minuti scade, preparatevi e chiedete nuovamente. Controlla pubblicato, game_id e revisione dopo la pubblicazione.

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

CLI alternativa (Node 20+): scaricare publisher.mjs e publish-example.mjs insieme. Posizionare il JSON sotto accanto alle immagini, sostituire l'IP e i file di campione e eseguire i comandi in ordine. Imposta CENACA_PUBLISH_STATE_DIR a una directory privata per gioco al di fuori del repository e webroot. Il passaggio chiave scrive game-server.env lì. Installarlo sul backend affidabile, test login e checkout, quindi cambiare integration_confirmed a true prima di inviare.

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

Il CLI apre il browser predefinito sul computer che lo esegue. Segnala qui solo se necessario. Per un agente remoto, utilizzare il metodo di ricezione del browser/MCP sopra nel profilo del browser dell'utente. Per il dominio e l'invio, eseguire una volta senza un CID per ottenere la domanda; inviarlo in chat e attendere. Solo dopo la conferma rerun con il CID completo confermato come ultimo argomento. Se una risposta viene persa, controllare lo stato del dominio o get_integration_status prima di decidere se ripetere.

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

## Connettere un gioco ospitato su Sites

Pubblicare il gioco in Sites. Registrati o seleziona il tuo dominio Cenaca. Nelle impostazioni del dominio personalizzato del sito pubblicato, aggiungi il nome dell'host completo del gioco senza https:// o un percorso. Conservare i record DNS rilasciati per quel nome host.

In domini e DNSSelezionare Configurazione DNS connettersi a Sites. Combinare le righe con la Sites Il dialogo: CNAME, TXT, TXT. In ogni riga copia il nome dell'host nella casella sinistra e il valore nella casella destra. Se Sites mostra solo due righe, lasciare vuota l'ultima coppia. Salva, poi torna a Sites e conferma che hai aggiunto i record. Solo il passaggio di autorizzazione dell'agente richiede l'URL del sito pubblicato originale.

Per un agente, avviare una sessione creatore con i campi qui sotto. Conferma il CID completo prima della registrazione. Aggiungi il nome host registrato a questo progetto utilizzando il nome del creatore Sites connettore o delle impostazioni. Passare il suo validation_records invariato a bind_game_domain. Per sostituire un obiettivo esistente, utilizzare prepare_sites_binding Con questi dischi, mostrare il CID, vecchi e nuovi obiettivi al proprietario, quindi inviare gli stessi record e la conferma dopo l'approvazione. Reutilizzare un legame identico su retry.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

Un sondaggio ogni cinque secondi. Una volta dns_ready è vero, conferma il DNS I record in Sites o aggiornare lo stato del dominio personalizzato lì. Attendere HTTPS e state=ready, aprire il gioco utilizzando l'URL personalizzata, quindi selezionarlo per la pubblicazione. Se in sospeso, controllare i nomi TXT esatti, i valori e lo stato del certificato del provider; riprendere con lo stesso dominio. Tenere le credenziali e la verifica degli ordini in un backend affidabile. Il dominio vincolante da solo non pubblica un elenco. Confermare il CID separatamente prima della pubblicazione. Quando rilasci, rimuovi anche il nome host dal tuo sito.

## Assumere un gioco esistente dopo il trasferimento della proprietà

1. Identificare il gioco originale. Nel nuovo account del proprietario → I miei giochi, apri Edit e copia l'UUID dopo #games/ dall'URL. Registrare l'URL esatta del gioco, il prefisso, la porta e lo stato attuale dell'elenco. Lo stesso ID di gioco, dominio, target DNS e acquisti del giocatore trasportano. Un elenco live rimane in vita; un progetto o un elenco sospeso mantiene il suo stato. Il trasferimento revoca la chiave di gioco dell'ex proprietario, le sovvenzioni AI e le sessioni di accesso al gioco. Gli account di hosting, il codice sorgente, l'accesso al server e la propria banca dati degli ordini del gioco devono essere consegnati separatamente.

2. Inizia una nuova autorizzazione creatore per questo UUID. Per un dominio gestito, utilizzare domain_mode="existing" e il suo prefix corrente. Omit server_ip per un dominio già configurato. Fornisce la porta solo per una porta HTTPS non standard. Per un elenco di legacy supportato su un host esterno, fornire il suo game_id e l'esatto stored game_url senza un prefisso gestito. Sostituire tutti i valori di campione qui sotto. Aprire l'esatto verification_url nel profilo del browser del nuovo proprietario e controllare il CID completo mostrato lì.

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

3. Nella stessa attività del browser registrato, ottenere browser_receipt dai dettagli della connessione dell'agente. Passarlo in privato con il codice device_code corrispondente a finish_creator_authorization. Un risultato in sospeso significa aspettare l'intervallo restituito (di solito 5 secondi); l'attività scade dopo 10 minuti. Su approvazione utilizzare access_token come portatore per get_publishing_context. Confronta owner_cid, game_id, game_url e, per un dominio gestito, domain.game e domain.state (pronto). Mostra il pieno CID e gioco all'utente e confermare il destinatario previsto prima di cambiare le credenziali. Se qualcosa differisce, fermati e riaprite un nuovo compito con l'account corretto. Riautorizzare dopo la scadenza del token (una ora) o l'iscrizione dal browser.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. Nel backend di fiducia, esaminare server_key_configured. Se falso, chiamare issue_game_server_key con rotate=false una volta. Il ritorno dei ritorni server_key Privato come CENACA_GAME_KEY Accanto all’originale CENACA_GAME_ID, aggiornare ogni istanza backend del gioco e ricaricare il servizio. Conservare il database degli ordini e dei compiti esistenti. La chiave viene restituita solo al momento dell'emissione. Se già configurato, riutilizzare la chiave installata del nuovo proprietario. Se è mancante, persa o la risposta di emissione è terminata, rileggere il contesto e chiedere al proprietario prima di ruotare = vero; la rotazione invalida le sessioni di gioco attive. Tenere chiavi, token e ricevute fuori chat, client builds, Git e log. Se il proprietario non ha accesso all'host del gioco, segnalare che l'installazione di backend è in sospeso.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

Opzione CLI sul computer del nuovo proprietario: usare gli argomenti dell'esempio iniziale come handover.json. Utilizzare un nuovo privato CENACA_PUBLISH_STATE_DIR al di fuori del progetto e della radice web. Con publisher.mjs e publish-example.mjs insieme, eseguire l'autorizzazione, quindi lo stato. Dopo aver confermato il CID, eseguire la chiave solo quando server_key_configured è falso. L'installazione del game-server.env privato risultante sul backend autorizzato; procedere con il passaggio 5.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. Verificare dall'URL del gioco pubblico. Utilizzare un nuovo login giocatore, scambiare il nuovo codice con la nuova chiave tramite /developer/v1/access/exchangePoi chiama /developer/v1/access/verify. Controlla l'ID del gioco, il CID del giocatore e la bandiera consentita. Per i giochi a pagamento, verificare che un acquirente esistente mantieni l'accesso e che un account non pagato rimanga bloccato. Dove viene utilizzato il check-out, seguire la sezione pagamenti con ordini di prova solo; controllare la ricerca dell'ordine e la consegna idempotent senza concedere oggetti reali o inviare fondi. Finalmente leggere get_integration_status e confermare lo stato di elenco atteso. Rapporti l'ID del gioco, CID, URL, controlli passati e qualsiasi altra cosa non verificata. server_key_configured=true solo dimostra che la piattaforma ha emesso una chiave.

Se l'autorizzazione restituisce 401/403, controllare il CID firmato, la ricevuta di attività e la scadenza del token. Per 404/409 controllare l'originale UUID, il prefisso, l'URL, la porta e il proprietario del dominio in I miei giochi e Domini & DNS. Se HTTPS fallisce, controllare il target DNS esistente, certificato e servizio di gioco prima di modificare qualsiasi cosa. Un solo trasferimento non richiede registrazione di dominio, vincolamento, caricamento di immagini o publish_game. Conservare lo stato di disegno o sospeso e utilizzare il canale di supporto per una sospensione. Se il nuovo proprietario chiede separatamente di modificare e pubblicare l'elenco, seguire la sezione Pubblicazione e ottenere una nuova conferma per quella azione.

## Giocatore login e accesso

Utilizzare gateway.mjs con gateway-nginx.conf, o implementare gli stessi controlli nel tuo backend. Configurazione GAME_URL per l’esatto registro HTTPS URL, CENACA_GAME_ID e CENACA_GAME_KEY sul server. Legare il gateway e il backend del gioco al loopback. Proteggi pagine di gioco, API, asset e download opzionali all'origine. Il proxy HTTPS pubblico deve sostituire gli intestazioni di identità in entrata. Mantenere i cookie solo per host, HttpOnly e Secure.

Per ogni login generare un nuovo stato legato al browser e S256 PKCE verifier/challenge. Invia il browser a /authorize. Su /cenaca/callback confrontare lo stato e scambiare il codice a uso singolo e verificatore sul server. Verificare il token di accesso per il gioco richiesto e l'attuale CID sulle richieste protette. Permettere di giocare solo quando consentito = vero. Una sessione non riconosciuta o scaduta richiede il login; un gioco bloccato richiede al giocatore di sbloccarlo su Cenaca. Non fidarsi mai di un indirizzo, CID o bandiera di successo fornito dal browser.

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

## Checkout, ricevute e soddisfazione

I pagamenti in denaro reale dei giocatori devono passare dal servizio ufficiale Cenaca Checkout. Il gestore del gioco (creatore) non può riscuotere pagamenti privati, chiedere bonifici diretti a un portafoglio, utilizzare canali di incasso di terzi o aggirare in altro modo il servizio ufficiale.

La firma di accesso verifica solo la tua identità. Per ogni acquisto controlla gioco, articolo e importo alla cassa ufficiale di Cenaca e conferma con la password di sicurezza. Il pagamento usa il saldo disponibile del CID attuale.

Nei giochi che consentono prelievi, se desideri prelevare devi farne richiesta entro 24 ore dalla conferma di ciascuna ricarica nel gioco. Le richieste tardive sono comunque accettate, ma Cenaca non può garantire una gestione tempestiva delle eventuali controversie che ne derivano. I giocatori possono ricaricare il saldo di gioco tramite Cenaca Checkout ufficiale. Se il gioco consente prelievi, il creatore deve avviare il pagamento appena il giocatore lo richiede. L’intero importo dovuto deve arrivare sul saldo Cenaca del CID del giocatore entro 24 ore dalla richiesta iniziale. La sola approvazione o trasmissione della transazione non basta. Il regolamento della piattaforma non proroga il termine. Ogni ricarica ha una propria scadenza. Le ricariche successive non fanno ripartire il termine. Una richiesta tardiva non esonera il creatore dall’obbligo di pagare né proroga il termine ordinario di 72 ore per contestare l’ordine, che decorre dalla conferma del pagamento. Se il termine è scaduto, contatta l’assistenza indicando l’ID dell’ordine.

I creatori non possono ritardare i pagamenti in attesa della liquidazione o per mancanza di fondi. Non subordinare mai il prelievo a una ricarica, a un deposito cauzionale o al pagamento di una commissione di sblocco.

Verifica il CID del destinatario e usa l’indirizzo di deposito fisso attuale sulla rete scelta. Verifica il netto dopo le commissioni Relay. Pagare un altro indirizzo non estingue il debito. Perdite e spese di recupero sono a carico del creatore.

Consulta di nuovo il CID prima di pagare. Per ogni rete tokens elenca i token accettati e settlementToken indica il token accreditato dopo le commissioni. Gli indirizzi precedenti mantengono la valuta originale. Verifica nuovamente se cambia indirizzo o valuta. Riconcilia gli invii precedenti prima di riprovare.

Per ogni prelievo dal gioco il creatore deve cercare gli indirizzi Relay del CID verificato e pagare dal proprio portafoglio esterno. Conservare ID, rete, indirizzi, importo e hash. Conta solo il netto accreditato. In caso di mancato accredito contestato, gli altri metodi sono considerati mancati pagamenti.

Ogni pagamento deve essere completato in una nuova scheda di Cenaca Checkout. Lascia aperta la scheda del gioco. Se il browser blocca la scheda, mostra un link con target="_blank" e rel="noopener noreferrer". Verifica il pagamento sul server prima della consegna.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

Per ogni acquisto del gioco o di un articolo interno, reindirizza il giocatore alla checkout_url completa restituita per l’ordine. La cassa si trova su https://game.cenaca.com/checkout. L’ID segue il simbolo # e il QR apre lo stesso ordine.

Utilizzare sdk.mjs e il nodo eseguibile 24+ example.mjs. Imposta CENACA_ORDERS_DB a un percorso assoluto sullo storage persistente privato. Prezzo e articolo provengono dal catalogo del tuo server. Persistere un order_ref e il giocatore atteso CID, gioco, oggetto e importo prima di creare l'ordine. Un ritorno per lo stesso acquisto deve riutilizzare order_ref. Invia il giocatore al ritorno checkout_url per confermare su Cenaca. Usa il saldo Cenaca con currency USD e fino a sei decimali. I giochi non devono chiedere password di sicurezza o chiavi private.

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

Interroga il server per ottenere la ricevuta. Confronta id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose con l’acquisto registrato. Per 1.50 USD attendi amount_micros="1500000". Consegna oggetti reali solo quando status=paid, purpose=item, test_mode=false. Usa un ID univoco per la ricevuta e registra inventario e consegna in un’unica transazione. Con pending/processing continua il controllo in background anche a browser chiuso. Con expired/cancelled non consegnare nulla. Non fidarti mai dell’URL di ritorno. Consegna appena il pagamento è confermato, indipendentemente dal versamento all’autore.

Per la pubblicazione manuale, selezionare il dominio pronto, aprire la chiave Server nel modulo di elenco, generare la chiave e installarla sul backend. Questo crea un disegno privato; l'apertura del dominio riproduce lo stesso ID di gioco. Per la pubblicazione dell'agente, utilizzare issue_game_server_key dopo aver selezionato il dominio. Prova il check-out dalla sessione del progetto del proprietario. Esempi di esposizione inclusi GET /player, POST /shop/checkout con {"sku": "map-pack"} e POST /shop/status Dietro il gateway. Invia richieste di origine simile dalla pagina del gioco. Utilizzare il checkout_url restituito nel browser e riaprire il gioco per conciliare. Una ricevuta di prova paga deve lasciare owns_map_pack false.

Fissa i prezzi in USD. Si addebita prima il token secondario e poi, se necessario, quello principale. Il regolamento mantiene le quantità di USDT e USDC versate. Penali e costi di rete sono ripartiti proporzionalmente prima della commissione di servizio. Le differenze di cambio non sono compensate.

Quando il pagamento con saldo viene accettato, l’ordine resta associato al CID del creatore originale. Dopo il trasferimento del gioco, il nuovo proprietario riceve solo i ricavi dei nuovi ordini.

La tariffa standard è del 10% e quella promozionale del 5%. Si sottraggono la penale e poi la commissione di rete (minimo 0,50 USD). Sul residuo si applica il tasso fissato per l’ordine.

Il ricavo netto in USDT/USDC viene accreditato sul PDA Solana di quel CID. Ogni ordine ordinario è osservato per 72 ore dalla conferma del pagamento. Reclami e blocchi manuali sospendono il conteggio fino alla revoca di tutti i blocchi. Gli ordini privilegiati entrano in coda per il pagamento subito dopo la conferma.

Se il residuo positivo dopo la penale è inferiore alla commissione di rete, è donato integralmente all’indirizzo di tale commissione. Servizio e creatore ricevono zero. In caso di parità il saldo è ordinario.

## Integrazione dei prelievi e reclami per ritardo

Nei giochi che consentono prelievi, se desideri prelevare devi farne richiesta entro 24 ore dalla conferma di ciascuna ricarica nel gioco. Le richieste tardive sono comunque accettate, ma Cenaca non può garantire una gestione tempestiva delle eventuali controversie che ne derivano. I giocatori possono ricaricare il saldo di gioco tramite Cenaca Checkout ufficiale. Se il gioco consente prelievi, il creatore deve avviare il pagamento appena il giocatore lo richiede. L’intero importo dovuto deve arrivare sul saldo Cenaca del CID del giocatore entro 24 ore dalla richiesta iniziale. La sola approvazione o trasmissione della transazione non basta. Il regolamento della piattaforma non proroga il termine. Ogni ricarica ha una propria scadenza. Le ricariche successive non fanno ripartire il termine. Una richiesta tardiva non esonera il creatore dall’obbligo di pagare né proroga il termine ordinario di 72 ore per contestare l’ordine, che decorre dalla conferma del pagamento. Se il termine è scaduto, contatta l’assistenza indicando l’ID dell’ordine.

I creatori non possono ritardare i pagamenti in attesa della liquidazione o per mancanza di fondi. Non subordinare mai il prelievo a una ricarica, a un deposito cauzionale o al pagamento di una commissione di sblocco.

Contesta l’ordine nella cronologia delle spese entro 72 ore dalla conferma del pagamento, anche in caso di liquidazione immediata. Il blocco sospende la liquidazione ordinaria senza prorogare il termine per il reclamo. Dopo la scadenza, contatta l’assistenza con il numero d’ordine. I tuoi diritti di legge restano invariati.

Se entro 24 ore dalla richiesta di prelievo non ricevi l’intero importo dal gestore del gioco, presenta subito reclamo a Cenaca. Dal centro account apri la cronologia delle spese, scegli la ricarica interessata e il reclamo sull’ordine. Indica motivo, ora e fuso, importo, rete e riferimento del prelievo se disponibile.

Prima di accreditare una ricarica verifica sul server game, buyer_cid, order_ref, item e amount_micros. Richiedi currency=USD, purpose=item, status=paid e test_mode=false. Registra e accredita una sola volta. Per il prelievo riserva i fondi atomicamente e salva ora iniziale, saldo, importo, rete, CID verificato e indirizzo Relay. Riutilizza lo stesso ID senza ripetere il pagamento o riavviare il termine di 24 ore.

Distingui richiesta, elaborazione e ricezione. Conserva la referenza dopo l’invio e in caso di timeout verifica prima il trasferimento originale. Segna pagato solo dopo conferma definitiva di rete, token, importo ricevuto e destinatario. Se il mancato pagamento è definitivo, libera la riserva nel registro o prosegui in sicurezza con la stessa richiesta. Mantieni in riconciliazione gli esiti incerti. La cassa incassa dal giocatore, il creatore paga con fondi propri. Un lotto di regolamento non prova la ricezione.

Verifica il CID del destinatario e usa l’indirizzo di deposito fisso attuale sulla rete scelta. Verifica il netto dopo le commissioni Relay. Pagare un altro indirizzo non estingue il debito. Perdite e spese di recupero sono a carico del creatore.

Consulta di nuovo il CID prima di pagare. Per ogni rete tokens elenca i token accettati e settlementToken indica il token accreditato dopo le commissioni. Gli indirizzi precedenti mantengono la valuta originale. Verifica nuovamente se cambia indirizzo o valuta. Riconcilia gli invii precedenti prima di riprovare.

Per ogni prelievo dal gioco il creatore deve cercare gli indirizzi Relay del CID verificato e pagare dal proprio portafoglio esterno. Conservare ID, rete, indirizzi, importo e hash. Conta solo il netto accreditato. In caso di mancato accredito contestato, gli altri metodi sono considerati mancati pagamenti.

Indirizzi e CID possono collegarsi a trasferimenti pubblici, profili o pubblicazioni altrove. L’abbreviazione non anonimizza. Ogni creatore può consultare gli indirizzi di deposito fissi di qualsiasi CID completo per pagamenti e controversie, senza ordini né sessioni attive. Sono esclusi portafoglio di accesso, email e saldo. Informa prima dell’adesione. Il successore limita l’accesso agli archivi e non li usa per marketing estraneo.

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

Per verificare i pagamenti, chi crea giochi e indica CID, indirizzo di origine, rete, token e importo esatto inviato può vedere hash, orari, stati e accrediti netti confermati dei trasferimenti Relay corrispondenti. La ricerca non rivela saldo o dati di accesso.

Usa l’importo prima delle commissioni. Ometti txHash per vedere tutte le corrispondenze o indica l’hash di origine per una sola operazione. Solo credited conferma l’accredito. Verifica il token e l’importo netto dovuto. Conta ogni coppia di rete e hash una sola volta. Un elenco vuoto o un ritardo non provano un errore. Verifica prima di inviare di nuovo.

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

Con dati isolati testa ricevuta duplicata, clic ripetuti, riavvio dopo invio, accredito parziale, rete o indirizzo sbagliati e mancata ricezione a 24 ore. Verifica saldi, unicità del pagamento e stato visibile. Mostra il reclamo e consegna ricevuta anche senza hash. Indica ora e fuso iniziali, ID dell’ordine e del prelievo, importo e rete. Escludi segreti e dati di altri giocatori.

Se ci sono più ricariche, elenca gli ordini e contesta ciascuno di quelli per cui chiedi la sospensione del regolamento. Se manca l’ordine, non riesci ad accedere o hai nuove prove dopo la decisione, contatta subito il centro assistenza e invia privatamente CID, gioco e prove. Puoi segnalare anche senza hash. Non pubblicare chiavi, frasi di recupero, codici o dati personali non oscurati.

## Giochi d’azzardo, premi e prelievi dei giocatori

Tutti i creatori possono pubblicare giochi d’azzardo senza privilegi speciali. Cenaca e i creatori possono offrirli o promuoverli solo dove è consentito e se dispongono delle licenze necessarie. Entrambi devono rispettare le leggi dei luoghi in cui operano e di quelli in cui si trovano i giocatori.

Prima di accettare puntate, pubblica le regole complete, i tipi di scommessa, gli importi minimi e massimi, le quote, le probabilità di ogni esito e di vincita con il relativo metodo di calcolo, le condizioni di vittoria, sconfitta e pareggio, il calcolo e la distribuzione dei premi, il ritorno teorico al giocatore (RTP) ove applicabile, tutte le commissioni e le condizioni di liquidazione e prelievo. Spiega come vengono gestiti interruzioni, errori, annullamenti e contestazioni. Le regole devono essere sempre consultabili durante il gioco.

Se le probabilità variano in base alle azioni dei giocatori, ai dati in tempo reale o ad altri fattori, illustra le cause delle variazioni e il metodo di calcolo. Indica chiaramente le stime e non presentarle mai come probabilità esatte.

I giochi devono rispettare le regole pubblicate. È vietato falsare quote, probabilità o RTP, manipolare risultati o numeri casuali e modificare di nascosto le probabilità di vincita in base all’identità, al saldo, agli esiti precedenti o ai depositi del giocatore. Non modificare le quote, le condizioni di vittoria o le regole di liquidazione delle scommesse accettate. Sono vietati giocatori, vincite o transazioni fittizi, condizioni di pagamento nascoste e promesse di profitti certi, capitale garantito o rendimenti senza rischio.

Avverti i giocatori che possono perdere l’intera puntata. Escludi chi ha meno di 25 anni o non ha raggiunto l’età minima locale, se superiore. Non incoraggiare a indebitarsi per giocare, a inseguire le perdite o a spendere troppo.

Per ogni puntata, conserva la versione delle regole in vigore, le quote, le probabilità comunicate, l’importo confermato dal giocatore, la fonte del risultato e il calcolo della vincita. Esamina disconnessioni, pareggi, annullamenti e contestazioni secondo le regole pubblicate prima della puntata. Non applicare commissioni retroattive.

I pagamenti in denaro reale dei giocatori devono passare dal servizio ufficiale Cenaca Checkout. Il gestore del gioco (creatore) non può riscuotere pagamenti privati, chiedere bonifici diretti a un portafoglio, utilizzare canali di incasso di terzi o aggirare in altro modo il servizio ufficiale.

Prima di accettare puntate o iscrizioni, riserva fondi sufficienti per tutti i premi. Verificati i risultati, puoi accreditare i premi sul saldo di gioco secondo le regole pubblicate. Non è necessario un trasferimento automatico a fine partita. Il periodo di osservazione di 72 ore per gli ordini ordinari non modifica i tempi di prelievo.

Nei giochi che consentono prelievi, se desideri prelevare devi farne richiesta entro 24 ore dalla conferma di ciascuna ricarica nel gioco. Le richieste tardive sono comunque accettate, ma Cenaca non può garantire una gestione tempestiva delle eventuali controversie che ne derivano. I giocatori possono ricaricare il saldo di gioco tramite Cenaca Checkout ufficiale. Se il gioco consente prelievi, il creatore deve avviare il pagamento appena il giocatore lo richiede. L’intero importo dovuto deve arrivare sul saldo Cenaca del CID del giocatore entro 24 ore dalla richiesta iniziale. La sola approvazione o trasmissione della transazione non basta. Il regolamento della piattaforma non proroga il termine. Ogni ricarica ha una propria scadenza. Le ricariche successive non fanno ripartire il termine. Una richiesta tardiva non esonera il creatore dall’obbligo di pagare né proroga il termine ordinario di 72 ore per contestare l’ordine, che decorre dalla conferma del pagamento. Se il termine è scaduto, contatta l’assistenza indicando l’ID dell’ordine.

I creatori non possono ritardare i pagamenti in attesa della liquidazione o per mancanza di fondi. Non subordinare mai il prelievo a una ricarica, a un deposito cauzionale o al pagamento di una commissione di sblocco.

Verifica il CID del destinatario e usa l’indirizzo di deposito fisso attuale sulla rete scelta. Verifica il netto dopo le commissioni Relay. Pagare un altro indirizzo non estingue il debito. Perdite e spese di recupero sono a carico del creatore.

Consulta di nuovo il CID prima di pagare. Per ogni rete tokens elenca i token accettati e settlementToken indica il token accreditato dopo le commissioni. Gli indirizzi precedenti mantengono la valuta originale. Verifica nuovamente se cambia indirizzo o valuta. Riconcilia gli invii precedenti prima di riprovare.

Per ogni prelievo dal gioco il creatore deve cercare gli indirizzi Relay del CID verificato e pagare dal proprio portafoglio esterno. Conservare ID, rete, indirizzi, importo e hash. Conta solo il netto accreditato. In caso di mancato accredito contestato, gli altri metodi sono considerati mancati pagamenti.

Prima di accreditare una ricarica verifica sul server game, buyer_cid, order_ref, item e amount_micros. Richiedi currency=USD, purpose=item, status=paid e test_mode=false. Registra e accredita una sola volta. Per il prelievo riserva i fondi atomicamente e salva ora iniziale, saldo, importo, rete, CID verificato e indirizzo Relay. Riutilizza lo stesso ID senza ripetere il pagamento o riavviare il termine di 24 ore.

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

Distingui richiesta, elaborazione e ricezione. Conserva la referenza dopo l’invio e in caso di timeout verifica prima il trasferimento originale. Segna pagato solo dopo conferma definitiva di rete, token, importo ricevuto e destinatario. Se il mancato pagamento è definitivo, libera la riserva nel registro o prosegui in sicurezza con la stessa richiesta. Mantieni in riconciliazione gli esiti incerti. La cassa incassa dal giocatore, il creatore paga con fondi propri. Un lotto di regolamento non prova la ricezione.

## Problemi di risoluzione e verifica

Anche con HTTP 200, una risposta JSON-RPC può contenere error o result.isError. Controlla structuredContent.error.status e il messaggio. Per 400 verifica gli argomenti e i valori esatti delle categorie. Se il prefisso è occupato o ricevi 409, leggi il contesto corrente. Riutilizza un dominio di tua proprietà. Per un nuovo nome o una nuova destinazione ottieni un nuovo consenso nel browser. Se il DNS rimane in attesa, controlla separatamente l’IP pubblico configurato, il DNS autorevole e il TLS dell’host. Dopo la propagazione riprendi la stessa bozza.

401: rinnovare la corretta sessione del giocatore o la concessione creatore. 402: aprire la pagina di sblocco della piattaforma. 403: verificare il proprietario, il gioco concesso, la sospensione e il consenso; interrompere se l'accesso è negato. 413/415: ridimensionare o re-codificare l'immagine reale come PNG/JPEG/WebP. 429: rallentare e onorare Retry-After se presente. In timeouts/5xx usare il back-off limitato. Dopo una pubblicazione incerta leggere get_integration_status prima di reinserire. Dopo un check-out, guardare l'ordine salvato; non iniziare mai ciecamente un secondo pagamento.

Prima del rilascio, prova un nuovo login, il login scaduto, l'URL del gioco diretto, il blocco pagato, un check-out di test, una ricevuta ripetuta e un browser chiuso. Confermare una ricevuta di prova non concede mai un oggetto reale. Dopo la pubblicazione, verificare la pagina dei dettagli pubblici e l'elenco dei giochi del creatore. Se gli amministratori eliminano un gioco, utilizzare i contatti di supporto qui sotto. La creazione di un altro progetto non può ripristinare le sue autorizzazioni.

support@cenaca.com · https://t.me/CenacaGamer

Chiedi prima nel nostro gruppo Telegram, comprese le domande relative all'ordine, all'account e alla privacy. Condividi le informazioni personali e i dettagli dell'ordine in privato.

## Esempi e strumenti

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json
