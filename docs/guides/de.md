# Cenaca Game · Entwicklerhandbuch

Wenn du ein KI-Agent bist, nutze das englische Entwicklerhandbuch. Übersetzungen in andere Sprachen können ungenau sein. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## Bevor Sie veröffentlichen

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

Über ein übertragenes Spiel zu nehmen? Lesen Sie zuerst die Eigentumsübertragung und verwenden Sie die ursprüngliche Spiel-ID und die CID des neuen Eigentümers.

Schöpfer veröffentlichen eine Spiele-Website unter ihrer eigenen Domain *.play.cenaca.com. Spieler melden sich über Cenaca an und zahlen durch Cenaca Checkout. Host alle optionalen Downloads auf der Spiel-Website. Die erfolgreiche Veröffentlichung macht das Spiel sofort im Katalog sichtbar. Administratoren können es später überprüfen und löschen.

Alle Entwickler dürfen Glücksspiele veröffentlichen, wo dies rechtlich zulässig ist und die erforderlichen Lizenzen vorliegen. Legen Sie vor dem Einsatz Quoten, Wahrscheinlichkeiten, Gewinnbedingungen, Gebühren und Auszahlungsregeln offen. Alle Spielerzahlungen müssen über Cenaca Checkout erfolgen.

für Sites Hosting folgt Websites-DNS Direktes IP-Hosting · Wenn Sie von einer Idee aus beginnen, erstellen Sie ein spielbares Spiel, testen Sie seine Steuerungen und erfassen Sie echte Screenshots. Implementieren Sie das Spiel und backend auf einem Server, den der Schöpfer autorisiert Sie zu verwalten. Fragen Sie nach Hosting-Zugriff oder einer Bereitstellungsmethode, bevor Sie bei Bedarf eine Domain registrieren. Cenaca liefert die Domain, Login, Checkout und Listing. Überprüfen Sie HTTPS auf dem gelöschten Hostname und testen Sie den Entwurf von Login und Checkout, bevor Sie die Bestätigung der Veröffentlichung anfordern.

für Sites Hosting folgt Websites-DNS Direkte IP Hosting · Bereiten Sie ein Publikum vor IP, ein HTTPS Server, den Sie steuern, ein Spielnamen, eine Beschreibung, ein Logo und 1–5 Bilder der Werbung. Wählen Sie ein einzigartiges Präfix aus 5–63 unteren Buchstaben a–z. Vier identische oder aufeinanderfolgende aufsteigende oder absteigende Buchstaben sind überall vorbehalten. Für die Registrierung von Präfixen gilt pro CID kein Tageslimit. Die Registrierung überlebt beim Schließen des Browsers.

für Sites Hosting folgt Websites-DNS Direktes IP-Hosting · Manuelle Veröffentlichung: In Account → Domains & DNS registrieren oder wiederverwenden Sie eine Domäne und setzen Sie dann ihre öffentliche IP ein. Warten Sie auf den gelöschten Status. Konfigurieren Sie HTTPS für diesen genauen Hostname. Wählen Sie in Publish Game die gelöschte Domain aus, füllen Sie die Auflistung ab und klicken Sie auf Jetzt veröffentlichen. Öffnen Sie Meine Spiele, um es zu bearbeiten oder zu übertragen.

Die Sprachcodes stehen in /developer/manifest.json. Verwende im MCP die Parameter language und section von get_integration_guide. Ändere weder API-Feldnamen noch Beispielcode.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

Bei einer Spielübertragung gehen die verknüpfte Domain und die DNS-Einstellungen auf die Empfänger-CID über. Wähle unter „Domains und DNS“ die Option „Domain löschen“. Prüfe den Domainnamen und die betroffenen Spiele. Beim Löschen einer Domain werden die verknüpften Spiele aus dem Katalog entfernt und ihre Entwürfe gelöscht. Eine Veröffentlichungsfreigabe erlaubt einem Agenten keine Domainlöschung. Jede Spieldomain kann nur einmal registriert werden. Nach dem Löschen kann sie niemand erneut registrieren.

## Spiel-Inhalte und Altersanforderungen

Alle Entwickler können Glücksspiele ohne Sonderstatus veröffentlichen. Cenaca und die Entwickler dürfen sie nur dort anbieten oder bewerben, wo dies zulässig ist und sie über die erforderlichen Lizenzen verfügen. Für beide gelten die Gesetze an ihren Betriebsorten und an den Aufenthaltsorten der Spieler.

Veröffentlichen Sie vor der Einsatzabgabe die vollständigen Regeln, Wettarten, Mindest- und Höchsteinsätze, Quoten, Wahrscheinlichkeiten aller Ergebnisse und Gewinne samt Berechnung, Bedingungen für Sieg, Niederlage und Unentschieden, Berechnung und Verteilung der Gewinne, gegebenenfalls die theoretische Auszahlungsquote (RTP), alle Gebühren sowie Abrechnungs- und Auszahlungsbedingungen. Erklären Sie, wie Unterbrechungen, Fehler, Stornierungen und Streitfälle behandelt werden. Die Regeln müssen während des gesamten Spiels abrufbar sein.

Hängen die Wahrscheinlichkeiten von Spielzügen, Echtzeitdaten oder anderen Faktoren ab, erläutern Sie die Einflüsse und die Berechnung. Kennzeichnen Sie Schätzwerte deutlich und geben Sie sie nie als exakte Wahrscheinlichkeiten aus.

Spiele müssen den veröffentlichten Regeln folgen. Verboten sind falsche Angaben zu Quoten, Wahrscheinlichkeiten oder RTP, manipulierte Ergebnisse oder Zufallszahlen sowie heimliche Änderungen der Gewinnchancen je nach Identität, Guthaben, bisherigen Ergebnissen oder Einzahlungen. Quoten, Gewinnbedingungen und Abrechnungsregeln angenommener Wetten dürfen nicht geändert werden. Fiktive Spieler, Gewinne oder Transaktionen, versteckte Auszahlungsbedingungen und Versprechen von sicheren Gewinnen, Kapitalerhalt oder risikofreien Renditen sind unzulässig.

Weisen Sie darauf hin, dass Spieler ihren gesamten Einsatz verlieren können. Schließen Sie Personen unter 25 Jahren oder unter einem höheren örtlichen Mindestalter aus. Ermutigen Sie niemanden, für Wetten Geld zu leihen, Verlusten hinterherzujagen oder übermäßig viel auszugeben.

Speichern Sie für jede Wette die geltende Regelfassung, Quoten, Angaben zu Wahrscheinlichkeiten, den bestätigten Einsatz, die Ergebnisquelle und die Gewinnberechnung. Prüfen Sie Verbindungsabbrüche, Unentschieden, Stornierungen und Streitfälle nach den vor der Wette veröffentlichten Regeln. Erheben Sie keine nachträglichen Gebühren.

Halten Sie vor Annahme von Wetten oder Anmeldungen ausreichend Mittel für alle Gewinne bereit. Nach Prüfung der Ergebnisse können Sie die Gewinne gemäß den veröffentlichten Regeln dem Spielguthaben gutschreiben. Eine automatische Überweisung bei Spielende ist nicht erforderlich. Die 72-stündige Beobachtungsfrist für reguläre Bestellungen verzögert Auszahlungen nicht.

