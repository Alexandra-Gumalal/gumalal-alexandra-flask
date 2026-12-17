1. Perché Flask si definisce un microframework? Quali pacchetti hai aggiunto in questo laboratorio e a che cosa
serve ciascuno?

--Flask si definisce un framework pk fornisce solo la parte essenziale per gestire richieste HTTP, routing e risposte senza avere una struttura rigida,
Ho aggiunto i pacchetti: flask(per creare app web), flask-cors(backend), pandas(libreria per dati)

2. Descrivi che cosa succede davvero quando Angular fa la GET a /api/profilo : dal subscribe() alla pagina aggiornata. In quale punto interviene CORS?

--1*. Nel componente `Profilo` viene chiamata `this.profiloService.getProfilo().subscribe(...)`.
2*. `ProfiloService` usa `HttpClient.get(...)` con l'URL preso da `environment.apiUrl` (`.../api/profilo`), creando un `Observable` e inviando una richiesta HTTP `GET` dal browser verso il server Flask (sulla porta 5000).
3*. Il server Flask riceve la richiesta, esegue la funzione `profilo()` e restituisce una risposta HTTP `200 OK` con il corpo JSON (e, con `flask-cors` attivo, gli header CORS).
4*. In quale punto interviene CORS: interviene nel browser quando riceve la risposta dal server (o durante un eventuale preflight), confrontando l'origine della pagina Angular (`-4200...`) con l'origine della risorsa richiesta (`-5000...`). Se manca l'header `Access-Control-Allow-Origin` consentito, il browser blocca l'accesso alla risposta da parte del codice JavaScript/Angular e genera un errore CORS (con stato `0` in `HttpClient`), anche se il server aveva già risposto `200`.
5*. Se invece CORS è valido, il browser consegna la risposta a `HttpClient`, che emette il valore nella callback `next` del `subscribe()`.
6*. Dentro `next`, aggiornando il `signal` (`this.profilo.set(dati)`), Angular viene notificato del cambiamento e aggiorna automaticamente il template (`@if (profilo(); as p)`), mostrando i dati sulla pagina.


3. Perché con la proprietà semplice la pagina restava “In attesa dei dati” anche se la console mostrava il profilo? Perché premendo Ricarica il profilo compariva? Perché i signal risolvono il problema?

--Pk con la proprietà semplice signal (`OnPush`), assegnare `this.profilo = dati` modifica una normale proprietà JavaScript in memoria senza notificare ad Angular che lo stato del componente è cambiato. Per questo la `console.log` stampava i dati arrivati, ma il template non veniva rieseguito e restava su "In attesa dei dati dal server..."
Il clic è un evento gestito nel template, che innesca un ciclo di aggiornamento/controllo del componente; in quel momento la proprietà `profilo` conteneva già i dati ricevuti dalla richiesta precedente, quindi comparivano. I signal risolvono il problema pk un signal traccia chi lo legge (come il template tramite `profilo()`) e, quando viene aggiornato con `.set(...)`, notifica ad Angular esattamente quali parti del template dipendono da quel valore, facendole aggiornare subito e in modo mirato senza bisogno di un clic o di Zone.js

4. Al Passo 8 il browser segnalava un errore, ma il terminale di Flask registrava 200 . Come si spiega? Che cosa
dimostra su chi applica la regola CORS?

--Si spiega perché il server Flask ha effettivamente ricevuto la richiesta `GET /api/profilo` e ha restituito `200 OK` con i dati JSON, ma la risposta non conteneva gli header CORS necessari per l'origine del frontend. Quando la risposta è arrivata al browser, è stato il browser a bloccarla e a non esporla ad Angular (che ha ricevuto un errore con stato `0`)

5. Perché in Codespaces la porta 5000 deve essere Public, mentre la 4200 può restare privata?

-- In Codespaces le porte inoltrate sono `Private` per impostazione predefinita e richiedono autenticazione/sessione di Codespaces. La porta **5000** (il backend) deve essere `Public` perché il browser carica la pagina Angular dalla porta **4200** e poi fa una chiamata cross-origin (`fetch`/XHR) verso l'URL pubblico della porta **5000**: se la porta 5000 resta privata o non accessibile alla richiesta cross-origin, la chiamata fallisce (spesso con stato `0` / errore di rete/CORS). La porta **4200**, invece, è la pagina che apri direttamente tu nel browser autenticato sul Codespace, quindi può restare privata

6. Perché l’indirizzo del backend sta nei file di environment e non direttamente nel servizio? Perché qui questi file
possono andare su GitHub, mentre nel laboratorio 04.02 no?

-- Mettere `apiUrl` nei file di `environment` (`environment.ts` e `environment.development.ts`) centralizza la configurazione e permette di usare URL diversi a seconda dell'ambiente (per esempio l'URL inoltrato di Codespaces durante lo sviluppo e `http://localhost:5000/api` o l'URL di produzione altrove) senza modificare il codice di `ProfiloService` o `DatiService`

7. Che cosa restituisce df.to_dict(orient="records") ? Perché questa forma è comoda per il frontend?

-- `df.to_dict(orient="records")` converte il DataFrame `pandas` in una 'lista di dizionari Python', dove ogni elemento della lista rappresenta una riga e ha come chiavi i nomi delle colonne (es. `[{"citta": "Roma", "regione": "Lazio", "popolazione": 2748000}, ...]`)

8. Perché cittaFiltrate è un computed e non un metodo che modifica il signal citta ?

-- `cittaFiltrate` è un `computed` perché rappresenta uno 'stato derivato' da due signal (`citta()` e `filtro()`), non uno stato autonomo da sovrascrivere. Se si modificasse direttamente il signal `citta` filtrandolo sul posto, si perderebbero le righe non corrispondenti al filtro attuale e, cancellando il testo di ricerca, non si potrebbero più ripristinare tutte le città senza rifare una richiesta al server. Con `computed`, `citta()` conserva sempre l'elenco completo e `cittaFiltrate()` si ricalcola automaticamente ogni volta che cambia `citta()` o `filtro()`

9. Che cosa contiene il tuo requirements.txt ? Scrivi i comandi con cui un compagno ricrea l’ambiente del
backend dopo aver clonato il repository.

--Il 'requirements.txt' contiene: flask, flask-cors e pandas. I comandi per ricreare l'ambiente del backend dopo aver clonato il repository sono:
cd ..../backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt