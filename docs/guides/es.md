# Cenaca Game · Guía de desarrollo

Si eres un agente de IA, utiliza la guía de desarrollo en inglés. Las traducciones a otros idiomas pueden contener errores. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## Antes de publicar

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

Si retomas un juego transferido, empieza por ownership-transfer con el ID original y el CID del nuevo titular.

Aloja el juego en tu propio *.play.cenaca.com e integra el acceso y el pago de Cenaca. Ofrece las descargas opcionales en tu web. Al publicar, el juego aparece inmediatamente en el catálogo y la plataforma puede inspeccionarlo o retirarlo después.

Todos los creadores pueden publicar juegos de azar donde sea legal y con las licencias correspondientes. Antes de la apuesta, publica las cuotas, las probabilidades, las condiciones de victoria, los cargos y las reglas de pago. Todos los pagos de los jugadores deben pasar por Cenaca Checkout.

Para Sites, sigue sites-dns. Alojamiento con IP directa · Si partes de una idea, crea una versión jugable, prueba los controles y captura imágenes del juego real. Despliega el juego y el backend en un servidor que el creador te autorice a administrar. Si necesitas acceso, acuerda el alojamiento antes de registrar el dominio. Cenaca ofrece el dominio, el acceso, los pagos y el catálogo. Cuando el DNS esté listo, verifica HTTPS en el dominio y prueba el inicio de sesión y el pago de prueba con el borrador antes de pedir confirmación para publicar.

Para Sites, sigue sites-dns. Alojamiento con IP directa · Prepara una IP pública, un servidor HTTPS bajo tu control, nombre, descripción, logo y entre 1 y 5 imágenes. El prefijo único lleva entre 5 y 63 letras minúsculas a–z. Se reservan cuatro letras seguidas iguales, ascendentes o descendentes. No hay un límite diario de prefijos por CID. Cerrar la página conserva el dominio.

Para Sites, sigue sites-dns. Alojamiento con IP directa · Para publicar manualmente, abre Dominios y DNS en tu cuenta, registra o reutiliza el dominio y asigna su IP pública. Espera a que se resuelva y configura HTTPS para ese nombre. En Publicar juego elige ese dominio, completa la ficha y pulsa Publicar ahora. Desde Mis juegos puedes editarlo o transferirlo.

Lee la guía en tu idioma. Consulta los códigos admitidos en /developer/manifest.json. Pasa language y section a get_integration_guide. Conserva los nombres de campos de la API y el código de ejemplo.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

La transferencia del juego mueve su dominio vinculado y la configuración DNS al CID receptor. Para liberarlo, selecciona Eliminar dominio en Dominios y DNS. Confirma el nombre y los juegos afectados. Eliminar un dominio retira los juegos vinculados y borra sus borradores. Cada dominio de juego solo se puede registrar una vez. Tras eliminarlo, nadie podrá volver a registrarlo. La autorización de publicación del agente no permite liberarlos.

## Contenido y requisitos de edad

Todos los creadores pueden publicar juegos de azar sin necesidad de privilegios. Cenaca y los creadores solo pueden ofrecerlos o promocionarlos donde la ley lo permita y cuenten con las licencias necesarias. Ambos deben cumplir las leyes de los lugares donde operan y donde se encuentran los jugadores.

Antes de aceptar apuestas, publica las reglas completas, los tipos de apuesta y sus importes mínimos y máximos, las cuotas, las probabilidades de cada resultado y de ganar y cómo se calculan, las condiciones de victoria, derrota y empate, el cálculo y reparto de los premios, el retorno teórico al jugador (RTP) cuando corresponda, todos los cargos y las condiciones de liquidación y retiro. Explica cómo se gestionan las interrupciones, los errores, las cancelaciones y las disputas. Las reglas deben poder consultarse durante toda la partida.

Si las probabilidades varían según las acciones del jugador, los datos en tiempo real u otros factores, explica qué influye en ellas y cómo se calculan. Identifica claramente las estimaciones y nunca las presentes como probabilidades exactas.

Los juegos deben cumplir las reglas publicadas. Se prohíbe falsear las cuotas, las probabilidades o el RTP, manipular los resultados o los números aleatorios y cambiar en secreto las probabilidades de ganar según la identidad, el saldo, las ganancias y pérdidas anteriores o los depósitos del jugador. No cambies las cuotas, las condiciones de victoria ni las reglas de liquidación de apuestas ya aceptadas. Se prohíben los jugadores, premios o transacciones ficticios, ocultar condiciones que afecten a los pagos y prometer ganancias seguras, capital garantizado o rentabilidad sin riesgo.

Advierte a los jugadores de que pueden perder toda su apuesta. Impide el acceso a quienes tengan menos de 25 años o no alcancen la edad mínima legal local, si es superior. No fomentes pedir dinero prestado para apostar, perseguir las pérdidas ni gastar en exceso.

Para cada apuesta, conserva la versión vigente de las reglas, las cuotas, las probabilidades comunicadas, el importe confirmado por el jugador, la fuente del resultado y el cálculo del pago. Revisa desconexiones, empates, cancelaciones y disputas según las reglas publicadas antes de la apuesta. Nunca cobres cargos retroactivos.