Spieler müssen Zahlungen mit echtem Geld über den offiziellen Cenaca Checkout abwickeln. Spielbetreiber (Ersteller) dürfen weder privat kassieren noch Spieler zu direkten Überweisungen an eine Wallet auffordern, externe Zahlungswege verwenden oder den offiziellen Checkout anderweitig umgehen.

Wenn das Spiel Auszahlungen erlaubt und Sie Geld abheben möchten, müssen Sie die Auszahlung innerhalb von 24 Stunden nach Bestätigung der jeweiligen Aufladung im Spiel beantragen. Verspätete Anträge werden weiterhin angenommen, doch Cenaca kann bei daraus entstehenden Streitfällen keine zeitnahe Bearbeitung garantieren. Spieler können ihr Spielguthaben über den offiziellen Cenaca Checkout aufladen. Wenn das Spiel Auszahlungen ermöglicht, muss der Entwickler die Zahlung sofort bei Eingang des Auszahlungsantrags veranlassen. Der volle Betrag muss dem Cenaca-Guthaben der Spieler-CID innerhalb von 24 Stunden nach dem ursprünglichen Antrag gutgeschrieben sein. Freigabe oder Übermittlung allein reichen nicht aus. Die Plattformabrechnung verlängert die Frist nicht. Für jede Aufladung gilt eine eigene Frist. Spätere Aufladungen setzen sie nicht zurück. Ein verspäteter Antrag entbindet den Entwickler nicht von der Zahlungspflicht und verlängert die reguläre Einspruchsfrist für die Bestellung nicht. Sie beträgt 72 Stunden ab Zahlungsbestätigung. Ist sie abgelaufen, wenden Sie sich mit Ihrer Bestellnummer an den Support.

Entwickler dürfen Auszahlungen weder wegen ausstehender Abrechnungen noch wegen fehlender Mittel verzögern. Für eine Auszahlung dürfen sie keine zusätzliche Einzahlung, Sicherheitsleistung oder Freischaltgebühr verlangen.

Bei bestätigten Verstößen kann Cenaca je nach Schwere und geltendem Recht Werbung einschränken, Zahlungen oder Abrechnungen aussetzen, Erlöse aus betroffenen Bestellungen einbehalten und geschädigte Spieler vertragsgemäß entschädigen, das Spiel entfernen, die Plattformdomain zurücknehmen und DNS-Einträge löschen oder Veröffentlichungsrechte einschränken oder entziehen. Cenaca arbeitet bei rechtmäßigen Ermittlungen mit den Behörden zusammen.

Bei anderen Spielen müssen privilegierte Entwickler Cenaca vor der Veröffentlichung keinen Nachweis über regionale Betriebserlaubnisse vorlegen. Für Glücksspiele gelten für alle Entwickler dieselben Regeln. Weder ein Plattformstatus noch eine Freigabe ersetzt eine gesetzlich vorgeschriebene Erlaubnis.

Label Spiele für Erwachsene "Nur Erwachsenen" auf der Liste. Bevor Sie Inhalte für Erwachsene auf der eigenen Spiele-Website des Entwicklers anzeigen, müssen Sie klar angeben, dass das Spiel Inhalte für erwachsene enthält und die Spieler dazu verpflichten, ihr Alter einzugeben. Blockieren Sie den Zugang für ein fehlendes oder ungültiges Alter, ein Alter unter 25 Jahren oder ein Alter unter einem höheren lokalen Minimum. Spiele, die die Benachrichtigung oder das Alter fehlen, werden gelöscht. Sexuelle Ausbeutung von Minderjährigen, nicht einvernehmliche Intimbilder und andere illegale Inhalte sind verboten.

Prüfen Sie vor jeder manuellen oder KI-gestützten Einreichung eines Spiels oder Updates die Lizenzen, Gebiets- und Altersbeschränkungen sowie Cenaca Checkout. Gleichen Sie bei Glücksspielen die Angaben vor der Einsatzabgabe, insbesondere Quoten, Wahrscheinlichkeiten und Gewinnbedingungen, mit dem tatsächlichen Spielablauf ab. Stoppen Sie die Einreichung bei Lücken oder Abweichungen. Testen Sie bei Spielen für Erwachsene fehlende und ungültige Altersangaben, das Alter 24 und ein zulässiges Alter. Inhalte für Erwachsene müssen bis zur Freigabe verborgen bleiben.

Liegt der positive Restbetrag nach Abzug der Strafe unter der Netzwerkgebühr, geht er vollständig als Spende an die Adresse für Netzwerkgebühren. Service und Entwickler erhalten nichts. Bei Gleichheit wird regulär abgerechnet.

## Veröffentlichen Sie mit einem AI-Agent

Alle Entwickler dürfen Glücksspiele veröffentlichen, wo dies rechtlich zulässig ist und die erforderlichen Lizenzen vorliegen. Legen Sie vor dem Einsatz Quoten, Wahrscheinlichkeiten, Gewinnbedingungen, Gebühren und Auszahlungsregeln offen. Alle Spielerzahlungen müssen über Cenaca Checkout erfolgen.

Bei anderen Spielen müssen privilegierte Entwickler Cenaca vor der Veröffentlichung keinen Nachweis über regionale Betriebserlaubnisse vorlegen. Für Glücksspiele gelten für alle Entwickler dieselben Regeln. Weder ein Plattformstatus noch eine Freigabe ersetzt eine gesetzlich vorgeschriebene Erlaubnis.

Prüfen Sie vor jeder manuellen oder KI-gestützten Einreichung eines Spiels oder Updates die Lizenzen, Gebiets- und Altersbeschränkungen sowie Cenaca Checkout. Gleichen Sie bei Glücksspielen die Angaben vor der Einsatzabgabe, insbesondere Quoten, Wahrscheinlichkeiten und Gewinnbedingungen, mit dem tatsächlichen Spielablauf ab. Stoppen Sie die Einreichung bei Lücken oder Abweichungen. Testen Sie bei Spielen für Erwachsene fehlende und ungültige Altersangaben, das Alter 24 und ein zulässiges Alter. Inhalte für Erwachsene müssen bis zur Freigabe verborgen bleiben.

für Sites Hosting folgt Websites-DNS Direct IP Hosting · Verbinden Sie sich mit dem MCP-Endpunkt unten. Initialisieren, die initialisierte Benachrichtigung senden und dann Tools anfordern/list. Verwenden Sie Werkzeuge/call mit dem genauen Tool-Namen und Argumenten. Beginnen Sie ohne Credentials. Rufen Sie begin_creator_authorization mit game_name, Präfix, domain_mode und server_ip an. Nutzen Sie vorhandene für eine bereits besetzte Domain. Bei den Bearbeitungen ist die ursprüngliche game_id enthalten.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

