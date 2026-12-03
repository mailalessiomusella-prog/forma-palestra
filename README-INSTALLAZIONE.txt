APPPERFORMA - Guida all'installazione (iPhone e Android)

COSA CONTIENE LA CARTELLA
  index.html, manifest.webmanifest, sw.js, icon-180/192/512.png e la cartella fonts (caratteri grafici)
  Sono i file dell'app. Vanno messi online su un indirizzo https (es. GitHub Pages):
  e' l'unico modo per installarla come vera app su iPhone e Android, senza App Store.

PUBBLICAZIONE SU GITHUB PAGES (una volta sola)
  1. Estrai lo zip sul computer. Su github.com apri il tuo repository (pubblico): Add file > Upload files.
  2. Trascina TUTTO il contenuto della cartella, compresa la cartella fonts (sostituisce i file esistenti), e conferma con Commit changes.
  3. Settings > Pages > Deploy from a branch > main / (root) > Save.
  4. Dopo 1-2 minuti l'app e' su https://NOMEUTENTE.github.io/NOMEREPOSITORY/

INSTALLAZIONE SU IPHONE (Safari)
  1. Apri l'indirizzo in Safari (non in altri browser).
  2. Tocca Condividi > Aggiungi alla schermata Home > Aggiungi.
  3. Apri AppPerforma dall'icona: parte a schermo intero e funziona anche offline.

INSTALLAZIONE SU ANDROID (Chrome)
  1. Apri l'indirizzo in Chrome.
  2. Menu (tre puntini) > Installa app (o Aggiungi a schermata Home).
  3. Apri AppPerforma dall'icona.

DOVE SALVARE IL BACKUP (Profilo > Backup e ripristino)
  - Condividi / File: funziona ovunque. Su iPhone e Android apre il menu di condivisione
    (File, iCloud Drive, Google Drive). Su Mac e Windows scarica il file in Download.
  - Cartella: Chrome o Edge su Windows, Mac e Linux. Scegli una cartella una volta sola e
    l'app ci scrive il backup (anche in automatico ogni giorno). Non disponibile su Safari/iPhone.
  - Google Drive: salva e ripristina direttamente su Drive, in una cartella scelta incollando il suo link.
    Serve un Client ID Google (gratis, una volta sola): le istruzioni sono dentro l'app.
    Per l'origine autorizzata usa l'indirizzo dell'app, es. https://NOMEUTENTE.github.io

USO OFFLINE
  Dopo la prima apertura con connessione, l'app salva tutto sul dispositivo e si apre e funziona
  anche senza rete (allenamenti, dieta, grafici, backup su file). Servono la rete solo per:
  Google Drive e primo caricamento. Gli aggiornamenti si scaricano da soli quando sei online:
  chiudi e riapri l'app per vedere la versione nuova. In Profilo > Uso offline vedi se e' pronta.

I TUOI DATI
  Restano sul dispositivo. Da Profilo > Backup e ripristino puoi salvare un file di backup
  (File, iCloud Drive, Google Drive) e ripristinarlo su un altro dispositivo.
  Non mettere i file di backup nel repository pubblico: contengono dati personali.
  Ogni dispositivo ha i propri dati: iPhone e tablet non si sincronizzano da soli.

NOTE
  - Il promemoria dei 15 giorni compare all'apertura dell'app.
