# Distinta acciaio – estensione per Trimble Connect

Estensione per il **visualizzatore 3D di Trimble Connect**. Legge gli elementi di carpenteria metallica del modello IFC caricato e offre:

- **Distinte**: per profilo, per famiglia, piatti per spessore e bulloneria. Il peso è diviso in profilati leggeri, pesanti e molto pesanti, profili saldati e piatti.
- **Report**:
  - un PDF con grafici e immagini del modello colorato per categoria e per gruppo;
  - un Excel con tutte le tabelle.
- **Assemblati / sciolti**:
  - selezioni nel modello una trave, delle piastre o un intero assieme e li assegni al gruppo **Assemblati**, **Sciolti** o **Scale/altro**;
  - il modello si colora per gruppo e i pesi si aggiornano subito.

Il programma non modifica il modello.

---

## 1. Pubblicazione su GitHub

L’estensione è nel repository pubblico `distinteIFC`, pubblicato con GitHub Pages dal ramo `main`, cartella `/root` (**Settings → Pages → Deploy from a branch**).

L’indirizzo del manifest è:

```
https://ingmichelezantedeschi.github.io/distinteIFC/manifest.json
```

**Aggiornare**: su GitHub **Add file → Upload files**, trascina il *contenuto* della cartella dell’aggiornamento (non la cartella), conferma con **Commit changes**. Dopo un minuto circa la nuova versione arriva in tutti i progetti: in Trimble Connect premi **Ctrl+F5** e controlla il numero di versione accanto al titolo. Gli aggiornamenti non contengono `manifest.json`, che resta quello già pubblicato.

Per provarla senza Trimble Connect apri `https://ingmichelezantedeschi.github.io/distinteIFC/demo/`. È un simulatore del visualizzatore con un modello di esempio, e puoi caricare anche un tuo file IFC.

## 2. Aggiungerla al progetto Trimble Connect

Serve essere **amministratore del progetto**.

1. Apri il progetto in Trimble Connect per browser.
2. **Impostazioni → App e funzionalità** (*Settings → Apps & Capabilities*) → **+ Aggiungi personalizzata** (*Add Custom*).
3. Incolla l’indirizzo del `manifest.json` e conferma.
4. Apri un modello nel visualizzatore 3D: «Distinta acciaio» compare tra le estensioni del pannello laterale.

## 3. Uso

- **Aggiorna** rilegge gli oggetti dei modelli caricati. Usalo quando carichi o togli un modello.
- **Distinta**: un clic su una riga seleziona e inquadra quegli elementi nel modello.
- **Assemblati/sciolti**:
  - selezioni nel modello e premi **Assemblati**, **Sciolti**, **Scale/altro** o **Togli**. Se selezioni un assieme, vengono assegnate tutte le sue parti;
  - **piastre a contatto** aggiunge alla selezione le piastre il cui ingombro tocca gli elementi selezionati. È approssimato: controlla prima di assegnare;
  - **stesso profilo** aggiunge tutti gli elementi con lo stesso profilo;
  - **Seleziona** / **Solo questi** su ogni gruppo lo selezionano o lo isolano nel modello. **Mostra tutto** ripristina la vista;
  - in «Opzioni e assegnazioni» scegli come contare i non assegnati, e puoi esportare, importare o cancellare le assegnazioni.
- **Report**: PDF, Excel e CSV. Le immagini del modello usano l’inquadratura attuale del visualizzatore.

### Nascondere, annullare, salvare

- Con **«Nascondi dopo l’assegnazione»** attivo, ogni pezzo assegnato sparisce dal modello, così vedi cosa resta da fare. **Nascondi assegnati** nasconde tutti quelli già fatti, **Mostra tutto** li fa ricomparire.
- **↶ Annulla** (oppure **Ctrl+Z** con il pannello attivo) annulla l’ultima assegnazione, fino a 100 passi. I pezzi ricompaiono e tornano selezionati nel modello.
- Le assegnazioni si salvano da sole, dopo ogni modifica:
  - **nel browser**;
  - **nel progetto Trimble Connect**, come file `Distinta acciaio - assegnazioni.json` nella cartella principale. Al primo uso Trimble Connect chiede il permesso di accesso. Così le ritrovi su qualsiasi computer e le vedono anche i colleghi.
- Le assegnazioni sono legate all’identificativo IFC (GUID), quindi restano valide anche con una nuova versione del modello.
- **Esporta / Importa assegnazioni** resta disponibile come copia di sicurezza.

### Filtro materiale

In alto c’è il **Filtro materiale**. L’estensione prende le iniziali del materiale (la parte prima del primo `_`, spazio o trattino: `CLS_PRE_C35/45…` → **CLS**, `ACC_S355` → **ACC**) e mostra un pulsante per ciascuna, con il numero di elementi.