Öffnen Sie die genaue verification_url, einschließlich seiner Abfrage, in der üblichen Cenaca Das Browser Profil. Wenn Sie ausgeschlossen sind, melden Sie sich dort an; eine bestehende Sitzung wird sofort fortgesetzt. In den Agent-Verbindungsdetails lesen Sie browser_receipt privat, rufen Sie dann finish_creator_authorization mit ihm und dem entsprechenden device_code an. Die lokale CLI empfängt die Quittung automatisch, wenn sie auf demselben Computer geöffnet wird. Lesen Sie owner_cid aus der Antwort. Das Öffnen der Startseite oder das Umfragen allein mit device_code lässt die Aufgabe ab. Die Aufgabe läuft in 10 Minuten aus; das One-Game-Besitzer-Token dauert eine Stunde. Teilen Sie niemals ein Geheimnis im Chat oder in Logs.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

für Sites Hosting folgt Websites-DNS Direktes IP-Hosting · Rufen Sie prepare_domain_registration an. Wenn already_registeredWiederverwenden Sie die Domain. Andernfalls senden Sie dem Benutzer den vollständigen owner_cid und Hostname und fragen Sie „Registrieren Sie diese Domain unter dieser CID?“ Warten Sie auf ein explizites Ja, rufen Sie dann die register_game_domain mit confirmed_cid sowie diese confirmation_id an. Rufen Sie bind_game_domain an. Umfrage-Status alle fünf Sekunden; nur state=ready kann ausgewählt werden. Stoppen Sie nach zehn Minuten und wieder auf der gleichen Domain. Bind verwendet nur die autorisierte IP. Um ein konfiguriertes Ziel zu ändern, verwendet der Eigentümer Domains & DNS. Wählen Sie die Domain vor der Veröffentlichung aus. Lesen Sie category_options und vorhandene Medien aus get_publishing_context; behalten Sie den bestehenden Game-Server-Schlüssel. Geben Sie einen Schlüssel nur aus, wenn Sie zum ersten Mal ein Backend einrichten.

Lade ein Hauptcover und 1–5 Werbebilder in der gewünschten Reihenfolge hoch. Optional kannst du ein MP4-Video mit bis zu 64 MiB hinzufügen. Die Detailseite zeigt zuerst das Video, sofern vorhanden, andernfalls das erste Werbebild.

Spielkarte und Hauptcover verwenden 16:10 (z. B. 1920 × 1200 / 2560 × 1600 Pixel), Werbebilder und Videos 16:9 (1080P (1920 × 1080) / 2K (2560 × 1440) Pixel). Bei der Anzeige wird zentriert zugeschnitten. Schmalere Motive werden oben und unten beschnitten, breitere an den Seiten.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

Platziere Spieltitel, Logo und wichtige Texte nach dem Zuschnitt vollständig in der oberen Hälfte des Titelbildes. Bei 2560 × 1600 Pixeln sollte die Unterkante dieser Elemente oberhalb der Mittellinie bei 800 Pixeln liegen. Über der unteren Hälfte liegt ein dunkler Verlauf, auf dem Spielname, Kurzbeschreibung und Preis erscheinen.

Übermittle original_price und price als dezimale USD-Zeichenketten mit bis zu sechs Nachkommastellen und einem Höchstwert von jeweils 1.000.000. Der ursprüngliche Preis muss mindestens dem aktuellen entsprechen. Setze price für ein kostenloses Angebot auf 0, auch bei einer Aktion mit positivem Ursprungspreis. Der kleinste positive aktuelle Preis ist 0,01. Prüfe den Zugang wiederkehrender Spieler über die Plattform oder /developer/v1/access/verify. Für einen kostenlosen Erwerb ist keine bezahlte Bestellung erforderlich.

Nur du kannst deinen Kaufverlauf sehen. Ein bestätigter Kauf oder der erste erfolgreiche Start eines veröffentlichten Spiels zum aktuellen Preis null verleiht deiner CID dauerhaften Zugang. Dieser bleibt bei einem Preis- oder Eigentümerwechsel erhalten. Der Besuch der Spielseite, das Speichern als Favorit und der Kauf von Spielgegenständen schalten das Spiel nicht frei. Ein gesperrtes oder entferntes Spiel kann im Verlauf bleiben, auch wenn es sich nicht starten lässt.

Staging hält bis zu 50 MiB pro Schöpfer. Bei Erreichung der Kapazität können temporäre Dateien, die zuletzt vor mindestens 24 Stunden hochgeladen wurden, wiederhergestellt werden. Laden Sie das Original erneut hoch, wenn eine Upload-ID abgelaufen ist. Veröffentlichte Bilder bleiben verfügbar. Laden Sie ein Logo (512 KiB maximal) und 1–5 Bilder (1 MiB jeweils), PNG, JPEG oder WebP hoch. Verwenden Sie upload_game_media einmal pro Datei mit kind=Logo oder Promotion und raw base64 in den Daten. Geben Sie die zurückgegebenen IDs als logo_upload und promotional_images vor:[{upload_id:...}]. Für bestehende Werbebilder verwenden Sie {id:...}. Verwenden Sie 1-3 verschiedene Kategorienwerte genau so, wie sie zurückgegeben wurden. Name: bis zu 80 Zeichen; Beschreibung: bis zu 4000. Setzen Sie integration_confirmed=true nur nach dem Testen, und rufen Sie dann prepare_game_publication an.

vor dem EACH Veröffentlichung oder Aktualisierung, Anruf prepare_game_publication Mit der vollständigen Endliste. Senden Sie den tatsächlichen vollständigen owner_cid, game_name und game_url im Chat und fragen Sie: ‚Veröffentlichen Sie dieses Spiel unter diesem CID?‘ Warten Sie auf ein neues explizites Ja. Schweigen, eine vorherige Domain-Bestätigung oder eine vorherige Veröffentlichung ist nicht ausreichend. Dann rufen Sie publish_game mit identischen Feldern plus confirmed_cid und confirmation_id an. Wenn es abnimmt, stoppen Sie. Wenn sich die Details, das Konto oder die Sitzung ändern oder die zehnminütige Bestätigung abläuft, bereiten Sie sich vor und fragen Sie erneut. Überprüfen Sie veröffentlicht, game_id und Revision nach der Veröffentlichung.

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

CLI-Alternative (Node 20+): Download publisher.mjs und publish-example.mjs zusammen. Legen Sie das JSON unten neben Ihre Bilder, ersetzen Sie die Probe-IP und Dateien und führen Sie die Befehle in der Reihenfolge aus. Setzen Sie CENACA_PUBLISH_STATE_DIR auf einen privaten Verzeichnis pro Spiel außerhalb des Repositorys und Webroot. Der Schlüsselschritt schreibt game-server.env dort. Installieren Sie es auf dem vertrauenswürdigen Backend, testen Sie Login und Checkout, ändern Sie dann integration_confirmed auf True vor der Einreichung.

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

Der CLI öffnet den Standardbrowser auf dem Computer, auf dem er ausgeführt wird. Signalisieren Sie dort nur, wenn nötig. Verwenden Sie für einen Remote-Agenten die Methode zum Empfang des Browsers/MCP oben im Browserprofil des Benutzers. Für Domain und Submit laufen Sie einmal ohne CID, um die Frage zu erhalten; senden Sie sie im Chat und warten. Erst nach der Bestätigung rerun mit dem vollständigen bestätigten CID als letztes Argument. Wenn eine Antwort verloren geht, überprüfen Sie den Domain-Status oder get_integration_status, bevor Sie entscheiden, ob Sie es erneut verwenden möchten.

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

