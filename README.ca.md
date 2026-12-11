# Genesis

**Abiogènesi digital:** un univers de joguina on intentem que la vida sorgeixi sola, sense que ningú
n'escrigui el primer organisme.

**El lloc web:** <https://xavig-icv.github.io/genesis/>. Hi podeu explorar els mons de les sèries en 3D, fins al
codi de cada cel·la, i fer córrer un món nou al vostre navegador.

**English (la versió principal):** [README.md](README.md) · **Glossari català–anglès:** [docs/glossari.md](docs/glossari.md)

*Des del 22 de novembre de 2026, l'anglès és la llengua principal del projecte, i el català, la segona. Aquesta és la
versió catalana del README. El quadern de laboratori té una traducció anglesa sencera ([quadern/en.html](quadern/en.html)),
comprovada entrada per entrada amb l'original català, que és el registre.*

![Animació: el món de la llavor 1006, dibuixat com un planeta, on una colònia de replicadors apareix i s'escampa per gairebé tot el continent](docs/imatges/planeta-1006.png)

*Un món de 512 × 256 programes aleatoris, de l'època 1.500 a la 6.000, a l'explorador 3D del
[lloc web](https://xavig-icv.github.io/genesis/). El món és pla i té vores: aquí es dibuixa com un continent sobre un
planeta. El número de la cantonada és l'època. A la 2.200, el registre de famílies hi reconeix replicadors i els
pinta de rosa, i a la 2.250 la vida s'hi estableix. Més tard n'hi apareix una altra família, en groc. Ningú no els
havia escrit. És el món de la llavor 1006 de la sèrie de la llei 2, i s'ha triat perquè la colònia s'hi veu bé: és
un exemple, no una mostra ([d'on surten les imatges](docs/imatges/README.md)).*

**Què vol dir "vida" aquí.** És un criteri de treball, no cap afirmació sobre la vida biològica.
- **Un replicador hereditari** és un programa que es copia en un company, i la còpia també es copia.
- **La vida s'ha establert** quan, en dos censos seguits (un cada 250 èpoques), almenys l'1 % d'una mostra de
  2.048 cel·les en són.

**Qui hi treballa.** El codi l'escriu Claude (Anthropic), sota la direcció d'un responsable humà, i el revisen **dos
auditors d'IA**. **No és cap revisió per experts humans.**

## Què és

Tierra (1991) i Avida (1994) van estudiar l'evolució digital, però hi començava un organisme escrit a mà.
- **Una idea que ve de lluny:** que la vida aparegui sola en una "química" de programes, com a Coreworld,
  AlChemy o Amoeba.
- **El punt de partida:** el 2024, *Computational Life* (Agüera y Arcas i altres) ho va mostrar en una sopa
  de programes molt senzills, en llenguatge BFF. Va passar en un 40 % de les sopes.

Aquest projecte parteix d'aquí i es pregunta el que queda obert ([estat de la qüestió](docs/estat-questio.md)):
1. **Quines propietats** de la química i de l'entorn calen perquè hi aparegui la vida.
2. **De què depèn que s'estableixi i que duri.**
3. **Si després hi ha evolució darwiniana sostinguda.**
4. **Si els resultats són generals** o propis d'aquest llenguatge.

La regla principal: **dissenyem les lleis, mai els organismes.**
- **Què no hi ha:** replicadors inicials, premis per copiar-se, o cap instrucció que copiï un programa sencer
  d'un sol cop.
- **On viuen els organismes:** en un univers tancat. Són bytes executats pel nostre intèrpret, sense accés al
  sistema, a la xarxa ni als fitxers.

## Què hem trobat

### La sopa cobra vida

![Una sopa a l'atzar i la mateixa sopa plena de replicadors](docs/imatges/sopa-abans-i-despres.png)

*Cada fila és un programa de 64 bytes, i cada color, una família d'instruccions:*
- *blau: les de còpia;*
- *taronja: les de bucle;*
- *verd: les que mouen els caps;*
- *blanc: les aritmètiques.*

*A l'esquerra, la sopa inicial de la llavor 1. A la dreta, la mateixa sopa 750 èpoques després, plena de
còpies d'un replicador que ningú no havia escrit.*

**Les sopes:** són de 131.072 programes aleatoris.
- **A l'article:** al cap de centenars o milers d'èpoques, en algunes sopes hi apareix un programa que es
  copia als altres i les envaeix. Passa en un 40 % de les sopes en 16.000 èpoques.
- **Al projecte:** també passa en unes sí i en d'altres no.

Hem reproduït el resultat de 2024, i n'hem seguit la història:
- **Els primers replicadors s'enverinen.** Cada còpia deixa zeros, i els zeros aturen les còpies. L'article
  de 2024 ja descriu aquest enverinament i el successor que ve després (la seva figura 2); nosaltres l'hem
  trobat a les nostres sopes i l'hem mesurat. És l'explicació que encaixa amb les dades, però no l'hem
  demostrat amb cap intervenció.
- **Un successor resistent.** En una sopa, un replicador nou converteix els zeros en 255 i hi continua
  copiant-se en un 83–96 % dels intents.
- **Palíndroms.** Els tres primers replicadors que hem trobat són palíndroms que es copien al revés, amb el
  mateix bucle de còpia. Fa pensar en una evolució convergent, però és una hipòtesi.

Vegeu les [entrades 1 i 2](quadern/index.html#entrada-1) del quadern.

### En un món amb espai

![Quatre mons quiets i quatre mons amb corrent, triats a l'atzar, en el moment de l'establiment](docs/imatges/mons-a-l-atzar.png)

*Quatre mons de cada condició, triats a l'atzar d'entre els que la vida s'hi va establir, amb una llavor
declarada. Cada imatge és del moment de l'establiment.*
- *A l'esquerra, els mons quiets. La família de replicadors hi ocupa una sola zona, o dues.*
- *A la dreta, els mons amb un corrent feble, que cada època canvia de lloc l'1 % de les cel·les. La família
  s'hi escampa.*
- *Què marca el color: el territori de cada família, és a dir, les cel·les que en porten el nucli de codi,
  no només els replicadors que funcionen.*
- *Les xifres del cens:*
  - *en els mons quiets, els replicadors hereditaris són de l'1,0 % al 3,7 %;*
  - *en els mons amb corrent, del 2,4 % al 85,5 %.*

Al món 2D, cada programa només interactua amb els veïns. Les primeres observacions suggerien que l'espai frena
la vida, i que un corrent feble fa que s'hi estableixi més sovint.

![Animació: de prop i en relleu, la colònia del món 1006 s'escampa pel terreny](docs/imatges/terreny-1006.png)

*El món de la llavor 1006, de prop, de l'època 1.900 a la 4.500. Cada programa només es troba amb els veïns, i la
colònia avança per la superfície. L'alçada de cada cel·la és el nombre d'instruccions del seu programa, i el color,
el de la família. El número de la cantonada és l'època.*

### De prop: del món al codi

![Animació: una colònia de replicadors que apareix i creix en un món 2D](docs/imatges/colonia-animada.png)

*El mateix món, des de dalt, de l'època 1.500 a la 2.900. Cap a la 2.100 hi apareix una taca de programes plens
d'instruccions. A la 2.200, el registre de famílies hi reconeix replicadors i els pinta de rosa.*

Si ens hi acostem, la colònia de l'animació, a l'època 2.900, es veu així. Cada imatge marca amb un
rectangle blanc on fa zoom la següent.

![El món sencer, amb la colònia](docs/imatges/zoom-1-mon.png)

![Un quart del món, amb la quadrícula de les cel·les](docs/imatges/zoom-2-graella.png)

*Primer, el món sencer i després un quart, on ja es veu la quadrícula: cada quadradet és un programa. Al
voltant de la colònia hi ha una zona grisa de programes plens d'instruccions, sense família.*

![La vista de codi: cada cel·la amb els seus 64 bytes](docs/imatges/zoom-3-codi.png)

*La vista de codi, com a la interfície.*
- *Cada cel·la mostra els seus 64 bytes en una quadrícula de 8 × 8, amb els colors de la sopa.*
- *Les replicadores tenen un marc rosa.*
- *La zona grisa d'abans es veu taronja. Són programes amb unes 25 instruccions, dues de cada tres de bucle
  (`[` i `]`).*
- *A la dreta, fora de la colònia, els programes només en tenen unes 10.*

![34 × 17 cel·les al front de la colònia](docs/imatges/zoom-4-codi.png)

![12 × 6 cel·les, byte a byte](docs/imatges/zoom-5-codi.png)

*Al front de la colònia, moltes replicadores repeteixen el mateix dibuix.*
- *Són còpies gairebé idèntiques d'un mateix programa, o del seu mirall, perquè es copien al revés.*
- *En aquest tros, més de la meitat se'n diferencien en 5 bytes o menys.*
- *Al costat hi ha programes que el registre de famílies no reconeix com a replicadors.*

### La primera sèrie preregistrada: no concloent

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/imatges/llei2-km-fosc.svg">
  <img alt="Proporció de mons on la vida ja s'ha establert, època a època, al món quiet i amb corrent" src="docs/imatges/llei2-km.svg">
</picture>

*La sèrie:* 80 mons per condició.
- *La prova:* log-rank, Z = −1,83 (*p* = 0,067), amb un límit preregistrat de 2,004.
- *La diferència a l'època 16.000:* +12,5 punts, amb un interval de confiança del 95 % de −2,3 a +27,3.

Ho vam posar a prova amb una sèrie confirmatòria de 160 mons, amb el protocol escrit i segellat abans de
començar.
- **El resultat:** la vida s'hi va establir en el 30 % dels mons quiets (24 de 80) i en el 42,5 % dels mons
  amb corrent (34 de 80).
- **El límit:** la diferència **no hi arriba**.
- **Què vol dir:** la sèrie no permet afirmar que el corrent hi tingui cap efecte, però tampoc no el
  descarta.
- **La revisió:** els dos auditors n'han tornat a calcular la decisió pel seu compte.

Vegeu l'[entrada 8](quadern/index.html#entrada-8).

### La segona sèrie preregistrada: la vida establerta dura

Hem continuat 29 mons des del moment que s'hi va establir la vida, en la seva condició i en l'altra, amb dues
llavors per condició i 5.000 èpoques més: 116 branques ([protocol](docs/protocol-b2.md)).
- **En el seu món, la vida dura.** El 93,1 % de les branques no tenen cap pèrdua sostinguda en 5.000 èpoques
  (IC del 95 %: 73,8–98,5 %).
  - Les 4 pèrdues d'aquesta condició són d'hora, fins a *t* + 1.500.
  - Totes quatre tornen a passar de l'1 %.
- **Amb corrent, la vida ocupa de mitjana més part del món** durant les primeres 2.000 èpoques: confirmat, en 22 de
  29 mons i als dos orígens (*p* = 0,004, amb la correcció de Holm).
  - **Al final, amb corrent i sense, arriba a nivells molt semblants:** el 70,6 % i el 70,7 % als últims 8 censos
    (descriptiu, mirat després, no una prova d'equivalència). Sembla que el corrent fa que la vida ocupi el món
    abans, més que no pas que n'ocupi més.
  - **No és un descobriment:** és el que s'espera de la teoria dels fronts d'invasió. La sèrie en mesura la mida,
    però no la velocitat de cap front.
- **Si la vida dura menys quan el món canvia de condició:** no concloent (3 mons a favor, 3 en contra i 23
  iguals). Les pèrdues són rares i es concentren en pocs mons, i la prova tenia poca potència, com ja deia el
  protocol.

Vegeu l'[entrada 10](quadern/index.html#entrada-10).

### La tercera sèrie preregistrada: els zeros

Als mons on la vida es torna a perdre, quan s'hi estableix ja hi ha molts més bytes zero
([entrada 11](quadern/index.html#entrada-11)). En 8 mons on la vida baixa just després d'establir-se, hem tornat a
engegar cada món des del mateix instant, de quatre maneres i amb el mateix atzar: 132 branques
([protocol](docs/protocol-zeros.md)).
- **Contra un placebo, treure els zeros fa que la vida baixi menys, o creixi més:** confirmat, als 8 mons (*p* = 0,004, amb
  la correcció de Holm). Amb els zeros canviats, la vida creix en 5 dels 8.
  - **Què es fa:** els zeros de les cel·les que no es repliquen passen a bytes de dades. El placebo canvia, a les mateixes
    cel·les, tants bytes de dades com zeros hi ha, i hi deixa els zeros. És aparellat cel·la per cel·la, en part a les
    cel·les saturades: a les que tenen més zeros que bytes de dades no hi arriba, i deixa sense aparellar entre el 0,5 % i
    el 5,0 % dels zeros que canvia `zeros-data` a cada món.
  - **Què vol dir:** dins d'aquests mons, els zeros contribueixen a fer baixar la vida. És compatible amb la hipòtesi de
    l'autoenverinament: el replicador deixa còpies trencades plenes de zeros, i aquestes deixalles aturen les còpies
    següents. La prova no en diu el mecanisme: els zeros també poden adormir les còpies que els porten.
- **Contra el món sense tocar:** no concloent (7 mons a favor i 1 en contra, *p* = 0,035, amb un llindar de 0,025).
- **No diu res de mons nous,** perquè aquests es van triar després de veure'n les dades.
- **No és un descobriment:** l'enverinament per zeros ja és a l'article de 2024. El que hi afegeix la sèrie és la prova
  causal, amb una intervenció des d'una mateixa captura i un control.

Vegeu l'[entrada 13](quadern/index.html#entrada-13).

### La quarta sèrie preregistrada: la maduració de la sopa

En un món quiet que arriba sense vida a l'època 8.000, la vida s'hi estableix més sovint si es conserva la sopa
envellida que si es canvia per una de nova? En 150 mons nous, cada món ha continuat 8.000 èpoques més de tres maneres,
des de la mateixa captura i amb el mateix atzar: 900 branques ([protocol](docs/protocol-maduracio.md)).
- **Amb la sopa envellida, la vida s'hi estableix més sovint que amb una sopa nova:** confirmat, 64 branques de 300
  contra 40 (*p* = 0,007, amb els llindars de Holm calibrats). És l'efecte total de conservar la sopa d'aquests mons, no
  d'un mecanisme concret.
- **Amb l'histograma de bytes de la sopa envellida, barrejat, també:** confirmat, 82 contra 40 (*p* = 0,00003). Inclou
  els replicadors que la barreja crea a l'instant: no aïlla la composició.
- **La cohort:** mons quiets que arriben a l'època 8.000 sense vida i sense cap cel·la hereditària detectada. No és una
  llei de tots els mons, ni de l'edat en general.
- **Entre la sopa envellida i la barrejada** no hi ha cap prova: el 21,3 % contra el 27,3 %, sense cap afirmació
  d'equivalència.
- **El que ja se sabia:** Knierim i altres (2026) troben que, amb la distribució dels bytes que escriu una sopa, la
  cerca a l'atzar troba el primer replicador unes 17 vegades abans que amb bytes uniformes. Fa esperar el resultat de
  la sopa barrejada, però no diu res de la sopa envellida tal com és.

Vegeu l'[entrada 14](quadern/index.html#entrada-14).

### Els ingredients de la química

Quins ingredients de la química calen perquè un programa a l'atzar es copiï? Hem posat a prova 10⁷ programes a
l'atzar amb la química de sempre i amb dotze variants, cadascuna amb una regla canviada, i hem comptat quants són
replicadors hereditaris ([pla](docs/pla-b1.md)). És el primer nivell: si els replicadors existeixen i són abundants,
no si s'estableixen en una sopa. Tot és descriptiu.
- **Els tres controls donen zero, com esperàvem:** sense instruccions de còpia, sense bucles o sense cap còpia d'un
  programa a l'altre, cap replicador en 10⁷ programes. Es van triar per bloquejar les vies de replicació que coneixem, i
  el zero no demostra que no n'hi pugui haver cap. Amb la química de sempre, 1.625.
- **Una sola instrucció de còpia n'hi ha prou,** amb menys replicadors: amb la `,`, el 71 % dels de la química de
  sempre, i amb el `.`, el 39 %.
- **Algunes regles fan nosa:** sense aritmètica, hi ha el doble de replicadors, i si el programa no es pot reescriure
  a si mateix, el quàdruple.
- **Amb els dos caps alineats,** cadascun a l'inici d'un programa, n'hi ha 31 vegades més. Knierim i altres (2026)
  ja ho apunten, amb una altra química.
- **Els límits:** amb bytes a l'atzar com els de la sopa del començament, la prova en troba 44 vegades menys, i cap no
  es copia sol: amb companys sense cap instrucció, cap dels 37 no es copia, i la còpia la feia el company de soroll de
  la prova (la prova d'autonomia, 12-11-2026). La prova també compta els que el company ajuda.

Vegeu l'[entrada 15](quadern/index.html#entrada-15).

### La sopa abans de la vida (exploratori)

Què passa a la sopa abans que hi aparegui la vida? És la pregunta on el projecte es concentra des de l'11-11-2026,
després d'una avaluació nostra i dels dos auditors. El primer pas s'ha fet amb les dades que ja teníem, sense simular
res, i tot és exploratori: una pista, no un resultat.
- **La sopa sense vida madura igual a tots els mons,** i hi acumula instruccions, sobretot `<`, que s'amunteguen en
  pocs programes. El corrent ho accelera.
- **Però la sopa vella té menys programes que es copien que una de nova,** amb la prova del cens, i els pocs
  replicadors que hi apareixen es perden de seguida. Si la vida s'hi estableix més sovint perquè n'hi apareixen més, perquè
  n'hi arrelen més o per totes dues coses, encara no ho sabem (consulta X-105).
- **L'establiment té una part d'atzar:** les dues branques d'un mateix món s'hi comporten de manera compatible amb la
  independència, amb poca potència.
- **Les hereditàries soles que surten de tant en tant als escanejos són falsos positius de l'autonomia:** la còpia la
  fa el company de soroll. Abans de comptar-les, cal tornar-les a provar.
- **El que no se sosté:** que el ritme d'establiment segueixi la maduració, i que la vida que s'hi estableix estigui
  feta del que la sopa acumula. Ho van mostrar els dos auditors.
- **El que ja se sabia:** la idea d'una fase prèvia en què les instruccions s'esbiaixen ja és al sistema Amoeba
  (Greenbaum i Pargellis, 2016 i 2017), i, a BFF, el llibre d'Agüera y Arcas (2025) ja descriu, sense xifres, que
  abans de la transició hi pugen el càlcul i la densitat d'instruccions. Podria ser nou un mecanisme concret de BFF,
  provat amb una intervenció.

Vegeu l'[entrada 16](quadern/index.html#entrada-16).

### Qui es copia sol (exploratori)

Dels replicadors a l'atzar dels ingredients de la química, quins es copien sense el codi del company de la prova? Els
hem tornat a provar amb companys sense cap instrucció, i hem comptat els replicadors segons la proporció d'instruccions
dels programes ([pla](docs/pla-b1.md)). Tot és exploratori.
- **Amb la meitat d'instruccions,** la meitat dels replicadors es copien sols en alguna condició, i el 18 % en totes.
  Amb els bytes d'una sopa nova, cap.
- **Com més instruccions, més replicadors,** però per sota de 9 instruccions no n'hem trobat cap que es copiï sol:
  aquests necessiten el company de la prova. Amb un 10 % d'instruccions, només el 3 % dels que troba la prova es copien
  sols.
- **La composició importa:** amb la d'una sopa envellida, uns 6 de cada 10 milions de programes es copien sols; amb
  bytes a l'atzar, cap de 10 milions. És la «màquina d'escriure esbiaixada» d'Adami i LaBar (2017), que Knierim i altres
  (2026) ja havien vist a BFF; aquí, sense l'ajuda del company.
- **Per a la sopa abans de la vida:** els recomptes fets amb la prova del cens s'han de tornar a fer amb companys sense
  cap instrucció. És el pas següent.

Vegeu l'[entrada 17](quadern/index.html#entrada-17).

### Qui escriu els bytes, i qui es copia de debò (exploratori)

El segon pas de la sopa abans de la vida, amb les captures de les sèries i sense simular res. Els dos auditors en van
refer les xifres, i en van corregir la lectura (l'auditoria 31).
- **El `<` s'escampa copiant-lo, amb escriptures soltes,** i sobretot des dels programes que ja comencen amb `<`: en fan
  el 55 % dels nous, unes 7 vegades la seva part. Però una sopa barrejada també s'hi enriqueix unes 6 vegades: és una
  regla de BFF, que la sopa envellida aprofita perquè hi té més programes que comencen amb `<`.
- **Gairebé tots els «replicadors» de l'escaneig necessitaven el company de la prova:** amb companys sense cap
  instrucció, de les cel·les que l'escaneig hi troba, se'n copien al company 0,07 per sopa a la sopa envellida, 5,9 a
  una de nova i 111 als mateixos bytes barrejats.
- **L'ordre es manté a tots 150 mons:** la disposició de la sopa envellida desfà el que la seva composició faria. Els
  factors, en canvi, són dels positius de l'escaneig, que es deixa replicadors de debò.
- **Alguna sopa ja en té de fets al començament:** a 11 sopes barrejades n'hi ha un d'hereditari, i a 2 de 16 sopes
  envellides, un de fràgil que l'escaneig no veia. On actua la maduració, que n'apareguin o que hi arrelin, encara no
  ho sabem.

Vegeu l'[entrada 18](quadern/index.html#entrada-18).

### Quant viuen els replicadors nous (exploratori)

El tercer pas, amb les captures del món 1034 i sense simular res: totes les cel·les de 33 captures, en tres moments de la
seva vida, provades amb companys sense cap instrucció.
- **Fora del brot que ja coneixíem, cap replicador hereditari:** a la sopa jove no es copia cap cel·la, i a la vella,
  unes poques de soltes, que no són hereditàries i no arriben a la captura següent.
- **El brot va viure de 300 a 500 èpoques** i es va apagar sense establir-se. L'escaneig del cens en va veure totes les
  cel·les, però fora del brot, només 1 de cada 4 de les que es copien.
- **En aquest món, les aparicions hereditàries són els brots:** un en 16.000 èpoques. Si el pilot pot plantar un
  replicador per mesurar l'arrelament, com ja fa l'article de 2024 en sopes noves (una de cada cinc vegades en pren
  la sopa), ho decideix el responsable.

Vegeu l'[entrada 19](quadern/index.html#entrada-19).

### La sopa vella no ajuda a arrelar els replicadors plantats (exploratori)

El pilot de l'aparició i l'arrelament, a 60 mons nous, amb tres sopes de cada món: la vella, la seva barrejada i una de
nova. A la part A, hi hem plantat replicadors nascuts als nostres mons, 3.060 vegades (l'única excepció de la regla de no
plantar res, decidida pel responsable per a aquest pilot); a la part B, cap.
- **Els replicadors plantats hi arrelen menys, no més:** a la sopa vella, 0,35 vegades la part que arrela a la nova
  [0,28; 0,43]; a la barrejada, 0,58 [0,48; 0,69]. Depèn del genotip: G1 hi perd molt; a G4, inconcloent.
- **I tanmateix, sense plantar res, la vida s'hi estableix més,** com a la sèrie (15 mons de 60 a la vella, contra 7 a la
  nova). El cens de companys inerts hi veu més famílies, però gairebé totes just abans d'un establiment, i moltes són
  trossos de la família que s'estableix: no mesura l'aparició per separat.
- **Amb la regla fixada abans de calcular:** si les aparicions naturals arrelessin com aquests genotips, l'efecte de la
  maduració hauria de venir de l'aparició. La consistència no ho confirma: és una lectura formal, no una demostració.
- **Els dos auditors** hi han fet una ronda: acceptats com a exploratoris, amb correccions de text.

Vegeu l'[entrada 20](quadern/index.html#entrada-20).

### Les famílies naturals, seguides com els replicadors plantats (exploratori)

Les 52 branques de la part B on el cens veu alguna cel·la hereditària, tornades a fer córrer sense plantar res (totes
reprodueixen el pilot línia a línia), amb les famílies naturals seguides amb el mateix mòdul que els plantats.
- **Comptades per llinatges, compleixen el criteri de consistència a la sopa vella i a la barrejada** (0,64 contra 0,63,
  i 0,71 contra 0,62), i a la nova no (6 de 12, contra 0,94). No és cap prova que arrelin igual: comptant cada grup una
  vegada, a la sopa vella no el compleixen. La lectura del pilot, que compara amb la nova, continua sense poder-se fer.
- **A la sopa vella s'hi compten més aparicions que no s'estableixen** (4,4 vegades les de la nova [1,4; 15,5]), però
  l'excés depèn de les que poden ser trossos del llinatge que s'estableix. No diu on actua la maduració.
- **La prova dels veïns no mesurava el que volíem:** separada per ordre, dona una pista del primer byte, per confirmar.
- **Els dos auditors** hi han fet una ronda: acceptats com a exploratoris, amb correccions de lectura.

Vegeu l'[entrada 21](quadern/index.html#entrada-21).

### Com s'apaguen els replicadors plantats a la sopa vella (exploratori)

Amb els registres i les captures de partida del pilot, sense plantar ni simular res.
- **La majoria perden les cel·les hereditàries al primer pas, a totes les sopes.** Dels llinatges de G1 que el passen, a l'època
  9.500, a la sopa vella se n'han extingit 25 de 34, i a la nova, 16 de 47, la majoria de morts poc després del primer pas, i n'hi
  arrelen menys (pel criteri del pilot, 7 sembres de G1 de 240, contra 29). A G4 no s'hi ha vist cap diferència concloent.
- **Els seus membres hi són hereditaris menys sovint** (0,64 [0,47; 0,88] vegades la sopa nova, en el cas de G1; 1,02, en el de
  G4), sobretot perquè n'hi ha menys que es copiïn. Encaixa amb la pista del primer byte, però els registres no diuen el primer byte
  de cap membre, entre mons gairebé no varia, i dins de la sopa vella els veïns no hi encaixen. Una pista, no un mecanisme demostrat.
- **Els dos auditors** hi han fet una ronda (l'auditoria 39): els recomptes es reprodueixen, i s'ha corregit la lectura dels desenllaços i
  del calendari.

Vegeu l'[entrada 22](quadern/index.html#entrada-22).

### Una proveta que no serveix (exploratori)

El llinatge més antic del grup dominant de cada establiment natural i els quatre genotips plantats, a la prova de replicació del cens, amb
companys de les sopes de partida del pilot, i sense plantar res a cap món.
- **El calibratge no passa:** la prova havia d'ordenar els genotips plantats com el pilot, i satura (tots hereditaris en el 93 % al 100 %
  de les condicions). La prova del cens diu si un programa es pot copiar, no quantes vegades. Per la regla fixada abans de calcular, la
  resta no es llegeix, i la hipòtesi que els replicadors naturals s'adapten a la seva sopa queda sense provar: ni a favor ni en contra.

Vegeu l'[entrada 23](quadern/index.html#entrada-23).

### Dues proves sense plantar (exploratori)

Les propostes dels dos auditors després de l'auditoria 39, amb les notes escrites abans de calcular.
- **No es veu cap filtre del primer byte:** amb una prova que passa el calibratge, el llinatge més antic del grup dominant de cada
  establiment natural és vulnerable al primer byte tan sovint a la sopa vella com a la barrejada (5 de 15 a totes dues; 3 de 7 a la nova),
  i l'interval admet una diferència d'un terç en tots dos sentits. La pista encaixa amb el que li passa a G1 plantat: fora del món, les
  seves còpies en companys que comencen amb `]` o 0 no són mai hereditàries, i els registres de la nota de les extincions hi encaixen a
  escala de sopa. Que sigui per això que G1 arrela menys a la sopa vella no s'ha mostrat (caldria una intervenció). No decideix quins
  replicadors naturals s'hi estableixen.
- **La prova dels veïns no pot dir res de la pista** (dins de cada món, contra G4 a la mateixa cel·la), i tres menes d'enllaç candidat (el
  temps, la seqüència i el lloc) coincideixen en quines aparicions que no s'estableixen són probablement trossos del llinatge que
  s'estableix: l'excés d'aparicions que no s'estableixen a la sopa vella no se separa de la fragmentació.

Vegeu l'[entrada 24](quadern/index.html#entrada-24).

### La sopa abans de la vida: el que hem après, i el que no (síntesi)

L'entrada 14 va confirmar, amb dues proves preregistrades contra una sopa nova, que la vida s'estableix més sovint en una sopa envellida i
amb els seus bytes barrejats; la vella contra la barrejada no es va provar. Vuit entrades exploratòries n'han buscat el perquè. Sense cap
càlcul nou: un resum del que ha quedat mostrat i del que no.
- **Mostrat:** la sopa sense vida madura igual a tots els mons examinats i s'omple de `<`, que s'escampa copiant-lo; té els bytes d'una sopa
  rica i la disposició d'una de pobra; els replicadors plantats hi arrelen menys (0,35 vegades la nova), i també a la barrejada (0,58); i
  fora del món G1 perd les còpies que fa en companys que comencen amb `]` o 0.
- **No mostrat:** on actua la maduració, a l'aparició, a l'arrelament o a totes dues (l'excés d'aparicions no se separa de la
  fragmentació); que el primer byte sigui la causa de l'arrelament baix de G1; per què els plantats també arrelen menys a la barrejada, on
  la pista del primer byte no hi arriba; que els replicadors naturals s'adaptin a la seva sopa.
- **Après de les mesures:** la prova del cens pot comptar l'ajuda del company, diu si un programa es pot copiar i no quantes vegades, i veu
  sobretot els llinatges que creixen; les famílies naturals es trenquen en trossos a la seva foto.
- **La línia dels replicadors plantats es tanca aquí,** amb l'acord dels dos auditors. Tots dos van llegir la síntesi a l'auditoria 42, i
  les correccions són a l'entrada.

Vegeu l'[entrada 25](quadern/index.html#entrada-25).

### Els trossos, contra un nul dins del món (exploratori)

Els indicis de l'entrada 24 que les aparicions de la sopa vella que no s'estableixen poden ser trossos del llinatge que s'estableix s'havien
calibrat fora del món. Comparats ara amb el que passa dins de cada món, amb els registres que ja tenim:
- **El lloc supera el seu nul dins del món; la seqüència, només per la regla fixada abans de calcular:** les aparicions són a prop del
  grup dominant molt més sovint que a l'atzar (11 de 16, contra 3,1; 6 de 6 amb una aparició per branca). Hi comparteixen 8 bytes més
  sovint que amb els altres grups de la seva branca (8 de 10, contra 5,65; *p* = 0,036), però no amb la branca com a unitat (sis de les deu
  són d'un sol món): dins del món, la seqüència queda sense decidir.
- **Els 8 bytes no es poden calibrar dins del món amb aquests registres:** la majoria dels grups de la mateixa branca que no s'hi han unit
  mai són llinatges nascuts al mateix cens, que poden ser trossos d'un mateix llinatge.
- **L'excés continua sense separar-se de la fragmentació, i tampoc no s'ha mostrat que siguin trossos:** amb la regla del temps el quocient
  es manté (4,55), però l'interval arriba a 1, perquè a la sopa nova només en queden 4; i el recompte depèn de com es compta una ràfega
  d'aparicions d'un mateix cens. Tots dos auditors ho van llegir a l'auditoria 43, i les correccions són a l'entrada.

Vegeu l'[entrada 26](quadern/index.html#entrada-26).

### De quin material són les aparicions (exploratori)

Un registre de les còpies hereditàries, en la versió petita: 18 branques del pilot tornades a fer córrer amb una còpia del pas del món que
apunta d'on ve cada byte i per quines cel·les ha passat, comprovada contra el simulador i contra cada registre del pilot (sense plantar res):
- **Els bytes de les 16 aparicions de la sopa vella que treu la regla del temps han passat per les cel·les del grup dominant:** del 0,70 al
  0,98, en 1.250 èpoques. **Però els del seu veïnat també** (15 de 16 a dues cel·les o menys d'un portador, on les cel·les del voltant en
  tenen del 0,59 al 0,81), i el grup dominant s'escampa dins de cada finestra: la marca diu per on han passat, no la descendència, i **no
  mostra que siguin trossos** (l'auditoria 44). A posteriori, els orígens dels bytes per posició apunten al material del grup dominant a la
  seva posició (l'auditor 1; una pista; no a còpies, l'auditoria 46).
- **Sense elles, l'excés d'aparicions de la sopa vella no es mostra amb aquesta regla** (totes les variants contenen 1; el 2,27 [0,48;
  8,64] barreja dues regles, i tractant igual les dues sopes és 4,55 [0,90; 22,91]), i això no vol dir que no n'hi hagi.
- **Les dues ràfegues de set aparicions d'un mateix cens no són una sola aparició cadascuna,** ni còpies l'una de l'altra.

Vegeu l'[entrada 27](quadern/index.html#entrada-27).

### Còpies o arranjaments nous (exploratori)

Una mesura de descendència fixada abans de calcular, separada de la marca de pas: quantes de les 63 parelles de bytes veïns d'una cel·la
tenen els dos orígens junts en un mapa fet amb els portadors del grup dominant (on sigui de la cel·la: un recompte de parelles, no un tros de
bytes seguits). Provada primer amb resposta coneguda en mons de prova sintètics, on separa les còpies d'un replicador de les d'una variant i
de les d'una còpia independent del mateix programa (la marca de pas no ho fa); després, les mateixes 18 branques (sense plantar res):
- **De les 16 aparicions de la sopa vella que treu la regla del temps, 4 surten «una còpia de *D*» per la regla de la nota (una puntuació
  alta i per sobre del seu veïnat; una d'elles, un mosaic de trossos de 4 bytes o menys), cap «no una còpia» i 12 queden sense decidir:** per
  la regla fixada, **no ho podem dir.** Totes 16 porten moltes parelles del material del
  grup dominant, però només 2 en porten 16 bytes seguits en el seu ordre, i un arranjament nou d'aquest material a trossos de 2 bytes o més
  puntuaria igual: la mesura és específica del material, no del seu ordre (l'auditoria 45). A posteriori, 11 en porten 16 bytes o més en
  l'ordre del grup dominant (l'auditor 1); per una regla fixada abans, 10 (l'entrada 29); si són còpies del programa o trossos llargs, no se
  sap (l'auditoria 46).
- **L'excés que queda no es mostra amb aquesta regla** (4,55 [0,90; 22,91]). Treient només les quatre que la regla diu còpies (3,88 [1,13;
  13,41]), les 12 sense decidir es compten com a noves; l'excés va de l'un a l'altre segons què siguin, i cap dels dos no és un quocient de
  naixements.

Vegeu l'[entrada 28](quadern/index.html#entrada-28).

### Setze bytes en ordre (exploratori)

Una mesura de la continuïtat fixada abans de calcular: la tirada més llarga de bytes seguits d'una cel·la que és, en el mateix ordre, dins
d'un portador del grup dominant, per sobre de les mutacions pròpies de la cel·la; tres classes («en ordre», 16 bytes o més; «trossos»;
«res»). Cada cens es prova amb controls adversos fets del seu propi material (trossos d'1, 2 i 4 bytes reordenats, un parell repetit, còpies
amb mutacions), i a les mateixes 18 branques tots els censos de la finestra principal els passen: **la mesura separa l'ordre del grup
dominant del seu material**, tant com aquests controls ho proven.
- **De les 16 aparicions de la sopa vella que treu la regla del temps, 10 porten 16 bytes o més en l'ordre del grup dominant** (tirades de
  21 a 63 bytes dins d'un portador seu), **6 no, i cap no en porta res:** per la regla fixada, **mixt** (per als dos terços en calien 11).
  16 bytes o més en l'ordre del grup dominant: 11 a posteriori (l'auditoria 45), 10 per una regla fixada abans; si són còpies del programa o
  trossos llargs, no se sap. «En ordre» no vol dir «una còpia del programa»: un tros de 16 bytes o més també hi surt; i «trossos» no vol dir
  «poc material» (l'auditoria 46).
- **L'excés depèn del que siguin els trossos,** i aquesta mesura no ho decideix, i de com es compten les que no es poden classificar:
  tractant igual les dues sopes el que no se sap, tots dos extrems contenen 1 (tot fora, 4,55 [0,90; 22,91]; tot dins, 3,08 [0,88; 11,04]);
  els trossos com a naixements i les quatre de la nova fora, 6,15 [1,65; 29,51], només queda per sobre d'1 perquè no tracta igual les dues
  sopes (l'auditoria 46). Cap no és un quocient de naixements.

Vegeu l'[entrada 29](quadern/index.html#entrada-29).

### D'on ve l'herència (exploratori)

Un registre dels esdeveniments de còpia, la proposta de l'auditor 2 a l'auditoria 46: per a cada cel·la de les 55 aparicions fallides de la
part B, la seva herència resseguida enrere, pas a pas, per les còpies, fins a un naixement, fins a un llinatge detectat abans o fins a
l'inici de la finestra, amb un instrument provat abans en mons de prova on la genealogia se sap (sense plantar res al pilot ni tocar el
simulador; cada branca tornada a fer dona les mesures i l'empremta del pilot):
- **Per la regla de l'instrument, la major part de les aparicions fallides de més de la sopa vella són a la classe «llinatge anterior»**
  (21 de les 25 de diferència amb la sopa nova): les 15 decidides de les 16 que treu la regla del temps, com suposava la regla, i les set
  de la ràfega del 7046, que descendeixen d'una aparició del mateix món 250 èpoques abans. La classe segueix l'ordre de detecció: on el grup
  dominant s'havia detectat, totes les decidides són descendents; on no s'havia detectat cap llinatge, són naixements (l'auditoria 47).
- **Comptades com a orígens nous, les aparicions fallides són 7, 4 i 5** (la vella, la barrejada i la nova): la vella amb la nova, 1,50
  [0,36; 6,34], i 1,68 [0,54; 6,46] amb les 7 sense decidir com a naixements. **El recompte no mostra un excés d'orígens nous a la sopa
  vella;** mai «la maduració no actua sobre l'aparició» (7 contra 5).
- La cobertura de l'auditor 1 en diu «trossos» de 9 d'aquestes aparicions, però pels esdeveniments també descendeixen del grup dominant:
  una cobertura baixa no vol dir que no hi hagi descendència.
- **L'auditoria 47** va trobar tres forats a la regla de la cadena tal com es va calcular (els traspassos que compta, el que entra en una
  cel·la que ja és hereditària i els bytes sense resoldre): les classes són les d'aquesta regla, i l'instrument encara no està validat per a
  una confirmació. Abans de tornar-lo a fer servir, una nota curta corregeix la regla i la prova amb casos de resposta coneguda.

Vegeu l'[entrada 30](quadern/index.html#entrada-30).

### La regla de la cadena, corregida (exploratori)

La nota curta que demanava l'auditoria 47: la regla de la cadena corregida (cada byte resseguit enrere sense límit de traspassos, comptant
el que el porta a la cel·la, i mirant el que entra en una cel·la mentre continua sent hereditària: una renovació), provada primer amb casos
de resposta coneguda, també els dels dos auditors, i les 55 aparicions fallides tornades a fer amb ella:
- **Canvien 3 classes de 55, una a cada sopa,** i la lectura de l'entrada 30 es manté: les 15 decidides de les que treu la regla del temps a
  la sopa vella descendeixen de llinatges anteriors; comptades com a orígens nous, 6, 5 i 5, la vella amb la nova 1,28 [0,26; 5,45], i 1,68
  [0,54; 6,46] amb les 8 sense decidir com a naixements: **el recompte no mostra un excés d'orígens nous.**
- **Per la regla fixada a la nota, un naixement on el grup dominant ja s'havia detectat** (1 de 26, a la sopa barrejada, per renovació).
  L'auditoria 48 va trobar que la regla compta material (32 bytes de 64) mentre que l'herència d'aquests replicadors és en uns 10 bytes, i
  que aquest naixement conserva els bytes que porten l'herència de la seva cel·la (el seu pas és una deleció: el replicador del grup
  dominant sense el seu centre de 13 bytes, que la seva herència no necessita; l'auditor 1, auditoria 49): per l'herència, cap, com a
  l'entrada 30, i la classe segueix l'ordre de detecció. El recompte no hi depèn. L'instrument es corregeix abans de tornar-lo a fer servir
  (les propostes dels auditors: la decisió per l'herència, no pel material; les finestres buscades als bytes que s'han donat; els
  validadors), i encara cap sèrie confirmatòria amb ell (tots dos auditors).

Vegeu l'[entrada 31](quadern/index.html#entrada-31).

### L'instrument, decidit per l'herència (exploratori)

La nota curta que van demanar tots dos auditors a l'auditoria 48, abans de tornar a fer servir l'instrument: cada pas decidit per l'herència
(la prova del cens amb els bytes de cada origen sols), els llinatges anteriors buscats als bytes que ha donat un portador, diversos donants
provats, i un validador que torna a fer cada decisió de les parades; provat amb casos de resposta coneguda, també els dels dos auditors, sense cap branca
del pilot, i amb el cost mesurat en dues finestres de debò:
- **Totes les comprovacions amb resposta coneguda passen,** i el validador rebutja 92 de 92 registres impossibles. De les deu passades de
  les comprovacions d'abans de la nota, cinc van imprimir una fallada (quatre errors, i el cas que no es pot fer amb aquests replicadors),
  i la nota diu cada canvi.
- **El validador va rebutjar la primera anàlisi** de les dues finestres per un error seu (renovacions on havien entrat tots els bytes
  seguits, de manera que la cel·la mateixa no en té cap), trobat i corregit abans de llegir res.
- **El cost:** més o menys el que costava la regla de l'entrada 31 en aquestes finestres (les cadenes, 0,72 i 0,25 vegades les de
  l'entrada 31; 1,00 vegades la seva prova curta al 7014); la memòria màxima, 774 i 640 MB.
- **Al 7037,** el recorregut passa pel pas on la regla de l'entrada 31 trobava un naixement per renovació, com preveia la prova funcional
  de l'auditor 1, i acaba en un llinatge anterior als bytes donats. Una cadena d'una aparició: el cas de l'auditoria 48, no un ritme. Hi
  arriba per un salt on segueix l'estat sencer d'un portador, cosa que allà és correcta per la prova de necessitat de l'auditor 1 (a
  posteriori).
- **L'auditoria 49:** tots dos auditors reprodueixen la nota i accepten l'instrument com a exploratori en aquestes dues finestres. Encara
  no és a punt per al registre de totes les adquisicions ni per a una sèrie confirmatòria: primer, una nota curta que el tanqui (la
  finestra d'un llinatge anterior que es perd per un byte, l'estat sencer d'un portador seguit sense cap prova de necessitat, els
  validadors), sense cap branca del pilot.

Vegeu l'[entrada 32](quadern/index.html#entrada-32) (en anglès, [quadern/en.html](quadern/en.html#entry-32)).

### L'instrument, tancat (exploratori)

La nota curta que tanca el que l'auditoria 49 va trobar a l'instrument, als mons de prova i als dos registres de l'entrada 32, sense cap
branca del pilot:
- **La regla de la finestra,** triada als mons de prova amb una regla fixada abans: la finestra d'un llinatge anterior compta amb 15 dels
  seus 16 bytes entre els bytes donats. Amb les regles de 16 a 12, cap de les 1.228 cadenes de les proves A i B de l'auditor 1 no arriba al
  llinatge anterior; amb 16, 3 de les 150 cadenes de la prova d acaben a la plantada del replicador, i amb 15, cap.
- **Es prova si un portador necessita els bytes que ha donat** (si no els necessita, l'herència es va fer en la còpia); es desen els bytes
  que es mouen dins d'una cel·la i els finals als quals s'arriba per un salt recombinat; el validador comprova la SHA-256 dels registres del
  pilot i l'estat després d'un salt a la cel·la mateixa del pas.
- **La primera passada de les comprovacions va fallar** en un cas del validador, un registre impossible fet a mà per a la regla de 16, que
  amb la de 15 és possible. Corregit (fet a partir de la regla), declarat i tornat a fer córrer: totes passen, 112 de 112 registres
  impossibles rebutjats. L'auditoria 50 accepta la correcció tal com es va fer.
- **Els dos registres de l'entrada 32, rellegits:** 6 de les 11 cadenes canvien de final, totes per la regla de la finestra; no canvia la
  classe de cap aparició, i la resposta del 7037 es manté. No és a punt per a una sèrie confirmatòria.
- **L'auditoria 50:** les correccions als portadors són fetes, però el recompte dels bytes moguts compta moviments, no bytes, i el validador
  rebutjaria un registre vàlid amb una caminada llarga; tampoc no comprova la posició ni la cobertura d'un final «llinatge anterior»
  (AUD-253 = AU2-259, AU2-260). Amb totes les regles, de 16 a 12, cap cadena d'A ni de B no arriba al llinatge anterior: la tria de 15
  descansa en les 3 cadenes de d. Es corregeix abans de tornar a fer servir l'instrument.

Vegeu l'[entrada 33](quadern/index.html#entrada-33) (en anglès, [quadern/en.html](quadern/en.html#entry-33)).

### El comptador, i els primers registres de debò de l'instrument (exploratori)

La nota curta que corregeix el que va trobar l'auditoria 50, i després torna a fer les dues finestres de l'entrada 32 amb l'instrument,
validades amb el seu validador:
- **Dos recomptes:** una caminada desa els bytes moguts dins de la cel·la (diferents, com a molt els bytes seguits) i els moviments (un per
  byte i interacció), tots dos amb límits al validador, que ara també torna a fer la posició i la cobertura d'un llinatge anterior. Cada
  registre impossible es fa a partir de la regla que es fa servir, i les comprovacions passen amb cada regla de 16 a 12 (134 de 134
  registres impossibles rebutjats amb cadascuna).
- **Les comprovacions passen** senceres. Als mons de prova, 2.578 de 2.578 cadenes són vàlides pel validador. La cobertura als mons de
  control és com a molt 1: A i B no posen a prova la regla de la finestra.
- **Les dues finestres de l'entrada 32,** tornades a fer en 24 minuts: tots dos registres són vàlids. 5 de les 11 cadenes acaben on deia la
  relectura de l'entrada 33. Les altres 6 acaben un salt abans, en el llinatge anterior d'una caminada (15 de 16 bytes seguits), que la
  relectura no podia veure. No canvia la classe de cap aparició, i la resposta del 7037 es manté amb l'instrument fet córrer.
- **A punt?** El comptador, els camps del final «llinatge anterior» i les comprovacions amb cada regla són corregits (AUD-253 = AU2-259,
  AU2-260, AUD-254), i l'instrument ha fet els seus primers registres de debò d'aquesta forma. No és a punt per a una sèrie confirmatòria.
- **L'auditoria 51** (08-12-2026): tots dos auditors reprodueixen la nota i tanquen aquestes tres troballes. Els 6 finals nous són tots al
  mínim de la regla (15 de 16): la regla decideix on acaben 6 de les 11 cadenes, encara que no canviï cap classe. Abans que el validador
  doni per vàlid cap registre nou, s'hi afegeixen dues comprovacions (AU2-264, AU2-265); els dos registres d'aquí les compleixen totes dues.

Vegeu l'[entrada 34](quadern/index.html#entrada-34) (en anglès, [quadern/en.html](quadern/en.html#entry-34)).

### El pressupost del registre de totes les adquisicions (exploratori)

Abans de seguir totes les adquisicions de l'herència d'una finestra, una nota que fixa primer què es compta i quant costa:
- **El validador** té les dues comprovacions de l'auditoria 51: el final d'una caminada no pot guardar més posicions que les que va donar
  el portador (AU2-264), i es comprova el camp `tria` de la línia d'inici (AU2-265); una prova hi passa recomptes negatius i amb decimals
  (X-156). Totes les comprovacions passen, 69 de 69.
- **El cens de totes les adquisicions** (una cel·la que es torna hereditària en una fase, per la prova del cens inert) en tres finestres de
  la part B del pilot, triades a cegues, una per sopa, a cada cel·la i a totes dues fases de cada època; cada cens comprovat per altres
  mitjans, tots vàlids. **En cap de les tres finestres no hi havia cap cel·la hereditària al principi;** les adquisicions arriben al final:
  260, 8.662 i 353. El cens d'una finestra triga d'11 a 21 hores d'un procés, gairebé igual si la finestra és buida o plena.
- **El cost de les cadenes,** a partir d'una mostra a l'atzar de les adquisicions de cada finestra (30, 20 aturada pel límit, i 30): una
  mitjana de 96, 830 i 16 segons per cadena, que segueix els trossos del món que torna a fer cadascuna.
- **El pressupost, per les regles fixades abans:** el registre de totes les adquisicions cap en dos dies d'un procés en dues finestres
  (26,7 i 12,6 hores a la mitjana, amb un cost desigual per cadena), i no en la tercera, on l'herència s'escampa per milers de cel·les: allà,
  després del cens, hi cabrien 117 cadenes (l'1,4 %). Les tres finestres es van sortejar amb una sola llavor: cadascuna és la primera de la
  llista de la seva sopa (declarat).

Vegeu l'[entrada 35](quadern/index.html#entrada-35) (en anglès, [quadern/en.html](quadern/en.html#entry-35)).

### El que estudiem ara

- **La sopa abans de la vida:** la síntesi (l'entrada 25) tanca la línia dels replicadors plantats; el nul dins del món (l'entrada 26)
  deixava els trossos sense decidir; el registre petit de les còpies (l'entrada 27) troba que els bytes de les aparicions que treu la regla
  del temps han passat per les cel·les del grup dominant, com els del seu veïnat, i això no mostra que siguin trossos; una mesura de
  descendència (l'entrada 28) no pot dir si són còpies: és específica del material del grup dominant, no del seu ordre; i una mesura de la
  continuïtat (l'entrada 29), que sí que separa l'ordre del material, les troba mixtes: 10 de 16 amb 16 bytes o més en l'ordre del grup
  dominant, i 6 sense; si són còpies del programa o trossos llargs, no se sap. Un registre dels esdeveniments de còpia (l'entrada 30)
  segueix l'herència mateixa: per la seva regla, la major part de les aparicions fallides de més de la sopa vella arriben després d'un altre
  llinatge al mateix món i en descendeixen, i comptades com a orígens nous (7, 4 i 5) el recompte no mostra un excés a la sopa vella;
  l'auditoria 47 va trobar forats a la regla, i la regla corregida (l'entrada 31), provada amb casos de resposta coneguda, canvia 3 classes
  de 55 i deixa aquesta lectura com era (6, 5 i 5). On actua la maduració, en general, encara no ho sabem. L'instrument, decidit per
  l'herència (l'entrada 32), està corregit i provat, amb el cost de l'entrada 31; l'auditoria 49 el troba encara no a punt per a un
  registre de totes les adquisicions de l'herència d'una finestra, i la nota curta que el tanca (l'entrada 33) en tria la regla de la
  finestra, en passa les comprovacions després d'una correcció declarada d'una d'elles i deixa la resposta del 7037 com era; l'auditoria 50
  n'accepta la correcció, i ha trobat que el recompte dels bytes moguts no lliga amb el validador; la nota curta que el corregeix (l'entrada
  34) torna a fer les dues finestres de l'entrada 32 amb l'instrument, vàlides pel seu validador, i la resposta del 7037 es manté. La nota del
  pressupost (l'entrada 35) compta totes les adquisicions de l'herència de tres finestres triades a cegues: el registre de totes les
  adquisicions cap en dos dies en dues d'elles, i no on l'herència s'escampa per milers de cel·les. Després de l'auditoria, ho tria el
  responsable. Tornar a plantar demana
  una decisió nova i l'acord dels tres.
- **Els ingredients de la química:** el càlcul exploratori ja és fet (l'entrada 17). El nivell 2, la sopa, si es fa,
  amb un disseny preregistrat.

## Com es treballa

- **Preregistre.** Les sèries confirmatòries tenen un protocol escrit abans de començar
  ([protocol de la llei 2](docs/protocol-estadistic.md), [de B2](docs/protocol-b2.md),
  [dels zeros](docs/protocol-zeros.md) i [de la maduració](docs/protocol-maduracio.md)). El programa que
  decideix només ho fa des d'una còpia idèntica a l'etiqueta de git del preregistre.
- **Dos auditors, tots dos d'IA.**
  - **Què revisen:** a cada iteració, dos models revisen el codi, els mètodes i els resultats, en sessions
    separades.
  - **Qui són:** l'un és una altra instància de Claude, el mateix model que desenvolupa; l'altre és un model
    diferent.
  - **El segellat:** cadascú segella el seu informe abans de llegir el de l'altre.
  - **La verificació:** l'equip comprova cada troballa amb dades. Les troballes i com es van resoldre són a
    l'[índex de les auditories](docs/auditories.md).

  No és cap revisió per experts humans.
- **Les errades es corregeixen sense esborrar.** El quadern conserva el que vam dir i hi afegeix la
  correcció, datada.
- **La història de cada món es pot reproduir exactament.** La simulació fa la mateixa història, tant al
  navegador com a Node, amb el mateix commit, la mateixa llavor i els mateixos paràmetres. Només l'entropia
  d'ordre superior varia una mica segons la versió de Node. Vegeu com [reproduir els resultats](docs/reproduir.md).
- **Qui hi treballa.** Ho desenvolupa Claude (Anthropic), amb un responsable humà que decideix la direcció i
  revisa cada canvi del simulador abans d'acceptar-lo.

## Estat i límits

- **És un projecte personal en curs,** començat el 14 d'octubre de 2026. Els resultats són preliminars, i
  no s'han publicat ni els han revisat experts humans.
- **El preregistre de la llei 2** és l'etiqueta `preregistre-llei2`.
  - **Què se'n pot comprovar:** el commit i les empremtes dels fitxers.
  - **Què no:** la data, perquè git no la certifica i el repositori era privat.
- **El preregistre de B2** és l'etiqueta `preregistre-b2`, amb un segell d'OpenTimestamps ancorat a Bitcoin
  ([`docs/preregistre-b2/`](docs/preregistre-b2/)).
  - **Què demostra Bitcoin:** que l'etiqueta existia quan es va minar el bloc 972.374 (20:25:42 UTC del
    20-10-2026), uns 6 minuts després que comencés la primera branca.
  - **El que no demostra:** que el segell es va enviar 31 minuts abans ho registren els calendaris, i que ningú no
    va mirar cap resultat ho diu l'acta.
- **El preregistre de la prova dels zeros** és l'etiqueta `preregistre-zeros`, amb un segell d'OpenTimestamps
  ancorat a Bitcoin ([`docs/preregistre-zeros/`](docs/preregistre-zeros/)).
  - **Què demostra Bitcoin:** que l'etiqueta existia quan es va minar el bloc 973.367 (07:43:35 UTC del
    27-10-2026), 51 minuts abans que comencés la primera branca. Aquesta vegada es va esperar l'ancoratge abans
    de llançar.
  - **El que no demostra:** que ningú no va mirar cap resultat. Ho diu l'acta.
- **El preregistre de la sèrie de la maduració** és l'etiqueta `preregistre-maduracio`, amb un segell
  d'OpenTimestamps ancorat a Bitcoin ([`docs/preregistre-maduracio/`](docs/preregistre-maduracio/)).
  - **Què demostra Bitcoin:** que l'etiqueta existia quan es va minar el bloc 974.134 (14:21:50 UTC de
    l'1-11-2026), 75 minuts abans que comencés la primera branca. També es va esperar l'ancoratge abans de llançar.
  - **El que no demostra:** que ningú no va mirar cap resultat. Ho diu l'acta.
- **El nom d'abans:** fins al 30 d'octubre de 2026, el projecte es deia claude-origins, el nom que encara surt als
  registres dels experiments i a les auditories.
- **La llengua:** fins al 22 de novembre de 2026, el català era la llengua principal. Els registres, els protocols i els
  originals del quadern es queden en català, tal com es van escriure.
- **Com citar-ho:** [`CITATION.cff`](CITATION.cff). **Com participar-hi:** [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Com obrir-ho

**El lloc web:** <https://xavig-icv.github.io/genesis/>, en català i en anglès: tres mons de les sèries en 3D i en 2D, fins al
codi de cada cel·la, i un món nou que corre al vostre navegador amb el mateix simulador. Es publica amb GitHub Pages des de
`main`, i les dades dels mons es comproven amb la SHA-256 abans de publicar-les.

Per obrir-ho tot en local:

Cal Node.js, sense cap dependència. Per a una instal·lació nova, feu servir una versió amb manteniment
(Node 22 o 24): les proves hi passen. Les versions 16 i 20 són les dels registres antics, i només calen per
reproduir-los byte a byte.

```bash
node server.mjs
```

Obriu <http://localhost:8420>: hi ha la sopa, el món 2D (amb zoom des dels territoris fins al codi) i el
quadern.
- **Què demana al navegador:** *module workers* i `CompressionStream` amb `deflate-raw`.
- **Els navegadors provats:** Chrome, Edge i els altres basats en Chromium. Amb aquests s'ha comprovat la
  reproduïbilitat.

Una prova ràpida sense gràfics, d'uns 10–15 segons:

```bash
node sim.mjs --world 64x64 --seed 1 --epochs 300 --census 100
```

**Un món de la mida de la sèrie,** fins a l'època 16.000, tarda una hora de mediana, i fins a més de tres
hores:

```bash
node sim.mjs --world 512x256 --seed 1 --epochs 16000
```

`node sim.mjs` sense `--world` simula la sopa barrejada, i `node sim.mjs --help` en dona totes les opcions.
Les proves:

```bash
npm test
```

## Estructura del repositori

| On | Què hi ha |
|---|---|
| [`quadern/`](quadern/) | El quadern de laboratori: què hem fet, què hem trobat i les preguntes obertes (l'original català, la [traducció anglesa](quadern/en.html) i un [resum en anglès](quadern/resum.en.md)). Es llegeix obrint-lo amb `node server.mjs`. |
| [`docs/`](docs/) | La visió i les decisions ([`disseny.md`](docs/disseny.md)), l'[estat de la qüestió](docs/estat-questio.md), el protocol estadístic, el calibratge del cens, les captures clau, com [reproduir els resultats](docs/reproduir.md), el [glossari](docs/glossari.md) i les imatges. |
| [`fase1/`](fase1/) | La sopa primordial: l'intèrpret BFF, la sopa, els generadors aleatoris i la interfície del navegador. És el nucli que fan servir totes les fases. |
| [`fase2/`](fase2/) | El món 2D i les seves lleis (espai, corrents, flux), el cens de la vida, el registre de famílies i les eines d'anàlisi i d'estadística de totes les sèries. Els resultats dels experiments són a `fase2/resultats/`. |
| [`fase3/`](fase3/) | Dades: les llistes i els registres dels experiments de la llei 3. El codi és a `fase2/`. |
| [`eines/`](eines/) | Les eines per llançar lots d'experiments i seguir-los, desplegar a la màquina virtual, arxivar les captures i generar les imatges, i la comparació de l'intèrpret amb cubff. |
| [`test/`](test/) | Les proves: l'intèrpret, el món i el cens, la línia d'ordres, els lots, el servidor, l'estadística i el preregistre, el generador del quadern, l'eina de les alíquotes, l'oracle de cubff i el determinisme. |
| `sim.mjs`, `server.mjs`, `index.html` | La simulació sense gràfics, el servidor local i la portada. |

Els noms de les carpetes són històrics. Els registres i les etiquetes els citen, i per això no es canvien.

**Notes de reproduïbilitat.**
- **El generador aleatori:** des de l'auditoria 1, és el v2 (xoshiro128\*\*), i des de la iteració 3, el
  cens per defecte és el v3. Per reproduir experiments anteriors cal `--rng v1 --census-version v2`.
- **Les versions de Node:** amb Node 16 i Node 20, la història del món és la mateixa. L'entropia d'ordre
  superior, en canvi, difereix a la tercera xifra decimal, perquè cada versió porta un zlib diferent.
- **La fidelitat de l'intèrpret:** dona exactament el mateix resultat que cubff, la implementació original de
  l'article, en 200.000 cintes ([`eines/cubff/`](eines/cubff/README.md)). L'única diferència és la taxa de
  mutació: el projecte fa servir el 0,024 % de l'article, i cubff, 1/4.096.
- **Les imatges** d'aquest README les genera `eines/imatges.mjs` a partir de les captures, i es poden tornar
  a fer ([les ordres i les captures](docs/imatges/README.md)).

## Llicència i crèdits

- **Codi:** GNU AGPL v3 o posterior ([`LICENSE`](LICENSE)). Fins al 5 de novembre de 2026, Apache 2.0. La funció de
  referència adaptada de cubff conserva l'Apache 2.0 ([`LICENSES/Apache-2.0.txt`](LICENSES/Apache-2.0.txt)).
- **Quadern i documentació:** Creative Commons Reconeixement 4.0 ([`LICENSE-docs.md`](LICENSE-docs.md)).
- **Dades dels experiments:** Creative Commons Reconeixement 4.0 ([`LICENSE-data.md`](LICENSE-data.md)).
- **Crèdits** ([`NOTICE`](NOTICE)).
  - El simulador és una reimplementació independent en JavaScript del llenguatge BFF de *Computational
    Life* (Agüera y Arcas i altres, 2024, arXiv:2406.19108), contrastada amb cubff, la seva implementació de
    referència (Google LLC, Apache 2.0).
  - El banc de proves incorpora una funció de referència adaptada de `bff.inc.h` de cubff, amb l'atribució a
    `NOTICE`.
  - El projecte parteix d'aquell treball: no presenta com a original que en una sopa BFF hi apareguin
    replicadors sols.