- Clicca un pulsante per escludere o includere quel materiale. Distinte, report, gruppi e IFC per gruppo usano solo gli elementi inclusi.
- Oppure scrivi le iniziali da tenere, per esempio `ACC` oppure `ACC, S355`: vengono inclusi solo i materiali che iniziano così.
- Il calcestruzzo (CLS, CA, CAP, C25…) parte escluso la prima volta che compare. **Tutti** rimette dentro tutto.
- Le sigle di una o due lettere prendono anche la parola dopo: `ME_STEEL` e `ME_CONCRETE` sono due pulsanti diversi.
- **Seleziona nel modello**: un pulsante per materiale seleziona nel visualizzatore tutti i suoi elementi; un altro pulsante li aggiunge, un secondo clic sullo stesso li toglie. Con «solo da assegnare» prende solo quelli non ancora assegnati. Con «solo visibili» (attiva di partenza) non prende gli oggetti nascosti nel modello, così «Mostra solo gli oggetti selezionati» di Trimble non li fa ricomparire. Poi premi A, S o D.
- Anche **stesso profilo** e **piastre a contatto** aggiungono solo oggetti visibili.

### Somma della selezione

Sotto il **Peso totale carpenteria** c’è la riga **Selezione**. Quando selezioni degli elementi nel modello (con un clic, con la selezione multipla, a riquadro o con i pulsanti per materiale), mostra numero di elementi, peso, tonnellate e percentuale sul totale. Con la spunta della superficie mostra anche m² e m²/t. Il **dettaglio per profilo** apre la somma profilo per profilo. La riga si aggiorna anche quando cambi filtro materiale, densità o criteri: gli elementi esclusi dal filtro escono dalla selezione. Gli oggetti fuori distinta (solette, calcestruzzo) non vengono contati.

### Superficie da verniciare / zincare

Spunta **Superficie da verniciare / zincare (m²)** sotto il peso totale: i m² compaiono in riepilogo, distinte, gruppi, Excel, CSV e PDF. Senza spunta non si vede nulla, nemmeno nella riga **Selezione**.

Per ogni elemento la superficie viene presa, in quest’ordine:
1. dal modello, se c’è una proprietà come *OuterSurfaceArea*, *Surface area* o *Superficie*;
2. dal perimetro esterno della sezione × lunghezza + le due testate (IPE, HE, UPN dal catalogo; tubi, tondi, angolari, piatti e PRS dalle dimensioni nel nome);
3. per i piatti, 2 × volume / spessore (le due facce).

Gli elementi senza dati sono segnalati con un asterisco e contati nel controllo dati.

### Tasti rapidi e selezione multipla

- Clicca un oggetto nel modello e premi **A** (Assemblati), **S** (Sciolti) o **D** (Scale/altro). **Esc** deseleziona, **Ctrl+Z** annulla.
- **Canc** (o **Backspace**) nasconde gli oggetti selezionati nel modello, anche quelli che non sono in distinta come solette e calcestruzzo: serve per vedere cosa c’è dietro. **Ctrl+Z** li fa ricomparire uno alla volta, **Visualizza tutto** li mostra tutti.
- L’indicatore sotto i pulsanti dice se i tasti sono attivi. Se non lo sono, clicca di nuovo un oggetto nel modello. Puoi spegnerli con «Tasti rapidi».
- **Selezione multipla**: quando è attiva, ogni clic nel modello aggiunge l’oggetto alla selezione e un secondo clic sullo stesso lo toglie. Sostituisce il Ctrl+clic. **Deseleziona** ricomincia da capo.
- **Selezione a riquadro**: usa la selezione ad area di Trimble Connect (menu della freccia in alto a sinistra). Con «Selezione multipla» attiva, ogni riquadro si aggiunge a quelli precedenti.
- **Visualizza tutto** fa ricomparire tutti gli oggetti nascosti.

### Un file IFC per ogni gruppo

Nella scheda **Report** scegli i gruppi e premi:

- **Crea e salva nel progetto**: i file (per esempio `Modello - Assemblati.ifc`) vengono salvati nella cartella del modello, oppure nella cartella principale se la cartella non è disponibile;
- **Crea e scarica (zip)**: li scarichi sul computer.

Ogni file contiene solo gli elementi del gruppo, con geometria, proprietà, materiali, assiemi e struttura del progetto originali. La bulloneria è esclusa, a meno che non spunti «Includi la bulloneria in ogni file». Con più modelli caricati, viene creato un file per ogni modello e gruppo.

### Da dove arrivano i dati

L’estensione legge le proprietà IFC degli oggetti tramite la Workspace API di Trimble Connect:

- **profilo**: proprietà come *Profile* o *ProfileName*, oppure il nome dell’oggetto;
- **peso**: *Weight*, *Net weight*, *Mass*;
- **altri dati**: volume, lunghezza, materiale, marca.

Le unità vengono controllate con un catalogo profili (HEA, HEB, HEM, IPE, UPN, UPE, IPN, tubi, angolari) e, se il peso è sbagliato di un fattore 1000, viene corretto e segnalato.

Quando un elemento non ha né peso né volume, il peso è stimato da sezione × lunghezza.

---

File principali: `index.html` (interfaccia), `js/tcdata.js` (lettura da Trimble Connect), `js/core.js` (calcoli e catalogo), `js/app.js` (interfaccia, colori, report), `js/ifcsplit.js` (IFC per gruppo), `js/projstore.js` (salvataggio nel progetto), `manifest.json`, `demo/` (simulatore).