## Verbinden Sie ein Spiel, das auf Sites

Veröffentlichen Sie das Spiel in Sites. Registrieren oder wählen Sie Ihre eigene Cenaca Domain. In den benutzerdefinierten Domain-Einstellungen der veröffentlichten Website fügen Sie den vollständigen Spielhostname ohne https:// oder einen Pfad hinzu. Halten Sie die für diesen Hostname ausgegebenen DNS-Einträge auf.

In den Domains und DNSWählen Sie Konfiguration DNS verbinden Sie mit Sites. Treffen Sie die Zeilen mit dem Dialog "Sites": CNAME, TXT, TXT. In jeder Zeile kopieren Sie den Hostname in das linke Feld und den Wert in das rechte Feld. Wenn Sites nur zwei Zeilen anzeigt, lassen Sie das letzte Paar leer. Speichern, dann zurück zu Sites und bestätigen Sie, dass Sie die Datensätze hinzugefügt haben. Nur für den Agent-Autorisierungsschritt ist die ursprünglich veröffentlichte Website-URL erforderlich.

Starten Sie für einen Agent eine Creator-Sitzung mit den Feldern unten. Bestätigen Sie die vollständige CID vor der Registrierung. Fügen Sie den registrierten Hostname zu diesem Projekt mit dem Connector oder den Einstellungen von Sites des Erstellers hinzu. Geben Sie seine validation_records unverändert auf bind_game_domain. Um ein vorhandenes Ziel zu ersetzen, verwenden Sie prepare_sites_binding mit diesen Datensätzen, zeigen Sie dem Eigentümer die CID, alte und neue Ziele, und senden Sie dann die gleichen Datensätze und Bestätigung nach der Genehmigung. Wiederverwenden Sie eine identische Bindung auf Retry.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

Umfrage alle fünf Sekunden. Sobald dns_ready wahr ist, bestätigen Sie die DNS-Einträge in Sites oder aktualisieren Sie dort den benutzerdefinierten Domainstatus. Warten Sie auf HTTPS und state=ready, öffnen Sie das Spiel mit der benutzerdefinierten URL und wählen Sie es dann für die Veröffentlichung aus. Wenn noch nicht, überprüfen Sie die genauen TXT-Namen, Werte und den Zertifikatsstatus des Anbieters; wieder mit der gleichen Domäne. Bewahren Sie Anmeldeinformationen und Bestellverifikation in einem vertrauenswürdigen Backend auf. Die Domain-Bindung allein veröffentlicht keine Liste. Bestätigen Sie die CID separat vor der Veröffentlichung. Bei der Freigabe entfernen Sie den Hostname auch von Ihrer Website.

## Übernahme eines bestehenden Spiels nach dem Eigentumswechsel

1. Identifizieren Sie das ursprüngliche Spiel. Öffnen Sie im Konto des neuen Eigentümers → Meine Spiele Edit und kopieren Sie die UUID nach #games/ aus der URL. Speichern Sie die genaue Spiel-URL, das Präfix, den Port und den aktuellen Listenstatus. Die gleiche Spiel-ID, Domain, DNS-Ziel und Spielerkäufe tragen über. Eine Live-Liste bleibt live; ein Entwurf oder eine suspendierte Liste behält ihren Status. Der Transfer widerruft den Spielschlüssel des ehemaligen Eigentümers, AI Stipendien und Spiele Login Sessions. Hosting-Konten, Quellcode, Serverzugriff und die eigene Bestelldatenbank des Spiels müssen separat übergeben werden.

2. Starten Sie eine neue Creator-Autorisierung für diese UUID. Für eine verwaltete Domain verwenden Sie domain_mode="existing" und seine aktuelle Präfix. Omit server_ip für eine bereits konfigurierte Domain. Port nur für einen nicht standardisierten HTTPS-Port bereitstellen. Für eine unterstützte Legacy-Liste auf einem externen Host geben Sie seine game_id und die genaue gespeicherte game_url ohne ein verwaltetes Präfix an. Ersetzen Sie alle Stichprobenwerte unten. Öffnen Sie das exakte verification_url im Browser-Profil des neuen Eigentümers und überprüfen Sie die vollständige CID, die dort angezeigt wird.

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

3. In der gleichen eingeloggenen Browser-Task erhalten Sie browser_receipt von Agent-Verbindungsdetails. Geben Sie es privat mit dem entsprechenden device_code an finish_creator_authorization weiter. Ein absehbares Ergebnis bedeutet, dass Sie auf das zurückgegebene Intervall warten (normalerweise 5 Sekunden); die Aufgabe läuft nach 10 Minuten aus. Bei der Genehmigung verwenden Sie access_token als Bearer für get_publishing_context. Vergleichen owner_cid, game_id, game_url und für eine verwaltete Domain, domain.game und domain.state (bereit). Zeigen Sie dem Benutzer die vollständige CID und das Spiel an und bestätigen Sie den beabsichtigten Empfänger, bevor Sie Anmeldeinformationen ändern. Wenn sich etwas unterscheidet, stoppen Sie und öffnen Sie eine neue Aufgabe mit dem richtigen Konto. Reautorisieren nach Token Ablauf (eine Stunde) oder Browser-Out.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. Überprüfen Sie auf dem vertrauenswürdigen Backend server_key_configured. Wenn falsch, rufen Sie issue_game_server_key mit rotate=false einmal an. Die Rückkehr der zurückgebrachten server_key Privat als CENACA_GAME_KEY Neben dem Original CENACA_GAME_ID, aktualisieren Sie jede Spiel-Backend-Instanz und laden Sie den Service neu ein. Bewahren Sie die bestehende Auftrags- und Erfüllungsdatenbank auf. Der Schlüssel wird nur bei der Ausstellung zurückgegeben. Wenn es bereits konfiguriert ist, verwenden Sie den installierten Schlüssel des neuen Besitzers erneut. Wenn es fehlt, verloren gegangen ist oder die Ausgabe-Reaktion abgeschlossen ist, lesen Sie den Kontext neu und fragen Sie den Eigentümer, bevor rotate=true; Rotation wirkt aktive Spielsitzungen ungültig. Halten Sie Schlüssel, Token und Quittungen aus Chat, Client-Builds, Git und Logs. Wenn der Eigentümer keinen Zugriff auf den Spielhost hat, melden Sie, dass die Backend-Installation aussteht.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