Antes de aceptar apuestas o inscripciones, reserva fondos suficientes para todos los premios. Una vez verificados los resultados, puedes abonar los premios en el saldo del juego según las reglas publicadas. No se exige una transferencia automática al finalizar la partida. El periodo de observación de 72 horas de los pedidos ordinarios no retrasa los retiros.

Los pagos con dinero real de los jugadores deben pasar por Cenaca Checkout oficial. El operador del juego (creador) no podrá cobrar en privado, pedir transferencias directas a un monedero, utilizar canales de cobro de terceros ni eludir de otro modo el sistema oficial.

En los juegos que permiten retiros, si deseas retirar fondos debes solicitarlo en las 24 horas siguientes a la confirmación de cada recarga en el juego. Se siguen aceptando solicitudes fuera de plazo, pero Cenaca no puede garantizar que las disputas derivadas del retraso se atiendan con rapidez. Los jugadores pueden recargar su saldo del juego a través de Cenaca Checkout. Si el juego admite retiros, el creador debe iniciar el pago en cuanto el jugador lo solicite. El importe íntegro debe llegar al saldo de Cenaca del CID del jugador en un máximo de 24 horas desde la solicitud original. Aprobar o emitir la transferencia no basta. La liquidación de la plataforma no amplía el plazo. Cada recarga tiene su propio plazo. Las recargas posteriores no lo reinician. Una solicitud tardía no exime al creador de pagar ni amplía el plazo ordinario de 72 horas para reclamar por el pedido, que comienza al confirmarse el pago. Si el plazo ha vencido, contacta con soporte e indica el ID del pedido.

Los creadores no pueden demorar el pago por esperar una liquidación ni por falta de fondos. Nunca exijas una recarga adicional, un depósito de garantía ni una comisión de desbloqueo para retirar fondos.

Si se confirma una infracción, según su gravedad y la ley aplicable, Cenaca podrá limitar la promoción, suspender los cobros o la liquidación, descontar ingresos de los pedidos afectados y compensar a los jugadores perjudicados según las condiciones acordadas, retirar el juego, recuperar su dominio en la plataforma y eliminar los registros DNS, o limitar o revocar el derecho a publicar. Cenaca colaborará con las autoridades en sus investigaciones conforme a la ley.

Para los demás juegos, los creadores con privilegios no tienen que acreditar ante Cenaca su autorización regional de explotación antes de publicar. Las mismas reglas sobre juegos de azar se aplican a todos los creadores. Ningún privilegio ni aprobación de la plataforma sustituye las licencias exigidas por ley.

Marca la ficha del juego con «Solo para adultos». Antes de mostrar contenido adulto en la propia web del juego, advierte claramente que contiene material para adultos y pide al jugador que introduzca su edad. Bloquea el acceso si falta la edad, es inválida, es inferior a 25 años o no alcanza un mínimo local superior. Retiraremos los juegos sin aviso o sin control de edad. Se prohíben la explotación sexual de menores, las imágenes íntimas sin consentimiento y cualquier contenido ilegal.

Antes de enviar un juego o una actualización, manualmente o mediante IA, revisa las licencias, las restricciones territoriales y de edad y Cenaca Checkout. En los juegos de azar, comprueba que la información previa a la apuesta, incluidas las cuotas, las probabilidades y las condiciones de victoria, coincide con el funcionamiento real del juego. Detén el envío si falta algún dato o hay discrepancias. En juegos para adultos, prueba los casos de edad sin indicar, no válida, de 24 años y admisible. El contenido para adultos debe permanecer oculto hasta que se autorice el acceso.

Si el saldo positivo tras la penalización es inferior a la comisión de red, se dona íntegramente a la dirección de dicha comisión. El servicio y el creador reciben cero. Si coincide, la liquidación es normal.

## Publicar con un agente de IA

Todos los creadores pueden publicar juegos de azar donde sea legal y con las licencias correspondientes. Antes de la apuesta, publica las cuotas, las probabilidades, las condiciones de victoria, los cargos y las reglas de pago. Todos los pagos de los jugadores deben pasar por Cenaca Checkout.

Para los demás juegos, los creadores con privilegios no tienen que acreditar ante Cenaca su autorización regional de explotación antes de publicar. Las mismas reglas sobre juegos de azar se aplican a todos los creadores. Ningún privilegio ni aprobación de la plataforma sustituye las licencias exigidas por ley.

Antes de enviar un juego o una actualización, manualmente o mediante IA, revisa las licencias, las restricciones territoriales y de edad y Cenaca Checkout. En los juegos de azar, comprueba que la información previa a la apuesta, incluidas las cuotas, las probabilidades y las condiciones de victoria, coincide con el funcionamiento real del juego. Detén el envío si falta algún dato o hay discrepancias. En juegos para adultos, prueba los casos de edad sin indicar, no válida, de 24 años y admisible. El contenido para adultos debe permanecer oculto hasta que se autorice el acceso.

