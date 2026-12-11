# Genesis

Projecte d'abiogènesi digital. Fins al 30-10-2026 es deia claude-origins, el nom que encara porten les carpetes (el
repositori local, els desplegaments de la VM, les auditories) i els registres, i que no es canvia. La visió, els
principis i les decisions són a `docs/disseny.md`, i els resultats dels experiments al quadern (`quadern/index.html`).
Llegeix-los abans de proposar canvis.

## Convencions

- **La llengua** (el responsable, 22-11-2026; `docs/disseny.md`): l'anglès és la llengua principal del projecte, i el català, la segona.
  - **Amb l'usuari,** en català.
  - **La cara pública** (el README, el lloc web, el quadern i els documents per a qui arriba de fora), en anglès primer i en català. Els
    documents nous i els missatges dels commits, en anglès; els fitxers de codi nous, amb els comentaris en anglès. Els identificadors del
    codi, en anglès, com sempre.
  - **El registre es queda com és:** els originals del quadern (amb les seves dates), els protocols segellats, el codi de les etiquetes, les
    sortides desades (les eines continuen escrivint el que escrivien), la història de les auditories i els comentaris del codi que ja hi ha.
  - **Les frases fixades a les auditories** tenen la seva versió anglesa: «becomes established», mai «is born»; «a planted replicator takes
    root», mai «life is born there»; «meets the consistency criterion», mai «takes root as often as»; «exploratory».
  - **El quadern en anglès** (02-12-2026, la T-104): `quadern/en.html`, la traducció sencera, al costat de l'original català
    (`quadern/index.html`, el registre); el lloc i el README enllacen l'anglès primer. Cada entrada nova, i cada requadre de correcció, va a
    totes dues pàgines al mateix commit (l'anglès primer). `node eines/quadern-traduccio.mjs` les compara entrada per entrada (l'estructura,
    els enllaços, el codi i totes les xifres, amb el format de cada llengua), i `test/quadern-traduccio.mjs` ho exigeix. A les entrades 1 a
    6, la vida «appears» (els criteris d'abans del cens); des de la 7, «becomes established». Com es va fer: `docs/notebook-translation.md`.
- JavaScript amb mòduls ES, sense dependències ni pas de compilació. Node 16 a Windows: els scripts
  per a Node s'anomenen `.mjs` o depenen del `"type": "module"` del `package.json`.
- Proves: `npm test` (intèrpret, món i cens, línia d'ordres, lots d'experiments, servidor, estadística,
  oracle de cubff i regressió del determinisme; necessita `bash`, Git Bash a Windows). **Abans de demanar
  un merge, `bash eines/prova-neta.sh`**, que les passa en una còpia neta del commit: no poden dependre de canvis
  sense desar (AUD-58). GitHub també les passa a cada PR, amb Node 16, 20, 22 i 24 (`.github/workflows/proves.yml`), però no
  a `main`: **després de cada commit a `main` que pugui tocar les proves, també els de documents o de registres, `prova-neta`**
  (dues proves de la maduració van fallar a `main` sense que ningú ho veiés, la PR #33). Han de passar totes abans de donar res per acabat. Les empremtes de
  `test/determinisme.mjs` no es toquen mai: si un canvi ha d'alterar les històries a propòsit, va darrere
  d'una opció nova. El mateix val per als valors del cens v2.
- Experiments llargs sense gràfics: `node sim.mjs` (sopa) o `node sim.mjs --world 512x256` (món 2D).
  Les opcions es validen estrictament (`node sim.mjs --help`).
- Generador aleatori: v2 (xoshiro128\*\*) per defecte. Tots els experiments anteriors a l'auditoria 1
  es van fer amb v1 (mulberry32): per reproduir-los, `--rng v1`.
- Cens: v3 per defecte (replicadors hereditaris en una mostra de 2.048 cel·les diferents; vegeu
  `docs/calibratge.md`). Els experiments anteriors a la iteració 3 es van fer amb el cens v2: per
  reproduir-los, `--rng v1 --census-version v2` (les llistes antigues ja ho porten).
- Prova de replicació: només la de `fase2/replication.js`, amb la de segona generació (`heredity`). No
  n'escriguis cap altra (AUD-02). El criteri d'establiment de la vida és només a `fase2/census.js`.
- Estadística de la sèrie confirmatòria: `node fase2/estadistica.mjs --etapa 1|2 [--serie manifest.json] carpeta-A
  carpeta-B`, que valida els JSONL contra el manifest (per defecte `fase2/serie-llei2.json`) i aplica la decisió;
  sense `--etapa`, informe descriptiu. El manifest, el criteri d'establiment i els límits no es toquen després del
  preregistre. Protocol: `docs/protocol-estadistic.md`.
  - **La decisió confirmatòria** només es pren des d'una còpia del commit de l'etiqueta que declara el manifest
    (`"tag"`; per defecte, `preregistre-llei2`).
    - L'etiqueta ha de ser anotada, amb les SHA-256 del manifest i d'`estadistica.mjs` al missatge.
    - Tots els fitxers seguits han de ser idèntics als de l'etiqueta, sense `assume-unchanged` ni `skip-worktree`.
    - No hi pot haver fitxers de codi nous, ni `NODE_OPTIONS`, ni opcions de `node`.
  - **La sortida** es desa tal com surt (`> etapaN-sortida.txt`), i la capçalera, si cal, en un fitxer a part (AUD-52).
  - **Les sensibilitats** que es calculen les pot triar el manifest (`"sensitivities"`). A les sèries noves, sense
    l'HOE, que depèn de la versió de zlib (AUD-55).
  - **La sèrie de la llei 2 es decideix amb el programa de la seva etiqueta (`8cd4449`).** `test/estadistica.mjs`
    comprova que el programa d'ara en treu la mateixa decisió.
- Taules i corba d'una sèrie per al quadern: `node fase2/quadern-serie.mjs carpeta-A carpeta-B sortida`
  (`test/quadern.mjs` comprova que reprodueix les de l'entrada 8).
- B2 (quant dura la vida establerta): `node fase2/b2-analisi.mjs` és l'anàlisi **exploratòria** de les branques
  de `fase2/resultats/b2/exploracio`, amb tres regles de "mort", les morts falses, l'aparellament pel món i la
  concordança amb la història original. Mai no es fa servir amb els mons de la part `confirmacio` del
  repartiment (`fase2/resultats/b2/repartiment.json`): s'hi nega.
- La sèrie preregistrada de B2 (`docs/protocol-b2.md`): `node fase2/b2-confirmacio.mjs --decideix|--prova COMMIT|--llistes
  [--serie manifest.json] carpeta`, amb el manifest `fase2/serie-b2.json`.
  - **El manifest** el genera `node eines/b2-manifest.mjs --disseny i|ii --estat esborrany|final`, amb els noms opacs
    i les màquines.
  - **La cobertura dels intervals i la potència:** `node eines/b2-cobertura.mjs`.
  - **La prolongació pilot** (descriptiva, per fixar H i K): `node eines/b2-pilot.mjs`, amb els registres de
    `fase2/resultats/b2/pilot`.
  - **Abans de llançar la sèrie,** a cada màquina i des de la carpeta del commit de l'etiqueta:
    `node eines/b2-captures.mjs --maquina pc|vm`, que comprova la SHA-256 de les captures d'origen (AU2-66).
  - **La lectura de resultats:** `--prova` no llegeix mai la carpeta de la sèrie de veritat. Els resultats només es
    miren amb `--decideix`.
  - **Els programes confirmatoris nous** comproven el preregistre (`fase2/preregistre.mjs`, només mòduls de Node)
    abans de carregar res més del projecte (AUD-81).
- Les alíquotes (els pilots de la maduració i dels zeros, `docs/pilot-maduracio.md`): `node eines/transforma.mjs --from
  captura.bin --kind TIPUS --seed N --out sortida.bin`, que escriu la captura transformada i el seu registre `.json`, amb
  els invariants comprovats; mai no sobreescriu cap fitxer. L'atzar de la transformació és independent del de la
  continuació. `--scan` compta les cel·les que es repliquen i les hereditàries.
  - **Els experiments:** `node eines/pilot.mjs maduracio|zeros|serie --envelliment|--prepara|--comprova|--comprova-captures`
    (les llistes, el manifest congelat i contrastat amb el disseny, i les comprovacions abans de llançar i abans de decidir).
    La preparació valida l'envelliment sencer i escaneja totes les captures, el punt de partida de cada braç. A la sèrie,
    `--envelliment [--mons N]` dona els N primers mons de la llista (180 per defecte), i `--comprova --maquina pc|vm` i
    `--comprova-captures --maquina pc|vm` només miren les captures dels mons de la llista d'aquella màquina.
  - **La potència de la sèrie de la maduració:** `node eines/potencia-maduracio.mjs`, amb el món com a unitat. Amb `--familia`,
    les dues proves de la sèrie amb Holm i els llindars calibrats, i amb `--validesa`, l'error de tipus I de cada prova.
  - **Els llindars calibrats de la sèrie** (AUD-128, AU2-94): `node eines/llindars-maduracio.mjs --calcula|--comprova [--fins
    M]|--validesa|--suprem`. La taula, `fase2/maduracio-llindars.json`, va amb l'etiqueta i no es torna a calcular.
    - **La certificació** (AU2-99): `--certifica` escriu la cota superior rigorosa de cada llindar a
      `fase2/maduracio-llindars-certificat.json`, i `--comprova-certificat [--fins M]` la comprova. La SHA-256 de la taula
      certificada és fixada a `fase2/maduracio-serie.mjs` (`THRESHOLDS_SHA256`): cap altra taula no serveix per decidir. La
      preparació de la sèrie torna a calcular el certificat sencer, i abans de l'etiqueta es passa `--comprova-certificat` a la
      còpia que s'etiquetarà (auditoria 22).
  - **L'anàlisi del pilot de la maduració** (exploratòria): `node eines/maduracio-analisi.mjs [carpeta]`, escrita abans de cap
    resultat. Només quan hi ha les 220 branques; si en falta cap, no en llegeix cap. Valida el registre i el simulador de cadascuna.
- La prova preregistrada dels zeros (`docs/protocol-zeros.md`): `node fase2/zeros-confirmacio.mjs --decideix|--prova COMMIT
  [--serie manifest.json] carpeta`, amb el manifest de `node eines/pilot.mjs zeros --prepara`. Com a B2, la decisió només es
  pren des d'una còpia del commit de l'etiqueta (`preregistre-zeros`), i cap branca no es llança abans de l'ancoratge del
  segell a Bitcoin.
- La sèrie preregistrada de la maduració (`docs/protocol-maduracio.md`): `node fase2/maduracio-confirmacio.mjs --decideix|--prova
  COMMIT [--serie manifest.json] carpeta`, amb el manifest de `node eines/pilot.mjs serie --prepara`. La prova és la permutació de
  signes exacta, amb els llindars de Holm calibrats per *m* de la taula, i la decisió només es pren des d'una còpia del commit de
  l'etiqueta (`preregistre-maduracio`), com als zeros. Les branques no desen captures: si cal alguna, es regenera amb l'ordre de
  la branca del manifest, i només és bona si en surten els mateixos censos i la mateixa empremta final.
  - **`--prova`** no llegeix cap registre de la sèrie (AU2-98, AUD-132): ni pels àlies dels fitxers, ni amb un manifest que digui
    un altre `dir`, ni des d'una altra còpia del repositori, ni en una còpia dels fitxers, i no s'executa en una còpia on la sèrie
    ja té registres. D'un registre en llegeix primer, byte a byte, la primera línia no buida, i ni un byte més (AU2-100,
    AUD-133). Es nega si l'ordre de la branca l'escriu a la carpeta de la sèrie, o si no hi ha cap línia d'inici sencera en els
    primers 64 KiB. Les proves amb dades sintètiques, amb una altra carpeta a les ordres. **Des de l'etiqueta fins a la
    decisió, cap `--prova`**, i els registres només es copien a la carpeta del commit de l'etiqueta.
  - **L'etiqueta** (`preregistre-maduracio`, a `416f720`, 01-11-2026): l'objecte i el segell, a `docs/preregistre-maduracio/`.
    La sèrie va córrer de l'1 al 4-11-2026, llançada amb una còpia corregida de `eines/llanca-lot.sh`, fora del repositori: el de
    `416f720` rebutjava les llistes de més de 64 KB (l'acta, la incidència 1).
  - **La decisió** (04-11-2026, l'entrada 14): es rebutgen totes dues hipòtesis nul·les. La sortida, a
    `fase2/resultats/maduracio/serie/decisio-sortida.txt`. Es reprodueix byte a byte des d'una còpia de l'etiqueta, amb els registres de
    `main` copiats a la carpeta de la sèrie. Tots dos auditors la van confirmar a l'auditoria 27. La mesura és l'establiment: la vida
    «s'hi estableix», mai «hi neix» (AUD-171 = AU2-138).
- La fragilitat del món (AUD-107, exploratòria): `node eines/fragilitat.mjs`, amb el pla, escrit abans de calcular, i
  els resultats a `fase2/resultats/b2/fragilitat/`. No simula res.
- El registre de famílies, amb els trossos informatius (AUD-162): `createFamilyTracker(llavor, { minDistinct: 3 })` només fa
  servir els trossos de codi amb almenys 3 instruccions diferents. Per defecte, 1, com sempre: el cens i les sèries no canvien.
  La sensibilitat (exploratòria): `node eines/nuclis-sensibilitat.mjs clau|mon ...`, amb el pla, escrit abans de calcular, i
  els resultats a `fase2/resultats/nuclis/`. No simula res.
- B1, les ablacions de la química (`docs/pla-b1.md`), el nivell 1: `node eines/densitat.mjs --quimica C0|K0|… --distribucio
  d-mig|uniforme --llavor N --programes N --json fitxer.jsonl [--de I] [--fils F]`, i l'anàlisi, `node eines/densitat-analisi.mjs
  carpeta`. Les químiques són a `fase1/bff.js` (`CHEMISTRIES` i `evaluator`), i C0 és l'intèrpret de sempre. La prova de
  replicació és la del cens, amb la mateixa química (l'opció `evaluate` de `replicationTest`, AUD-65). El pla v0.4 té el GO de les
  auditories 25 i 26. El nivell 1 es va calcular el 4 i el 5-11-2026 (l'entrada 15), i l'ampliació no va caldre. L'auditoria 27 el
  va revisar. El pas següent (la prova d'autonomia, la §13 i les variants per cap) va en una PR, amb el pla v0.5 i l'auditoria 28
  abans de calcular.
  - **L'anàlisi només es fa amb el pla sencer** (`PLAN`: les 13 químiques amb `d-mig`, C0 i K0 amb `uniforme`, la llavor 20261101 i
    les N del pla), i amb registres fets amb els mòduls de la seva còpia (la SHA-256 de la línia d'inici; AUD-139, AUD-142).
  - **Des de la v0.5, l'anàlisi del nivell 1 es fa des d'una còpia d'`a677726`,** el commit del càlcul: `fase1/bff.js` i
    `fase2/replication.js` han canviat, i des de `main` s'hi nega (`docs/reproduir.md`, §7).
  - **Els controls** són K0, L0 i X0. S4 és una variant: el codi del company s'hi pot copiar el programa (AUD-140).
  - **La cobertura de l'interval del quocient:** `node eines/densitat-cobertura.mjs`, amb recomptes sintètics.
  - **Les ordres del càlcul,** escrites abans de calcular, són a `fase2/resultats/b1/nivell1/`: `llista.txt`, i `llista-ampliacio.txt`
    si cal l'ampliació, amb les SHA-256 al README. Les executa `bash fase2/resultats/b1/nivell1/executa.sh LLISTA SHA-256 COMMIT`,
    des de l'arrel d'una còpia neta. Mentre corren, cap recompte: només l'estat de l'executor.
  - **A la còpia del càlcul, cap fitxer de codi sense seguir** mentre hi corri res: `eines/densitat.mjs` hi escriuria `+canvis`, i
    l'anàlisi en rebutjaria els registres (el primer intent de la repetició, `fase2/resultats/b1/nivell1/repeticio/README.md`).
  - **Els registres del nivell 1 no són a git:** dos passen de 50 MB. Són a la còpia de seguretat i a la versió
    `b1-nivell1-registres-v1` de GitHub, amb la SHA-256 a `execucio-llista.txt`, i es poden refer amb les mateixes ordres. La repetició de tres trossos (`repeticio/`, amb `compara.mjs`), la
    sortida de l'anàlisi (`analisi.txt`), les comprovacions exploratòries (`exploratori/`) i l'extracte dels hereditaris
    (`hereditaris.jsonl.gz`, amb `extreu-hereditaris.mjs`; AUD-174) sí que hi són.
- B1, després del nivell 1 (`docs/pla-b1.md`, v0.7; la PR #35, `b1-autonomia`, amb les auditories 28, 29 i 30 abans de calcular). Tot
  exploratori.
  - **«Sol» vol dir «el programa primer»,** no «sense el codi del company»: amb companys de soroll, el codi del company també s'executa,
    després del del programa (AUD-175). Qui es copia sense el company, ho diu la prova d'autonomia.
  - **La prova d'autonomia** (§4): `node eines/autonomia.mjs --quimica Q --distribucio d-mig|uniforme --llavor N --json fitxer`, amb
    els hereditaris de l'extracte del nivell 1 i 100 condicions de companys inerts; l'anàlisi, `node eines/autonomia-analisi.mjs carpeta`.
    La prova és la del cens amb dues opcions de `replicationTest`, desactivades per defecte: `soloPartner` (el company del paper sol) i
    `bothRoles` (l'herència en context, encara que ja ho sigui sol). Amb companys inerts, S4 dona 0 per construcció: és un control
    (AUD-176).
  - **La composició de bytes** (§13): `node eines/estrats.mjs --programa estrat:K|d-mig|sopa:fitxer.json --company uniforme|programa ...`;
    les composicions de les sopes del pilot, `node eines/composicio.mjs`, a `fase2/resultats/b1/composicio/`, que l'eina torna a
    comprovar senceres i contra la cohort del pilot abans de cada tirada (AU2-140), i l'anàlisi i la prova d'autonomia dels hereditaris,
    després, amb la línia d'inici camp a camp (`checkRecordComposition`, AU2-142); l'anàlisi, `node eines/estrats-analisi.mjs carpeta`,
    amb l'interval de Fay i Feuer (`eines/b1-estadistica.mjs`), i la seva cobertura, `node eines/estrats-cobertura.mjs`.
    - **La corba sense l'ajuda del company, ρ_aut(p)** (AUD-175): `node eines/autonomia.mjs --registre registre-de-la-§13 ...`, i
      l'anàlisi, `node eines/estrats-autonomia-analisi.mjs carpeta-estrats carpeta-autonomia-estrats carpeta-autonomia`. Mesura els
      hereditaris de la §13 que també es copien amb companys inerts, no tots els que es podrien copiar sense el company (AU2-144).
  - **Les anàlisis de la §4, de la §13 i de ρ_aut llegeixen l'ordre de cada registre sencera,** amb el contracte d'opcions de l'eina
    (`commandOptions`, a `eines/b1-comu.mjs`; AU2-143): ha de dir el mateix que la línia d'inici, i el seu JSONL ha de tenir el nom del
    fitxer. Només el nom, no la carpeta: els registres s'han de poder analitzar des d'una còpia, com fan els auditors (AU2-145). **La de la
    §14** (`eines/caps-analisi.mjs`) fa servir la validació del nivell 1 (`eines/densitat-analisi.mjs`), que compara amb una expressió
    regular les opcions que fan el resultat, i hi demana C0 i S1 iguals als del nivell 1 (AUD-181).
  - **Les variants per cap d'S1** (§14): S1h0 i S1h1, a `fase1/bff.js` (la regla `heads`), amb `eines/densitat.mjs` i els programes del
    nivell 1; l'anàlisi, `node eines/caps-analisi.mjs carpeta`, que demana C0 i S1 iguals als del nivell 1. No són del nivell 1 ni del 2.
  - **Les llavors** (§15): el mapa és a `eines/b1-llavors.mjs`. Cap llavor nova no pot coincidir amb una altra ni diferir-ne en ±1, ±2 o
    ±3 vegades la constant de splitmix32 (0x9e3779b9): comparteixen mots de l'estat del v2. `checkSeedMap` ho comprova.
  - **Les ordres:** `node eines/b1-llistes.mjs autonomia|caps|estrats|estrats-autonomia`, a `fase2/resultats/b1/*/llista.txt` i
    `fase2/resultats/b1/estrats/llista-autonomia.txt` (amb la SHA-256 al README); les executa `bash eines/executa-b1.sh LLISTA SHA-256
    COMMIT`, amb la guarda de l'AUD-174: cap `.js` ni `.mjs` amb canvis o sense seguir, abans de començar i abans de cada ordre. La guarda
    és la de git, i no veu els fitxers ignorats: cap carpeta de codi no ho ha de ser. Després de cada ordre, el registre ha d'acabar amb
    la línia final, a més del codi 0 (AUD-179); la consola, a `consola-LLISTA/`, una carpeta per llista (AUD-180). La repetició d'un
    registre sencer: `node eines/b1-compara.mjs original repeticio`.
  - **Dins d'un fil, cap eina no ha d'importar `eines/densitat.mjs`, `eines/estrats.mjs` ni `eines/autonomia.mjs`:** hi posen el seu
    receptor de feines (`worker_threads`), i contesten abans que el de l'eina. Per fer servir la prova d'autonomia en paral·lel, processos a
    part (com el pas 3 de la maduració).
- Anàlisi d'una captura: `node fase2/analitza.mjs fitxer.bin` (prova de replicació i registre de famílies).
- Imatges per al README i el quadern: `node eines/imatges.mjs sopa|mon|codi|animacio|km ...`, a partir de les
  captures, sense dependències (PNG i PNG animat amb `eines/png.mjs`). Les del README són a `docs/imatges/`, i
  cada imatge ha de dir d'on surt (quina captura, quina llavor, quina època), a `docs/imatges/README.md`.
  - **Els exemples:** quan una imatge compara condicions, es trien a l'atzar amb una llavor declarada
    (`node eines/tria.mjs LLAVOR N elements...`), no els que es veuen bé.
  - **Les afirmacions dels peus** es comproven amb dades abans de publicar-les.
- El lloc web (`web/`, sense dependències): la portada, en català i en anglès, l'explorador 3D (WebGL2), la vista 2D i el
  món en viu (`web/viu/`). Fa servir els fitxers del simulador (`fase1/`, `fase2/`): s'ha de servir amb l'arrel del repositori.
  - **El món en viu** corre al navegador amb `web/js/viu-motor.js`, el mateix ordre de passos que `sim.mjs`, i el cens v3 de
    `fase2/census.js`: cada cens en dona l'empremta i l'ordre de `sim.mjs` que fa el mateix món (`test/web.mjs` ho comprova).
    No hi ha cap botó per plantar replicadors.
  - **La cinta de la portada:** bytes de dues cel·les reals, que s'executen amb `fase1/bff.js`. Es trien i se'n comproven les
    xifres del peu amb `node eines/web-cinta.mjs captura.bin web/dades/1006 3500 20261030` (`web/img/README.md`).
  - **El microscopi** (`web/microscopi/`, 06-11-2026): dues cel·les veïnes reals d'un món de les sèries, una d'una família i l'altra
    sense, i la seva trobada pas a pas, amb la cinta de 128 bytes plegada en una doble hèlix (`web/js/helix.js`).
    - **La parella** la tria `web/js/trobada.js`, amb la llavor de l'adreça i la tria d'`eines/tria.mjs`, com la cinta de la portada:
      la llavor 20261030, a l'època 3.500 del 1006, en fa la mateixa trobada. L'execució és la de `cinta.js`, comprovada amb
      l'intèrpret.
    - **Els bytes** són a `trobades.z` de cada món (`node eines/web-trobades.mjs web/dades/ID carpeta-de-captures`): el codi del lloc
      només diu la classe de cada byte. La pàgina en comprova la tria amb el mapa, i la classe de cada byte, amb el codi.
    - **L'explorador** accepta `?e=` i `?x=&y=`: el microscopi hi porta la mateixa cel·la (la regla de l'auditor 1 a X-091).
  - **Els colors** són fitxes de `web/css/estil.css`, amb un tema clar i un de fosc (per defecte, el del sistema); els dibuixos
    les llegeixen amb `web/js/tema.js`. El color és de les dades: la interfície va en tinta. Les dades diuen la posició de
    cada família a la paleta, no el color. Les imatges de `web/img/` diuen d'on surten (`web/img/README.md`), i es tornen a
    fer, byte a byte, amb `node eines/web-imatges.mjs --chrome CAMI-DE-CHROME --sortida carpeta` i el servidor engegat.
  - **Les dades de cada món:** `node eines/web-dades.mjs web/dades/ID/fitxa.json carpeta-de-captures`, a partir de les
    captures d'una execució amb `--save-every` (l'ordre és a la fitxa). Només les escriu si la història és la del registre:
    les SHA-256 de les captures (`docs/captures.sha256`) i els censos i l'empremta de la sèrie. No van a git.
  - **Els mons, com les imatges:** il·lustratius i declarats com a tals, o triats a l'atzar amb una llavor declarada, i
    cadascun amb la proporció de la seva sèrie. Cap resultat d'una sèrie abans de la seva decisió.
  - **La publicació** (GitHub Pages, <https://xavig-icv.github.io/genesis/>): `.github/workflows/lloc.yml`, a cada push a `main`
    que toqui el lloc. Munta la carpeta amb `node eines/lloc-publica.mjs _site`: només el que git segueix de `web/` i
    `quadern/`, els `.html`, `.css` i `.js` de `fase1/` i `fase2/`, sense `resultats/`, i les llicències. Les dades dels mons no són a
    git: es baixen d'una versió del repositori (`lloc-dades-vN`) i es comproven amb la SHA-256 del fitxer i després una per
    una amb `web/dades/SHA256SUMS`. Si alguna no hi coincideix, no es publica res.
    - **Per canviar les dades:** `node eines/lloc-publica.mjs --sumes > web/dades/SHA256SUMS`, una versió nova amb el
      `tar.gz` de les dades (fet amb `tar --sort=name` i `gzip -n`, perquè es pugui refer igual), i `DADES_VERSIO` i
      `DADES_SHA256` del workflow. La versió la crea el responsable.
  - **Les animacions del planeta,** per al README i per compartir el lloc: `node eines/web-animacio.mjs --chrome CAMI-DE-CHROME
    --sortida fitxer.png`, amb el servidor engegat. Una captura per època a l'explorador 3D, amb l'època a la cantonada, i un
    PNG animat amb una paleta comuna. El temps de la pàgina es fixa a cada fotograma: dues execucions donen el mateix fitxer.
- Documents per a qui arriba de fora: `README.md` (en anglès, el principal) i `README.ca.md` (el català: quan canviï l'un, cal posar al dia l'altre), `docs/reproduce.md` i `docs/reproduir.md`
  (receptes comprovades), `docs/glossari.md`, `CITATION.cff`, `CONTRIBUTING.md` i `LICENSE-data.md`. Al
  README, la revisió és "de dos auditors d'IA", mai "externa" sense dir-ho.
- Captures clau: `docs/captures.sha256` i `docs/captures.md`; còpia amb `bash eines/arxiva-captures.sh`.
- Llistes d'experiments: `bash eines/experiments.sh N carpeta < llista` (cada línia: `nom arguments-de-sim.mjs`).
  Els lots llargs es llancen amb `bash eines/llanca-lot.sh N carpeta llista`, que escriu el progrés només a
  `carpeta/lot-<llista>.out`, mai a la consola. Una consola de Windows en mode de selecció atura el lot.
  - **Separar-lo de la sessió:** a la VM, `(nohup bash eines/llanca-lot.sh ... > /dev/null 2>&1 &)`; al PC,
    `Start-Process -WindowStyle Hidden` amb `bash eines/llanca-lot.sh ...`.
  - **Abans de començar,** el lot comprova la llista: almenys un experiment i cap nom repetit, amb 1 a 16
    experiments alhora. Si no, surt amb el codi 2. Un experiment amb `--json` només es dona per fet si
    el JSONL és complet (la línia d'inici, amb la llavor, i la final). La línia final del lot diu
    `lot acabat` o `lot interromput (codi N)`.
  - **Seguiment:** `bash eines/seguiment.sh [--agregat] carpeta` només compta experiments (l'últim estat de
    cadascun) i comprova que els registres siguin complets. Durant una sèrie no es miren resultats
    parcials. A les sèries confirmatòries, amb `--agregat` (sense noms) i amb noms opacs a les llistes
    (AUD-57).
  - **Experiments de branca:** `node sim.mjs ... --from captura.bin --start EPOCA` continua un món desat.
- Màquina virtual de laboratori: l'accés (adreça, usuari i clau) és a `CLAUDE.local.md` i a `eines/local.env`,
  que no van a git. Cada commit desplegat és a `~/claude-origins-<commit>` (`~/claude-origins` és el desplegament antic, amb
  els resultats de la sèrie exploratòria). La VM no té `npm`: les proves s'hi executen una per una amb
  `node`, en l'ordre de `package.json`. Els lots es llancen amb `nohup`, entre parèntesis, perquè la
  sessió SSH no es quedi penjada. cubff (l'oracle de l'intèrpret) és a `~/cubff`: vegeu
  `eines/cubff/README.md`.
- Servidor local: `node server.mjs` (port 8420; configuració "sopa" a `.claude/launch.json`).

## Git i traçabilitat

- Repositori privat: `git@github.com:xavig-icv/genesis.git` (branca `main`), amb una clau de
  desplegament pròpia (configurada a `core.sshCommand`; vegeu `CLAUDE.local.md`).
- **Dades internes, només en local.** Les adreces, els noms de les claus, els camins de la màquina i les
  còpies de seguretat van a `CLAUDE.local.md` i a `eines/local.env` (a `.gitignore`), mai al repositori. Les
  auditories (`../auditories/`) tampoc no es publiquen. Abans de cada commit que toqui documentació o eines,
  comproveu-ho amb `git grep` de l'adreça de la VM.
- Un commit per cada canvi amb sentit (una llei, una correcció, una entrada del quadern), amb missatges
  que expliquin el perquè (en anglès des del 22-11-2026; abans, en català).
- Els canvis al simulador (`sim.mjs`, `fase1/bff.js`, `fase1/soup.js`, `fase2/world.js`) i a les eines
  d'anàlisi van en una branca i es revisen en una *pull request* abans d'entrar a `main`. El quadern, la
  documentació i els registres poden anar directament a `main`.
- Cada registre d'experiment comença amb `codi=<commit>`: si diu `+canvis`, el codi no estava desat.
  Abans d'un experiment llarg, fes commit del codi.
- La màquina virtual rep el codi amb `bash eines/desplega-vm.sh`, que copia exactament el commit actual a
  `~/claude-origins-<commit>` i hi deixa el fitxer `VERSIO`. Un lot s'executa sempre des de la carpeta
  del seu commit.
- Les captures `.bin` no van a git (vegeu `.gitignore`): es regeneren amb el mateix commit i llavor.
- Llicència: AGPL-3.0-or-later per al codi des del 05-11-2026 (`LICENSE`; abans, Apache 2.0), amb els crèdits a `NOTICE`. La
  funció de referència adaptada de cubff conserva l'Apache 2.0 (`LICENSES/Apache-2.0.txt`). CC BY 4.0 per al quadern, la
  documentació i les dades (`LICENSE-docs.md`, `LICENSE-data.md`). El repositori es farà públic quan s'acabi la revisió d'abans d'obrir-lo (T-13,
  05-11-2026; `docs/disseny.md`), amb la història tal com és, que encara conté l'adreça privada de la VM. Obrir-lo és cosa del
  responsable.
- Auditories externes iteratives a `../auditories/claude-origins/auditor1/auditN/`. En acabar cada grup
  de tasques, deixa-hi un `informe-de-traspas.md` (commits, estat de cada troballa AUD-xx, què cal
  revisar). Quan arribi l'informe de l'auditor, comprova'n les afirmacions amb dades i respon a
  `resposta-equip.md`. Les troballes conserven l'identificador entre auditories. Cada troballa nova, amb una
  línia i la resolució, va a l'índex públic `docs/auditories.md`, sense cap dada interna.
  - **Mentre una auditoria és oberta** (del paquet als informes), `main` no es toca: els merges, després dels informes. Així
    `main` és el que diu el traspàs.
  - **Els tres d'acord** (el responsable, 17-11-2026, en confirmar la T-68): una decisió que toqui una regla del projecte o el seu abast
    (com l'excepció de la T-64) l'han de consensuar els dos auditors i l'equip **abans d'aplicar-la**. Si no hi estem tots tres d'acord, es
    torna a preguntar als auditors fins que hi estiguem, i després decideix el responsable. No n'hi ha prou de posar les tres opinions al
    costat.
- El protocol de la sèrie confirmatòria (`docs/protocol-estadistic.md`) no es llança fins que l'auditoria
  l'hagi revisat.

## Regles del projecte (vegeu `docs/disseny.md`)

- Dissenyem les lleis, mai els organismes: res de replicadors inicials ni de premis per copiar-se.
- Un canvi cada vegada, comparat amb el grup de control (la Fase 1).
- Comprovar les hipòtesis amb dades abans d'afirmar-les. Quan ens equivoquem, ho corregim al quadern
  sense esborrar el que havíem dit.
- Cada resultat important va al quadern, i cada decisió de disseny, a `docs/disseny.md`.
- Els registres dels experiments van a `*/resultats/`. Els fitxers `.bin` són captures de la sopa o del
  món (8 MB cadascun).
- Per provar la interfície es pot plantar un replicador des de la consola, però mai en un experiment.
  - **L'única excepció** (T-64, 16-11-2026): plantar un replicador nascut als mons del projecte, amb `--plant` a l'ordre i en branques a
    part que comencen d'una còpia d'una captura, per mesurar si hi arrela: a la part A del pilot de l'aparició i l'arrelament
    (`docs/pla-aparicio-arrelament.md`), a la seva prova de viabilitat (feta el 16-11-2026) i a les proves de les seves eines. Mai en cap
    sèrie de l'abiogènesi, ni a la part B, ni en cap experiment que mesuri si la vida hi apareix, i una confirmació que torni a plantar
    necessita una decisió nova del responsable. Es diu «arrela un replicador plantat», mai «la vida hi neix». (La mateixa frase, al principi
    1 de `docs/disseny.md` i a la §2 del pla; AUD-198.)
- **Dos carrils** (11-11-2026, `docs/disseny.md`):
  - **Explorar,** sense auditoria abans de calcular: una nota a git abans de calcular (la pregunta, les dades, les llavors, el pressupost
    de màquina, dos dies com a molt, i què faria canviar d'opinió); des d'un commit net, amb l'script i la sortida tal com surt (amb el
    commit i la versió de Node a la sortida, com la línia d'inici dels registres del pas 2b); la llista de tot el que s'ha provat, també
    del que no ha sortit; cap llavor de cap pla ni cap dada d'una sèrie no decidida; l'etiqueta
    «exploratori», també al quadern; una prova sencera curta abans d'un càlcul llarg. L'auditoria, després i en una sola ronda.
    - **El que es fa córrer fora del càlcul** (l'acord dels tres, auditories 45 i 46, X-140): tot el que es fa córrer per a una nota fora del
      càlcul que fixa (abans de la nota, i després fora dels passos previstos), també el que falla, es desa a `previ/` amb la sortida,
      l'stderr, el codi de sortida, les hores i la SHA-256 del codi, i diu si ha mirat res del pilot o d'una sèrie. Les SHA-256, les dels
      fitxers tal com els desa git (LF), també dels mòduls que la nota importa d'altres carpetes; el registre diu què canvia després de l'última
      passada, i acaba amb les SHA-256 del codi tal com entra al commit de la nota.
  - **Confirmar,** com ara: protocol, auditoria, etiqueta i segell, amb mons nous, i l'efecte mínim i la potència fixats abans.
- **La línia de la maduració** (11-11-2026): on actua la maduració (que aparegui un replicador, o que hi arreli) i per quin procés. El
  pas 1 (exploratori) és a `fase2/resultats/maduracio/descripcio/`, i els passos 2a, 2b i 3, a `escriptures/`, `recompte/` i `durada/`.
  - **Una hereditària s'ha de tornar a provar** abans de comptar-la com una aparició: les soles dels escanejos solen ser falsos positius de
    l'autonomia (necessiten el company de soroll, el seu codi o els seus bytes; AU2-152, AU2-153).
  - **On actua, encara no ho sabem:** cap afirmació de si la maduració actua sobre l'aparició, sobre l'arrelament o sobre totes dues fins al
    pilot que les mesuri per separat (AUD-184 = AU2-151). Les branques d'un món, «compatibles amb la independència, amb poca potència»
    (AUD-183). La matriu de novetat, amb la consulta X-105, és a `docs/novetat-maduracio.md`.
  - **«La família dominant a l'establiment»,** i no «els fundadors» (AU2-147). Cap «llei» de la D sense un model que predigui fora de
    mostra (AU2-148). La idea general ja és a Greenbaum i Pargellis (2017) (AU2-146).
  - **Un escaneig tornat a provar no és un recompte** (AUD-189 = AU2-153): els positius de la prova del cens, tornats a provar amb companys
    inerts, en són una cota inferior, perquè l'escaneig es deixa replicadors fràgils. Per comptar hereditaris, o per dir que no n'hi ha, la
    prova amb companys inerts a totes les cel·les, o un registre de les còpies. «Es copia al company» (una generació) i «hereditari amb
    companys inerts» (la xifra de B1) són dues xifres, amb dos noms (AUD-186).
  - **Una mesura de còpies compta només les noves** (AUD-185 = AU2-155): la finestra que el company no portava abans de la interacció, i,
    al pilot, amb l'escriptura que l'ha feta.
  - **Les fonts de la matriu de novetat** (la revisió de les fonts, 16-11-2026): una font llegida pel resum o amb una eina que en
    resumeix el text no serveix per dir què no hi és. Abans d'una afirmació de novetat, s'ha de llegir directament (FON-01). Les
    troballes FON-xx són a `docs/auditories.md`.
  - **El pilot de l'aparició i l'arrelament** (`docs/pla-aparicio-arrelament.md`, v0.6 del 18-11-2026): la part A (l'assaig d'invasió) i la
    part B (les aparicions naturals, amb un cens de companys inerts), als mateixos mons nous (7001 a 7100). La prova de viabilitat
    (exploratòria) és a `fase2/resultats/arrelament/viabilitat/`, i entrava a l'excepció de la T-64 (T-68). Les auditories de la 32 a la 35
    van portar de la v0.3 a la v0.6, i a la 35, l'acord dels tres sobre l'estimand de la consistència. L'auditoria 36 hi va donar el GO de
    tots dos, i el merge de la PR #37 és `5ed5f83` (18-11-2026). L'entrada del quadern de la prova de viabilitat, amb la del pilot (T-69).
    - **Abans de llançar les parts A i B** (el pla, §11; AU2-180, AU2-181): `node eines/arrelament.mjs --comprova` sense `--maquina`, a la
      màquina que té totes les captures, amb el `code` del manifest, el commit net de la preparació; i el reescaneig de tots els mons
      escanejats, amb l'script de l'auditor 2 de l'auditoria 36 (`verifica-reescanejos.mjs`), tal com és. Totes dues sortides es desen tal
      com surten. Si alguna falla, no es llança res, i cap SHA-256 no es posa al dia per fer callar un error.
    - **Les eines** (§7 del pla; `test/arrelament.mjs`):
      - **`sim.mjs`:** `--plant FITXER --lineage-every N --stop-on-extinction N` (l'assaig d'invasió; el llinatge, a `fase2/llinatge.js`),
        `--track FITXER --lineage-every N` (seguir uns programes sense plantar-los: el control de les col·lisions de la part B) i
        `--inert-census N` (el cens inert; `fase2/inert.js`). Sense aquestes opcions, fa el mateix que abans, línia a línia. El cens inert i
        el llinatge tenen un atzar propi: no canvien la història del món.
      - **`fase2/inert.js`:** còpies de les funcions de la prova d'autonomia de B1 (`eines/autonomia.mjs`), perquè el simulador no depengui
        d'una eina de B1. La prova comprova que fan el mateix.
      - **`node eines/sembra.mjs --from captura.bin --program HEX --cell X,Y [--square] [--sham LLAVOR] --lineage-seed N --out
        fitxer.json`:** el fitxer de la sembra, mai la captura (sim.mjs planta a la memòria, si la SHA-256 del món de partida hi coincideix).
        El genotip, 95 de 100 o més; el sham, 0 de 100. Les posicions: `--positions MON K`.
      - **`eines/transforma.mjs`:** els tipus `byte0` i `byte0-placebo` (la regla del primer byte, amb un placebo que també mou una instrucció).
      - **`node eines/arrelament.mjs --envelliment [--mons N] | --prepara [--paral·lel N] | --comprova [--maquina pc|vm]`:** les llistes, el
        manifest i les comprovacions abans de llançar, com `eines/pilot.mjs` a la sèrie de la maduració. A `fase2/resultats/arrelament/pilot/`.
      - **`node eines/arrelament-analisi.mjs`:** l'anàlisi de la §6 del pla, només amb el pilot sencer. **`node eines/potencia-arrelament.mjs`:**
        la precisió del contrast principal, simulada per món.
    - **L'anàlisi es nega** si el manifest no té la cohort i exactament les branques del disseny, o si hi falta un escaneig inert de partida,
      amb la seva SHA-256, o si l'escaneig que decideix la cohort no és el de la captura envellida del seu món (AU2-170, AU2-171, AU2-178,
      AU2-179). A la consistència, qui hi entra depèn només de l'època de la detecció, amb la mateixa
      regla a les dues parts (AU2-172, AUD-203).
    - **El llinatge és de finestres, no de descendència:** el control de les col·lisions (`--track`, sense plantar res) als bessons de la
      part B, i `preCarriers` a cada sembra (AU2-156). *F* = 0 sempre és exacte: amb més de 256 cel·les i cap de funcional a la mostra, es
      proven totes (AUD-192).
    - **Els resultats** (21-11-2026, l'entrada 20, exploratori; la sortida, `fase2/resultats/arrelament/pilot/analisi-sortida.txt`, `a50ed48`;
      l'auditoria 37, acceptats com a exploratoris per tots dos): els plantats arrelen menys a la sopa envellida (0,35 [0,28; 0,43]); a G4,
      inconcloent, mai «igual» (AUD-206). *λ*det no mesura l'aparició per separat: les famílies naturals es trenquen en trossos a la foto del
      cens (AUD-204). «La consistència no es compleix», mai «els plantats no representen els naturals» (AUD-205). La lectura de la §1, sempre
      amb la seva condició i com a lectura formal (AU2-184), mai que la maduració actua sobre l'aparició; als titulars, «els replicadors
      plantats» (AUD-207). El pas següent, una nota pel carril d'explorar; tornar a plantar, només amb una decisió nova i l'acord dels tres.
    - **Les famílies naturals, seguides com els plantats** (22-11-2026, l'entrada 21, exploratori; `fase2/resultats/arrelament/llinatges/`, la
      sortida `analisi-sortida.txt`, `e42ee6b`; l'auditoria 38, acceptats com a exploratoris per tots dos): «compleixen el criteri de
      consistència» (comptant llinatges, a l'envellida i a la barrejada; no a la nova), mai «arrelen tant com els plantats», i amb la unitat:
      comptant grups, a l'envellida no (AUD-209, AU2-188). L'excés d'aparicions que no s'estableixen a l'envellida (4,41 [1,44; 15,49]) depèn
      de les que poden ser trossos: sense les de just abans d'un establiment, l'interval conté 1 (AUD-208, AU2-190); «no s'estableix» és «no
      és del grup dominant quan s'atura la branca». La pregunta 3 no mesura el mal dels veïns («es copia» és l'ordre de la parella; «malmès»,
      el genotip quan va segon; AUD-210, AU2-189); separada per ordre, la pista del primer byte (`]`), a posteriori i per confirmar. El primer
      intent de l'anàlisi, amb un error (tots els plantats a la consistència), a `intent-1/`.
    - **Com s'apaguen els plantats a la sopa envellida** (22-11-2026, l'entrada 22, exploratori; `fase2/resultats/arrelament/extincions/`, la
      primera nota en anglès; les auditories 39 i 40, amb la sortida corregida `analisi-sortida-2.txt` i un `--check` estricte, amb proves
      negatives): la majoria perden les hereditàries al primer pas; a l'envellida, dels llinatges de G1 que el passen se n'extingeixen més (25
      de 34, contra 16 de 47) i n'arrelen menys (pel criteri del pilot, 7 sembres de 240 contra 29), amb menys membres hereditaris (0,64 [0,47;
      0,88]; 0,81 als passos hereditaris; G4, 1,02). Mai «vius a la 9.500» per a branques aturades per un establiment (AU2-192), ni «arrelats»
      per a les aturades després d'un establiment que dominaven (AUD-215): extingits, aturats per un establiment i encara seguits, com a
      desenllaços, i «arrelar», només el criteri del pilot. A G4, «cap diferència concloent», mai «cap diferència» (AU2-198). Mai «s'apaguen a poc a poc» per a G1 (AUD-214). «Encaixa amb la pista del primer byte a escala de sopa», mai «el
      primer byte n'és la causa»: dins de l'envellida els veïns no hi encaixen, i els registres no diuen cap primer byte. Una intervenció amb
      plantats tornaria a plantar (decisió nova i acord dels tres).
    - **La proveta** (24-11-2026, l'entrada 23, exploratori; `fase2/resultats/arrelament/proveta/`): el llinatge més antic del grup dominant
      de cada establiment de la part B i els genotips plantats, a la prova de replicació del cens amb companys de les sopes del pilot. No passa
      el calibratge fixat (satura: G1 a G4, hereditaris en el 93–100 % de les condicions, contra un arrelament del 3 al 98 %), i la resta no es
      llegeix: la hipòtesi que els replicadors naturals s'adapten a la seva sopa queda sense provar, mai «no s'hi adapten». **La prova del cens
      diu si un programa es pot copiar, no quantes vegades:** no serveix per mesurar l'arrelament. Una mesura per trobada fallaria el mateix
      calibratge: la de la vulnerabilitat ja ho és, i G4 s'hi copia en el 100 % de les trobades (l'auditor 1, auditoria 41).
    - **Dues proves sense plantar** (24-11-2026, l'entrada 24, exploratori): la de l'auditor 1 (`fase2/resultats/arrelament/vulnerables/`: el
      calibratge passa, i el llinatge més antic del grup dominant és vulnerable al primer byte 5 de 15, 5 de 15 i 3 de 7: «no es veu cap filtre»,
      mai «no en surten seleccionats» (l'interval admet un terç) ni «el primer byte no fa res»; la pista es queda, fora del món, en els plantats)
      i la de l'auditor 2 (`fase2/resultats/arrelament/sensibilitats/`: els veïns dins de cada món i contra G4 a la mateixa cel·la, *RR* = 1,59
      [0,97; 2,90], «no ho pot dir», i comptant cada sembra un cop, 1,00: la prova local no diu res de la pista; les tres menes d'enllaç
      candidat coincideixen en 15 de 16, i l'excés d'aparicions que no s'estableixen «no se separa de la fragmentació»; el lloc, sol, és un
      indici feble). Un enllaç candidat no és descendència.
    - **L'auditoria 41** (25-11-2026; tots dos accepten les tres notes com a exploratòries, i les correccions són de text): mai «la pista
      explica el que li passa a G1 plantat» (AUD-217; el mecanisme s'ha mostrat fora del món, la causa del seu arrelament baix no), ni «no deixa
      lloc a la direcció de la pista» (AUD-218, AU2-200), ni «fundador» als textos (AUD-219: «el llinatge més antic del grup dominant»; el codi i
      les sortides en conserven el nom). Les comprovacions de les dades d'aquestes tres notes accepten alguns casos impossibles (AU2-205, oberta):
      s'han de reforçar abans de tornar a fer servir les eines. `proves-negatives.py --expect-fixed` de l'auditor 2 n'és una condició necessària,
      no suficient (l'auditoria 42): també la procedència i el manifest, els conjunts disjunts, les disponibilitats, els recomptes i la robustesa
      refets, els 52 seguiments, un graf amb resultat conegut i les finestres prèvies i noves (AU2-202). **La mesura per trobada no es fa**
      (l'acord dels tres, a l'auditoria 42): seria el mateix fracàs del calibratge (AU2-210).
    - **La síntesi** (25-11-2026, l'entrada 25; sense cap càlcul nou): el que ha quedat mostrat, el que no i el que ho podria respondre. **La
      línia dels replicadors plantats es tanca** (l'acord dels tres, a l'auditoria 41). **On actua la maduració, encara no ho sabem** (AUD-184 =
      AU2-151); «l'excés d'aparicions no se separa de la fragmentació»; el primer byte, un mecanisme mostrat fora del món, no la causa de
      l'arrelament baix de G1. Els camins els tria el responsable.
    - **L'auditoria 42** (25-11-2026; tots dos accepten la síntesi i el tancament de la línia, amb correccions de text): les dues proves de l'entrada
      14 són contra la sopa nova, i la vella contra la barrejada **no es va provar**: mai «encara més amb la barrejada» com a confirmat (AUD-220 =
      AU2-207). El mecanisme del primer byte de G1 no és a la matriu de novetat: no s'ha contrastat amb cap font (AUD-221). Els plantats també
      arrelen menys a la barrejada (0,58), on la pista del primer byte no hi arriba (AUD-222). «0 de 1.200», per a cada mena de company, `]` i 0
      (AU2-208). **Un registre de les còpies no dona directament el ritme d'aparició:** abans, fixar què és una aparició nova i provar-ho amb
      casos coneguts (AU2-209). Els camins són cinc, cap de decidit: el nul dins del món dels trossos, amb els registres que ja hi ha; el
      registre de les còpies; la intervenció sobre els primers bytes; plantar els llinatges naturals (un trasplantament recíproc, la proposta de
      l'auditor 1: tornar a plantar, amb una decisió nova i l'acord dels tres); i una sèrie confirmatòria, després del registre.
    - **El nul dins del món** (25-11-2026, l'entrada 26, exploratori; `fase2/resultats/arrelament/nul-dins-mon/`; la carpeta no es pot dir `nul`,
      que Windows reserva; l'auditoria 43, acceptada com a exploratòria per tots dos, amb correccions de lectura): el lloc supera el nul dins
      del món (11 de 16 contra 3,10; 6 de 6 amb una aparició per branca), i la seqüència, **només per la regla fixada** (8 de 10 contra 5,65,
      *p* = 0,036): les 10 aparicions són de quatre branques, sis del 7052, i els controls, llinatges del mateix cens; amb una etiqueta per
      branca, *p* = 0,125 (AUD-223 = AU2-212). **«La seqüència queda sense decidir dins del món»,** mai «assenyala el grup dominant dins del
      món»; «no se separa de la fragmentació» es recolza en el lloc i en el temps. **«Els 8 bytes no es poden calibrar dins del món amb aquests
      registres»,** mai «no estan calibrats» ni «el llindar de dins del món (12 bytes)» (AUD-224 = AU2-215). La regla del temps no fa baixar el
      quocient (4,41 i 4,55), i el recompte depèn de les ràfegues (AUD-225). «Ni separat de la fragmentació ni mostrat que siguin trossos»,
      mai «són trossos» ni «l'excés és real». La `--check` de la nota no exigeix tots els censos, els grups ni la línia final (AUD-226 =
      AU2-216, oberta com l'AU2-205): es reforça abans de tornar a fer servir el codi.
    - **El registre de les còpies, la versió petita** (26-11-2026, l'entrada 27, exploratori; `fase2/resultats/arrelament/registre-copies/`): una
      còpia instrumentada del pas del món (`traca.mjs`, `mon.mjs`, `registre.mjs`; el simulador no es toca) torna a fer 18 branques del pilot i
      n'ha de reproduir cada mesura i l'empremta final; `dades.mjs` hi comprova les dades amb la llista de l'AU2-216. Les 36 aparicions en
      disputa (les que treu la regla del temps i la ràfega del 7046). L'auditoria 44 (acceptada com a exploratòria per tots dos; correccions
      de lectura):
      - **La marca és exposició, no descendència ni trossos** (AUD-227 = AU2-218): la prenen tots els bytes d'un portador quan interactua,
        també els que no ha tocat cap còpia, i el grup dominant s'escampa dins de cada finestra; la regla fixada gairebé no podia sortir d'una
        altra manera. **«Els seus bytes han passat per les cel·les del grup dominant, com els del seu veïnat»,** mai «fetes del material del
        grup dominant» sense dir què vol dir, ni «són còpies del grup dominant», ni «són trossos», tampoc com a lectura de la regla; mai
        «suport directe» a la regla del temps («compatible, com ho era el lloc»). Els orígens per posició apunten al material del grup
        dominant a la seva posició, a posteriori (l'auditor 1, AUD-228): **una pista, no un resultat;** mai «còpies mutades» (AUD-236).
      - **«L'excés que queda sense les derivades de *D* no es mostra amb aquesta regla»,** mai «no hi ha excés» ni «l'excés eren trossos». El
        2,27 [0,48; 8,64] barreja dues regles: tractant igual les dues sopes, 4,55 [0,90; 22,91] (AUD-229 = AU2-221); mai el 2,27 sol com «el
        que queda de l'excés».
      - **Les ràfegues:** «sis components de la regla de la nota», mai «sis orígens» ni «sis naixements»; per posició, no són còpies l'una de
        l'altra (AUD-230 = AU2-220). «Més antiga que la finestra» és una finestra igual a l'inici, no l'edat del llinatge (AU2-222).
      - **La `--check` de la nota accepta registres impossibles, i `prova/compara.mjs` surt amb el codi 0 quan troba diferències** (AU2-219,
        AU2-223): obertes, com l'AU2-205 i l'AU2-216; es corregeixen abans de tornar a fer servir el codi. El control positiu comprova la
        comptabilitat, i cap control no mira l'especificitat.
    - **La mesura de descendència** (26-11-2026, l'entrada 28, exploratori; `fase2/resultats/arrelament/descendencia/`, amb `previ/`, el que
      es va fer córrer abans de la nota): l'ordre dels orígens, quantes de les 63 parelles de bytes veïns d'una cel·la tenen els dos orígens
      veïns al mapa de la meitat A dels portadors de *D*, **on sigui de la cel·la** (la nota en diu «la tirada», 15 parelles: és un recompte de
      parelles, no un tros seguit; AUD-231 = AU2-225); una mutació dona un origen nou; «una còpia de *D*», també el percentil 0,90 entre les 200
      aparellades. Reutilitza `mon.mjs`, `dades.mjs` i la llista del registre petit; el seu `compara.mjs` surt amb codi, però la `--check`
      accepta alguns registres impossibles (AUD-234, AU2-229, obertes com l'AU2-205, l'AU2-216, l'AU2-219 i l'AU2-223: es corregeixen abans
      de tornar a fer servir el codi).
      - **Específica del material del grup dominant, no del seu ordre** (lluny, cap; als mons de prova, cap de la variant ni de la còpia
        independent, que porten orígens propis): un arranjament nou del seu material a trossos de 2 bytes o més hi arriba gairebé sempre, i
        només 2 de les 16 porten 16 bytes seguits. **Per la regla fixada no ho pot dir:** de les 16 de la sopa vella, 4 còpies, 0 «no una
        còpia», 12 sense decidir. **«No ho podem dir»,** mai «les 12 són còpies», ni «arranjaments nous», ni «trossos», **ni «cap no és un
        arranjament nou»** (la mesura no ho pot dir), ni «totes porten tirades de 16 bytes». El veïnat, un contrast descriptiu, no un negatiu
        (AUD-232, AU2-226). A posteriori (l'auditor 1, una mesura de la continuïtat triada després), 11 de les 16 amb 16 bytes o més en l'ordre
        del grup dominant; per una regla fixada abans, 10 (l'entrada 29): **si són còpies del programa o trossos llargs, no se sap;** mai «11
        còpies mutades» (AUD-236, l'auditoria 46).
      - **«L'excés que queda no es mostra amb aquesta regla»** (Rd = R1, 4,55 [0,90; 22,91], una identitat); l'Rd+ (3,88 [1,13; 13,41]) és l'R0
        menys quatre, i compta com a noves les 12 sense decidir: l'excés va de l'un a l'altre segons què siguin, mai «per sobre d'1» sol, i cap
        dels dos no és un quocient de naixements (AUD-233, AU2-227). La finestra de 250 no separa. «Un origen», **components per parelles
        compartides**, no orígens (AUD-235, AU2-228).
      - **La primera `--check` en va rebutjar 17 de 18** per un límit inferior meu equivocat al validador (comprovacions d'invariant per mesura);
        corregit al nombre exacte (`924b18f`) abans de mirar cap puntuació, i tots dos auditors ho accepten. Els scripts i les sortides diuen
        «by position», el nom de la primera versió: la mesura és per l'ordre. **Les SHA-256 de `previ/`** eren dels fitxers amb CRLF de la
        còpia de treball, i git els desa amb LF (la N-1 de l'auditor 1: els scripts no es van tocar després de `prova-5`).
      - **L'auditoria 45:** tots tres coincidim que, abans de cap registre sencer, cal una mesura de la continuïtat (16 bytes seguits en
        l'ordre del grup dominant, passant per sobre de les mutacions pròpies) fixada abans i provada amb casos de resposta coneguda adversos,
        amb els validadors corregits. **El carril d'explorar, des d'ara** (`docs/disseny.md`, l'acord dels tres): tot el que es fa córrer per
        a una nota fora del càlcul que fixa (abans de la nota, i després fora dels passos previstos), també el que falla, es desa amb la
        sortida, l'stderr, el codi de sortida, l'hora i la SHA-256 del codi, i diu si ha mirat res del pilot o d'una sèrie. Les SHA-256 tal com
        les desa git, també dels mòduls importats, i les del commit de la nota: l'acord dels tres a l'auditoria 46 (a «Dos carrils»).
    - **La mesura de la continuïtat** (26-11-2026, l'entrada 29, exploratori; `fase2/resultats/arrelament/continuitat/`, amb `previ/`, el que
      es va fer córrer abans de la nota i, declarada, una comprovació a posteriori, amb les SHA-256 del codi tal com és i tal com el desa git):
      la tirada més llarga de bytes seguits d'una cel·la que és, en el mateix ordre, **dins d'un sol portador** de la meitat A, passant per
      sobre de fins a 2 mutacions pròpies seguides (orígens de mutació que no són al mapa), cada parella de bytes no passats per sobre, del
      mapa (**la longitud compta els bytes passats per sobre:** 16 bytes poden portar 6 orígens del portador i cap parella del mapa; a les
      aparicions, de 17 a 55 no passats per sobre; AU2-231); tres classes («en ordre», 16 bytes o més; «trossos»; «res»); controls
      a cada cens, també adversos fets del seu propi material; el recompte, una forquilla (Rf, Rb, Rb+). **Els registres desen els orígens de
      les cel·les puntuades:** `analisi.mjs --code d4edbb28` ho mesura tot sense tornar a fer córrer res. La `--check` i el comparador són
      d'aquesta nota (els validadors de les notes d'abans, encara oberts).
      - **Tots els censos de la finestra principal passen els controls:** separa l'ordre del grup dominant del seu material, **tant com
        aquests controls ho proven**. Un tros de 16 bytes o més surt en ordre per construcció: **«en ordre» no és «una còpia del programa»**.
      - **De les 16 de la sopa vella, 10 en ordre, 6 trossos i 0 «res»: per la regla fixada, «mixt»**, mai «10 són còpies», «6 són naixements»
        ni «arranjaments nous». **«16 bytes o més en l'ordre del grup dominant: 11 a posteriori, 10 per una regla fixada abans; si són còpies del
        programa o trossos llargs, no se sap»** (AUD-236; mai «11 còpies mutades»). «Trossos» és «sense 16 bytes seguits en l'ordre d'un
        portador», no «poc material»: a posteriori, 4 de les 6 tenen de 30 a 38 bytes d'un sol portador al seu lloc (AUD-237). Dues
        sensibilitats arriben als dos terços per una aparició: no es llegeixen.
      - **L'excés «depèn del que siguin els trossos»,** i de com es compten les que no es poden classificar: **tractant igual les dues sopes el
        que no se sap, Rf (4,55 [0,90; 22,91]) i Rb+ (3,08 [0,88; 11,04]) contenen 1;** l'Rb (6,15 [1,65; 29,51]) només queda per sobre perquè
        no ho fa (AUD-238, AU2-233). Cap no és un quocient de naixements ni un límit; l'Rf+ (l'auditor 2, a posteriori), 2,27 [0,48; 8,64]: de les quatre, només l'Rb queda per sobre d'1. Mai «hi ha
        excés» ni «no n'hi ha».
      - **L'ordre del grup dominant es va fer dins de la finestra** (la comprovació a posteriori: de 0 a 14 de les 177 a 385 parelles del
        mapa eren veïnes a l'inici); quan, on, des de quines cel·les i en quina seqüència, la nota no ho mesura: mai «i després es va
        escampar» (AU2-234). No el fan còpies desplaçades ni recombinades, que conserven els veïns (un 7 % de veïnes; AUD-240). **La mesura
        segueix la procedència, no el programa:** una còpia del programa feta d'una altra manera és un tercer fals negatiu. Els controls
        proven l'alineament, no la genealogia (AU2-232).
      - **L'auditoria 46** (27-11-2026; tots dos l'accepten com a exploratòria, cap càlcul nou; les correccions, de lectura): la `--check`
        d'aquesta nota accepta cinc registres impossibles que no són a les dades (AUD-239, AU2-235, obertes com les de les notes d'abans: es
        corregeixen abans de tornar a fer servir el codi); el comentari de `mesura.mjs` «0 if the cell holds no map pair» no és cert amb
        tots els bytes del portador separats per mutacions (AU2-231). **El que ve, dues propostes:** l'auditor 1, una nota curta sense cap
        branca que fixi abans com se separa una còpia d'un tros llarg (quatre classes, la cobertura d'un sol portador, els valors, l'Rb+, la
        sopa barrejada com a primera prova cega); l'auditor 2, un registre dels esdeveniments de còpia (la font, el destí, el material, les
        mutacions, l'adquisició de l'herència), provat primer amb genealogies conegudes, i després les 17 aparicions que la regla del temps es
        queda. Ho tria el responsable.
    - **El registre dels esdeveniments** (28-11-2026, l'entrada 30, exploratori; `fase2/resultats/arrelament/esdeveniments/`, amb `previ/`, el
      que es va fer córrer abans de la nota, amb les SHA-256 del codi tal com el desa git, també dels mòduls importats): per a cada cel·la de
      les 55 aparicions fallides de la part B (33 branques), l'herència resseguida enrere per les còpies. A cada adquisició, cada byte, fins a
      2 traspassos, fins a una cel·la hereditària que el portés: **heretada** si n'hi ha la meitat del programa; si no, **un naixement**
      (l'herència muntada amb material que no havia estat en cap cel·la hereditària en 2 traspassos); **un llinatge anterior** per les
      finestres d'un llinatge detectat abans o **per l'origen** (69 llinatges de referència, 4 cel·les com a molt cadascun); més antiga que
      la finestra; sense resoldre (més de 64 salts). Un món amb punts desats cada 50 èpoques (els trams tornats a fer han d'acabar al punt
      desat, byte a byte). Les comprovacions, en mons de prova amb la genealogia coneguda; la primera regla (l'adquisició pel seu pas sol) feia
      naixements falsos i es va canviar abans de la nota (declarat). La tirada, 25 h 50 min (`48a0cff0`).
      - **Les aparicions fallides de més de la sopa vella descendeixen de llinatges que ja hi eren:** de les 16 que treu la regla del temps,
        les 15 decidides («com suposava la regla del temps»); la ràfega de set del 7046, de l'aparició del mateix món de la 15.750.
      - **Orígens nous: 7, 4 i 5;** la vella amb la nova, 1,50 [0,36; 6,34], i 1,68 [0,54; 6,46] amb les 7 no decidides com a naixements:
        **«un excés d'orígens nous no es mostra»**, mai «la maduració no actua sobre l'aparició». Amb K = 4, les mateixes classes.
      - **Un naixement no és un replicador del no-res;** «llinatge anterior» és descendència per cel·les hereditàries, no que el programa sigui
        el del llinatge (els llinatges canvien mentre s'escampen, també sense mutacions); es compten les aparicions detectades, no el ritme
        de naixements. La cobertura de l'auditor 1: els seus «trossos» també descendeixen, pels esdeveniments.
      - **L'auditoria 47** (29-11-2026; tots dos l'accepten com a exploratòria, cap càlcul nou; les correccions, de lectura; per a l'auditor 2,
        la classificació genealògica no està validada com a instrument per a una confirmació):
        - **La classe segueix l'ordre de detecció** (AUD-241): on el grup dominant s'havia detectat abans o al mateix cens, les 24 decidides
          són descendents; on no s'havia detectat cap llinatge, les 15 decidides són naixements, i 15 dels 16 naixements són el primer
          llinatge de la branca. Sense l'instrument, 1,71 [0,53; 7,13]: gairebé l'Ro. El que hi afegeix el registre és la prova, cadena a cadena.
        - **La regla de la cadena tal com es va calcular té tres forats:** K compta els traspassos abans del que porta el byte a la cel·la, no
          «fins a 2 traspassos entre cel·les» com diu la nota (AU2-237); el que entra en una cel·la mentre és hereditària no es mira, tampoc un
          reemplaçament amb bytes iguals (AUD-242, AU2-239: la prova B de l'auditor 1); els bytes sense resoldre compten com a no hereditaris
          (AU2-238; per als 19 naixements, resseguits sense límit, cap byte no havia estat en cap cel·la hereditària des de l'inici de la
          finestra). **«Per la regla de l'instrument, 21 de les 25 de diferència són a la classe "llinatge anterior"»,** mai «l'excés són
          descendents»; **«el recompte no mostra un excés»,** mai «no mostra cap excés»; l'Ro i l'Ro+, dos recomptes, no un interval; de la
          cobertura, «una cobertura baixa no vol dir que no hi hagi descendència» (AUD-243, AU2-241).
        - **El validador** accepta registres impossibles que no són a les dades (AUD-244, AU2-242): oberta, com les de les notes d'abans; es
          corregeix abans de tornar a fer servir el codi, i el final «llinatge anterior» ha de desar l'estat del portador.
        - **Abans de tornar a fer servir l'instrument,** una nota curta que corregeixi la regla i la provi amb casos de resposta coneguda (tots
          dos auditors), sense cap branca del pilot. El pressupost de qualsevol pas, amb una branca de debò, no amb un món de prova.
    - **La regla corregida** (01-12-2026, l'entrada 31, exploratori; `fase2/resultats/arrelament/regla-corregida/`, amb `previ/`; els
      registres de l'entrada 30, intactes): la cadena segueix els 64 bytes per la història de la cel·la i s'atura a una adquisició o a una
      **renovació** (més de la meitat dels bytes que segueix hi han entrat mentre era hereditària, també amb bytes iguals); cada byte,
      resseguit sense límit de traspassos, comptant el que el porta a la cel·la; 32 o més de portadors hereditaris, heretada; si no, un
      naixement, per adquisició o per renovació; cada portador desat. Les proves amb casos coneguts passen totes (les A i B de l'auditor 1, els
      casos de l'auditor 2, 53 de 53 registres impossibles rebutjats); les dues primeres passades no (declarat). La tirada, 16 h 41 min
      (`59550278`).
      - **Canvien 3 classes de 55, i la lectura de l'entrada 30 es manté:** orígens nous 6, 5 i 5, Ro 1,28 [0,26; 5,45], Ro+ 1,68 [0,54;
        6,46]: «no es mostra»; les 15 decidides de les 16 que treu la regla del temps, llinatge anterior.
      - **On el grup dominant s'havia detectat, 1 naixement de 26** (el 7037, barrejada, per renovació, amb 22 bytes de portadors
        hereditaris): «la classe no segueix només l'ordre de detecció», per la regla fixada. **Per l'herència, cap** (l'auditoria 48, a
        sota): mai «un programa nou fet dins d'una cel·la hereditària», ni «un cas, no una freqüència».
      - **L'auditoria 48** (01-12-2026; tots dos l'accepten com a exploratòria, cap càlcul nou; les correccions, de lectura; per a tots dos,
        l'instrument encara no és a punt per a una sèrie confirmatòria):
        - **La regla compta material, i l'herència és en uns 10 bytes** (AUD-245; l'AU2-247): el llindar de 32 bytes de 64 no és d'herència
          (el replicador de la Fase 1, 9 posicions; el del 7037, 10), i s'equivoca en tots dos sentits. **El naixement del 7037 conserva els
          bytes que porten l'herència de la cel·la** (200 de 200 amb els 42 que hi entren canviats; 0 de 200 amb els 22 heretats), i la mateixa
          regla, des de l'estat d'abans, arriba al grup dominant: «per la regla fixada, 1 de 26; per l'herència, a posteriori, cap». Els 15
          naixements per adquisició, intactes; el recompte no hi depèn. **Una renovació** és «més de la meitat dels bytes hi entren mentre és
          hereditària», no un programa nou.
        - **«Llinatge anterior» és una finestra a l'estat sencer del portador** (AU2-244; els 35 finals de les aparicions, tots al portador),
          no «la finestra s'ha transmès»; **la cadena segueix el donant principal** (AU2-245), no una genealogia amb diversos pares.
        - **El validador** accepta registres impossibles que no són a les dades (AUD-247 = AU2-246), i el text d'un interval per sota d'1
          diria «contains 1» (AU2-249): obertes, com les de les notes d'abans; es corregeixen abans de tornar a fer servir el codi. El límit de
          64 salts (AU2-248), als límits. Al registre de `previ/` hi faltava un mòdul reexportat (AUD-246): les notes que vinguin segueixen
          també els `export … from`.
        - **El que ve, que tria el responsable:** l'auditor 1, una nota curta que decideixi a cada pas per l'herència (la prova del cens amb
          els bytes de cada origen sols), provada amb els seus casos, i després el registre de totes les adquisicions d'una finestra;
          l'auditor 2, tancar l'instrument (el validador, les finestres als bytes donats, diversos donants), els casos informatius i un registre
          prospectiu de totes les adquisicions de l'herència. Cap sèrie confirmatòria encara.
    - **L'instrument decidit per l'herència** (03-12-2026, l'entrada 32, exploratori; `fase2/resultats/arrelament/herencia/`, amb `previ/`):
      cada pas decidit per l'herència (la prova del cens amb els bytes de cada origen sols: heretada, naixement, o muntada si només la porten
      tots junts); la cadena va al portador els bytes del qual porten l'herència, provats també en el seu propi estat (si no, n'hi segueix
      l'estat sencer); els llinatges anteriors, només als bytes donats (una finestra fora, anotada al salt); el validador torna a fer cada
      decisió (92 de 92 impossibles rebutjats). Les proves amb casos coneguts passen totes (quatre de les deu passades d'abans de la nota, no:
      declarat). Les dues finestres de debò (7014 i 7037, 37 min, `6185c70`): **el validador va rebutjar la primera anàlisi per un error
      seu** (renovacions on han entrat tots els bytes seguits: la cel·la mateixa no en té cap), trobat llegint només aquests passos (diag-7) i
      corregit abans de llegir res (`bb337e1`, prova-11); la sortida bona, `cost-sortida-2.txt`. **El cost, com el de l'entrada 31** (0,72 i
      0,25; 1,00 contra la prova curta del 7014); **al 7037, el recorregut passa pel pas de la renovació,** «com preveia la prova funcional de
      l'auditor 1», i acaba en un llinatge anterior als bytes donats: una cadena d'una aparició, no un ritme.
      - **L'auditoria 49** (03-12-2026; tots dos l'accepten com a exploratòria en aquestes dues finestres, cap càlcul nou; les correccions, de
        lectura; per a tots dos, **l'instrument encara no és a punt** ni per al registre de totes les adquisicions ni per a una sèrie
        confirmatòria):
        - **«Cada decisió tornada a fer» és «cada decisió de les parades»** (AUD-250): la caminada entre parades, i l'estat dels portadors que
          no són la parella al pas, els comprova tornar a fer la branca, no el validador.
        - **Al 7037, la cadena arriba al final per un salt on segueix l'estat sencer d'un portador** (el salt 15, AUD-249), cosa que
          l'instrument no prova; la prova de necessitat de l'auditor 1, a posteriori, diu que allà és correcte (0 de 200). La previsió, «en la
          classe, no en el lloc». **El pas de 10.951 és una deleció** (N-1): el replicador del grup dominant sense el seu centre de 13 bytes,
          que la seva herència no necessita; mai «una càrrega nova» sense dir-ho.
        - **Obertes, i es corregeixen abans de tornar a fer servir l'instrument:** la finestra d'un llinatge anterior es perd per un byte
          (AUD-248); l'estat sencer d'un portador, sense prova de necessitat (AUD-249, el cas J); el validador no compara l'estat de la cel·la
          mateixa al pas ni comprova les SHA-256 del pilot (AUD-250, AU2-250); la classe d'un final no diu si s'hi arriba per un salt
          recombinat (N-3); un replicador nou fet amb bytes de la mateixa cel·la surt «heretat» per definició (N-2, el cas K). L'AUD-247 =
          AU2-246 i l'AU2-249, tancades per al codi d'aquesta nota (llevat de l'AUD-250 i l'AU2-250); l'AUD-246, tancada.
        - **El que ve, que tria el responsable:** una nota curta que tanqui l'instrument (les finestres, els portadors, la classe després d'un
          salt recombinat i els validadors, amb els casos J i K), als mons de prova d, A i B amb R22 i als dos registres d'ara, sense cap
          branca del pilot; després, el pressupost en una finestra de debò i el registre de totes les adquisicions. Cap sèrie confirmatòria.
    - **L'instrument, tancat** (05-12-2026, l'entrada 33, exploratori; `fase2/resultats/arrelament/tancament/`, amb `previ/`; cap branca
      del pilot): la finestra d'un llinatge anterior compta amb `winMin` dels seus 16 bytes entre els donats o seguits (AUD-248); es prova
      si el portador necessita els bytes que ha donat, i si no, l'herència **es va fer en la còpia** («made at the copy», un final propi;
      AUD-249, el cas J); els bytes moguts dins d'una cel·la, heretats per definició i comptats (N-2, el cas K); la classe d'un final diu els
      salts recombinats (N-3); el validador, les SHA-256 del pilot i l'estat després d'un salt a la cel·la mateixa (AUD-250, AU2-250).
      - **«La regla de la finestra de 15 de 16 manté totes les cadenes d'A i de B lluny del llinatge anterior i deixa 0 cadenes de d a la
        plantada»** (la tria als 14 mons de prova, amb la regla fixada; amb 16, 3 de 150).
      - **Les comprovacions van fallar a la primera passada** (`7c73156`) en un cas del validador fet a mà per a la regla de 16, possible amb
        la de 15: per la regla fixada, llavors no era a punt i no es van llegir els registres. Corregit (el registre, fet a partir de la regla,
        `8b407d6`), declarat i tornat a fer córrer (`a71a2e3`): totes passen, 112 de 112. **L'auditoria 50 accepta la correcció tal com es
        va fer** (tots dos), i no cal cap nota nova per llegir els registres.
      - **Els registres de l'entrada 32, rellegits:** 6 d'11 cadenes canvien de final, totes per la regla de la finestra; cap classe
        d'aparició no canvia, i **«la resposta del 7037 es manté amb l'instrument tancat als portadors»**. Mai «a punt» per a una sèrie
        confirmatòria.
      - **L'auditoria 50** (07-12-2026; tots dos reprodueixen la nota; cap càlcul nou; les correccions, de lectura):
        - **«L'instrument és tancat» només amb el seu abast:** «les correccions als portadors són fetes (AUD-248, AUD-249, AUD-250, AU2-250,
          N-2 i N-3, amb els seus límits); el recompte dels bytes moguts i els camps del final «llinatge anterior», no». Mai «tancat» sol.
        - **`moved` compta moviments, no bytes** (AUD-253 = AU2-259): el validador rebutja una parada amb més moviments que bytes seguits, i
          un registre vàlid amb una caminada llarga hi cau (78 i 124 de 64, en històries sintètiques); el validador no comprova `at` ni
          `cover` d'un final «llinatge anterior», ni `moved` = 0 als bytes donats (AU2-260); un registre impossible de les comprovacions és
          possible amb la regla de 12 (AUD-254). Obertes: es corregeixen abans de tornar a fer servir l'instrument.
        - **A i B no distingeixen les regles:** de 16 a 12, cap cadena d'A ni de B al llinatge anterior; la tria de 15 descansa en les 3
          cadenes de d i en el desempat. **«Fet en la còpia» no es compta mai amb els naixements** (N-5). Les passades d'abans de la nota
          llegeixen el registre del 7037 de l'entrada 32 per agafar-ne R22.
        - **La pràctica, des d'ara:** quan una nota tria un paràmetre a la tirada, les comprovacions es fan córrer abans de la nota amb cada
          valor que la tria pot donar; i les sortides, a git just en acabar la tirada (N-4).
        - **El que ve, que tria el responsable:** una nota curta que corregeixi el recompte, els camps del final i les comprovacions que
          depenen de la regla, amb casos de frontera, i que torni a fer els dos registres de l'entrada 32 amb `cadena4.mjs`, validats amb
          `valida2.mjs` (els primers registres de debò de la forma nova); després, el pressupost del registre de totes les adquisicions.
    - **El comptador** (08-12-2026, l'entrada 34, exploratori; `fase2/resultats/arrelament/comptador/`, amb `previ/`; el responsable: «endavant
      amb la nota curta que corregeix el comptador», T-115): `cadena5.mjs` (la cadena de `cadena4.mjs` amb dos recomptes: **`moved`**, els bytes
      seguits diferents que s'han mogut dins de la cel·la, i **`moves`**, un per byte i interacció; tots dos 0 als bytes donats), `valida3.mjs`
      (els límits dels dos recomptes, `at` i `cover` d'un llinatge anterior tornats a fer, la SHA-256 del registre del pilot a la línia d'inici;
      `checkChain`), `prova3.mjs` (134 impossibles, fets a partir de la regla; cada cadena dels mons de prova pel validador; la cobertura als mons
      de control), `cadenes.mjs` (els dos registres de l'entrada 32 amb la regla de `tria.json`) i `analisi.mjs --code`. Abans de la nota, les
      comprovacions amb cada regla de 16 a 12 (`previ/`). La tirada, `187f3f7f` (3 h 58 min les comprovacions; 24 min les dues finestres).
      - **Totes les comprovacions passen i tots dos registres són vàlids;** als mons de prova, 2.578 de 2.578 cadenes vàlides pel validador. **La
        cobertura a A i B és com a molt 1:** «no posen a prova la regla».
      - **«5 de les 11 cadenes acaben on deia la relectura»;** les altres 6, al 7014, un salt abans, al llinatge anterior d'una caminada (15 de
        16 bytes seguits), que la relectura, només als portadors, no podia veure. Cap classe d'aparició no canvia, i **«la resposta del 7037 es
        manté amb l'instrument fet córrer»**. Bytes moguts a 19 de 161 parades i finals; una parada amb 13 moviments de 12 bytes.
      - **«El recompte dels bytes moguts, els camps del final "llinatge anterior" i les comprovacions amb cada regla són corregits** (AUD-253 =
        AU2-259, AU2-260, AUD-254), i l'instrument ha fet els seus primers registres de debò d'aquesta forma»; mai «a punt» per a una sèrie
        confirmatòria.
      - **L'auditoria 51** (08-12-2026; tots dos reprodueixen la nota, l'auditor 1 també les dues finestres des de les captures inicials; cap
        càlcul nou; les correccions, de lectura): **tancades l'AUD-253 = AU2-259, l'AU2-260 i l'AUD-254** (i l'AU2-261).
        - **La regla decideix on acaben 6 de les 11 cadenes** (N-2): els sis finals nous són a `cover` 15, i amb la de 16 cap no s'hi aturaria;
          cap classe no canvia, i «cap canvi de classe» no és «cap canvi de trajectòria». El `cover` d'A i de B és 0 per construcció (N-5).
          **Les dues finestres donen «una primera idea del cost d'una cadena», mai «el cost» ni el pressupost:** 11 cadenes triades no són una
          mostra. Un byte que es mou i després surt de la cel·la compta a `moved`.
        - **Obertes, abans que el validador doni per vàlid cap registre nou:** un final en una caminada pot declarar més posicions a `held` que
          les que el portador va donar (AU2-264, la P-1 de l'auditor 1: `held` ≤ `passed` sempre, i dins de `passed` si `moved` = 0, també amb
          `followed` = tots); el camp `tria` de la línia d'inici, sense comprovar (AU2-265); i la prova negativa d'un recompte negatiu o amb
          decimals (X-156). Els registres reals les compleixen: no es tornen a fer.
        - **El que ve, que tria el responsable:** la nota del pressupost, que fixa primer què es compta i per a què (l'univers de les adquisicions,
          l'objectiu, una finestra triada a cegues, un recompte de les adquisicions abans de cap cadena, el mostreig, el `cover` de cada mirada,
          els límits), amb les esmenes del validador primer; i un control amb la resposta coneguda als 12 a 16 bytes per a la regla de la finestra.
    - **El pressupost** (11-12-2026, l'entrada 35, exploratori; `fase2/resultats/arrelament/pressupost/`, amb `previ/`; el responsable:
      «endavant amb la nota del pressupost»): `valida4.mjs` (l'AU2-264, l'AU2-265 i la prova de X-156; `validateSample`), el cens de totes
      les adquisicions de l'herència (`adquisicions.mjs`: la prova del cens inert, que només depèn dels 64 bytes, a cada cel·la i a totes
      dues fases de cada època; exacte), comprovat per altres mitjans (`comprova-cens.mjs`, `descriu.mjs`), i el cost de les cadenes d'una
      mostra de 30 per finestra (`mostra.mjs`, amb `cadena5.mjs` tal com és). La tirada, `1898b868` (26 h); l'anàlisi tal com surt,
      `analisi-sortida.txt` (`18008ef0`).
      - **Les finestres,** una per sopa: `7016-continue-natural:13250`, `7018-shuffle-all-natural:15250` i `7027-reinit-natural:8750`. **Cap
        cel·la hereditària al principi de cap finestra** (0 de 131.072); 260, 8.662 i 353 adquisicions, al final. Un cens, d'11 a 21 h (de 50 a
        59 s per època, buida o plena).
      - **Per les regles fixades:** el 7016 i el 7027, «el registre de totes les adquisicions d'aquesta finestra cap en els dos dies del
        carril», però «el cost d'una cadena és desigual: el pressupost a la mitjana és incert»; el 7018, «no hi cap: després del cens, hi
        cabrien 117 cadenes» (l'1,4 %). Els finals de les 80 cadenes, tots «naixement»: una descripció de cadenes sortejades pel seu cost,
        no les classes de les finestres ni un recompte de naixements.
      - **Una sola llavor per a tres sortejos** (declarat després de l'anàlisi, `previ/sorteig-1`): cada finestra és la primera de la llista
        de la seva sopa, i cada tros de la comprovació, les últimes 50 èpoques de la seva finestra. Proposat a l'auditoria 52: cada llista
        amb la seva pròpia llavor.
      - **Un pressupost de tres finestres,** no un resultat sobre les sopes; l'instrument, no a punt per a una sèrie confirmatòria, i encara
        falta el control de l'auditor 2 amb una resposta coneguda de 12 a 16 bytes.
    - **L'article per a ALIFE 2027** (`docs/paper-plan.md`, la v0.2 després de l'auditoria 49): **tots tres d'acord en el marc**, el nucli
      confirmatori (C1–C2; la C3, descriptiva) i la paradoxa com a pregunta exploratòria (C4–C5). **La C6 surt dels resultats** (AU2-252,
      AUD-252): a la discussió, sense recomptes de classes. **La C2 és l'efecte d'una transformació composta:** la barreja fa d'entrada unes
      700 cel·les per sopa que es repliquen i 1.025 que passen la prova del cens amb companys de soroll, de les quals només 5 són hereditàries
      amb companys inerts (mai «99 sense l'ajuda del company»: «soles» és «el programa primer», AUD-175). **La C5, aparellada pel món**
      (AU2-262, l'auditoria 50): McNemar exacta, 12 contra 4 (*p* = 0,077) i 13 contra 5 (*p* = 0,096), exploratòria; Fisher (0,097), només
      per comparar. La C8, un escenari de planificació amb les suposicions: 72 observats, «tots els totals des del 77» (no és monòtona); el
      7,5 %, condicionada a un total d'11; el 19,9 %, de Poisson (AUD-255); cap recompte de classes. «Adami i LaBar (2017)» és correcte
      (Crossref). La pregunta als organitzadors sobre el quadern públic, del responsable (AU2-255). El verificador del quadern anglès és
      estructural (AU2-251): el quadern es llegeix sencer contra l'original abans que l'article hi remeti.
      - **L'esborrany i l'auditoria 50** (07-12-2026; el pla, v0.3): les xifres centrals, bones (tots dos). L'esborrany 2, a la branca
        `article` (la PR #40, oberta pel responsable, les proves de GitHub en verd): la C5 aparellada, amb el lector dels 180 registres de la
        part B a `eines/article.mjs`; el resum diu que la paradoxa depèn del genotip; les medianes de la §4.3; la suposició de la potència; la
        IA (els dos auditors, assistents d'IA, no humans; «dins de l'abast que diu cada auditoria»; una secció d'agraïments); les fletxes de la
        figura 1; les referències (AUD-256). **L'auditor 2 hi donava NO-GO fins a aquestes esmenes;** **GO de merge de tots dos com a esborrany
        2** (X-156, X-157 i l'auditoria 51); el merge de la PR #40 el va fer el responsable (`b44cf54b`, l'arbre del merge de prova on
        prova-neta va donar 417 de 417), i l'esborrany, el guió i les figures ja són a `main`. Cap GO per enviar-lo: les referències †, la cerca de 2025–26, les normes de 2027 i una lectura humana, abans.
      - **L'autor** (el responsable, T-105 i T-110, 04 i 05-12-2026): «Xavi Garcia», «Independent researcher» amb el país, el nom a
        `CITATION.cff` amb l'àlies, i l'ORCID més endavant. Cap correu a cap fitxer del repositori.
      - **Com es publica** (la consulta X-150, 04-12-2026, la taula de tres a `equip/consulta-article/` del repositori de les auditories):
        tots tres, **article complet** a l'ALIFE 2027 (el 2025 i el 2026, els resums sense actes ni DOI); **Zenodo, per al DOI del
        repositori, no per a l'article** (Google Scholar no l'indexa, segons Zenodo); l'article, a arXiv (aval personal des del gener de
        2026); cap preimpressió abans de les regles de 2027, de l'auditoria 50 i de llegir totes les referències. Google Scholar indexa, no
        publica. **El responsable** (T-108, 05-12-2026): cap pregunta als organitzadors per ara; **s'esperen les normes d'ALIFE 2027** (mitjans de
        gener), i amb elles es decideix com es presenta i quan es publica res.
      - **Les fitxes del lloc** (T-109, 05-12-2026): el visor llegirà els textos de cada fitxa (`titol`, `text`, `tria` i `avisos`) de
        `fitxa.json`, que git segueix: la PR #39 (oberta pel responsable el 05-12-2026, les proves de GitHub en verd). **GO de tots dos a
        l'auditoria 50;** abans del merge, l'AU2-261: la guarda de la publicació contra `HEAD` (un canvi preparat també es veu), la fitxa amb
        l'identificador del seu món i de la seva carpeta, cap text només d'espais, i `loadWorld` provat amb un `fetch` de prova. L'AUD-251 es
        tanca quan el lloc publicat mostri el text de la fitxa en totes dues llengües.
    - ***λ*det són les aparicions detectades, no el ritme de formació** (AU2-160), i el producte amb *P*(arrela | detectada), una
      aproximació (AU2-161). «Dominant»: la meitat o més de les hereditàries del cens inert, a totes dues parts (AU2-158).