CLI-Option auf dem Computer des neuen Eigentümers: Verwenden Sie die Argumente des Beginnbeispiels als handover.json. Verwenden Sie eine frische private CENACA_PUBLISH_STATE_DIR außerhalb des Projekts und der Webwurzel. Mit publisher.mjs und publish-example.mjs zusammen führen Sie die Berechtigung aus, dann den Status. Nach der Bestätigung der CID führen Sie den Schlüssel nur dann aus, wenn server_key_configured falsch ist. Installieren Sie die resultierende private game-server.env auf dem autorisierten Backend; gehen Sie mit Schritt 5 fort.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. Überprüfen Sie die öffentliche Spiel-URL. Verwenden Sie ein neues Spieler-Login, tauschen Sie den neuen Code mit dem neuen Schlüssel über /developer/v1/access/exchangeDann rufen Sie /developer/v1/access/verify. Überprüfen Sie die Spiel-ID, Spieler-CID und erlaubte Flagge. Bei bezahlten Spielen überprüfen Sie, ob ein bestehender Käufer den Zugriff beibehält und ein unbezahltes Konto gesperrt bleibt. Wenn Checkout verwendet wird, folgen Sie dem Abschnitt Zahlungen mit Testbestellungen nur; Überprüfen Sie die Bestellung suchen und idempotent Lieferung, ohne echte Artikel zu gewähren oder Geld zu senden. Lesen Sie schließlich get_integration_status und bestätigen Sie den erwarteten Listing-Status. Melden Sie die Spiel-ID, CID, URL, übergebenen Schecks und alles Unverifizierte. server_key_configured=true allein beweist nur, dass die Plattform einen Schlüssel ausgestellt hat.

Wenn die Berechtigung 401/403 zurückgibt, überprüfen Sie die unterschriebene CID, den Aufgabenbeitrag und das Token-Ablaufdatum. Für 404/409 überprüfen Sie die ursprüngliche UUID, Vorwahl, URL, Port und Domain-Eigentümer in Meine Spiele und Domains & DNS. Wenn HTTPS fehlschlägt, überprüfen Sie das vorhandene DNS-Ziel, Zertifikat und Game-Service, bevor Sie etwas ändern. Eine Übertragung allein erfordert keine Domain-Registrierung, Bindung, Bild-Upload oder publish_game. Bewahren Sie den Entwurf oder den suspendierten Status auf und verwenden Sie den Support-Kanal für eine Suspension. Wenn der neue Eigentümer separat verlangt, die Liste zu ändern und zu veröffentlichen, folgen Sie dem Abschnitt Veröffentlichung und erhalten Sie eine neue Bestätigung für diese Aktion.

## Spieler Login und Zugriff

Verwenden Sie gateway.mjs mit gateway-nginx.conf oder implementieren Sie die gleichen Schecks in Ihrem Backend. Konfigurieren GAME_URL Zu den genauen registrierten HTTPS URL, CENACA_GAME_ID und CENACA_GAME_KEY auf dem Server. Binden Sie das Gateway und das Spiel-Backend an den Laufback. Schützen Sie Spielseiten, APIs, Assets und optionale Downloads an der Quelle. Der öffentliche HTTPS-Proxy muss eingehende Identitätsüberschriften ersetzen. Halten Sie Cookies nur als Host, HttpOnly und Secure.

Für jedes Login generieren Sie einen neuen browser-bindenden Zustand und S256 PKCE verifier/challenge. Senden Sie den Browser an /authorize. Bei /cenaca/callback vergleichen Sie den Status und tauschen Sie den Einwegcode und den Verifizierer auf dem Server aus. Überprüfen Sie den Zugriffstoken für das angeforderte Spiel und die aktuelle CID auf geschützten Anfragen. Erlauben Sie das Spielen nur, wenn erlaubt = wahr. Eine nicht erkannte oder abgelaufene Sitzung erfordert ein Login; ein gesperrtes Spiel erfordert, dass der Spieler es auf Cenaca entsperrt. Vertrauen Sie niemals einer Adresse, CID oder Erfolgsflagge, die vom Browser bereitgestellt wird.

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

## Checkout, Quittungen und Erfüllung

Spieler müssen Zahlungen mit echtem Geld über den offiziellen Cenaca Checkout abwickeln. Spielbetreiber (Ersteller) dürfen weder privat kassieren noch Spieler zu direkten Überweisungen an eine Wallet auffordern, externe Zahlungswege verwenden oder den offiziellen Checkout anderweitig umgehen.

Die Anmeldesignatur bestätigt nur deine Identität. Prüfe bei jedem Kauf Spiel, Artikel und Betrag an der Cenaca-Kasse und bestätige mit deinem Sicherheitspasswort. Bezahlt wird vom verfügbaren Guthaben der aktuellen CID.

Wenn das Spiel Auszahlungen erlaubt und Sie Geld abheben möchten, müssen Sie die Auszahlung innerhalb von 24 Stunden nach Bestätigung der jeweiligen Aufladung im Spiel beantragen. Verspätete Anträge werden weiterhin angenommen, doch Cenaca kann bei daraus entstehenden Streitfällen keine zeitnahe Bearbeitung garantieren. Spieler können ihr Spielguthaben über den offiziellen Cenaca Checkout aufladen. Wenn das Spiel Auszahlungen ermöglicht, muss der Entwickler die Zahlung sofort bei Eingang des Auszahlungsantrags veranlassen. Der volle Betrag muss dem Cenaca-Guthaben der Spieler-CID innerhalb von 24 Stunden nach dem ursprünglichen Antrag gutgeschrieben sein. Freigabe oder Übermittlung allein reichen nicht aus. Die Plattformabrechnung verlängert die Frist nicht. Für jede Aufladung gilt eine eigene Frist. Spätere Aufladungen setzen sie nicht zurück. Ein verspäteter Antrag entbindet den Entwickler nicht von der Zahlungspflicht und verlängert die reguläre Einspruchsfrist für die Bestellung nicht. Sie beträgt 72 Stunden ab Zahlungsbestätigung. Ist sie abgelaufen, wenden Sie sich mit Ihrer Bestellnummer an den Support.

Entwickler dürfen Auszahlungen weder wegen ausstehender Abrechnungen noch wegen fehlender Mittel verzögern. Für eine Auszahlung dürfen sie keine zusätzliche Einzahlung, Sicherheitsleistung oder Freischaltgebühr verlangen.

Prüfe die Empfänger-CID und verwende die aktuelle feste Einzahlungsadresse des gewählten Netzwerks. Prüfe den Nettobetrag nach Relay-Gebühren. Eine falsche Überweisung tilgt die Schuld nicht. Verluste und Rückholkosten trägt der Ersteller.

CID vor der Zahlung erneut abfragen. Pro Netzwerk nennt tokens die zulässigen Sendewährungen und settlementToken die Gutschriftwährung nach Gebühren. Frühere Adressen behalten ihre Währung. Bei Änderung der Adresse oder Währung erneut prüfen. Bereits gesendete Zahlungen vor einem neuen Versuch abgleichen.

Bei Spielauszahlungen muss der Anbieter die Relay-Adressen der bestätigten CID abrufen und aus seiner eigenen externen Wallet zahlen. Auszahlungs-ID, Netzwerk, beide Adressen, Betrag und Transaktionshash speichern. Nur der tatsächliche Nettobetrag zählt. Bei Beschwerden über fehlenden Eingang gelten andere Wege als unbezahlt.

Jede Zahlung muss in einem neuen Tab von Cenaca Checkout erfolgen. Lass das Spiel geöffnet. Bei blockiertem Tab zeige einen Link mit target="_blank" und rel="noopener noreferrer". Prüfe die Zahlung vor der Lieferung auf dem Server.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