Para Sites, sigue sites-dns. Alojamiento con IP directa · Conéctate al MCP indicado, inicializa, envía la notificación de inicialización y pide tools/list. Llama a tools/call con el nombre y los argumentos exactos. Empieza sin credenciales. Envía game_name, prefix, domain_mode y server_ip a begin_creator_authorization. Usa existing para un dominio propio y el game_id original para editar.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

Abre verification_url completa en el perfil habitual del usuario. Si ya inició sesión se reutiliza su CID; de lo contrario, inicia sesión allí. Lee browser_receipt en Datos de conexión del agente y envíalo en privado con el device_code de la misma tarea a finish_creator_authorization. La CLI en el mismo equipo lo recibe automáticamente. Usa el owner_cid devuelto. Abrir solo el inicio o enviar únicamente device_code deja la tarea pendiente. El enlace dura 10 minutos y el token para un juego una hora. No compartas secretos en el chat ni en registros.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

Para Sites, sigue sites-dns. Alojamiento con IP directa · Llama a prepare_domain_registration. Si devuelve already_registered, reutiliza el dominio. Para uno nuevo, envía el owner_cid completo y el hostname al usuario y pregunta si desea registrarlo con ese CID. Espera un sí explícito y llama a register_game_domain con confirmed_cid y ese confirmation_id, y después a bind_game_domain. Consulta cada cinco segundos y selecciona solo cuando state=ready. Tras diez minutos en espera, reanuda después con el mismo dominio. Solo se vincula la IP autorizada; el propietario cambia el destino en Dominios y DNS. Lee categorías e imágenes con get_publishing_context y emite una clave de servidor solo durante la primera configuración.

Sube una portada y de 1 a 5 imágenes promocionales en el orden de presentación. Puedes añadir un vídeo MP4 de hasta 64 MiB. Si hay vídeo, la ficha muestra primero el reproductor; en caso contrario, la primera imagen.

Usa 16:10 para la tarjeta y la portada principal (por ejemplo, 1920 × 1200 / 2560 × 1600 px) y 16:9 para imágenes y vídeos promocionales (1080P (1920 × 1080) / 2K (2560 × 1440) px). Al mostrarlos, se recortan desde el centro. Si el formato es más estrecho, se recorta arriba y abajo; si es más ancho, a los lados.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

Coloca el título del juego, el logotipo y el texto importante íntegramente en la mitad superior de la portada una vez recortada. En una portada de 2560 × 1600 px, su borde inferior debe quedar por encima de los 800 px medidos desde arriba. La mitad inferior lleva un degradado oscuro sobre el que se muestran el nombre, la descripción breve y el precio.

Envía original_price y price como cadenas decimales en USD, con hasta seis decimales y un máximo de 1.000.000 cada una. El precio original debe ser igual o superior al actual. Con price en 0 se juega gratis, incluso en promociones con precio original positivo. Si es positivo, el precio actual mínimo es 0,01. Para jugadores que regresan verifica el permiso en la plataforma o en /developer/v1/access/verify. La adquisición gratuita no requiere un pedido pagado.

Solo tú puedes ver tu historial de compras. Al confirmarse la compra o al iniciar por primera vez un juego publicado mientras su precio es cero, tu CID adquiere acceso duradero a ese juego. Los cambios de precio o de propietario no afectan a ese derecho. Visitar la ficha, guardar un favorito o comprar un objeto dentro del juego no lo desbloquea. Un juego suspendido o retirado puede seguir figurando en el historial aunque no se pueda jugar.

Cada creador dispone de 50 MiB temporales. Si se llenan, se pueden liberar archivos subidos hace al menos 24 horas. Si caduca un ID, vuelve a subir el original. Las imágenes publicadas se conservan. Sube un logo (512 KiB) y entre 1 y 5 imágenes (1 MiB por imagen), PNG/JPEG/WebP. Llama una vez por archivo a upload_game_media con kind=logo o promotion y data en base64 puro. Usa los identificadores en logo_upload y promotional_images:[{upload_id:…}]; conserva una imagen con {id:…}. Elige 1–3 categorías distintas con sus valores exactos. Nombre de hasta 80 caracteres y descripción de hasta 4000. Tras probar la integración, marca integration_confirmed=true y llama a prepare_game_publication.

Antes de CADA publicación o actualización llama a prepare_game_publication con la ficha final. Envía al chat el owner_cid completo, el nombre y la URL y pregunta si desea publicar ese juego con ese CID. Espera un sí explícito para esta publicación. El silencio o una confirmación anterior de dominio o publicación no sirven. Solo entonces llama a publish_game con la misma ficha, confirmed_cid y confirmation_id. Si dice que no, detente. Si cambian la cuenta, sesión o ficha, o pasan diez minutos, vuelve a preparar y preguntar. Tras publicar verifica published, game_id y revision.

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

Con Node 20+ descarga juntos publisher.mjs y publish-example.mjs. Sitúa este JSON junto a las imágenes y cambia la IP y los archivos. Define CENACA_PUBLISH_STATE_DIR en un directorio privado por juego, fuera del repositorio y del sitio público. Ejecuta las órdenes en secuencia. key guarda game-server.env allí. Instálalo en el backend, prueba el acceso y el cobro y solo entonces cambia integration_confirmed a true antes de submit.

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

