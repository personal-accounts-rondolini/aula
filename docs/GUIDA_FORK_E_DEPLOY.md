# Guida completa ad Aula: dati su disco, fork italiano, Coolify e Keycloak OIDC

Promemoria completo (dall'inizio) su come **Aula** salva corsi e dati, come funziona il modello multi-dispositivo, quali personalizzazioni contiene questo fork rispetto a `main`, e come è configurato il server di produzione su **Coolify** protetto da **Keycloak (username + password + 2FA)** senza Tailscale.

---

## 1. Dove Aula salva corsi, dati e impostazioni (Desktop e Server)

Aula salva tutto **in locale su disco** come file (principalmente JSON con scritture atomiche e copie di sicurezza `.bak`, più i file originali allegati — nessun database esterno).

### Percorso radice (`<data>` / `AULA_HOME`)
* **Windows:** `%APPDATA%\Aula` (`C:\Users\<utente>\AppData\Roaming\Aula`)
* **macOS:** `~/Library/Application Support/Aula` *(nel container dell'app per la versione Mac App Store)*
* **Linux:** `~/.config/Aula`
* **Personalizzata / Server Docker:** tramite variabile d'ambiente `AULA_HOME` — nel container Coolify è `/data`, montato sul volume Docker persistente **`aula-data`** ([compose.coolify.yaml](../compose.coolify.yaml)).

### Struttura dei corsi → `Packs/<id-corso>/`
Ogni corso vive nella propria sottocartella dentro `Packs/` ([src/main/services/store/packStore.ts](../src/main/services/store/packStore.ts), [library.ts](../src/main/services/store/library.ts), [locate.ts](../src/main/services/documents/locate.ts)):

* `pack.json` — metadati del corso, unità, mappa dei temi (*skills*), esame, glosario, fonti
* `skills/<id>.json` — contenuto di ogni argomento (lezioni, esercizi, template, flashcard, presentazioni)
* `progress.json` — progressi di studio, tentativi, errori e simulazioni d'esame
* `sources/<id>/` — materiali originali caricati (PDF, slide, immagini, audio…) e frammenti estratti (`chunks.json`, `sources/index.json`)
* `assets/` — immagini e risorse generate o allegate alle lezioni
* `chats/<id>.json` — conversazioni con il tutor relative a quel corso
* `runs/<id>.json` — log delle esecuzioni AI che hanno creato o aggiornato il corso
* `documents/`, `annotations/`, `notes/` — guide generate da Aula, sottolineature/annotazioni e note personali

### Tutto il resto nella cartella radice ([src/main/services/paths.ts](../src/main/services/paths.ts), [settings/data.ts](../src/main/services/settings/data.ts))
* `Assistant/` — chat generali con l'assistente e obiettivi
* `Memory/` — memoria di studio
* `Documents/` — documenti importati fuori dai corsi (`library.json`, `sources/<id>/`, `annotations/`)
* `calendar.json`, `calendar-subscriptions.json`, `Calendars/` — calendario di studio e copie `.ics`
* `Automations/`, `History/` — automazioni pianificate e cronologia modifiche ai corsi (per *Annulla*)
* `settings.json`, `achievements.json`, `costs.json`, `window.json` — impostazioni, traguardi, spese AI e geometria finestra
* `secrets.enc` — chiavi API AI e sessioni delle piattaforme di studio (su desktop cifrate con il keychain del sistema; in modalità server Linux salvate con permessi `0600` su disco: **proteggi il volume Docker**)
* `Models/` (e `LocalAI/`) — eventuali modelli AI locali scaricati
* `Browser Data/` — profilo Chromium (cookie e sessioni di Canvas, Moodle, Teams, ecc.)
* `Eliminados/` — corsi eliminati quando il cestino di sistema non è disponibile
* `Logs/` (`main.log`), `Cache/`, `Updates/`, `Remote/` — log, cache, aggiornamenti e stato accesso remoto
* `Remote/devices.json` — dispositivi/browser abbinati e relativi hash dei token
* `Remote/oidc-owner.json` — identità OIDC (`issuer` + `subject`) legata in modo permanente al volume

> **Attenzione (`Remote/oidc-owner.json`):** al primo avvio con OIDC, Aula registra `issuer` e `subject` in `/data/Remote/oidc-owner.json`. Se cambi `AULA_OIDC_ISSUER` o `AULA_OIDC_SUBJECT` puntando allo stesso volume `/data`, Aula rifiuta l'avvio per evitare scambi di libreria tra account diversi.

### Backup ed esportazione
* **Dall'app:** *Impostazioni → Privacy e dati → Esporta tutto* genera uno `.zip` con corsi, progressi, chat, memoria, documenti, calendario e impostazioni (esclude automaticamente `secrets.enc`, cookie, modelli locali e cache); per un singolo corso esiste l'export `.aulapack`.
* **Lato server (Coolify):** backup del volume Docker `aula-data` (e, per Keycloak, dei volumi `keycloak-data` e `keycloak-postgresql-data`).

---

## 2. Multi-dispositivo e scelta dell'architettura

Aula **non usa una sincronizzazione file/cloud bidirezionale** (stile iCloud o Notion): adotta un modello **«un solo host + finestre remote»**, in cui corsi, progressi e chiavi restano in un unico posto e gli altri dispositivi vi accedono in tempo reale.

* **Perché evitare OneDrive / Dropbox / Syncthing sulla cartella `Aula`:** contiene `secrets.enc` legato alla macchina locale, il profilo `Browser Data/` di Chromium, file di lock `.aula-lock` e lo stato locale di `Remote/`, che si corromperebbero o creerebbero conflitti.
* **Modalità 1 — Desktop + Tailscale integrato ([DEVICES.md](DEVICES.md)):** comoda se studi da un PC/Mac sempre acceso, ma obbliga a tenere acceso il computer principale e usare Tailscale sui dispositivi.
* **Modalità 2 (scelta per questo setup) — Aula Server sempre acceso su Coolify + HTTPS + Keycloak OIDC + 2FA ([SERVER.md](SERVER.md)):**
  * `AULA_OIDC_TAILSCALE=false`: Tailscale è completamente spento (nessun `aula-tsnet` avviato, nessuna app Tailscale necessaria sui dispositivi).
  * **Perché la Strada 2 (Traefik TLS + HTTP interno su rete Docker):** invece di montare certificati self-signed dentro Aula con `insecureSkipVerify` su Traefik (Strada 1), è stata aggiunta ad Aula la modalità `AULA_OIDC_BEHIND_REVERSE_PROXY=true`. Traefik di Coolify gestisce Let's Encrypt sull'esterno e inoltra in HTTP **solo sulla rete privata Docker** alla porta `8443` (mai esposta sull'host).

```text
Browser / PWA (PC, smartphone, tablet)
        │  HTTPS (Let's Encrypt)
        ▼
  Traefik (Coolify) ────► https://auth.alessandrorondolini.it ──► Keycloak 26.8 (:8080) + PostgreSQL 16
        │                                                               ▲
        │  HTTP su rete privata Docker (:8443, non esposta sull'host)   │ OIDC Discovery / Token / JWKS
        ▼                                                               │
  Container Aula (--server, AULA_OIDC_BEHIND_REVERSE_PROXY=true) ───────┘
```

* **Sicurezza preservata dietro reverse proxy:** Aula verifica comunque `Host === origin.host`, `Origin` sulle richieste mutative, OIDC Authorization Code con **PKCE `S256`**, cookie `__Host-aula_oidc_session` (`Secure; HttpOnly; SameSite=Strict`), blocco di `/admin/*` dal browser e **abbinamento dispositivo** tramite codice a 6 cifre.

---

## 3. Setup completo da zero (IONOS → Coolify → Keycloak → Aula)

### Step A — Record DNS su IONOS
Sul pannello DNS di `alessandrorondolini.it` (IONOS → *Domini & SSL* → *DNS*), puntano entrambi all'IP pubblico del server Coolify (`57.131.193.207`):

| Nome host | Tipo | Punta a | Servizio |
| --- | --- | --- | --- |
| `auth` (`auth.alessandrorondolini.it`) | `A` | `57.131.193.207` | Keycloak |
| `aula` (`aula.alessandrorondolini.it`) | `A` | `57.131.193.207` | Aula Server |

### Step B — Keycloak su Coolify (Progetto `Auth`)
* **Progetto Coolify:** `Auth` (environment `production`)
* **Servizio:** `keycloak` dal template one-click **`keycloak-with-postgres`** (`quay.io/keycloak/keycloak:26.8` + `postgres:16-alpine`)
* **Dominio:** `https://auth.alessandrorondolini.it`
* **Variabili chiave:** `TIMEZONE=Europe/Rome`, `KC_PROXY_HEADERS=xforwarded`, `KC_HTTP_ENABLED=true`, `KC_HOSTNAME=${SERVICE_URL_KEYCLOAK}`
* **Credenziali admin iniziali:** generate da Coolify in *Environment Variables* del servizio `keycloak` (`SERVICE_USER_ADMIN` / `SERVICE_PASSWORD_ADMIN`).
  * *Hardening consigliato:* nel realm `master`, creare un utente admin permanente con 2FA ed eliminare l'utente temporaneo del bootstrap.

### Step C — Configurazione dentro Keycloak 26.8
1. **Realm dedicato:** **`personal`** *(attenzione: nessuno spazio prima o dopo il nome del Realm ID!)*
   * **Issuer URL:** `https://auth.alessandrorondolini.it/realms/personal`
   * **Discovery:** `https://auth.alessandrorondolini.it/realms/personal/.well-known/openid-configuration`
2. **Utente personale:** **`alessandro.rondolini`** nel realm `personal`
   * Password permanente (`Temporary: OFF`) + *Required user action* **`Configure OTP`** per il 2FA (TOTP).
   * Copiare il suo **User ID (UUID)** dalla scheda *Users → alessandro.rondolini → ID* (andrà in `AULA_OIDC_SUBJECT` su Coolify).
3. **Client OIDC:** **`aula`** nel realm `personal`
   * **Client type:** `OpenID Connect`
   * **Client authentication:** `ON` *(Confidential)*
   * **Authentication flow:** `Standard flow` = `ON`, `Direct access grants` = `OFF`
   * **Root URL:** `https://aula.alessandrorondolini.it`
   * **Valid redirect URIs:** `https://aula.alessandrorondolini.it/auth/callback`
   * **Web origins:** `https://aula.alessandrorondolini.it`
   * **PKCE (`Settings → Capability config` in Keycloak 26.3+):** `S256`
   * **Access Token Lifespan (`Advanced → Advanced settings`):** **`8 Hours`** (`28800` secondi).
     > **Perché:** Aula calcola la scadenza della sessione browser come `min(8 ore, claims.exp - now)` ([oidc.ts](../src/main/services/remote/oidc.ts)). Con il default di Keycloak (5 minuti), la sessione verrebbe chiusa ogni 5 minuti.
   * **Client Secret:** copiabile dal tab *Credentials* (andrà in `AULA_OIDC_CLIENT_SECRET` su Coolify).

### Step D — App Aula su Coolify (Progetto `Aula`)
* **Progetto Coolify:** `Aula` (environment `production`)
* **Applicazione:** build pack `Docker Compose` su `/compose.coolify.yaml` ([server/Dockerfile.coolify](../server/Dockerfile.coolify))
* **Repository / Branch:** `personal-accounts-rondolini/aula`, branch **`prod`**
* **Dominio e porta:** `https://aula.alessandrorondolini.it`, con `ports_exposes: "8443"`, `expose: ["8443"]` e `SERVICE_URL_AULA_8443` in [compose.coolify.yaml](../compose.coolify.yaml)

| Variabile d'ambiente | Valore | Dove è salvata |
| --- | --- | --- |
| `AULA_OIDC_ORIGIN` | `https://aula.alessandrorondolini.it` | Coolify + default `compose.coolify.yaml` |
| `AULA_OIDC_ISSUER` | `https://auth.alessandrorondolini.it/realms/personal` | Coolify + default `compose.coolify.yaml` |
| `AULA_OIDC_CLIENT_ID` | `aula` | Coolify + default `compose.coolify.yaml` |
| `AULA_OIDC_CLIENT_SECRET` | Secret del client `aula` in Keycloak | **Solo segreto in Coolify** (runtime, mai nel repo) |
| `AULA_OIDC_SUBJECT` | UUID dell'utente `alessandro.rondolini` | **Solo variabile in Coolify** (runtime) |
| `AULA_OIDC_ADDRESS` | `0.0.0.0` | `compose.coolify.yaml` |
| `AULA_OIDC_PORT` | `8443` | `compose.coolify.yaml` |
| `AULA_OIDC_BEHIND_REVERSE_PROXY` | `true` | `compose.coolify.yaml` |
| `AULA_OIDC_TAILSCALE` | `false` | `compose.coolify.yaml` |
| `TZ` / `LANG` | `Europe/Rome` / `it_IT.UTF-8` | `compose.coolify.yaml` |

### Step E — Primo accesso, 2FA e abbinamento
1. Aprire `https://aula.alessandrorondolini.it` → cliccare **Continue with my identity provider**.
2. Accedere su Keycloak con `alessandro.rondolini` + password e configurare il **2FA (OTP)** via QR code.
3. Al rientro su Aula, generare il codice di abbinamento proprietario dal terminale del container in Coolify (`aula-server link`) e inserirlo nel browser (primo dispositivo proprietario collegato: `"Laptop lavoro"`).

---

## 4. Smartphone e tablet (App native vs PWA)

Nel repository esistono entrambe le app mobili ([DEVICES.md](DEVICES.md)):
* **Android (8+):** APK nelle release ufficiali GitHub (`Aula-<version>-android.apk`, sorgenti in [native/android/README.md](../native/android/README.md)).
* **iPhone / iPad (iOS 18.1+):** progetto SwiftUI in `native/ios/` (compilabile via Xcode).

Tuttavia, le app native usano **Tailscale** per la vista integrata; quando ci si collega a un server **OIDC** senza Tailscale, il pulsante *Apri server con OIDC* apre semplicemente il browser di sistema ([SERVER.md](SERVER.md)).

**Soluzione consigliata sul tuo server:** installare Aula come **PWA** (il server espone già `manifest.webmanifest` e icone):
1. Apri `https://aula.alessandrorondolini.it` su **Chrome** (Android) o **Safari** (iPhone/iPad).
2. Scegli **Installa app** / **Aggiungi alla schermata Home**.
3. Si apre a schermo intero con icona dedicata, layout mobile a 4 tab (*Inbox, Aula, Calendario, Oggi*) e login Keycloak + 2FA.

---

## 5. Riepilogo delle personalizzazioni del fork (`main` → `prod`)

Queste sono tutte le modifiche introdotte in questo fork rispetto al branch `main` upstream, da preservare nei futuri merge:

1. **Localizzazione italiana completa (`it-IT`)** *(commit `089755b`)* — interfaccia, motori di chimica/matematica, planner di studio, messaggi di ingest e corsi di esempio.
2. **Packaging server Docker per Coolify** *(commit `694d1a4`)* — `.dockerignore`, [server/Dockerfile.coolify](../server/Dockerfile.coolify), [compose.coolify.yaml](../compose.coolify.yaml).
3. **Provider AI OpenCode Go via OpenCode Console OAuth** *(commit `a2ea688`)* — integrazione completa in `src/main/services/ai/opencodeConsole.ts`, `src/renderer/src/screens/settings/opencodeLogin.ts`, preset, pricing e policy remota.
4. **Impostazione desktop «Larghezza dei contenuti»** *(commit `20c12dd`)* — selettore larghezza lettura/interfaccia in `src/shared/settings/`, `src/renderer/src/design/theme.tsx`, `src/renderer/src/styles.css`, schermate e policy remota.
5. **OIDC dietro reverse proxy TLS tramite variabili d'ambiente** *(commit `3ae5c93`, `24c3868`)*:
   * [src/main/services/remote/oidc.ts](../src/main/services/remote/oidc.ts) (`behindReverseProxy`, `readBrowserConfigFromEnv`)
   * [src/main/electron/remote/index.ts](../src/main/electron/remote/index.ts) (lettura automatica da `AULA_OIDC_ORIGIN`)
   * [server/aula-server](../server/aula-server) (`aula-server link` compatibile con `AULA_OIDC_ORIGIN`)
   * [src/main/services/remote/oidc.test.ts](../src/main/services/remote/oidc.test.ts) (test dedicati)
   * [compose.coolify.yaml](../compose.coolify.yaml) (porta interna `8443` + `SERVICE_URL_AULA_8443`)
6. **Exportazione e importazione web per sessioni proprietario (`owner`)** — download diretto dal browser del singolo corso `.aulapack` (menu `⋯` del corso) e del backup completo `.zip` (*Impostazioni → Privacy e dati → Esporta tutto*), più **importazione `.aulapack` dal browser** (pulsante *Importa corso* o `Ctrl+K`) con riconoscimento duplicati (*Sostituisci* / *Tieni entrambi* / *Annulla*) tramite `POST /export/course`, `POST /export/all` e `POST /import/course` su [src/main/electron/remote/server.ts](../src/main/electron/remote/server.ts), [src/main/electron/remote/index.ts](../src/main/electron/remote/index.ts), [src/renderer/src/lib/remoteExport.ts](../src/renderer/src/lib/remoteExport.ts), [src/renderer/src/lib/remoteImport.ts](../src/renderer/src/lib/remoteImport.ts) e [src/renderer/src/app/shell/CourseImportHost.tsx](../src/renderer/src/app/shell/CourseImportHost.tsx).
7. **Barra laterale espansa di default, persistente in `localStorage` e parità completa delle route** — lo stato di apertura (`aula.sidebar.open`, default espansa) e riduzione (`aula.sidebar.collapsed`) viene salvato in `localStorage` su [src/renderer/src/app/shell/navState.ts](../src/renderer/src/app/shell/navState.ts) e [src/renderer/src/app/App.tsx](../src/renderer/src/app/App.tsx); tutte le schermate principali (inclusi *Corsi* e *Nuovo corso*) sono raggiungibili sia dalla barra laterale ([src/renderer/src/app/shell/Sidebar.tsx](../src/renderer/src/app/shell/Sidebar.tsx)), sia dalla barra editoriale ([src/renderer/src/app/shell/EditorialNav.tsx](../src/renderer/src/app/shell/EditorialNav.tsx)) e dalla palette comandi ([src/renderer/src/app/shell/commands.tsx](../src/renderer/src/app/shell/commands.tsx)).
8. **Azzeramento progressi per singola skill (`study.resetSkill`)** — consente di ricominciare da zero una singola skill (dominio, lezione guidata, tentativi, errori e flashcard della skill) mantenendo intatte tutte le altre skill, le note personali, i giorni studiati, XP ed esami, con dialogo di conferma in *Mappa del corso*, tab *Impara* e menu dentro la lezione ([src/engine/study/recorder.ts](../src/engine/study/recorder.ts), [src/main/services/study/service.ts](../src/main/services/study/service.ts), [src/renderer/src/screens/course/ResetSkillDialog.tsx](../src/renderer/src/screens/course/ResetSkillDialog.tsx)).

Verifiche locali consigliate prima di pubblicare su `prod`:

```bash
npx tsc --noEmit -p tsconfig.node.json
npx tsc --noEmit -p tsconfig.web.json
npx vitest run src/main/services/remote/oidc.test.ts
```

---

## 6. Workflow Git (`main` → `dev` → `prod`)

* **`main`**: allineato all'upstream ufficiale di Aula (non lavorarci direttamente sopra).
* **`dev`**: branch di integrazione in cui porti le novità da `main` e verifichi eventuali conflitti.
* **`prod`**: branch di pubblicazione osservato da Coolify (`dev` e `prod` vanno tenuti allineati ad ogni rilascio).

Sequenza operativa per aggiornare da upstream:

```bash
# 1. Aggiorna main e fai merge su dev
git checkout main
git pull upstream main      # oppure git pull origin main se già sincronizzato
git checkout dev
git merge main

# 2. Verifica TypeScript e test OIDC, poi pusha su dev
npx tsc --noEmit -p tsconfig.node.json
npx tsc --noEmit -p tsconfig.web.json
npx vitest run src/main/services/remote/oidc.test.ts
git push origin dev

# 3. Promuovi su prod per avviare il deploy su Coolify
git checkout prod
git merge --ff-only dev
git push origin prod
```

---

## 7. Operazioni quotidiane e troubleshooting

### Collegare altri browser o dispositivi
* **Dall'interfaccia (sul dispositivo già *owner*, es. `"Laptop lavoro"`):** *Impostazioni → I tuoi dispositivi → Collega* per ottenere il codice a 6 cifre.
* **Da terminale del container `aula` su Coolify:**
  * `aula-server link` — codice **proprietario** (*owner*, valido 10 minuti)
  * `aula-server link --device` — codice per un dispositivo standard (senza gestione chiavi AI/dispositivi)
  * `aula-server status` — stato attuale e lista dispositivi abbinati

### Comandi di diagnosi rapida (`curl`)

```bash
# 1. Discovery Keycloak: atteso HTTP 200 e issuer "https://auth.alessandrorondolini.it/realms/personal"
curl -fsS https://auth.alessandrorondolini.it/realms/personal/.well-known/openid-configuration | jq .issuer

# 2. Pagina di accesso Aula: atteso HTTP 200
curl -sS -o /dev/null -w "%{http_code}\n" https://aula.alessandrorondolini.it/auth/session

# 3. Redirect OIDC: atteso HTTP 303 verso Keycloak con code_challenge_method=S256
curl -sS -D - -o /dev/null https://aula.alessandrorondolini.it/auth/login

# 4. Sicurezza endpoint senza sessione: attesi rpc=401 e admin=404
curl -sS -o /dev/null -w "rpc=%{http_code}\n" https://aula.alessandrorondolini.it/rpc
curl -sS -o /dev/null -w "admin=%{http_code}\n" https://aula.alessandrorondolini.it/admin/status
```

### Problemi noti a cui fare attenzione
* **Realm Keycloak con `404 Realm does not exist`:** controlla che il Realm ID non abbia spazi accidentali e che il realm sia `Enabled = ON`.
* **Logout ogni 5 minuti:** su Keycloak, in *Clients → aula → Advanced → Advanced settings*, verifica che **Access Token Lifespan** sia `8 Hours` (`28800`s) e non il default da 5 minuti.
* **`Unknown host` (421) o cookie rifiutati:** `AULA_OIDC_ORIGIN` e il dominio pubblico configurato su Coolify/Traefik devono coincidere alla lettera (`https://aula.alessandrorondolini.it`).