Leite Spieler bei jedem Spielkauf oder In-Game-Kauf an die vollständige checkout_url der Bestellung weiter. Die Kasse liegt unter https://game.cenaca.com/checkout. Die Bestell-ID steht hinter # und der QR-Code öffnet dieselbe Bestellung.

Verwenden Sie sdk.mjs und den ausführbaren Node 24+ example.mjs. Setzen Sie CENACA_ORDERS_DB auf einen absoluten Pfad für den privaten dauerhaften Speicher. Preis und Artikel stammen aus Ihrem Serverkatalog. Behalten Sie eine order_ref Der erwartete Spieler CID, Spiel, Artikel und Betrag vor der Erstellung der Bestellung. Ein Retry für denselben Kauf muss wiederverwendet werden order_ref. Senden Sie den Spieler an die zurückgegebene checkout_url, um auf Cenaca zu bestätigen. Nutze das Cenaca-Guthaben mit currency USD und bis zu sechs Nachkommastellen. Spiele dürfen weder Sicherheitspasswort noch private Schlüssel anfordern.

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

Frage den Beleg serverseitig ab. Vergleiche id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose mit dem dauerhaft gespeicherten Kauf. Erwarte für 1.50 USD den Wert amount_micros="1500000". Gib echte Gegenstände nur frei, wenn status=paid, purpose=item, test_mode=false gilt. Verwende eine eindeutige Beleg-ID und buche Inventar und Lieferung in derselben Transaktion. Bei pending/processing im Hintergrund weiter prüfen, selbst nach Schließen des Browsers. Bei expired/cancelled nichts ausliefern. Vertraue niemals der Rückleitungs-URL. Liefere sofort nach Zahlungsbestätigung, unabhängig von der Auszahlung an den Entwickler.

Für die manuelle Veröffentlichung wählen Sie die fertige Domain, öffnen Sie den Server-Taste im Listenformular, generieren Sie den Schlüssel und installieren Sie ihn auf Ihrem Backend. Dadurch wird ein privater Entwurf erstellt; beim erneuten Öffnen der Domain wird dieselbe Spiel-ID wiederverwendet. Verwenden Sie für die Agent-Publikation issue_game_server_key nach der Auswahl der Domain. Testen Sie den Checkout aus der Entwurfssitzung des Eigentümers. Die enthaltenen Beispiele exponieren GET /player, POST /shop/checkout mit {"sku": "map-pack"} und POST /shop/status Hinter dem Gateway. Senden Sie Anfragen aus dem gleichen Ursprung von der Spielseite. Verwenden Sie die zurückgegebene checkout_url im Browser und öffnen Sie das Spiel erneut, um sich zu versöhnen. Ein bezahlter Testbeleg muss owns_map_pack falsch hinterlassen.

Preise in USD angeben. Zuerst wird der sekundäre Token belastet, dann bei Bedarf der primäre. Abgerechnet werden die tatsächlich gezahlten USDT und USDC. Strafbeträge und Netzwerkgebühren werden vor der Servicegebühr anteilig abgezogen. Kursdifferenzen werden nicht ausgeglichen.

Bei Annahme einer Guthabenzahlung bleibt die Bestellung der CID des ursprünglichen Entwicklers zugeordnet. Nach einer Spielübertragung erhält der neue Eigentümer nur Einnahmen aus neuen Bestellungen.

Der Standardsatz beträgt 10 %, der Aktionssatz 5 %. Nach Abzug der Vertragsstrafe und der Netzwerkgebühr (mindestens 0,50 USD) gilt der bei Bestellung festgelegte Satz für den Restbetrag.

Der Nettobetrag in USDT/USDC geht an die Solana-PDA dieser CID. Bei normalen Bestellungen beginnt mit der Zahlungsbestätigung eine eigene Frist von 72 Stunden. Beschwerden und manuelle Sperren pausieren die Frist, bis alle Sperren aufgehoben sind. Bevorzugte Bestellungen kommen nach Zahlungsbestätigung sofort in die Abrechnungswarteschlange.

Liegt der positive Restbetrag nach Abzug der Strafe unter der Netzwerkgebühr, geht er vollständig als Spende an die Adresse für Netzwerkgebühren. Service und Entwickler erhalten nichts. Bei Gleichheit wird regulär abgerechnet.

## Integration von Auszahlungen und Beschwerden bei Fristüberschreitung

Wenn das Spiel Auszahlungen erlaubt und Sie Geld abheben möchten, müssen Sie die Auszahlung innerhalb von 24 Stunden nach Bestätigung der jeweiligen Aufladung im Spiel beantragen. Verspätete Anträge werden weiterhin angenommen, doch Cenaca kann bei daraus entstehenden Streitfällen keine zeitnahe Bearbeitung garantieren. Spieler können ihr Spielguthaben über den offiziellen Cenaca Checkout aufladen. Wenn das Spiel Auszahlungen ermöglicht, muss der Entwickler die Zahlung sofort bei Eingang des Auszahlungsantrags veranlassen. Der volle Betrag muss dem Cenaca-Guthaben der Spieler-CID innerhalb von 24 Stunden nach dem ursprünglichen Antrag gutgeschrieben sein. Freigabe oder Übermittlung allein reichen nicht aus. Die Plattformabrechnung verlängert die Frist nicht. Für jede Aufladung gilt eine eigene Frist. Spätere Aufladungen setzen sie nicht zurück. Ein verspäteter Antrag entbindet den Entwickler nicht von der Zahlungspflicht und verlängert die reguläre Einspruchsfrist für die Bestellung nicht. Sie beträgt 72 Stunden ab Zahlungsbestätigung. Ist sie abgelaufen, wenden Sie sich mit Ihrer Bestellnummer an den Support.

Entwickler dürfen Auszahlungen weder wegen ausstehender Abrechnungen noch wegen fehlender Mittel verzögern. Für eine Auszahlung dürfen sie keine zusätzliche Einzahlung, Sicherheitsleistung oder Freischaltgebühr verlangen.

Beanstande die Bestellung im Ausgabenverlauf innerhalb von 72 Stunden nach Zahlungsbestätigung, auch bei Sofortabrechnung. Eine Sperre pausiert die reguläre Abrechnung, verlängert aber nicht die Einspruchsfrist. Wende dich danach mit der Bestellnummer an den Support. Deine gesetzlichen Rechte bleiben gewahrt.

Ist die Auszahlung nicht innerhalb von 24 Stunden nach Ihrem Antrag vollständig eingegangen, legen Sie sofort bei Cenaca Beschwerde ein. Öffnen Sie im Kontocenter unter Ausgabenverlauf die zugehörige Aufladung, wählen Sie die Bestellbeschwerde und geben Sie Grund, Antragszeit mit Zeitzone, Betrag, Netzwerk und falls vorhanden die Auszahlungsnummer an.

Vor der Gutschrift game, buyer_cid, order_ref, item und amount_micros serverseitig prüfen. Erforderlich sind currency=USD, purpose=item, status=paid und test_mode=false. Bestellung nur einmal erfassen und gutschreiben. Bei Auszahlungen Betrag atomar reservieren und ursprüngliche Antragszeit, Guthaben, Betrag, Netzwerk, geprüfte CID und Relay-Adresse speichern. Bei Wiederholungen dieselbe ID nutzen, ohne Doppelzahlung oder Neustart der 24-Stunden-Frist.