La CLI abre el navegador predeterminado del equipo donde se ejecuta. Para agentes remotos usa el método MCP anterior en el perfil del usuario. Ejecuta domain y submit primero sin CID, pregunta en el chat y espera. Solo tras un sí explícito repite con el CID completo como último argumento. Si se pierde la respuesta, comprueba primero el estado.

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

## Conectar un juego alojado en Sites

Publica el juego en Sites. Registra o elige tu dominio en Cenaca. Añade el nombre de host completo en los dominios personalizados de ese Site, sin https:// ni ruta. Conserva los registros emitidos para ese nombre.

En Dominios y DNS elige Configurar DNS → Conectar con Sites. Copia las filas CNAME, TXT, TXT en el mismo orden que en Sites. En cada fila pega el nombre de host a la izquierda y el valor a la derecha. Si Sites muestra dos filas, deja vacía la tercera. Guarda y confirma en Sites que añadiste los registros. La URL original se usa en la autorización del agente.

El agente inicia la sesión con los campos de abajo y confirma el CID completo antes de registrar. Añade el host al proyecto en Sites y pasa sus validation_records a bind_game_domain. Para modificar un destino, usa prepare_sites_binding, muestra el CID y ambos destinos, y tras la aprobación envía los mismos registros con la confirmación.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

Consulta cada cinco segundos. Cuando dns_ready sea verdadero, confirma los registros en Sites o actualiza su estado. Espera a HTTPS y state=ready, abre el juego con el dominio y selecciónalo para publicar. Si sigue pendiente, comprueba los TXT y el certificado en Sites y retoma el mismo dominio. Guarda las claves y valida pedidos en un backend de confianza. Confirma el CID por separado antes de publicar. Al liberar el dominio, desvincúlalo también en Sites.

## Retomar un juego tras el cambio de titular

1. En la cuenta del nuevo titular, abre Mis juegos → Editar y copia el UUID que sigue a #games/ en la URL. Anota la URL completa del juego, el prefijo, el puerto y su estado. Se conservan el ID, el dominio, el destino DNS, las compras y el estado de publicación, incluidos borradores y suspensiones. Caducan la clave anterior, las autorizaciones de IA y las sesiones del juego. El código, el alojamiento, el acceso al servidor y la base de datos de pedidos del juego se entregan por separado.

2. Inicia una autorización nueva para ese UUID. En un dominio gestionado usa domain_mode="existing" y su prefijo actual. Omite server_ip si ya está configurado y añade port solo si HTTPS usa un puerto distinto del estándar. Para una ficha antigua compatible con dominio externo, indica el game_id y su game_url exacta sin prefijo gestionado. Sustituye los valores de ejemplo y abre la verification_url completa en el navegador del nuevo titular. Comprueba el CID completo.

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

3. Obtén browser_receipt en los detalles de conexión de esa misma tarea y envíalo de forma privada con su device_code a finish_creator_authorization. Con pending espera el interval indicado (normalmente 5 segundos); la tarea dura 10 minutos. Tras la aprobación usa access_token como Bearer para get_publishing_context. Verifica owner_cid, game_id, game_url y, para dominios gestionados, domain.game y domain.state=ready. Muestra el CID completo y el juego al usuario y confirma el destinatario antes de cambiar claves. Si algo difiere, detente e inicia otra tarea con la cuenta correcta. Repite la autorización al caducar el token de una hora o al cerrar la sesión.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. Comprueba server_key_configured en un backend de confianza. Si es false, llama una vez a issue_game_server_key con rotate=false. Guarda server_key como CENACA_GAME_KEY junto con el CENACA_GAME_ID original, actualiza todas las instancias y recarga el servicio. Conserva la base de pedidos y entregas. La clave en claro solo se devuelve al emitirla. Si ya está configurada, reutiliza la instalada por el nuevo titular. Si falta o la emisión agotó el tiempo de espera, consulta el estado y pide consentimiento antes de usar rotate=true, que invalida las sesiones del juego. Mantén claves, tokens y comprobantes fuera del chat, cliente, Git y registros. Sin acceso al alojamiento, informa que la instalación sigue pendiente.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

Para usar la CLI en el equipo del nuevo titular, guarda el objeto arguments del ejemplo begin en handover.json. Asigna a CENACA_PUBLISH_STATE_DIR un directorio privado nuevo fuera del proyecto y de la raíz web. Con publisher.mjs y publish-example.mjs juntos, ejecuta authorize y status y confirma el CID. Ejecuta key únicamente si server_key_configured es false. Instala el archivo privado game-server.env en el backend autorizado y sigue el paso 5.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. Prueba desde la URL pública con un nuevo inicio de sesión. Canjea el código mediante /developer/v1/access/exchange con la clave nueva y comprueba el ID del juego, el CID del jugador y allowed con /developer/v1/access/verify. En juegos de pago verifica el acceso de un comprador anterior y el bloqueo de quien no compró. Si usas la caja, sigue payments solo con pedidos de prueba para verificar la consulta y que un recibo repetido no duplique la entrega. No transfieras fondos ni entregues objetos reales. Al final consulta get_integration_status y comunica el estado original, ID, CID, URL y las comprobaciones realizadas o pendientes. server_key_configured=true únicamente confirma la emisión.

