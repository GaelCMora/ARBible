// Escena para cualquier versiculo: lee el texto, reconoce personas, lugares y cosas, y arma el guion que actua teatro.js.
// Las historias escritas a mano (historias/) mandan; esto cubre todo lo demas, hasta las cartas, las leyes y las genealogias.
(function (raiz) {
  'use strict';
  const T = raiz.Teatro || (typeof require !== 'undefined' ? require('./teatro.js') : null);
  const sinAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // mismo largo, conserva mayusculas

  // ---------- quien habla y donde, por libro y capitulo: [libro, de, a, { h: habla, o: oyen, l: lugar, a: ambiente }] ----------
  const TRAMOS = `
GEN 1-50|||campamento
EXO 1-19|||desierto
EXO 20-31|Dios|Moisés|monte|luz
EXO 32-40|||campamento
LEV 1-27|Dios|Moisés,Aarón|campamento|
NUM 1-36|||campamento
DEU 1-33|Moisés|pueblo|desierto
JOS 1-24|||campamento
JDG 1-21|||pueblo
RUT 1-4|||pueblo
1SA 1-31|||ciudad
2SA 1-24|||ciudad
1KI 1-22|||palacio
2KI 1-25|||ciudad
1CH 1-9|cronista||templo
1CH 10-29|||ciudad
2CH 1-36|||templo
EZR 1-10|||ciudad
NEH 1-13|||ciudad
EST 1-10|||palacio
JOB 1-3|Job|amigos|desierto|tarde
JOB 4-5|Elifaz|Job|desierto
JOB 6-7|Job|amigos|desierto|tarde
JOB 8-8|Bildad|Job|desierto
JOB 9-10|Job|amigos|desierto|tarde
JOB 11-11|Zofar|Job|desierto
JOB 12-14|Job|amigos|desierto|tarde
JOB 15-15|Elifaz|Job|desierto
JOB 16-17|Job|amigos|desierto|tarde
JOB 18-18|Bildad|Job|desierto
JOB 19-19|Job|amigos|desierto|tarde
JOB 20-20|Zofar|Job|desierto
JOB 21-21|Job|amigos|desierto
JOB 22-22|Elifaz|Job|desierto
JOB 23-24|Job|amigos|desierto|tarde
JOB 25-25|Bildad|Job|desierto
JOB 26-31|Job|amigos|desierto
JOB 32-37|Eliú|Job|desierto
JOB 38-42|Dios|Job|desierto
PSA 1-41|David||campo
PSA 42-49|cantor||rio
PSA 50-50|Asaf||templo
PSA 51-71|David||campo
PSA 72-72|Salomón||palacio
PSA 73-83|Asaf||templo
PSA 84-85|cantor||templo
PSA 86-86|David||campo
PSA 87-89|cantor||ciudad
PSA 90-90|Moisés||monte
PSA 91-100|cantor||campo
PSA 101-101|David||palacio
PSA 102-102|cantor||valle|tarde
PSA 103-103|David||campo
PSA 104-107|cantor||campo
PSA 108-110|David||campo
PSA 111-119|cantor||campo
PSA 120-134|cantor|peregrinos|camino
PSA 135-137|cantor||rio
PSA 138-145|David||campo
PSA 146-150|cantor|músicos|templo|luz
PRO 1-29|Salomón|hijo|palacio
PRO 30-30|sabio|hijo|campo
PRO 31-31|madre|hijo|casa
ECC 1-12|Salomón||palacio|tarde
SOL 1-8|cantor||huerto
ISA 1-39|Isaías|pueblo|ciudad
ISA 40-66|Isaías|pueblo|camino|luz
JER 1-52|Jeremías|pueblo|ciudad
LAM 1-5|Jeremías||valle|tarde
EZE 1-48|Ezequiel|pueblo|rio
DAN 1-6|||palacio
DAN 7-12|Daniel||cielo|noche
HOS 1-14|Oseas|pueblo|campo
JOE 1-3|Joel|pueblo|campo
AMO 1-9|Amós|pueblo|campo
OBA 1-1|Abdías|pueblo|monte
MIC 1-7|Miqueas|pueblo|monte
NAH 1-3|Nahúm|pueblo|ciudad
HAB 1-3|Habacuc||ciudad
ZEP 1-3|Sofonías|pueblo|ciudad
HAG 1-2|Hageo|pueblo|templo
ZEC 1-14|Zacarías|pueblo|ciudad
MAL 1-4|Malaquías|pueblo|templo
MAT 1-28|Jesús|discípulos|campo
MAR 1-16|Jesús|discípulos|pueblo
LUK 1-24|Jesús|discípulos|pueblo
JOH 1-12|Jesús|discípulos|pueblo
JOH 13-17|Jesús|discípulos|casa|noche
JOH 18-21|||ciudad
ACT 1-12|||ciudad
ACT 13-28|||ciudad
ROM 1-16|Pablo|hermanos|casa
1CO 1-16|Pablo|hermanos|casa
2CO 1-13|Pablo|hermanos|casa
GAL 1-6|Pablo|hermanos|casa
EPH 1-6|Pablo|hermanos|carcel|luz
PHI 1-4|Pablo|hermanos|carcel|luz
COL 1-4|Pablo|hermanos|carcel|luz
1TH 1-5|Pablo|hermanos|casa
2TH 1-3|Pablo|hermanos|casa
1TI 1-6|Pablo|Timoteo|casa
2TI 1-4|Pablo|Timoteo|carcel|luz
TIT 1-3|Pablo|Tito|casa
PHM 1-1|Pablo|hermanos|carcel|luz
HEB 1-13|maestro|hermanos|templo
JAM 1-5|Santiago|hermanos|casa
1PE 1-5|Pedro|hermanos|casa
2PE 1-3|Pedro|hermanos|casa
1JO 1-5|Juan|hermanos|casa
2JO 1-1|Juan|hermanos|casa
3JO 1-1|Juan|hermanos|casa
JUD 1-1|Judas|hermanos|casa
REV 1-3|Juan|iglesias|mar|luz
REV 4-22|Juan||cielo`.trim().split('\n').map(l => { const [r, h, o, lu, a] = l.split('|'), [, b, x, z] = r.match(/^(\w+) (\d+)-(\d+)$/); return { b, x: +x, z: +z, h: h || null, o: o ? o.split(',') : [], l: lu || 'campo', a: a || '' }; });
  // capitulos delicados: solo se leen, con un lector y su rollo; nadie los actua
  const SOBRIO = 'GEN 19:30-38,GEN 34:1-31,GEN 38:1-30,LEV 12:1-8,LEV 15:1-33,LEV 18:1-30,LEV 20:1-27,NUM 5:11-31,NUM 25:1-18,NUM 31:1-54,DEU 22:13-30,DEU 23:1-14,DEU 28:53-57,JDG 19:1-21:25,1SA 18:25-27,2SA 13:1-39,2SA 16:20-23,2KI 6:24-33,2KI 8:12-12,PSA 137:8-9,PRO 5:1-23,PRO 7:1-27,SOL 4:1-5:16,SOL 7:1-13,ISA 13:15-18,LAM 2:20-20,LAM 4:10-10,EZE 16:1-63,EZE 23:1-49,HOS 1:2-3:5,HOS 13:16-16,NAH 3:4-10,ROM 1:24-27,1CO 5:1-13,1CO 6:12-20,1CO 7:1-40'.split(',').map(s => { const m = s.match(/^(\w+) (\d+):(\d+)-(?:(\d+):)?(\d+)$/); return { b: m[1], a: +m[2] * 1000 + +m[3], z: +(m[4] || m[2]) * 1000 + +m[5] }; });

  // ---------- personas ----------
  // con mayuscula: nombre|otro = tipo
  const NOMBRES = `Jesus|Cristo|Jesucristo|Mesias|Emmanuel|Hijo de Dios|Hijo del hombre|Cordero de Dios=jesus>Jesús
Abraham|Abram=patriarca;Isaac=patriarca;Jacob=patriarca;Noe=patriarca;Adam|Adan=joven;Eva=mujer;Cain=hombre;Abel=pastor;Set|Seth=hombre;Enoc|Henoch=viejo;Matusalem|Matusalen=viejo;Sara|Sarai=mujer;Agar=mujer;Ismael=joven;Lot=hombre;Melquisedec|Melchisedec=sacerdote+corona;Rebeca=mujer;Laban=hombre;Esau=guerrero;Raquel=mujer;Lea=mujer;Dina=mujer;Tamar=mujer;Jose=joven;Faraon=faraon;Potifar=egipcio;Moises=profeta;Aaron=sacerdote;Josue|Jesua=guerrero;Caleb=guerrero;Eleazar=sacerdote;Itamar=sacerdote;Finees|Phinees=sacerdote;Jetro|Jethro=viejo;Sefora|Zipora=mujer;Bezaleel=hombre+antorcha;Core=hombre;Balaam=profeta;Balac=rey;Sehon=rey;Og=gigante
Gedeon|Jerobaal=guerrero;Abimelec|Abimelech=rey;Debora=mujer;Barac=guerrero;Jefte=guerrero;Samson|Sanson=joven+melena+barba;Dalila=mujer;Ana=mujer;Eli|Heli=sacerdote;Rut|Ruth=mujer;Booz=hombre;Noemi=anciana;Obed=nino;Isai=viejo;Samuel=profeta;Saul=rey;David=rey;Jonatan=guerrero;Mical=reina;Abigail=mujer;Nabal=hombre;Abner=guerrero;Joab=guerrero;Abisai=guerrero;Asael=joven;Urias|Uria=soldado;Bersabe|Bathsheba|Betsabe=mujer;Natan|Nathan=profeta;Absalon=joven;Adonias=joven+corona;Achitofel|Ahitofel=viejo;Husai=hombre;Mefiboset=pobre;Siba=siervo;Sadoc=sacerdote;Abiatar=sacerdote;Benaia=guerrero;Semei=hombre;Salomon=rey;Hiram=rey;Goliat=gigante
Roboam=rey;Jeroboam=rey;Abiam|Abias=rey;Asa=rey;Baasa=rey;Omri=rey;Acab=rey;Jezabel=reina;Josafat=rey;Ocozias=rey;Joram=rey;Jehu=rey;Atalia=reina;Joiada=sacerdote;Joas=rey;Amasias=rey;Azarias|Uzias=rey;Jotam=rey;Acaz=rey;Ezequias=rey;Manases=rey;Josias=rey;Joacim|Joaquim=rey;Joaquin|Jeconias=rey;Sedequias=rey;Gedalias=hombre;Sennaquerib|Senaquerib=rey;Rabsaces=soldado;Hazael=rey;Ben-adad=rey;Naaman=soldado;Elias=profeta;Eliseo=profeta;Giezi=siervo;Micheas|Miqueas=profeta;Hulda=mujer;Hilcias=sacerdote;Nabucodonosor=rey;Evil-merodac|Evilmerodac=rey;Ciro=rey;Dario=rey;Artajerjes=rey;Assuero|Asuero=rey;Belsasar=rey;Ester|Esther=reina;Mardoqueo=viejo;Aman=hombre;Esdras=escriba;Nehemias=hombre;Zorobabel=hombre;Sanballat=hombre;Tobias=hombre
Job=hombre;Elifaz=viejo;Bildad=viejo;Zofar|Sofar=viejo;Eliu=joven;Asaf=hombre+arpa;Isaias=profeta;Jeremias=profeta;Baruc=joven+rollo;Ezequiel=profeta;Daniel=joven;Sadrac=joven;Mesac=joven;Abednego=joven;Oseas=profeta;Joel=profeta;Amos=pastor;Abdias=profeta;Jonas=hombre;Nahum=profeta;Habacuc=profeta;Sofonias=profeta;Hageo=profeta;Zacarias=profeta;Malaquias=profeta;Gabriel=angel;Miguel=angel+espada
Maria=mujer;Elisabet=anciana;Simeon=viejo;Herodes=rey;Juan=apostol;Pedro|Simon|Cefas=apostol;Andres=apostol;Jacobo|Santiago=apostol;Felipe=apostol;Bartolome|Natanael=apostol;Tomas=apostol;Mateo|Levi=apostol;Tadeo=apostol;Judas=hombre;Marta=mujer;Lazaro=hombre;Zaqueo=hombre;Nicodemo=fariseo;Caifas=sacerdote;Anas=sacerdote;Pilato=rey;Barrabas=pobre;Cleofas=hombre;Matias=apostol;Esteban=joven;Saulo|Pablo=pablo;Bernabe=hombre;Silas|Silvano=joven;Timoteo=joven;Tito=hombre;Lucas=hombre+pluma;Marcos=joven;Apolos=hombre+libro;Aquila=hombre;Priscila|Prisca=mujer;Lidia=mujer;Febe=mujer;Cornelio=soldado;Ananias=viejo;Safira=mujer;Dorcas|Tabita=mujer;Festo=rey;Felix=rey;Agripa=rey;Cesar=rey;Filemon=hombre;Onesimo=joven;Epafrodito=joven;Epafras=hombre;Tiquico=joven+rollo;Agabo=profeta;Eunice=mujer;Loida=anciana;Sergio=hombre;Elimas=viejo;Publio=hombre;Tertulo=hombre;Lisias=soldado`.split(/[;\n]/).map(p => { const [a, t] = p.split('='), [tipo, id] = t.split('>'), A = a.split('|'); return { id: id || A[0], tipo, n: 1, re: new RegExp('\\b(' + A.join('|') + ')\\b') }; });
  // oficios y grupos: palabra = tipo*cuantos. El primero que coincide en cada familia
  const ROLES = `rey=rey;reyes=rey*2;reina=reina;sumo sacerdote|sacerdote|pontifice=sacerdote;sacerdotes|levitas|pontifices=sacerdote*2;levita=sacerdote;profeta|vidente=profeta;profetas=profeta*2;angel|querubin|serafin=angel;angeles|querubines|serafines|santos angeles=angel*2;gigantes?=gigante
esposa|desposada|novia=mujer;esposo=hombre;viudas?=anciana;mujeres|doncellas|virgenes|hijas=mujer*2;mujer|doncella|virgen|hija|madre|sierva|hermana|ramera=mujer;niños|muchachos|hijitos|parvulos|pequeñitos=nino*2;niño|muchacho|infante=nino;huerfanos?=nino;mancebos|jovenes=joven*2;mancebo|joven|mozo=joven
pastores=pastor*2;pastor=pastor;ancianos|viejos|padres=viejo*2;anciano|viejo|padre=viejo;abuela=anciana;siervos|criados|jornaleros|obreros|labradores=siervo*2;siervo|criado|jornalero|obrero|labrador|sembrador=siervo;pobres|menesterosos|ciegos|cojos|enfermos|leprosos|afligidos|peregrinos|extranjeros|cautivos=pobre*2;pobre|menesteroso|ciego|cojo|enfermo|leproso|afligido|peregrino|extranjero|mendigo|cautivo=pobre
egipcios|egipto=egipcio*2;soldados|ejercitos?|guerreros|valientes|escuadron(?:es)?|enemigos|adversarios|gente de guerra|filisteos|caldeos|asirios?|siros|amorreos|cananeos|madianitas|ammonitas|amalecitas|moabitas|heteos|idumeos|asiria|babilonia=soldado*3;soldado|guerrero|valiente|enemigo|adversario|capitan|centurion|tribuno|vencedor=guerrero;principes|capitanes|gobernadores|magistrados|jueces=hombre*2;principe|gobernador|juez|señor de la casa|mayordomo|padre de familias?=hombre
fariseos|escribas|saduceos|doctores|hipocritas=fariseo*2;fariseo|escriba|doctor|hipocrita=fariseo;apostoles|discipulos=apostol*3;apostol|discipulo=apostol;artifices?|carpinteros?|alfareros?|platero|herrero=siervo;ladrones|malhechores|homicidas|impios|malos|malvados|pecadores|inicuos|necios|insensatos|burladores|transgresores=hombre*2;ladron|malhechor|homicida|impio|malo|malvado|pecador|inicuo|necio|insensato|perezoso|burlador|escarnecedor|simple|avaro|borracho=hombre;justos|rectos|sabios|entendidos|santos|escogidos|fieles|creyentes=apostol*2;justo|recto|sabio|entendido|prudente|santo|fiel=apostol;rico|ricos=hombre+bolsa;cantores|musicos=hombre+arpa*2;testigos?=hombre
hermanos|iglesias?|congregacion|israel|israelitas|juda|pueblos?|gentes?|naciones|gentiles|judios|multitud|compañia|moradores|habitantes|tribus?|familias?|linajes?|generacion(?:es)?|varones|hombres|hijos de los hombres|vecinos|mercaderes=siervo*3;hijos=joven*2;hijo=joven;hermano|amigo|projimo|compañero=hombre;amigos=hombre*2;muertos=muerto*2;hombre|varon|alguno|cualquiera|ninguno|el que|quien=hombre`.split(/[;\n]/).map(p => { const [a, t] = p.split('='), [tipo, n] = t.split('*'), corto = a.replace(/\(\?:/g, '(').split('|')[0].replace(/[?()]/g, ''); return { id: corto, tipo, n: +n || 1, re: new RegExp('\\b(' + a + ')\\b') }; });
  const HABLA = { David: 'rey+arpa', cantor: 'pastor+arpa', Asaf: 'hombre+arpa', Salomón: 'rey+libro', sabio: 'viejo+libro', madre: 'reina', cronista: 'escriba+rollo', maestro: 'pablo+libro', Jesús: 'jesus', Moisés: 'profeta', Aarón: 'sacerdote', Job: 'pobre+nada', Elifaz: 'viejo', Bildad: 'patriarca', Zofar: 'hombre', Eliú: 'joven', Isaías: 'profeta+rollo', Jeremías: 'profeta', Ezequiel: 'profeta+rollo', Daniel: 'joven', Oseas: 'profeta', Joel: 'profeta', Amós: 'pastor', Abdías: 'profeta', Miqueas: 'profeta', Nahúm: 'profeta+rollo', Habacuc: 'profeta', Sofonías: 'profeta', Hageo: 'profeta', Zacarías: 'profeta', Malaquías: 'profeta+rollo', Pablo: 'pablo+pluma', Santiago: 'apostol+pluma', Pedro: 'apostol+libro', Juan: 'viejo+pluma', Judas: 'apostol+pluma', lector: 'escriba+libro' };
  const OYEN = { pueblo: ['siervo', 3], amigos: ['viejo', 2], hijo: ['joven', 1], hermanos: ['apostol', 2], discípulos: ['apostol', 3], peregrinos: ['pobre', 2], músicos: ['mujer+arpa', 2], iglesias: ['apostol', 2], Timoteo: ['joven+rollo', 1], Tito: ['hombre', 1], Moisés: ['profeta', 1], Aarón: ['sacerdote', 1], Job: ['pobre+nada', 1], niños: ['nino', 2] };

  // ---------- cosas: palabras = dibujo ----------
  const COSAS = `arca de noe=arca;arca del (?:pacto|testimonio)|arca de (?:jehova|dios)|propiciatorio=arcaPacto;cruz|crucific\\w+|madero=cruz;espinas=coronaEspinas;sepulcros?|sepult\\w+|resucit\\w+|resurreccion|muerte=tumba;serpientes?|aspid(?:es)?|vibora|culebras?|satanas|diablo=serpiente;dragon(?:es)?|leviatan=dragon
corazon(?:es)?|amor|caridad|misericordias?|compasion|amados?|amad|amo|ama|aman|amar\\w*|amais|amaos=corazon;esperanza|esperar|esperad|espero=ancla;ley|mandamientos?|estatutos?|preceptos?|testimonios?|decretos|pacto=tablas;palabras?|escrituras?|libros?|escrito|evangelio|doctrina|enseñanza|instruccion|consejos?|carta=libro;rollo=rollo;pecados?|iniquidad(?:es)?|maldad(?:es)?|transgresion(?:es)?|cadenas|prision(?:es)?|cautiv\\w+|servidumbre|lazos?|ataduras=cadenas;juicios?|justicia|juzg\\w+|pesos?|pesas|medidas?|siclos?=balanza;mundo|toda la tierra|los cielos y la tierra|confines=mundo
corona=corona;trono|reino|reinado|reinara=trono;espadas?|cuchillo|guerras?|batalla=espada;fe|escudos?|amparo|refugio=escudo;yelmo|salvacion|salud=casco;coraza=coraza;arcos?|saetas?|flechas?=arco;tempestad|torbellino|vientos?=torbellino;relampagos?|truenos?=rayo;nubes?=nube;sol=solP;luna=luna;estrellas?=estrella;arco en las nubes=arcoiris
altar(?:es)?|holocaustos?|sacrificios?|ofrendas?|libacion(?:es)?|presente=altar;fuego|llamas?|brasas|ascuas|horno|encend\\w+=fuego;candeleros?|candelero=candelabro;luz|lamparas?|lumbre|antorcha|candela=lamparita;incienso|perfumes?|aromatic\\w+=incienso;aceite|oleo|unguento|vasos?|vasijas?|cantaro|barro=vasija;vino|copas?|caliz|sangre|embriag\\w+|sidra=copa
pan(?:es)?|hambre|levadura|comida|viandas?=panes;harina|trigo|cebada|mies|espigas|siega|cosecha|gavillas|primicias|grano=trigo;simientes?|semillas?|sembr\\w+=semillas;uvas|racimos?|vendimia=uvas;viñas?|vid|sarmientos?|pampanos?=vid;higueras?|higos=higuera;olivos?|olivas?|aceitunas=olivo;frutos?|manzanos?|granadas?=arbolFruto;palmas?|palmeras?=palmera;arbol(?:es)?|cedros?|encinas?|ramas?|bosques?|hayas?|leña|madera=arbol;flor(?:es)?|lirios?|rosa|hierba|heno|yerba=flores;espinos?|cardos?|abrojos|zarzas?=cactus
fuentes?|manantial(?:es)?|estanques?|agua viva=fuente;pozos?|cisternas?|hoyo=pozo;roca|peña|peñas|fortaleza|piedras?|cimientos?|angulo=roca;caminos?|sendas?|veredas?|andar|anduvo|pasos=camino;puertas?|umbral(?:es)?|postes=puerta;muros?|murallas?=muro;torres?|castillos?|alcazar(?:es)?|baluarte=torre;casas?|morada|habitacion|techo=casa;tiendas?|tabernaculo|cortinas=tienda;velo=telon;ventanas?=ventana;ruinas?|asolamiento|desolacion|asolad\\w+|escombros=ruinas
oro|plata|tesoros?|riquezas?|bienes|despojos?|herencia|heredad|posesion(?:es)?=cofre;dinero|monedas?|denarios?|talentos?|paga|precio|salario|diezmos?|tributo|deudas?=monedas;joyas?|anillos?|zarcillos|perlas?|preciosas=anillo;vestidos?|vestiduras?|ropas?|mantos?|lino|purpura|tunicas?|efod=vestido;zapatos?|calzado|sandalias?|pies=sandalias;camas?|lechos?|dorm\\w+|reposo|descanso=cama;mesas?|banquetes?|cenas?|convites?=mesa;yugos?|cargas?|trabajos?=yugo;arados?|arar=arado;hoz=hoz;red(?:es)?=red;naves?|navios?|barcos?|barquilla=barca;carros?|gente de a caballo=caballo;martillo|clavos?|obra de manos=martillo;molino|muela=piedraMolino;llaves?=llave;trompetas?|bocinas?|cuernos?|voz de jubilo=trompeta;arpas?|salterios?|canticos?|cant\\w+|musica|alabanzas?|alabad|salmos?|adufes?=arpa;huesos=huesos;mano de jehova|mano de dios|diestra|brazo de jehova=mano
ovejas?|corderos?|ganados?|rebaños?|carneros?|majadas?|vellon=oveja*2;cabras?|cabrones?|cabritos?|macho cabrio|machos cabrios=cabra;bueyes?|buey|vacas?|becerros?|becerras?|toros?|novillos?=vaca;asnos?|asnas?|mulos?|pollino=burro;camellos?|dromedarios?=camello;caballos?=caballo;leon(?:es)?|leona|leoncillos?|cachorros=leon;osos?|osa=oso;lobos?=lobo;perros?=perro;zorras?|chacales=zorro;ciervos?|ciervas?|corzos?|gamos?=ciervo;puercos?=cerdo;elefantes?|marfil=elefante;aguilas?|alas=aguila;palomas?|tortolas?|espiritu|paz|ofrecere paz=paloma;cuervos?|buitres?=cuervo;aves?|pajaros?|gorrion(?:es)?|golondrina=paloma;peces|pez|pescados?=peces;langostas?|pulgon=langosta*2;hormigas?=hormiga;abejas?=abeja*2;miel|panal=miel;gallo|gallina=gallo;ranas?=rana;polilla|gusanos?=mariposa;bestias?|fieras?|animal(?:es)?=leon;vida=arbolFruto`.split(/[;\n]/).map(p => { const i = p.lastIndexOf('='); return { cosa: p.slice(i + 1), re: new RegExp('\\b(' + p.slice(0, i) + ')\\b') }; });
  const LUGARES = [['templo', /\b(templo|santuario|casa de (?:jehova|dios)|atrios?|propiciatorio|sinagogas?|lugar santo)\b/, 2], ['campamento', /\b(tabernaculo|campamento|reales|tiendas)\b/, 2], ['mar', /\b(mar|mares|naves?|navios?|barcos?|islas|olas|galilea)\b/, 2], ['rio', /\b(rios?|jordan|arroyos?|corrientes?|riberas?|eufrates|bautiz\w+)\b/, 2], ['monte', /\b(montes?|montañas?|collados?|sinai|sion|horeb|cumbres?|altos)\b/, 2], ['desierto', /\b(desiertos?|soledad|arena|sequedal(?:es)?|polvo)\b/, 2], ['carcel', /\b(carcel|calabozo|presos?)\b/, 2], ['palacio', /\b(palacios?|corte del rey|trono de)\b/, 2], ['cueva', /\b(cuevas?|cavernas?)\b/, 2], ['valle', /\b(valles? de|sombra de muerte|huesos secos)\b/, 2], ['huerto', /\b(huertos?|jardin|paraiso|granados)\b/, 2], ['trigal', /\b(mies|siega|trigo|segador(?:es)?|sembrad\w+|heredades|barbecho)\b/, 1], ['abismo', /\b(abismos?|profundidades|hondura)\b/, 2], ['ciudad', /\b(ciudad(?:es)?|jerusalem|jerusalen|babilonia|samaria|damasco|ninive|muros?|plazas?|calles?|roma|corinto|efeso)\b/, 1], ['camino', /\b(camino(?: de| a)|viaje|partieron|peregrin\w+)\b/, 1], ['campo', /\b(campos?|pastos|delicados pastos|ganados?|rebaños?|hierba)\b/, 1], ['cielo', /\b(cielos|angeles|lugares celestiales|gloria de dios|nubes del cielo)\b/, 1], ['pueblo', /\b(aldeas?|casas|vecinos|lugar(?:es)? de)\b/, 1], ['casa', /\b(en casa|su casa|cena|aposento)\b/, 1]];
  const AMB = [['noche', /\b(noche|noches|estrellas|sueño|vigilia|medianoche|anochecer)\b/], ['tinieblas', /\b(tinieblas|oscuridad|sombra de muerte|obscuridad|lobreguez)\b/], ['tarde', /\b(tarde|puesta del sol|vispera)\b/], ['luz', /\b(luz|gloria|resplandor|resplandec\w+|santo es|santidad|aleluya|salvador|gracia|bendito|resucit\w+|vida eterna)\b/], ['lluvia', /\b(lluvias?|diluvio|aguacero|rocio|llover)\b/], ['nieve', /\bnieve\b/], ['granizo', /\bgranizo\b/], ['fuegocielo', /\b(azufre|fuego del cielo)\b/], ['langostas', /\blangostas?\b/], ['petalos', /\b(primavera|flores|bodas|esposa mia)\b/]];
  const GRANDE = /^(arca|cruz|torre|palmera|arbol|arbolFruto|olivo|higuera|casa|puerta|muro|tienda|templo|estatua|horno|dragon|tumba|vid|caballo\w*|camello|elefante|trono|telon|torbellino|barca|cactus|ventana)$/, CIELO = /^(solP|luna|estrella|nube|rayo|arcoiris|mano)$/, FRENTE = /^(camino|semillas|huesos|sandalias|peces|rana|hormiga|serpiente|monedas|flores|lamparita|corona|copa|panes)$/;

  const tramoDe = (b, c) => TRAMOS.find(t => t.b === b && c >= t.x && c <= t.z) || { h: null, o: [], l: 'campo', a: '' };
  const sobrio = v => SOBRIO.some(s => s.b === v.libro && v.c * 1000 + v.v >= s.a && v.c * 1000 + v.v <= s.z);
  const NARRA = /(?:^|[\s,;:])(?:y|entonces|mas|pues)?\s*[a-záéíóúñü]*(?:ó|aron|ieron|eron|óse|óle|óles|aba|aban)(?=[\s,.;:])/i;

  // versos: [null, { t, c, v, libro }, ...] -> { R, escenas }
  function armar(versos) {
    const R = { Dios: { nombre: 'Dios', re: /\b(dios|jehova)\b/g } }, E = [], vivos = new Map(), N = versos.length - 1;
    const pon = (id, tipo, n, re) => { if (!R[id]) R[id] = { nombre: id, tipo, n, re: new RegExp(re.source.toLowerCase(), 'g') }; return id; };
    // sitios: personas adelante, cosas grandes atras, cosas chicas al frente
    const SP = [[-2.5, .75], [2.3, .75], [-1.2, .45], [1.1, .5], [3.5, .4], [-3.6, .3]], SC = [[0, .35], [1.3, .15], [-1.3, .1], [2.9, .1], [-3.0, 0]], SG = [[.9, -1.1], [-1.5, -1.2], [2.8, -1.1], [-3.2, -1.1]], SK = [[1.9, -1.7], [-1.7, -1.7], [3.2, -1.8]], SF = [[.2, 1.05], [1.6, 1.05], [-1.2, 1.05], [3.0, 1.0]];
    const ocupa = new Map(), libre = (S, k, d = 0) => { for (let i = d; i < S.length; i++) if (![...ocupa.values()].includes(k + i)) return i; return -1; };
    let lugar = null, desde = -9;
    for (let v = 1; v <= N; v++) {
      const V = versos[v], t0 = sinAcento(V.t), t = t0.toLowerCase(), tr = tramoDe(V.libro, V.c), serio = sobrio(V), hallados = [], usado = [];
      const toma = (i, l) => { if (usado.some(([a, z]) => i < z && i + l > a)) return false; usado.push([i, i + l]); return true; };
      // ----- gente -----
      if (!serio) {
        for (const q of NOMBRES) { const m = q.re.exec(t0); if (m && toma(m.index, m[0].length)) hallados.push({ ...q, i: m.index, w: m[0], fuerte: 1 }); }
        for (const m of t0.matchAll(/\b(?:hijos? de|engendro a|padre de|hermano de|llamado|nombre de|nombre era|fue)\s+([A-Z][a-z]{2,}(?:-[a-z]+)?)|\b([A-Z][a-z]{2,}(?:-[a-z]+)?)\s*,?\s+(?:hijo de|engendro|su hermano|hijo suyo)/g)) { const n = m[1] || m[2], i = m.index + m[0].indexOf(n); if (/^(Israel|Juda|Dios|Jehova|Aaron|Levi|Benjamin|Ruben|Efraim|Dan|Gad|Aser|Sion|Belial)$/.test(n) || hallados.length > 3 || !toma(i, n.length)) continue; hallados.push({ id: n, tipo: 'hombre', n: 1, re: new RegExp('\\b' + n + '\\b'), i, w: n }); }
        for (const q of ROLES) { const m = q.re.exec(t); if (m && toma(m.index, m[0].length)) hallados.push({ ...q, i: m.index, w: m[0] }); }
      }
      hallados.sort((a, b) => (b.fuerte || 0) - (a.fuerte || 0) || a.i - b.i);
      const gente = [], quiere = (id, tipo, n, re, w) => { if (gente.some(g => g.id === id)) return; pon(id, tipo, n, re); gente.push({ id, w }); };
      const hab = serio ? 'lector' : tr.h; if (hab && hab !== 'Dios') quiere(hab, HABLA[hab] || 'profeta', 1, new RegExp('\\b' + sinAcento(hab).toLowerCase() + '\\b'));
      const cupo = hab ? 3 : 4; for (const q of hallados) { if (gente.length >= cupo) break; const mismo = hab && sinAcento(hab) === sinAcento(q.id); if (!mismo && !(q.tipo === 'jesus' && hab === 'Jesús')) quiere(q.id, q.tipo, q.n, q.re, q.w); }
      const oyen = serio ? ['niños'] : tr.o; for (const o of oyen) if (gente.length < 2 + (hab === 'Dios' ? 1 : 0) && OYEN[o]) quiere(o, OYEN[o][0], OYEN[o][1], new RegExp('\\b' + sinAcento(o).toLowerCase() + '\\b'));
      // los que ya estaban se quedan un rato, para que la escena no se vacie
      for (const [id, u] of vivos) if (gente.length < (gente.length ? 3 : 4) && v - u <= 3 && R[id].tipo && !gente.some(g => g.id === id) && !serio) gente.push({ id, queda: 1 });
      if (!gente.length) { quiere('narrador', 'viejo+libro', 1, /\bnarrador\b/); quiere('niños', 'nino', 2, /\bniños\b/); }
      for (const g of gente) if (!g.queda) vivos.set(g.id, v);
      // ----- cosas -----
      const C = []; if (!serio) for (const q of COSAS) { const m = q.re.exec(t); if (m && toma(m.index, m[0].length) && !C.some(c => c.id === q.cosa)) C.push({ id: q.cosa, i: m.index, w: m[0] }); }
      C.sort((a, b) => a.i - b.i); const pocas = C.length > 4 ? C.filter((_, i) => i % Math.ceil(C.length / 4) === 0).slice(0, 4) : C;
      if (!pocas.length && hab && !serio) { const pr = { pablo: 'libro' }; if (/^(Pablo|Santiago|Pedro|Juan|Judas)$/.test(hab) && tr.l !== 'cielo') pocas.push({ id: 'rollo', i: 0 }); void pr; }
      // ----- lugar: cambia solo si el texto lo dice, y no a cada rato -----
      let L = lugar || tr.l; const pista = LUGARES.filter(q => q[1].test(t)).sort((a, b) => b[2] - a[2])[0]; if (!lugar || v - desde >= 3) { const quiereL = serio ? 'casa' : pista ? pista[0] : v - desde >= 7 ? tr.l : L; if (quiereL !== lugar) { L = quiereL; desde = v; } } lugar = L;
      const amb = AMB.filter(q => q[1].test(t)).slice(0, 2).map(q => { const w = q[1].exec(t)[0]; return [q[0], w]; }); if (tr.a && !amb.length) amb.push([tr.a]); if (serio) amb.length = 0;
      // ----- acomodo -----
      const ids = new Set([...gente.map(g => g.id), ...pocas.map(c => c.id)]); for (const id of [...ocupa.keys()]) if (!ids.has(id)) ocupa.delete(id);
      const G = []; for (const g of gente) { if (!ocupa.has(g.id)) { const i = libre(SP, 'p', g.id === hab ? 0 : hab && !ocupa.has(hab) ? 1 : 0); if (i < 0) continue; ocupa.set(g.id, 'p' + i); } const [x, z] = SP[+ocupa.get(g.id).slice(1)]; G.push({ id: g.id, x, z, y: 0, mira: x < 0 ? 1 : -1, cuando: g.w ? escapar(g.w.toLowerCase()) : undefined }); }
      const Q = []; for (const c of pocas) { const b = c.id.split('*')[0], [S, k] = CIELO.test(b) ? [SK, 'k'] : GRANDE.test(b) ? [SG, 'g'] : FRENTE.test(b) ? [SF, 'f'] : [SC, 'c']; if (!ocupa.has(c.id)) { const i = libre(S, k); if (i < 0) continue; ocupa.set(c.id, k + i); } const [x, z] = S[+ocupa.get(c.id).slice(1)]; Q.push({ id: c.id, x, z, y: 0, mira: 1, cuando: c.w ? escapar(c.w) : undefined }); }
      const cuenta = NARRA.test(V.t) && /^(MAT|MAR|LUK|JOH|DEU|JOB|ISA|JER|EZE|HAG|ZEC|JON|DAN|REV)$/.test(V.libro);
      E.push({ ref: v, lugar: L, gente: G, cosas: Q, amb, momentos: [], habla: hab && !cuenta ? hab : null });
    }
    return { R, escenas: E };
  }
  const escapar = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // que tramos de la Biblia no cubre ninguna historia escrita a mano. caps: [{ g, n, libro, nombre, c }], hist: [{ g0, n }]
  function huecos(caps, hist, max = 14) {
    const H = hist.filter(h => h.g0 >= 0).map(h => [h.g0, h.g0 + h.n - 1]).sort((a, b) => a[0] - b[0]), o = [];
    for (const k of caps) { let g = k.g; const fin = k.g + k.n - 1; for (const [a, z] of [...H.filter(h => h[1] >= g && h[0] <= fin), [fin + 1, fin + 1]]) { if (a > g) { const n = a - g, p = Math.ceil(n / max); for (let i = 0; i < p; i++) { const x = g + Math.floor(n * i / p), y = g + Math.floor(n * (i + 1) / p); o.push({ id: 'auto' + x, auto: true, g0: x, n: y - x, titulo: `${k.nombre} ${k.c}`, libro: k.libro, c: k.c }); } } g = Math.max(g, z + 1); if (g > fin) break; } }
    return o;
  }
  const D = raiz.Director = { armar, huecos, tramoDe, sobrio };
  if (typeof module !== 'undefined') module.exports = D;
  void T;
})(typeof window !== 'undefined' ? window : globalThis);