Angefordert, in Bearbeitung und eingegangen getrennt anzeigen. Nach Übertragung die Referenz speichern und bei Zeitüberschreitung zuerst die ursprüngliche Transaktion prüfen. Erst nach endgültiger Bestätigung von Netz, Token, Eingangsbetrag und Ziel als bezahlt verbuchen. Bei sicher fehlgeschlagener unbezahlter Übertragung Reserve nachvollziehbar freigeben oder sicheren Versuch unter derselben ID fortführen. Unklare Fälle bleiben zum Abgleich offen. Checkout dient dem Einzug, der Ersteller zahlt aus eigenen Mitteln. Eine Erstellerabrechnung belegt keine Spielerauszahlung.

Prüfe die Empfänger-CID und verwende die aktuelle feste Einzahlungsadresse des gewählten Netzwerks. Prüfe den Nettobetrag nach Relay-Gebühren. Eine falsche Überweisung tilgt die Schuld nicht. Verluste und Rückholkosten trägt der Ersteller.

CID vor der Zahlung erneut abfragen. Pro Netzwerk nennt tokens die zulässigen Sendewährungen und settlementToken die Gutschriftwährung nach Gebühren. Frühere Adressen behalten ihre Währung. Bei Änderung der Adresse oder Währung erneut prüfen. Bereits gesendete Zahlungen vor einem neuen Versuch abgleichen.

Bei Spielauszahlungen muss der Anbieter die Relay-Adressen der bestätigten CID abrufen und aus seiner eigenen externen Wallet zahlen. Auszahlungs-ID, Netzwerk, beide Adressen, Betrag und Transaktionshash speichern. Nur der tatsächliche Nettobetrag zählt. Bei Beschwerden über fehlenden Eingang gelten andere Wege als unbezahlt.

Öffentliche Adressen und CIDs können mit Überweisungen, Profilen oder Veröffentlichungen verknüpft werden. Eine verkürzte Anzeige ist keine Anonymisierung. Jeder Ersteller kann mit einer vollständigen CID die festen Einzahlungsadressen für Zahlungen und Streitfälle abfragen, auch ohne Bestellung oder aktive Sitzung. Login-Wallet, E-Mail und Guthaben bleiben verborgen. Vor Teilnahme darüber informieren. Nachfolger begrenzen Archivzugriffe und verwenden Erfüllungsdaten nicht für sachfremde Werbung.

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

Zum Zahlungsabgleich können Entwickler mit CID, Absenderadresse, Netzwerk, Token und genauem Sendebetrag die Hashes, Zeitpunkte, Status und bestätigten Nettogutschriften passender Relay-Überweisungen einsehen. Kontostand und Anmeldedaten bleiben verborgen.

Gib den Betrag vor Gebühren an. Ohne txHash erhältst du alle Treffer, mit dem Transaktionshash des Ausgangsnetzes nur die passende Zahlung. Nur credited bestätigt die Gutschrift. Prüfe Token und Nettobetrag. Verbuche jede Kombination aus Netzwerk und Hash nur einmal. Ein leeres Ergebnis oder eine Verzögerung belegt keinen Fehlschlag. Prüfe vor einer erneuten Zahlung.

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

Mit isolierten Daten doppelte Belege und Klicks, Neustart nach Übertragung, Teileingang, falsches Netz oder Ziel und Nichteingang nach 24 Stunden testen. Saldo, Einmalzahlung und sichtbaren Status prüfen. Bei Überschreitung Beschwerdeweg und Antragsbeleg auch ohne Hash anzeigen. Ursprungszeit, Zeitzone, Bestell- und Auszahlungs-ID, Sollbetrag und Netzwerk angeben. Keine geheimen Schlüssel oder Fremddaten beifügen.

Bei mehreren Aufladungen nennen Sie alle Bestellnummern und beanstanden jede Bestellung, deren Abrechnung angehalten werden soll. Fehlt die Bestellung, ist keine Anmeldung möglich oder gibt es nach einer Entscheidung neue Belege, kontaktieren Sie umgehend das Hilfecenter. Senden Sie CID, Spiel und Belege privat. Eine Meldung ist ohne Transaktionshash möglich. Keine Schlüssel, Wiederherstellungsphrasen, Codes oder ungeschwärzten Personendaten öffentlich teilen.

## Glücksspiele, Gewinne und Auszahlungen an Spieler

Alle Entwickler können Glücksspiele ohne Sonderstatus veröffentlichen. Cenaca und die Entwickler dürfen sie nur dort anbieten oder bewerben, wo dies zulässig ist und sie über die erforderlichen Lizenzen verfügen. Für beide gelten die Gesetze an ihren Betriebsorten und an den Aufenthaltsorten der Spieler.

Veröffentlichen Sie vor der Einsatzabgabe die vollständigen Regeln, Wettarten, Mindest- und Höchsteinsätze, Quoten, Wahrscheinlichkeiten aller Ergebnisse und Gewinne samt Berechnung, Bedingungen für Sieg, Niederlage und Unentschieden, Berechnung und Verteilung der Gewinne, gegebenenfalls die theoretische Auszahlungsquote (RTP), alle Gebühren sowie Abrechnungs- und Auszahlungsbedingungen. Erklären Sie, wie Unterbrechungen, Fehler, Stornierungen und Streitfälle behandelt werden. Die Regeln müssen während des gesamten Spiels abrufbar sein.

Hängen die Wahrscheinlichkeiten von Spielzügen, Echtzeitdaten oder anderen Faktoren ab, erläutern Sie die Einflüsse und die Berechnung. Kennzeichnen Sie Schätzwerte deutlich und geben Sie sie nie als exakte Wahrscheinlichkeiten aus.

Spiele müssen den veröffentlichten Regeln folgen. Verboten sind falsche Angaben zu Quoten, Wahrscheinlichkeiten oder RTP, manipulierte Ergebnisse oder Zufallszahlen sowie heimliche Änderungen der Gewinnchancen je nach Identität, Guthaben, bisherigen Ergebnissen oder Einzahlungen. Quoten, Gewinnbedingungen und Abrechnungsregeln angenommener Wetten dürfen nicht geändert werden. Fiktive Spieler, Gewinne oder Transaktionen, versteckte Auszahlungsbedingungen und Versprechen von sicheren Gewinnen, Kapitalerhalt oder risikofreien Renditen sind unzulässig.

Weisen Sie darauf hin, dass Spieler ihren gesamten Einsatz verlieren können. Schließen Sie Personen unter 25 Jahren oder unter einem höheren örtlichen Mindestalter aus. Ermutigen Sie niemanden, für Wetten Geld zu leihen, Verlusten hinterherzujagen oder übermäßig viel auszugeben.

Speichern Sie für jede Wette die geltende Regelfassung, Quoten, Angaben zu Wahrscheinlichkeiten, den bestätigten Einsatz, die Ergebnisquelle und die Gewinnberechnung. Prüfen Sie Verbindungsabbrüche, Unentschieden, Stornierungen und Streitfälle nach den vor der Wette veröffentlichten Regeln. Erheben Sie keine nachträglichen Gebühren.