Con 401/403 comprueba el CID conectado, el comprobante de la misma tarea y la caducidad. Con 404/409 revisa UUID, prefijo, URL, puerto y titular en Mis juegos y Dominios y DNS. Si falla HTTPS, revisa el DNS actual, el certificado y el servicio del juego. El traspaso por sí solo no requiere registrar ni vincular un dominio, subir imágenes ni llamar a publish_game. Respeta borradores y suspensiones; consulta las suspensiones con soporte. Si el titular solicita por separado cambios y publicación, sigue publishing y obtén una nueva confirmación del CID para esa publicación.

## Inicio de sesión y acceso

Usa gateway.mjs y gateway-nginx.conf o implementa las mismas comprobaciones en tu backend. Configura GAME_URL con la URL HTTPS registrada y guarda CENACA_GAME_ID y CENACA_GAME_KEY en el servidor. Escucha solo en loopback y protege páginas, API, recursos y descargas. El proxy HTTPS debe sobrescribir las cabeceras de identidad entrantes. Usa cookies exclusivas del host con HttpOnly y Secure.

Genera para cada acceso un state ligado al navegador y un desafío S256 PKCE. Redirige a /authorize. En /__cenaca/callback compara state y canjea el código de un solo uso con su verifier desde el servidor. Verifica el token, juego y CID en las peticiones protegidas; concede acceso solo con allowed=true. Pide iniciar sesión de nuevo si caducó y lleva al jugador a Cenaca si debe desbloquear el juego. Nunca confíes en un CID, dirección o indicador de éxito enviado por el navegador.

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

## Pagos, recibos y entrega

Los pagos con dinero real de los jugadores deben pasar por Cenaca Checkout oficial. El operador del juego (creador) no podrá cobrar en privado, pedir transferencias directas a un monedero, utilizar canales de cobro de terceros ni eludir de otro modo el sistema oficial.

La firma de inicio de sesión solo verifica tu identidad. En cada compra, revisa el juego, el artículo y el importe en la caja oficial de Cenaca y confirma con tu contraseña de seguridad. El pago sale del saldo disponible del CID actual.

En los juegos que permiten retiros, si deseas retirar fondos debes solicitarlo en las 24 horas siguientes a la confirmación de cada recarga en el juego. Se siguen aceptando solicitudes fuera de plazo, pero Cenaca no puede garantizar que las disputas derivadas del retraso se atiendan con rapidez. Los jugadores pueden recargar su saldo del juego a través de Cenaca Checkout. Si el juego admite retiros, el creador debe iniciar el pago en cuanto el jugador lo solicite. El importe íntegro debe llegar al saldo de Cenaca del CID del jugador en un máximo de 24 horas desde la solicitud original. Aprobar o emitir la transferencia no basta. La liquidación de la plataforma no amplía el plazo. Cada recarga tiene su propio plazo. Las recargas posteriores no lo reinician. Una solicitud tardía no exime al creador de pagar ni amplía el plazo ordinario de 72 horas para reclamar por el pedido, que comienza al confirmarse el pago. Si el plazo ha vencido, contacta con soporte e indica el ID del pedido.

Los creadores no pueden demorar el pago por esperar una liquidación ni por falta de fondos. Nunca exijas una recarga adicional, un depósito de garantía ni una comisión de desbloqueo para retirar fondos.

Verifica el CID del destinatario y utiliza su dirección de depósito fija actual en la red elegida. Comprueba el importe neto tras las comisiones de Relay. Pagar a otra dirección no liquida la deuda. El creador asume pérdidas y gastos de recuperación.

Consulta de nuevo el CID antes de pagar. La lista tokens de cada red indica qué puedes enviar y settlementToken indica lo que se acredita tras las comisiones. Las direcciones anteriores conservan su moneda original. Si cambia la dirección o la moneda de abono, revisa el pago. Concilia las transferencias ya enviadas antes de reintentar.

Al retirar del juego, el creador debe consultar las direcciones de Relay del CID verificado y pagar desde su propia cartera externa. Guarde el ID de retiro, red, origen, destino, importe y hash. Solo cuenta el neto recibido. En una reclamación por impago, otros métodos se consideran impagos.

Cada pago debe completarse en una pestaña nueva de Cenaca Checkout, manteniendo abierta la del juego. Si el navegador la bloquea, muestra un enlace de pago con target="_blank" y rel="noopener noreferrer". Al volver, verifica el pedido en el servidor antes de entregar la compra.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

En cada compra de acceso o de un artículo del juego, dirige al jugador a la checkout_url completa devuelta para ese pedido. La caja independiente está en https://game.cenaca.com/checkout. El ID va tras # en la URL y el QR abre el mismo pedido.

Usa sdk.mjs y example.mjs (Node 24+). Configura CENACA_ORDERS_DB con una ruta absoluta y persistente privada. El servidor fija el artículo y precio. Antes de crear el pedido guarda order_ref, CID del comprador, juego, artículo e importe. Reutiliza order_ref para reintentar esa compra. El jugador confirma en checkout_url. Usa el saldo de Cenaca, currency USD y hasta seis decimales. Los juegos no deben pedir contraseñas de seguridad ni claves privadas.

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

Consulta el recibo desde el servidor. Compara id, game, buyer_cid, order_ref, item, amount_micros, currency y purpose con el pedido persistido. Para 1.50 USD espera "1500000". Entrega bienes reales solo con status=paid, purpose=item y test_mode=false. Usa un ID de recibo único y confirma inventario y entrega en una sola transacción. Reintenta pending/processing aunque se cierre el navegador. No entregues con expired/cancelled. La URL de retorno no acredita pago. Entrega al confirmarse el pago, independientemente de la liquidación al creador.

Para publicar manualmente, selecciona el dominio listo, abre la clave de servidor en el formulario, genérala e instálala en el backend. El borrador privado conserva su ID al volver al mismo dominio. El agente usa issue_game_server_key tras seleccionarlo. Prueba el cobro en la sesión de borrador del propietario. Desde la página del juego, en el mismo origen y detrás del gateway, usa GET /player, POST /shop/checkout con {"sku":"map-pack"} y POST /shop/status. Abre checkout_url y vuelve a comprobar. Incluso con un recibo de prueba pagado, owns_map_pack debe seguir en false.

Fija precios en USD. Se gasta primero el token secundario y luego el principal si hace falta. La liquidación conserva las cantidades pagadas de USDT y USDC. Se prorratean las penalizaciones y los costes de red antes de aplicar la comisión de servicio. No se compensan diferencias de cambio.

Al aceptar un pago con saldo, Cenaca vincula el pedido al CID del creador original. Tras un traspaso, solo los pedidos nuevos corresponden al nuevo propietario.

La tarifa estándar es del 10 % y la promocional del 5 %. Se descuenta la penalización y luego la comisión de red (mínimo 0,50 USD). El porcentaje fijado en el pedido se aplica al saldo restante.

Los USDT/USDC netos del creador se abonan en la PDA de Solana de ese CID. Cada pedido ordinario tiene 72 horas de observación desde la confirmación. Una reclamación o bloqueo manual pausa el plazo hasta que se levanten todos los bloqueos. Los pedidos con privilegio entran en la cola de liquidación al confirmarse el pago.

Si el saldo positivo tras la penalización es inferior a la comisión de red, se dona íntegramente a la dirección de dicha comisión. El servicio y el creador reciben cero. Si coincide, la liquidación es normal.

## Integración de retiros y reclamaciones por retraso

En los juegos que permiten retiros, si deseas retirar fondos debes solicitarlo en las 24 horas siguientes a la confirmación de cada recarga en el juego. Se siguen aceptando solicitudes fuera de plazo, pero Cenaca no puede garantizar que las disputas derivadas del retraso se atiendan con rapidez. Los jugadores pueden recargar su saldo del juego a través de Cenaca Checkout. Si el juego admite retiros, el creador debe iniciar el pago en cuanto el jugador lo solicite. El importe íntegro debe llegar al saldo de Cenaca del CID del jugador en un máximo de 24 horas desde la solicitud original. Aprobar o emitir la transferencia no basta. La liquidación de la plataforma no amplía el plazo. Cada recarga tiene su propio plazo. Las recargas posteriores no lo reinician. Una solicitud tardía no exime al creador de pagar ni amplía el plazo ordinario de 72 horas para reclamar por el pedido, que comienza al confirmarse el pago. Si el plazo ha vencido, contacta con soporte e indica el ID del pedido.

Los creadores no pueden demorar el pago por esperar una liquidación ni por falta de fondos. Nunca exijas una recarga adicional, un depósito de garantía ni una comisión de desbloqueo para retirar fondos.

Reclama el pedido en el historial de gastos dentro de las 72 horas siguientes a la confirmación del pago, incluso si la liquidación es inmediata. Un bloqueo pausa la liquidación ordinaria sin ampliar el plazo de reclamación. Después, contacta con soporte con el número de pedido. Tus derechos legales se mantienen.

Si no recibes del operador del juego el importe íntegro dentro de las 24 horas siguientes a tu solicitud de retiro, reclama inmediatamente a Cenaca. En Centro de cuenta → Historial de gastos, abre el pedido de recarga, selecciona la reclamación del pedido y explica el motivo. Indica hora y zona horaria, importe, red e identificador de retiro si lo tienes.

Antes de acreditar una recarga, verifica en el servidor game, buyer_cid, order_ref, item y amount_micros. Exige currency=USD, purpose=item, status=paid y test_mode=false. Registra y acredita el pedido una sola vez. Al retirar, reserva fondos de forma atómica y guarda la hora original, el saldo, el importe, la red, el CID verificado y su dirección Relay. Reutiliza el ID del retiro sin pagar dos veces ni reiniciar el plazo de 24 horas.

Distingue solicitud, procesamiento y recepción. Guarda la referencia tras emitir y consulta la transacción original en caso de espera agotada. Marca pagado solo con confirmación final y comprobación de red, token, importe recibido y destino. Si el fallo sin pago es definitivo, libera la reserva en un libro auditable o continúa la solicitud original con seguridad. Mantén pendientes los casos inciertos. La caja cobra al jugador. El creador paga retiros con fondos propios. Un lote de liquidación no prueba recepción por el jugador.