Spieler müssen Zahlungen mit echtem Geld über den offiziellen Cenaca Checkout abwickeln. Spielbetreiber (Ersteller) dürfen weder privat kassieren noch Spieler zu direkten Überweisungen an eine Wallet auffordern, externe Zahlungswege verwenden oder den offiziellen Checkout anderweitig umgehen.

Halten Sie vor Annahme von Wetten oder Anmeldungen ausreichend Mittel für alle Gewinne bereit. Nach Prüfung der Ergebnisse können Sie die Gewinne gemäß den veröffentlichten Regeln dem Spielguthaben gutschreiben. Eine automatische Überweisung bei Spielende ist nicht erforderlich. Die 72-stündige Beobachtungsfrist für reguläre Bestellungen verzögert Auszahlungen nicht.

Wenn das Spiel Auszahlungen erlaubt und Sie Geld abheben möchten, müssen Sie die Auszahlung innerhalb von 24 Stunden nach Bestätigung der jeweiligen Aufladung im Spiel beantragen. Verspätete Anträge werden weiterhin angenommen, doch Cenaca kann bei daraus entstehenden Streitfällen keine zeitnahe Bearbeitung garantieren. Spieler können ihr Spielguthaben über den offiziellen Cenaca Checkout aufladen. Wenn das Spiel Auszahlungen ermöglicht, muss der Entwickler die Zahlung sofort bei Eingang des Auszahlungsantrags veranlassen. Der volle Betrag muss dem Cenaca-Guthaben der Spieler-CID innerhalb von 24 Stunden nach dem ursprünglichen Antrag gutgeschrieben sein. Freigabe oder Übermittlung allein reichen nicht aus. Die Plattformabrechnung verlängert die Frist nicht. Für jede Aufladung gilt eine eigene Frist. Spätere Aufladungen setzen sie nicht zurück. Ein verspäteter Antrag entbindet den Entwickler nicht von der Zahlungspflicht und verlängert die reguläre Einspruchsfrist für die Bestellung nicht. Sie beträgt 72 Stunden ab Zahlungsbestätigung. Ist sie abgelaufen, wenden Sie sich mit Ihrer Bestellnummer an den Support.

Entwickler dürfen Auszahlungen weder wegen ausstehender Abrechnungen noch wegen fehlender Mittel verzögern. Für eine Auszahlung dürfen sie keine zusätzliche Einzahlung, Sicherheitsleistung oder Freischaltgebühr verlangen.

Prüfe die Empfänger-CID und verwende die aktuelle feste Einzahlungsadresse des gewählten Netzwerks. Prüfe den Nettobetrag nach Relay-Gebühren. Eine falsche Überweisung tilgt die Schuld nicht. Verluste und Rückholkosten trägt der Ersteller.

CID vor der Zahlung erneut abfragen. Pro Netzwerk nennt tokens die zulässigen Sendewährungen und settlementToken die Gutschriftwährung nach Gebühren. Frühere Adressen behalten ihre Währung. Bei Änderung der Adresse oder Währung erneut prüfen. Bereits gesendete Zahlungen vor einem neuen Versuch abgleichen.

Bei Spielauszahlungen muss der Anbieter die Relay-Adressen der bestätigten CID abrufen und aus seiner eigenen externen Wallet zahlen. Auszahlungs-ID, Netzwerk, beide Adressen, Betrag und Transaktionshash speichern. Nur der tatsächliche Nettobetrag zählt. Bei Beschwerden über fehlenden Eingang gelten andere Wege als unbezahlt.

Vor der Gutschrift game, buyer_cid, order_ref, item und amount_micros serverseitig prüfen. Erforderlich sind currency=USD, purpose=item, status=paid und test_mode=false. Bestellung nur einmal erfassen und gutschreiben. Bei Auszahlungen Betrag atomar reservieren und ursprüngliche Antragszeit, Guthaben, Betrag, Netzwerk, geprüfte CID und Relay-Adresse speichern. Bei Wiederholungen dieselbe ID nutzen, ohne Doppelzahlung oder Neustart der 24-Stunden-Frist.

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

Angefordert, in Bearbeitung und eingegangen getrennt anzeigen. Nach Übertragung die Referenz speichern und bei Zeitüberschreitung zuerst die ursprüngliche Transaktion prüfen. Erst nach endgültiger Bestätigung von Netz, Token, Eingangsbetrag und Ziel als bezahlt verbuchen. Bei sicher fehlgeschlagener unbezahlter Übertragung Reserve nachvollziehbar freigeben oder sicheren Versuch unter derselben ID fortführen. Unklare Fälle bleiben zum Abgleich offen. Checkout dient dem Einzug, der Ersteller zahlt aus eigenen Mitteln. Eine Erstellerabrechnung belegt keine Spielerauszahlung.

## Problembehandlung und Verifizierung

Auch bei HTTP 200 kann eine JSON-RPC-Antwort error oder result.isError enthalten. Prüfe structuredContent.error.status und die Meldung. Prüfe bei 400 die Argumente und exakten Kategoriewerte. Ist ein Präfix belegt oder tritt 409 auf, lies den aktuellen Kontext. Verwende eine eigene Domain erneut. Hole für einen neuen Namen oder ein neues Ziel erneut die Zustimmung im Browser ein. Steht DNS noch aus, prüfe öffentliche IP, autoritatives DNS und TLS des Hosts getrennt. Setze nach der DNS-Aktualisierung denselben Entwurf fort.

401: Erneuerung der richtigen Spieler-Sitzung oder des Creator Grant. 402: Öffnen Sie die Plattform unlock Seite. 403: Überprüfen Sie den Eigentümer, das gewährte Spiel, die Aussetzung und die Zustimmung; stoppen Sie, wenn der Zugriff verweigert wird. 413/415: ändern Sie die Größe oder neu codieren Sie das tatsächliche Bild als PNG/JPEG/WebP. 429: Verlangsamung und Ehren Retry-After, wenn vorhanden. Bei Timeouts/5xx verwenden Sie begrenzte Backoff. Nach einer unsicheren Veröffentlichung lesen Sie get_integration_status, bevor Sie erneut einreichen. Nach einem Checkout-Timeout schauen Sie sich die gespeicherte Bestellung an; niemals blind eine zweite Zahlung beginnen.

Vor der Veröffentlichung testen Sie ein neues Login, abgelaufene Login, direkte Spiel-URL, bezahlte Sperre, einen Test-Checkout, wiederholte Quittung und einen geschlossenen Browser. Bestätigen Sie einen Testbeitrag gewährt nie ein echtes Element. Nach der Veröffentlichung überprüfen Sie die öffentliche Detailseite und die Spielliste des Schöpfers. Wenn Administratoren ein Spiel löschen, verwenden Sie die unten stehenden Support-Kontakte. Das Erstellen eines anderen Entwurfs kann seine Berechtigungen nicht wiederherstellen.

support@cenaca.com · https://t.me/CenacaGamer

Fragen Sie zuerst in unserer Telegram-Gruppe, einschließlich für Bestellungen, Konten und Datenschutzfragen. Teilen Sie persönliche Informationen und Bestelldetails privat.

## Beispiele und Tools

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json