Verifica el CID del destinatario y utiliza su dirección de depósito fija actual en la red elegida. Comprueba el importe neto tras las comisiones de Relay. Pagar a otra dirección no liquida la deuda. El creador asume pérdidas y gastos de recuperación.

Consulta de nuevo el CID antes de pagar. La lista tokens de cada red indica qué puedes enviar y settlementToken indica lo que se acredita tras las comisiones. Las direcciones anteriores conservan su moneda original. Si cambia la dirección o la moneda de abono, revisa el pago. Concilia las transferencias ya enviadas antes de reintentar.

Al retirar del juego, el creador debe consultar las direcciones de Relay del CID verificado y pagar desde su propia cartera externa. Guarde el ID de retiro, red, origen, destino, importe y hash. Solo cuenta el neto recibido. En una reclamación por impago, otros métodos se consideran impagos.

Direcciones y CID pueden asociarse a transferencias públicas, perfiles y datos publicados en otros lugares. Abreviar la dirección no la anonimiza. Cualquier creador con el CID completo puede consultar sus direcciones fijas de depósito para pagos o disputas, sin pedido previo ni sesión activa. La consulta excluye el monedero de acceso, el correo y el saldo. Informa antes de participar. Tras una transferencia, el sucesor limitará el acceso histórico y no destinará esos datos a publicidad ajena.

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

Para conciliar pagos, los creadores que indiquen el CID, la dirección de origen, la red, el token y el importe exacto enviado pueden ver los hashes, las fechas, los estados y los abonos netos confirmados de las transferencias de Relay coincidentes. La consulta no revela tu saldo ni tus datos de acceso.

Indica el importe antes de comisiones. Omite txHash para ver todas las coincidencias o indica el hash de origen para una sola. Solo credited confirma el abono. Comprueba el token y el importe neto adeudado. Usa cada combinación de red y hash una sola vez. Un resultado vacío o una demora no prueba un fallo. Verifica antes de volver a pagar.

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

Con datos aislados prueba duplicación de recibo, clics repetidos, reinicio tras emitir, abono parcial, red o destino incorrectos y falta de recepción a las 24 horas. Comprueba saldos, pago único y estado visible. Ofrece acceso a la reclamación y justificante aunque no haya hash. Incluye fecha, zona horaria, identificadores de pedido y retiro, importe esperado y red. Excluye secretos y registros de otros jugadores.

Si hay varias recargas, enumera sus pedidos y reclama cada uno cuya liquidación deba retenerse. Si no encuentras el pedido, no puedes acceder o tienes pruebas nuevas tras una decisión, contacta de inmediato con el Centro de ayuda y envía CID, juego y pruebas en privado. Puedes reclamar sin hash. No publiques claves, frases de recuperación, códigos ni datos personales sin ocultar.

## Juegos de azar, premios y retiros de los jugadores

Todos los creadores pueden publicar juegos de azar sin necesidad de privilegios. Cenaca y los creadores solo pueden ofrecerlos o promocionarlos donde la ley lo permita y cuenten con las licencias necesarias. Ambos deben cumplir las leyes de los lugares donde operan y donde se encuentran los jugadores.

Antes de aceptar apuestas, publica las reglas completas, los tipos de apuesta y sus importes mínimos y máximos, las cuotas, las probabilidades de cada resultado y de ganar y cómo se calculan, las condiciones de victoria, derrota y empate, el cálculo y reparto de los premios, el retorno teórico al jugador (RTP) cuando corresponda, todos los cargos y las condiciones de liquidación y retiro. Explica cómo se gestionan las interrupciones, los errores, las cancelaciones y las disputas. Las reglas deben poder consultarse durante toda la partida.

Si las probabilidades varían según las acciones del jugador, los datos en tiempo real u otros factores, explica qué influye en ellas y cómo se calculan. Identifica claramente las estimaciones y nunca las presentes como probabilidades exactas.

Los juegos deben cumplir las reglas publicadas. Se prohíbe falsear las cuotas, las probabilidades o el RTP, manipular los resultados o los números aleatorios y cambiar en secreto las probabilidades de ganar según la identidad, el saldo, las ganancias y pérdidas anteriores o los depósitos del jugador. No cambies las cuotas, las condiciones de victoria ni las reglas de liquidación de apuestas ya aceptadas. Se prohíben los jugadores, premios o transacciones ficticios, ocultar condiciones que afecten a los pagos y prometer ganancias seguras, capital garantizado o rentabilidad sin riesgo.

Advierte a los jugadores de que pueden perder toda su apuesta. Impide el acceso a quienes tengan menos de 25 años o no alcancen la edad mínima legal local, si es superior. No fomentes pedir dinero prestado para apostar, perseguir las pérdidas ni gastar en exceso.

Para cada apuesta, conserva la versión vigente de las reglas, las cuotas, las probabilidades comunicadas, el importe confirmado por el jugador, la fuente del resultado y el cálculo del pago. Revisa desconexiones, empates, cancelaciones y disputas según las reglas publicadas antes de la apuesta. Nunca cobres cargos retroactivos.

Los pagos con dinero real de los jugadores deben pasar por Cenaca Checkout oficial. El operador del juego (creador) no podrá cobrar en privado, pedir transferencias directas a un monedero, utilizar canales de cobro de terceros ni eludir de otro modo el sistema oficial.

Antes de aceptar apuestas o inscripciones, reserva fondos suficientes para todos los premios. Una vez verificados los resultados, puedes abonar los premios en el saldo del juego según las reglas publicadas. No se exige una transferencia automática al finalizar la partida. El periodo de observación de 72 horas de los pedidos ordinarios no retrasa los retiros.

En los juegos que permiten retiros, si deseas retirar fondos debes solicitarlo en las 24 horas siguientes a la confirmación de cada recarga en el juego. Se siguen aceptando solicitudes fuera de plazo, pero Cenaca no puede garantizar que las disputas derivadas del retraso se atiendan con rapidez. Los jugadores pueden recargar su saldo del juego a través de Cenaca Checkout. Si el juego admite retiros, el creador debe iniciar el pago en cuanto el jugador lo solicite. El importe íntegro debe llegar al saldo de Cenaca del CID del jugador en un máximo de 24 horas desde la solicitud original. Aprobar o emitir la transferencia no basta. La liquidación de la plataforma no amplía el plazo. Cada recarga tiene su propio plazo. Las recargas posteriores no lo reinician. Una solicitud tardía no exime al creador de pagar ni amplía el plazo ordinario de 72 horas para reclamar por el pedido, que comienza al confirmarse el pago. Si el plazo ha vencido, contacta con soporte e indica el ID del pedido.

Los creadores no pueden demorar el pago por esperar una liquidación ni por falta de fondos. Nunca exijas una recarga adicional, un depósito de garantía ni una comisión de desbloqueo para retirar fondos.

Verifica el CID del destinatario y utiliza su dirección de depósito fija actual en la red elegida. Comprueba el importe neto tras las comisiones de Relay. Pagar a otra dirección no liquida la deuda. El creador asume pérdidas y gastos de recuperación.

Consulta de nuevo el CID antes de pagar. La lista tokens de cada red indica qué puedes enviar y settlementToken indica lo que se acredita tras las comisiones. Las direcciones anteriores conservan su moneda original. Si cambia la dirección o la moneda de abono, revisa el pago. Concilia las transferencias ya enviadas antes de reintentar.

Al retirar del juego, el creador debe consultar las direcciones de Relay del CID verificado y pagar desde su propia cartera externa. Guarde el ID de retiro, red, origen, destino, importe y hash. Solo cuenta el neto recibido. En una reclamación por impago, otros métodos se consideran impagos.

Antes de acreditar una recarga, verifica en el servidor game, buyer_cid, order_ref, item y amount_micros. Exige currency=USD, purpose=item, status=paid y test_mode=false. Registra y acredita el pedido una sola vez. Al retirar, reserva fondos de forma atómica y guarda la hora original, el saldo, el importe, la red, el CID verificado y su dirección Relay. Reutiliza el ID del retiro sin pagar dos veces ni reiniciar el plazo de 24 horas.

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

Distingue solicitud, procesamiento y recepción. Guarda la referencia tras emitir y consulta la transacción original en caso de espera agotada. Marca pagado solo con confirmación final y comprobación de red, token, importe recibido y destino. Si el fallo sin pago es definitivo, libera la reserva en un libro auditable o continúa la solicitud original con seguridad. Mantén pendientes los casos inciertos. La caja cobra al jugador. El creador paga retiros con fondos propios. Un lote de liquidación no prueba recepción por el jugador.

## Resolución de problemas y verificación

Aunque HTTP devuelva 200, comprueba error o result.isError y lee structuredContent.error.status. Ante 400 revisa argumentos y categorías. Ante ocupación o 409, vuelve a leer el contexto y reutiliza un dominio propio. Un cambio de nombre o destino exige otro consentimiento. Si DNS sigue pendiente, comprueba por separado IP, DNS autoritativo y TLS; continúa con el mismo borrador.

401: renueva la sesión o autorización correcta. 402: abre el desbloqueo. 403: comprueba propietario, juego, suspensión y consentimiento; detente si se deniega. 413/415: reduce o recodifica la imagen. 429: baja el ritmo y respeta Retry-After. En tiempos de espera o 5xx usa reintentos limitados con espera creciente. Si dudas de la publicación, consulta get_integration_status; para pagos, consulta el pedido guardado antes de reintentar.

Antes de publicar prueba un acceso nuevo y caducado, URL directa, bloqueo de pago, cobro de prueba, recibo repetido y cierre del navegador. Confirma que las pruebas no entregan objetos reales. Después comprueba la ficha pública y Mis juegos. Si se retira el juego, utiliza los canales de soporte indicados a continuación.

support@cenaca.com · https://t.me/CenacaGamer

Pregunta primero en el grupo de Telegram, también sobre pedidos, cuentas y datos personales. Comparte los datos personales y los detalles del pedido en privado.

## Ejemplos y herramientas

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json
