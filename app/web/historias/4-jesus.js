// Historias de la vida de Jesus. Como se escriben: ver teatro.js
grupo('Nace Jesús');
historia('zacarias', 'Zacarías y el ángel', 'LUK 1:5-25', '¿Has dejado de orar por algo que creías imposible?', 'Zacarías=sacerdote; Elisabet=anciana; pueblo/multitud=siervo*3; ángel=angel', `
1:5 pueblo | Zacarías@-1,.7, Elisabet@.8,.7 |
1:8 templo | Zacarías@-1.2,.8, ángel@1.3,.5 | altar@.2,-.1~incienso | luz~ángel
1:21 templo | pueblo@1.4,.8, Zacarías@-1.2,.7 |
1:24 pueblo | Elisabet@-.9,.7, Zacarías@.8,.7 | | luz`);
historia('anunciacion', 'El ángel visita a María', 'LUK 1:26-38', '¿Le dirías "hágase" a Dios sin saber todo?', 'María/virgen=maria; ángel/Gabriel=angel', `
1:26 casa | María@-1.1,.8, ángel@1.2,.6 | | luz
> 1:38 María arrodilla 3~sierva`);
historia('visitacion', 'María visita a Elisabet', 'LUK 1:39-56', '¿Con quién compartes lo que Dios hace en ti?', 'María=maria; Elisabet=anciana', `
1:39 pueblo | María@-1.4,.7, Elisabet@1,.7 |
1:46 pueblo | María@-.8,.8, Elisabet@1.1,.7 | | luz`);
historia('naceJuan', 'Nace Juan', 'LUK 1:57-80', '¿Qué dirías primero si recuperaras la voz?', 'Elisabet/madre=anciana+bebe; vecinos/parientes=siervo*3; Zacarías/padre=sacerdote; niño=nino', `
1:57 casa | Elisabet@-.8,.7, vecinos@1.8,.6, Zacarías@.5,.7 | rollo%60@.4,1.2~tablilla
1:67 casa | Zacarías@-.8,.7, Elisabet@.9,.7 | | luz
1:80 desierto | niño@-.8,.8 | | luz`);
historia('navidad', 'El nacimiento de Jesús', 'LUK 2:1-20', '¿Le has hecho lugar a Jesús?', 'José=hombre; María=maria; pastores=pastor*3; ángel=angel; ejércitos=angel*3', `
2:1 camino | José@-1.4,.7, María@.4,.5^.45 | burro@.5,.4
2:6 establo | María@-.9,.7, José@.9,.7 | pesebre@0,1~pesebre, vaca@2.6,-.1, oveja@-2.4,.6 | noche, luz~parió
2:8 campo | pastores@-1.2,.8, ángel@1.3,-.1^.9 | oveja*4@.9,1.2 | noche, luz~ángel
2:13 campo | pastores@-1.6,.8, ángel@1.3,-.1^.9, ejércitos@1.6,-1^1.6~ejércitos | oveja*4@.9,1.2 | noche, luz
2:15 campo | pastores@-1,.8 | oveja*4@1.2,1.1 | noche
2:16 establo | María@-.8,.6, José@.8,.6, pastores@-2.8,.9 | pesebre@0,1, oveja*2@2.2,1.1 | noche, luz`);
historia('simeon', 'Simeón y Ana ven a Jesús', 'LUK 2:21-40', '¿Qué promesa sigues esperando con fe?', 'José=hombre; María/madre=maria+bebe; Simeón=viejo; Ana/Anna=anciana', `
2:21 templo | María@-1,.7, José@-2.2,.6 | paloma*2@.8,.3~palominos
2:25 templo | Simeón@1,.7, María@-.8,.7, José@-2,.6 | | luz~brazos
2:36 templo | Ana@1,.7, María@-.8,.7, José@-2,.6 | | luz`);
historia('suenojose', 'El sueño de José', 'MAT 1:18-25', '¿Obedecerías aunque otros no entendieran?', 'José=hombre; María=maria; ángel=angel', `
1:18 casa | María@1,.7, José@-1,.7 | | tarde
1:20 casa | José@-1.4,.9, ángel@1,-.1^.5 | cama@-1.6,1 | noche, luz~ángel
1:24 pueblo | José@-.8,.7, María@.8,.7 | | luz`);
historia('magos', 'Los sabios del oriente', 'MAT 2:1-12', '¿Qué le regalarías hoy a Jesús?', 'magos=rey*3; Herodes/rey=rey; príncipes/escribas=fariseo*2; María=maria; niño=nino', `
2:1 desierto | magos@-.8,.7 | camello*2@-3,.2, estrella@2.2,-2~estrella | noche
2:3 palacio | Herodes@-1.4,.6, príncipes@.8,.6, magos@2.4,.8 | trono@-2.6,-.4 | tarde
2:9 pueblo | magos@-1.6,.8 | estrella@1.4,-1.9, casa@1.6,-1.2 | noche
2:11 pueblo | magos@-1.2,.8, María@1.2,.7, niño@.6,1 | estrella@1.4,-1.9, cofre@-.1,1.2~tesoros | noche, luz
> 2:11 magos arrodilla 4~postrándose
2:12 desierto | magos@1.4,.7 | camello*2@3.2,.2 | noche`);
historia('egipto', 'La huida a Egipto', 'MAT 2:13-23', '¿Cómo te ha cuidado Dios en el camino?', 'ángel=angel; José=hombre; madre/María=maria+bebe; Herodes=rey', `
2:13 casa | José@-1.2,.8, ángel@1.1,.2^.4, madre@-2.6,.6 | | noche, luz~ángel
2:14 desierto | José@-1.4,.7, madre@.4,.5^.45 | burro@.5,.4, palmera@2.8,-.7 | noche
2:16 palacio | Herodes@-1.2,.6 | trono@-2.6,-.4 | tinieblas
2:19 desierto | José@-1.2,.8, ángel@1.3,.1^.4, madre@-2.6,.6 | palmera@2.8,-.7 | noche, luz~ángel
2:21 pueblo | José@-1,.7, madre@.6,.7 | | luz`);
historia('doce', 'Jesús a los doce años', 'LUK 2:41-52', '¿Qué preguntas le harías a un maestro de la Biblia?', 'padres/José/ellos=hombre; María/madre=maria; Jesús/niño=nino; doctores=fariseo*3', `
2:41 ciudad | padres@-1.4,.6, María@-.4,.7, Jesús@.8,.9 |
2:44 camino | padres@-.8,.7, María@.6,.7 | burro@2.2,.4 | tarde
2:46 templo | Jesús@-.4,.9, doctores@1.6,.6, padres@-3,.6, María@-2,.7~madre | rollo%60@.4,1.2
2:51 pueblo | Jesús@.2,.9, padres@-1.2,.6, María@1.2,.7 | | luz`);
grupo('Jesús comienza');
historia('bautismo', 'Juan bautiza a Jesús', 'MAT 3:1-17', '¿Sabes que eres un hijo amado?', 'Juan=profeta; pueblo/Judea=siervo*3; Fariseos/Saduceos=fariseo*2; Jesús=jesus', `
3:1 desierto | Juan@-1.1,.7 |
3:5 rio | Juan@-1.1,.6, pueblo@1.4,.7, Fariseos@3,.6 |
3:13 rio | Juan@-.8,.6, Jesús@.8,.6 | paloma@.7,.2~paloma | luz~abiertos
> 3:16 Jesús arrodilla 1.6~bautizado`);
historia('tentacion', 'La tentación en el desierto', 'MAT 4:1-11', '¿Qué versículo te ayuda cuando eres tentado?', 'Jesús=jesus; ángeles=angel*2', `
4:1 desierto | Jesús@-1.1,.8 | altar%60@.9,.8~piedras | tarde
4:5 templo | Jesús@-.4,.1^1.2 | templo%80@1.6,-1.2 | tarde
4:8 monte | Jesús@-.6,.2^.8 | muro%60@2.4,-1.6~reinos, corona@.8,1.1~gloria | tarde
4:10 desierto | Jesús@-1,.8, ángeles@1.4,.6 | | luz~ángeles`);
historia('pescadores', 'Pescadores de hombres', 'MAT 4:18-22', '¿Qué redes soltarías por seguir a Jesús?', 'Jesús=jesus; Simón/Pedro/Andrés/ellos=pastor*2; Jacobo/Santiago/Juan=joven*2; Zebedeo=viejo', `
4:18 mar | Jesús@-1.6,1, Simón@.8,1 | red@1.4,1.2~red, barca%70@2.8,-.3
4:21 mar | Jesús@-1.8,1, Simón@-3.2,.8, Jacobo@.9,1, Zebedeo@2.4,.05^.5 | barca%90@2.3,.1~barco, red@.2,1.3~redes`);
historia('pesca', 'La pesca milagrosa', 'LUK 5:1-11', '¿En qué te pide Jesús intentarlo otra vez?', 'Jesús=jesus; gente/gentes=siervo*3; Simón/Pedro=hombre; compañeros=siervo*2', `
5:1 mar | Jesús@-.8,.05^.55, gente@-2.8,1.1, Simón@.4,.05^.55 | barca%110@-.1,.15
5:4 mar | Jesús@-.6,.05^.55, Simón@.5,.05^.55, compañeros@2.6,.05^.5 | barca%110@-.1,.15, red%120@1,1~red, barca%90#2@2.6,-.1~otro
5:8 mar | Simón@.6,1, Jesús@-.8,1, compañeros@2.2,1 | peces@.1,1.3, red@1.6,1.3, barca%80@3,-.3
> 5:8 Simón arrodilla 3~derribó`);
historia('cana', 'Las bodas de Caná', 'JOH 2:1-12', '¿Qué parte de tu vida necesita que Jesús la transforme?', 'madre=maria; Jesús=jesus; discípulos=hombre*2; esposo/maestresala=hombre; sirvientes/ellos=siervo*2', `
2:1 casa | madre@.3,.7, Jesús@-1.2,.7, discípulos@-2.6,.5 | mesa@1.8,1.1
2:5 casa | madre@-2.2,.6, sirvientes@1,.7, Jesús@-.8,.7 | jarras@.1,1.1~tinajuelas, jarras#2@2.6,1.1 | luz~agua
2:9 casa | esposo@.8,.7, Jesús@-1.4,.6, sirvientes@2.6,.6 | copa@0,1.2~vino, mesa@1.6,1.2 | luz
2:12 mar | Jesús@-1.2,1, madre@.1,1, discípulos@1.6,1 |`);
historia('mercaderes', 'Jesús limpia el templo', 'JOH 2:13-25', '¿Qué sacaría Jesús de tu corazón?', 'Jesús=jesus; vendían/cambiadores=siervo*3; Judíos=fariseo*2; discípulos=hombre*2', `
2:13 templo | Jesús@-1.4,.7, vendían@1.4,.7 | mesa%80@.8,1.1~mesas, vaca@2.9,.3~bueyes, paloma*2@2,-.3~palomas, monedas@.3,1.2~dineros
> 2:15 mesa%80 cae~trastornó; vendían va @3.4,.4>~echólos
2:18 templo | Jesús@-1.1,.7, Judíos@1.2,.7, discípulos@-2.8,.6 |`);
historia('nicodemo', 'Nicodemo de noche', 'JOH 3:1-21', '¿Qué significa para ti nacer de nuevo?', 'Nicodemo=fariseo; Jesús=jesus', `
3:1 casa | Nicodemo@1.1,.7, Jesús@-1.1,.7 | lamparas%40@0,1.2 | noche
3:14 desierto | Jesús@-1.4,.7, Nicodemo@2.4,.7 | serpienteBronce@.4,-.4~serpiente | noche, luz~amó`);
historia('samaritana', 'La mujer del pozo', 'JOH 4:1-42', '¿De qué tiene sed tu corazón?', 'Jesús=jesus; mujer=mujer+cantaro; discípulos=hombre*3; Samaritanos/hombres=siervo*3', `
4:1 desierto | Jesús@-1.1,.7 | pozo@.2,-.1~fuente
4:7 desierto | Jesús@-1.1,.7, mujer@1.2,.7 | pozo@.1,-.2
4:27 desierto | discípulos@-2.6,.6, Jesús@-.9,.7, mujer@1.2,.7 | pozo@.1,-.2, trigo*2@2.8,-.2~regiones
> 4:28 mujer va @3.6,.5>~fue
4:39 pueblo | Samaritanos@1.6,.7, Jesús@-1.2,.7, mujer@.2,.8 | | luz`);
historia('noble', 'Tu hijo vive', 'JOH 4:43-54', '¿Creerías en la palabra de Jesús sin ver?', 'Jesús=jesus; Galileos=siervo*2; hombre/señor_del_rey/padre/él=hombre; siervos=siervo*2; hijo=nino', `
4:43 pueblo | Jesús@-1.2,.7, Galileos@1.3,.7 |
4:46 pueblo | hombre@1,.7, Jesús@-1,.7 |
4:51 camino | hombre@-1,.7, siervos@1.2,.7, hijo@2.6,.9~hijo | | luz~vive`);
historia('nazaret', 'Rechazado en Nazaret', 'LUK 4:16-30', '¿Te cuesta creerle a alguien que conoces?', 'Jesús/él=jesus; todos/ellos=siervo*4', `
4:16 templo | Jesús@-1.1,.7, todos@1.6,.7 | rollo@-.2,1.1~libro
4:28 monte | todos@.9,.7, Jesús@-.9,.7 | | tarde
> 4:30 Jesús va @3.4,.9>~pasando`);
grupo('Milagros de Jesús');
historia('leproso', 'Jesús toca a un leproso', 'MAR 1:40-45', '¿A quién nadie quiere acercarse?', 'leproso/él=pobre; Jesús=jesus', `
1:40 camino | leproso@1,.8, Jesús@-1,.7 | | luz~limpio
> 1:40 leproso arrodilla~rodilla
> 1:42 leproso levanta~limpio
1:45 pueblo | leproso@1,.7, Jesús@-2,.6 |`);
historia('paralitico', 'Cuatro amigos y un techo', 'MAR 2:1-12', '¿A quién cargarías hasta Jesús?', 'Jesús=jesus; muchos=siervo*3; cuatro=hombre*4; paralítico=pobre; escribas=fariseo*2', `
2:1 casa | Jesús@-1.2,.7, muchos@1.4,.7 |
2:3 nada | cuatro@.3,-1^2, Jesús@-1.4,.6, paralítico@.7,.7~paralítico | techo%130@0,-1.4, cama%80@.6,.8~lecho
> 2:4 paralítico cae .3
2:6 casa | escribas@2.4,.6, Jesús@-1.2,.7, paralítico@.4,.8 | cama%80@.4,.9
> 2:12 paralítico levanta~levantó; +luz~levantó`);
historia('mateo', 'Jesús llama a Mateo', 'MAT 9:9-13', '¿Con quién comería Jesús hoy?', 'Jesús=jesus; Mateo=hombre; publicanos/pecadores=siervo*2; Fariseos=fariseo*2; discípulos=hombre*2', `
9:9 pueblo | Jesús@-1.2,.7, Mateo@1.1,.6 | mesa%80@1.3,1~banco, monedas@.6,1.2
9:10 casa | Jesús@-1.2,.6, Mateo@.1,.5, publicanos@1.4,.6, Fariseos@3.2,.7, discípulos@-2.8,.6 | mesa@.1,1.1`);
historia('betesda', 'El estanque de Betesda', 'JOH 5:1-15', '¿Quieres ser sano?', 'Jesús=jesus; hombre/enfermo/él=pobre; multitud=pobre*3; Judíos=fariseo*2', `
5:1 ciudad | Jesús@-1.8,.7, multitud@1.8,.6 | cama@.2,.9
5:5 ciudad | hombre@.5,.9, Jesús@-1.1,.7, multitud@2.6,.5 | cama@.5,1
> 5:5 hombre cae .02
> 5:9 hombre levanta~sano; +luz~sano
5:10 templo | Judíos@1.2,.7, hombre@-.8,.7, Jesús@-2.2,.6 |`);
historia('manoseca', 'La mano seca', 'MAR 3:1-6', '¿Haces el bien aunque te critiquen?', 'Jesús/él=jesus; hombre=pobre; Fariseos/ellos=fariseo*3', `
3:1 templo | Jesús@-1.1,.7, hombre@.6,.8, Fariseos@2.3,.6 | | luz~restituida`);
historia('centurion', 'La fe del centurión', 'MAT 8:5-13', '¿Confías en que una palabra de Jesús basta?', 'Jesús=jesus; centurión=soldado; mozo/criado=joven', `
8:5 pueblo | Jesús@-1.1,.7, centurión@1.1,.7 | puerta%80@3,-.9
8:13 casa | mozo@.3,.9, centurión@2,.7 | cama@.3,1 | luz~sano`);
historia('nain', 'El hijo de la viuda de Naín', 'LUK 7:11-17', '¿Qué lágrimas ve Jesús en ti?', 'Jesús/Señor=jesus; discípulos=hombre*2; difunto/muerto/mozo/mancebo=joven; madre/viuda=mujer; compañía/todos=siervo*3', `
7:11 ciudad | Jesús@-1.4,.7, discípulos@-2.8,.6, difunto@.7,.9, madre@1.7,.7, compañía@3,.6 | puerta@2.6,-1~puerta, cama@.7,1
> 7:12 difunto cae .3
> 7:15 difunto levanta~incorporó; +luz~incorporó`);
historia('perfume', 'La mujer del perfume', 'LUK 7:36-50', '¿Cuánto te ha perdonado Jesús?', 'Fariseo/Simón=fariseo; Jesús=jesus; mujer=mujer', `
7:36 casa | Jesús@-.9,.7, Fariseo@1.8,.6, mujer@-2.1,.9 | mesa@.6,1.1~mesa, copa@-1.5,1.3~ungüento
> 7:38 mujer arrodilla~pies
> 7:48 mujer levanta .1; +luz~.1`);
historia('tormenta', 'Jesús calma la tormenta', 'MAR 4:35-41', '¿Qué tormenta le entregas hoy?', 'Jesús/él=jesus; discípulos/ellos=hombre*3', `
4:35 mar | Jesús@-.7,.05^.65, discípulos@.7,.05^.65 | barca%130@.1,.15 | tarde
> 4:37 +lluvia~tempestad; +tinieblas~tempestad; !rayo~viento
> 4:38 Jesús arrodilla 2.5~durmiendo
> 4:39 -lluvia~cesó; -tinieblas~bonanza; +luz~bonanza`);
historia('gadareno', 'El hombre de los sepulcros', 'MAR 5:1-20', '¿A quién le contarías lo que Jesús hizo contigo?', 'hombre/endemoniado/él=pobre; Jesús=jesus; porqueros/ellos=siervo*2', `
5:1 mar | Jesús@-1.4,1, hombre@1.4,1 | tumba%60@3,-.6~sepulcros, barca%70@-3,-.1
> 5:6 hombre arrodilla~adoró
5:11 mar | hombre@.6,1, Jesús@-1.2,1 | cerdo*4@2.4,1~puercos
> 5:13 cerdo*4 va @2.6,-1.3~despeñadero; cerdo*4 sale~ahogaron
5:14 mar | porqueros@2.4,1, hombre@.4,1, Jesús@-1.2,1 | barca%70@-3,-.1 | luz`);
historia('jairo', 'La hija de Jairo', 'MAR 5:21-43', '¿Sigues creyendo cuando te dicen "ya es tarde"?', 'Jesús=jesus; Jairo/príncipe/padre=hombre; mujer=mujer; compañía/multitud/discípulos=siervo*3; muchacha/hija=nino', `
5:21 mar | Jesús@-1.1,1, compañía@-3,.9, Jairo@1.1,1 |
> 5:22 Jairo arrodilla 3~postró
5:24 pueblo | Jesús@.4,.7, Jairo@1.8,.6, compañía@-2.8,.6, mujer@-.7,.8 | | luz~sana
> 5:27 mujer arrodilla 3~tocó
5:35 pueblo | Jairo@1.1,.7, Jesús@-.9,.7, compañía@3,.6 | casa@2,-1.2
5:40 casa | Jesús@-1,.7, muchacha@.5,.9, Jairo@2.4,.6 | cama@.5,1
> 5:40 muchacha cae .02
> 5:42 muchacha levanta~levantó; +luz~levantó`);
historia('cincomil', 'Cinco panes y dos peces', 'JOH 6:1-15', '¿Qué poquito podrías poner en sus manos?', 'Jesús=jesus; discípulos/Felipe/Andrés=hombre*3; multitud/hombres/varones=siervo*5; muchacho=nino+cesta', `
6:1 campo | Jesús@-1.1,.7, discípulos@-2.9,.6, multitud@2.2,.8 |
6:5 campo | Jesús@-1.2,.7, discípulos@.2,.6, multitud@2.8,.8, muchacho@-.3,1~muchacho | peces@.7,1.2~pececillos
6:10 campo | Jesús@-1.2,.7, multitud@1.8,.8, discípulos@-2.8,.6 | panes@-.3,1.1~panes, cesta*3@.6,1.3~cestas, peces@-.9,1.3 | luz~gracias
> 6:10 multitud arrodilla~recostáronse
6:14 monte | Jesús@-1.2,.6, multitud@1.8,.9 | | tarde`);
historia('aguas', 'Jesús camina sobre el agua', 'MAT 14:22-33', '¿Dónde tienes puestos los ojos?', 'Jesús=jesus; discípulos/ellos=hombre*3; Pedro=hombre', `
14:22 monte | Jesús@-1,.7 | | noche
> 14:23 Jesús arrodilla~orar
14:24 mar | discípulos@1.7,.05^.6, Jesús@-2,.6^.25~Jesús, Pedro@.7,.05^.6 | barca%125@1.4,.15 | noche, lluvia
> 14:29 Pedro va @-.6,.7^.25~andaba
> 14:30 Pedro va @-.6,.7^-.45~hundir
> 14:31 Jesús va @-1.4,.7>~mano; Pedro va @-.6,.7^.25~trabó
> 14:32 -lluvia~sosegó; +luz~sosegó
> 14:33 discípulos arrodilla 3~adoraron`);
historia('cananea', 'La fe de la cananea', 'MAT 15:21-28', '¿Insistes en oración aunque parezca silencio?', 'Jesús=jesus; mujer/Cananea/ella=mujer; discípulos=hombre*2', `
15:21 camino | Jesús@-.9,.7, mujer@1.2,.8, discípulos@-2.6,.6 | | luz~sana
> 15:25 mujer arrodilla~adoró`);
historia('muchachomudo', 'Creo; ayuda mi incredulidad', 'MAR 9:14-29', '¿Le dirías a Jesús con honestidad cuánto te cuesta creer?', 'discípulos/escribas/gente=siervo*3; Jesús=jesus; padre/uno=hombre; muchacho/hijo=nino', `
9:14 pueblo | discípulos@1.8,.6, Jesús@-1.4,.7, padre@.3,.7 |
9:20 pueblo | muchacho@.5,1, Jesús@-1,.7, padre@1.5,.7, discípulos@3,.6 | | luz~enderezóle
> 9:20 muchacho cae~cayendo
> 9:27 muchacho levanta~enderezóle`);
historia('monedapez', 'La moneda en el pez', 'MAT 17:24-27', '¿Te sorprende cómo provee Dios?', 'Pedro/Simón=hombre; Jesús=jesus; cobraban=siervo*2', `
17:24 pueblo | Pedro@-.9,.7, cobraban@1.2,.7 | monedas@.1,1.1~dracmas
17:25 mar | Jesús@-1.2,1, Pedro@.8,1 | peces@.1,1.3~pez, monedas@1.6,1.3~estatero`);
historia('ciego', 'El ciego de nacimiento', 'JOH 9:1-41', '¿Qué te ha abierto los ojos?', 'Jesús=jesus; discípulos=hombre*2; ciego/él=pobre; vecinos=siervo*2; Fariseos/Judíos=fariseo*2; padres=viejo*2', `
9:1 ciudad | Jesús@-1,.7, ciego@.9,.8, discípulos@-2.6,.6 | | luz~viendo
> 9:7 ciego va @2.6,.9~Siloé
9:8 pueblo | vecinos@1.6,.7, ciego@-.6,.8 |
9:13 templo | Fariseos@1.4,.7, ciego@-.8,.8, padres@-2.6,.6~padres |
9:35 ciudad | Jesús@-1,.7, ciego@.8,.8, Fariseos@2.4,.6 | | luz
> 9:38 ciego arrodilla~adoróle`);
historia('encorvada', 'La mujer que no podía enderezarse', 'LUK 13:10-17', '¿Qué peso te tiene doblado?', 'Jesús/Señor=jesus; mujer=anciana; príncipe/adversarios=fariseo*2; pueblo=siervo*3', `
13:10 templo | Jesús@-1.2,.7, mujer@.5,.8, príncipe@1.9,.6, pueblo@3.3,.7 | | luz~enderezó
> 13:11 mujer arrodilla .3
> 13:13 mujer levanta~enderezó
> 13:17 pueblo salta .25~gozaba`);
historia('diezleprosos', 'Diez leprosos, uno agradecido', 'LUK 17:11-19', '¿De qué no le has dado gracias a Dios?', 'Jesús=jesus; leprosos/ellos=pobre*5; uno/Samaritano=pobre', `
17:11 pueblo | Jesús@-1.4,.7, leprosos@1.4,.7 |
17:14 camino | Jesús@-1.4,.7, leprosos@1.6,.6, uno@.4,.8 | | luz~limpios
> 17:14 leprosos va @3.2,.3~yendo
> 17:16 uno arrodilla~derribóse
> 17:19 uno levanta~Levántate`);
historia('bartimeo', 'El ciego Bartimeo', 'MAR 10:46-52', '¿Qué le pedirías si te dijera "qué quieres que te haga"?', 'Bartimeo/ciego/él=pobre; Jesús=jesus; discípulos/muchos/compañía=siervo*3', `
10:46 camino | Jesús@-1.8,.7, discípulos@-3.2,.5, Bartimeo@1.1,.9 | muro%60@2.6,-1.9 | luz~vista
> 10:46 Bartimeo arrodilla~sentado
> 10:50 Bartimeo levanta~levantó; Bartimeo va @-.1,.9<~vino`);
historia('lazaro', 'Lázaro, sal fuera', 'JOH 11:1-44', '¿Qué cosa muerta puede revivir Jesús?', 'Lázaro/hermano/enfermo/muerto=pobre; María=mujer; Marta/Martha/hermanas=mujer; Jesús=jesus; discípulos/Tomás=hombre*2; Judíos=siervo*2', `
11:1 casa | Lázaro@.4,.9, Marta@-1,.7, María@1.8,.7 | cama@.4,1 | tarde
> 11:1 Lázaro cae .05
11:5 rio | Jesús@-1.1,.8, discípulos@1.2,.7 |
11:17 pueblo | Jesús@-1.2,.7, Marta@1,.7, Judíos@2.8,.5 |
11:28 pueblo | Marta@2.2,.6, María@.8,.8, Jesús@-1.2,.7, Judíos@3.4,.5 |
> 11:32 María arrodilla 3~derribóse
> 11:35 Jesús arrodilla 3~lloró
11:38 desierto | Jesús@-1.4,.8, Marta@-2.5,.6, María@-3.3,.8, Lázaro@1.4,.2~salió | tumba@1.4,-1.1~sepulcro, piedra@1.3,-.7~piedra | tarde
> 11:41 piedra va @3,-.5~quitaron
> 11:43 +luz~fuera`);
grupo('Lo que enseñó Jesús');
historia('bienaventuranzas', 'El sermón del monte', 'MAT 5:1-16', '¿Cómo puedes ser luz esta semana?', 'Jesús/él=jesus; discípulos=hombre*2; gentes/ellos=siervo*4', `
5:1 monte | Jesús@-.9,.3^.5, discípulos@.8,.6, gentes@2.4,.9 |
5:13 monte | Jesús@-.9,.3^.5, discípulos@.8,.6, gentes@2.4,.9 | lamparas%60@.2,1.2~lámpara, muro%50@3,-1.9~ciudad | luz~luz`);
historia('padrenuestro', 'El Padre nuestro', 'MAT 6:5-15', '¿Qué frase del Padre nuestro necesitas hoy?', 'Jesús/yo=jesus; discípulos/vosotros=hombre*3', `
6:5 monte | Jesús@-1.1,.7, discípulos@1.3,.7 |
6:9 monte | Jesús@-1.1,.7, discípulos@1.3,.7 | panes%70@.1,1.2~pan | luz
> 6:9 discípulos arrodilla~Padre`);
historia('roca', 'La casa sobre la roca', 'MAT 7:24-29', '¿Sobre qué estás construyendo?', 'prudente=hombre; insensato=joven; Jesús=jesus; gentes=siervo*3', `
7:24 monte | prudente@-2.6,.8 | casa@-1.2,-.4 | lluvia~lluvia, tinieblas~ríos
7:26 mar | insensato@2.8,1 | casa@1,-.3 | lluvia~lluvia, tinieblas~ríos
> 7:27 casa cae .4~cayó; casa baja -1.1~cayó; !derrumbe~cayó
7:28 monte | Jesús@-1.1,.7, gentes@1.3,.7 | | luz`);
historia('sembrador', 'El sembrador', 'MAT 13:1-23', '¿Qué clase de tierra eres hoy?', 'Jesús=jesus; gentes/discípulos=siervo*3; sembraba=pastor', `
13:1 mar | Jesús@-.8,.05^.55, gentes@1.8,1.1 | barca%110@-.8,.15~barco
13:3 campo | sembraba@-1.4,.8 | semillas@.1,1.2~simiente, paloma*2@1,.3~aves, trigo*3@2.6,.4~fruto
> 13:4 semillas entra @.1,1.2~cayó
13:10 mar | Jesús@-1.1,1, gentes@1.1,1 |
13:18 campo | Jesús@-1.4,.8, gentes@.6,.7 | semillas@-.3,1.3, trigo*3@2.6,.3~fruto`);
historia('cizana', 'El trigo y la cizaña', 'MAT 13:24-30', '¿Tienes paciencia con los demás?', 'hombre/señor=hombre; enemigo=pobre; siervos=siervo*2', `
13:24 trigal | hombre@-1.2,.7, enemigo@1.4,.8 | semillas@0,1.2~simiente, trigo*2@2.8,.6~hierba | noche~durmiendo
> 13:26 -noche~hierba
13:27 trigal | siervos@1.2,.7, hombre@-1.1,.7 | trigo*2@2.8,.6`);
historia('tesoro', 'El tesoro escondido y la perla', 'MAT 13:44-46', '¿Qué dejarías por lo que más vale?', 'hombre/tratante=hombre', `
13:44 campo | hombre@-1,.8 | cofre@.8,.9~tesoro | luz~gozo
13:45 ciudad | hombre@-1,.7 | cofre%70@.6,1~perlas | luz~hallando`);
historia('dosdeudores', 'El siervo que no perdonó', 'MAT 18:21-35', '¿Perdonas como te perdonaron?', 'Pedro=hombre; Jesús=jesus; rey/señor=rey; siervo/él=siervo; consiervo/consiervos=pobre; verdugos=soldado', `
18:21 camino | Pedro@1,.7, Jesús@-1,.7 |
18:23 palacio | rey@-1.4,.6, siervo@1,.8 | trono@-2.6,-.4, monedas@0,1.2~talentos
> 18:26 siervo arrodilla 3~postrado
18:28 pueblo | siervo@-.8,.7, consiervo@.9,.8 | monedas@0,1.2~denarios
> 18:29 consiervo arrodilla 3~postrándose
18:31 palacio | rey@-1.4,.6, consiervo@2.6,.6, siervo@.8,.8, verdugos@3.4,.6 | trono@-2.6,-.4 | tarde`);
historia('samaritano', 'El buen samaritano', 'LUK 10:25-37', '¿Quién es tu prójimo hoy?', 'doctor/él=fariseo; Jesús=jesus; hombre/herido=pobre; ladrones=soldado*2; sacerdote=sacerdote; Levita=fariseo; Samaritano=hombre; huésped=viejo', `
10:25 pueblo | doctor@1,.7, Jesús@-1,.7 |
10:30 desierto | hombre@.2,.9, ladrones@1.6,.7 | altar%50@3,.4 | tarde
> 10:30 hombre cae~hiriéndole; ladrones va @3.8,.3>~fueron
10:31 desierto | hombre@.2,1, sacerdote@-2.6,.2, Levita@-3.4,.4, Samaritano@-1.2,.8 | burro@-2.6,.6~cabalgadura
> 10:31 sacerdote va @3.4,-.2~pasó
> 10:32 Levita va @2.6,-.3~pasó
> 10:34 Samaritano arrodilla 2~llegándose; hombre levanta~mesón
10:35 pueblo | Samaritano@-.9,.7, huésped@1,.6, hombre@2.4,.9 | cama%80@2.4,1, monedas@0,1.2~denarios
10:36 pueblo | Jesús@-1,.7, doctor@1,.7 | | luz`);
historia('marta', 'Marta y María', 'LUK 10:38-42', '¿Estás ocupado para Jesús o con Jesús?', 'Marta/Martha=mujer; María/hermana=mujer; Jesús/él=jesus', `
10:38 casa | Jesús@-1,.7, Marta@2,.7, María@.2,.9 | mesa%80@2.6,1.1~servicios, panes%70@1.5,1.3
> 10:39 María arrodilla~sentándose`);
historia('buenpastor', 'El buen pastor', 'JOH 10:1-18', '¿Reconoces su voz entre tantas voces?', 'pastor/yo=jesus; ladrón/asalariado=pobre', `
10:1 campo | pastor@-1,.7, ladrón@2.8,.8 | puerta%60@2.2,-.8~puerta, oveja*4@.8,1.1~ovejas
10:11 campo | pastor@-1,.7, ladrón@2.4,.7~asalariado | oveja*4@.8,1.1, leon@3.2,.7~lobo | luz
> 10:12 ladrón sale~huye`);
historia('rico', 'El rico y sus graneros', 'LUK 12:13-21', '¿Qué guardas que no podrás llevarte?', 'uno/hombre/rico=hombre; Jesús/él=jesus', `
12:13 pueblo | uno@1,.7, Jesús@-1,.7 |
12:16 trigal | uno@-1,.7 | trigo*3@1.4,.4~frutos, casa@2.4,-1.2~alfolíes, cofre@.2,1.1~bienes
12:20 trigal | uno@-1,.7 | trigo*3@1.4,.4, casa@2.4,-1.2, cofre@.2,1.1 | noche`);
historia('grancena', 'La gran cena', 'LUK 14:15-24', '¿Qué excusas pones cuando Dios te invita?', 'hombre/señor/padre_de_la_familia=hombre; siervo=siervo; convidados/primero/otro=siervo*3; pobres/mancos=pobre*4', `
14:15 casa | hombre@-1.4,.6, siervo@.7,.7 | mesa@0,1.1~cena
14:18 pueblo | siervo@-1.1,.7, convidados@1.2,.7 | vaca@3,.3~bueyes
14:21 casa | siervo@-2.6,.6, hombre@-1.4,.6, pobres@1.8,.6 | mesa@.1,1.2 | luz~llene`);
historia('oveja', 'La oveja perdida', 'LUK 15:1-7', '¿Sabías que Jesús te buscaría solo a ti?', 'Jesús/él=jesus; publicanos/pecadores=siervo*2; Fariseos/ellos=fariseo*2; hombre=pastor', `
15:1 pueblo | Jesús@-1,.7, publicanos@.9,.7, Fariseos@2.6,.6 |
15:4 desierto | hombre@-1.4,.8 | oveja*5@-3,1~ovejas, oveja#2@1.8,.8~perdió
> 15:5 hombre va @1.1,.7~hallada
15:6 campo | hombre@-.8,.7 | oveja#2@.3,1, oveja*5@2.4,1.1 | luz`);
historia('moneda', 'La moneda perdida', 'LUK 15:8-10', '¿Cuánto vales para Dios?', 'mujer=mujer; amigas/vecinas=mujer*2; ángeles=angel*2', `
15:8 casa | mujer@-1,.8, amigas@1.4,.7 | lamparas%40@-.2,1.2~candil, monedas@.6,1.3~hallarla | tarde
15:10 cielo | ángeles@1.2,.4^.6, mujer@-1,.8 | | luz`);
historia('prodigo', 'El hijo pródigo', 'LUK 15:11-32', '¿Necesitas volver a casa, o recibir a alguien que volvió?', 'padre=patriarca; menor/hijo=joven; mayor/hermano=hombre; ciudadanos=hombre; siervos/criado=siervo*2', `
15:11 campo | padre@-1.2,.6, menor@.6,.8, mayor@-2.6,.5 | casa@-2.8,-1.2, monedas@-.3,1.2~hacienda
> 15:13 menor va @3.6,.8>~partió
15:14 campo | menor@-.6,.8, ciudadanos@1.4,.6 | cerdo*3@.9,1.1~puercos | tarde
> 15:17 menor habla
15:20 campo | padre@-1.6,.7, menor@2.4,.8 | casa@-2.8,-1.2 | luz
> 15:20 padre va @.5,.7>~corrió; menor va @1.2,.8<~besóle
> 15:21 menor arrodilla 3~pecado
15:22 casa | padre@-1.2,.6, siervos@1.8,.6, menor@-.1,.8 | mesa@.8,1.2~comamos | luz
> 15:24 siervos salta .25~regocijarse
15:25 campo | mayor@1,.7, siervos@2.6,.6, padre@-1,.7 | casa@-2.8,-1.2, arpa@-2,1~sinfonía | tarde
> 15:29 mayor habla
> 15:31 padre habla`);
historia('mendigo', 'El rico y Lázaro', 'LUK 16:19-31', '¿A quién has dejado en la puerta?', 'rico/hombre=rey; Lázaro/mendigo=pobre; Abraham=patriarca; ángeles=angel*2', `
16:19 palacio | rico@-1.2,.6, Lázaro@1.6,1 | mesa@-.6,1.1~banquete, puerta%80@2.4,-.9~puerta
16:22 cielo | Lázaro@1.8,.6^.4, Abraham@2.8,.4^.4~Abraham, ángeles@.8,.2^.9, rico@-2.4,.9 | fuego@-1.8,.4~llama | luz`);
historia('juez', 'La viuda y el juez', 'LUK 18:1-8', '¿Por qué oración no te vas a rendir?', 'juez=rey; viuda=mujer; Jesús/Señor=jesus; discípulos/ellos/escogidos=hombre*2', `
18:1 ciudad | Jesús@-1,.7, discípulos@1.2,.7 |
18:2 palacio | juez@-1.2,.6, viuda@.9,.8 | trono@-2.5,-.4
18:6 ciudad | Jesús@-1,.7, discípulos@1.2,.7 | | luz`);
historia('publicano', 'El fariseo y el publicano', 'LUK 18:9-14', '¿Oras para que te vean o para que Dios te cambie?', 'Fariseo=fariseo; publicano=hombre', `
18:9 templo | Fariseo@-1.2,.5, publicano@1.6,1 | | luz~justificado
> 18:13 publicano arrodilla~hería`);
historia('ninos', 'Dejen que los niños vengan', 'MAR 10:13-16', '¿Qué puedes aprender de la fe de un niño?', 'Jesús=jesus; niños=nino*4; discípulos=hombre*2', `
10:13 pueblo | niños@1.2,1, Jesús@-.9,.7, discípulos@2.8,.6 | | luz~bendecía
> 10:16 niños va @-.1,1.1<~brazos`);
historia('jovenrico', 'El joven rico', 'MAR 10:17-31', '¿Qué es lo que más te costaría soltar?', 'uno/él=joven; Jesús=jesus; discípulos/Pedro=hombre*2', `
10:17 camino | uno@.9,.8, Jesús@-1,.7 | cofre@2.2,.9~posesiones
> 10:17 uno arrodilla 2~rodilla
> 10:22 uno va @3.6,.6>~fue
10:23 camino | Jesús@-1,.7, discípulos@1.1,.7 | camello@2.8,.2~camello`);
historia('zaqueo', 'Zaqueo en el árbol', 'LUK 19:1-10', '¿Hasta dónde subirías para ver a Jesús?', 'Zaqueo/Zachéo=hombre; Jesús=jesus; multitud/todos=siervo*3', `
19:1 ciudad | Jesús@-1.8,.7, Zaqueo@1.1,.8, multitud@-3.2,.5 | arbol%130@1.8,-.3~árbol
> 19:4 Zaqueo va @1.7,-.1^1.1~subióse
> 19:6 Zaqueo va @.3,.8^0<~descendió
19:7 casa | multitud@2.8,.6, Zaqueo@.7,.7, Jesús@-.9,.7 | mesa@-.2,1.2, monedas@1.5,1.2~bienes | luz~salvación`);
historia('obreros', 'Los obreros de la viña', 'MAT 20:1-16', '¿Te cuesta celebrar que otros reciban lo mismo?', 'hombre/señor/padre_de_familia=hombre; obreros/otros=siervo*3; mayordomo=viejo', `
20:1 huerto | hombre@-1.2,.7, obreros@1.2,.8 | arbolFruto%70@2.8,-.2~viña
20:8 huerto | hombre@-1.4,.6, mayordomo@-.3,.6, obreros@1.5,.8 | monedas@.4,1.2~jornal | tarde`);
historia('virgenes', 'Las diez vírgenes', 'MAT 25:1-13', '¿Estás listo si Jesús viniera hoy?', 'prudentes/vírgenes=mujer*5; fatuas=mujer*4; esposo=hombre', `
25:1 pueblo | prudentes@-1.4,.7, fatuas@1.8,.7 | lamparas@-.2,1.2~lámparas | noche
> 25:5 prudentes arrodilla~durmieron; fatuas arrodilla~durmieron
> 25:7 prudentes levanta~levantaron; fatuas levanta~levantaron
25:10 pueblo | esposo@-.3,.6, prudentes@-1.8,.7, fatuas@2.6,.8 | puerta@.9,-.6~puerta | noche, luz~esposo`);
historia('talentos', 'Los talentos', 'MAT 25:14-30', '¿Qué haces con lo que Dios te dio?', 'señor/hombre=hombre; siervos/siervo/otro=siervo*3', `
25:14 casa | señor@-1.2,.6, siervos@1.2,.7 | monedas@0,1.2~talentos
25:16 pueblo | siervos@-.8,.7 | monedas@.8,1.1~ganó, monedas#2@2.2,1~tierra
25:19 casa | señor@-1.2,.6, siervos@1.2,.7 | monedas*2@.1,1.2~talentos`);
historia('ovejascabras', 'Las ovejas y los cabritos', 'MAT 25:31-46', '¿A quién has visto con hambre o solo?', 'Hijo_del_hombre/Rey=jesus; ángeles=angel*2; justos/gentes=siervo*3', `
25:31 cielo | Hijo_del_hombre@-.6,.4, ángeles@-2.4,.1^.6, justos@1.8,.9 | trono@-.7,-.5~trono, oveja*4@1.4,1.2~ovejas | luz
25:34 pueblo | Hijo_del_hombre@-1.2,.6, justos@1.4,.8 | panes@.1,1.2~comer, copa@.8,1.2~beber | luz
25:41 cielo | Hijo_del_hombre@-.8,.4, justos@1.8,.9 | trono@-.9,-.5 | tarde`);
grupo('Momentos con Jesús');
historia('confesion', '¿Quién dicen que soy yo?', 'MAT 16:13-20', '¿Quién es Jesús para ti?', 'Jesús=jesus; discípulos/ellos=hombre*3; Pedro/Simón=hombre', `
16:13 monte | Jesús@-1.2,.7, discípulos@1.8,.6, Pedro@.4,.8 | | luz~Cristo`);
historia('transfiguracion', 'La transfiguración', 'MAT 17:1-13', '¿Cuándo has visto la gloria de Jesús?', 'Jesús=jesus; Pedro/Jacobo/Juan/discípulos=hombre*3; Moisés=profeta; Elías=profeta', `
17:1 monte | Jesús@0,.2^.5, Pedro@-1.8,1, Moisés@-1.2,-.1^.6, Elías@1.2,-.1^.6 | nube%130@.4,-2.2~nube | luz~transfiguró
> 17:6 Pedro arrodilla 4~cayeron
17:9 monte | Jesús@-1,.7, Pedro@1.2,.7 |`);
historia('adultera', 'El que esté sin pecado', 'JOH 8:1-11', '¿Sueltas las piedras que traes para otros?', 'Jesús=jesus; pueblo=siervo*2; escribas/Fariseos/ellos=fariseo*3; mujer=mujer', `
8:1 templo | Jesús@-1.2,.7, pueblo@-3,.6, mujer@.5,.9, escribas@2,.6 | altar%50@3,1~piedra
> 8:6 Jesús arrodilla 3~inclinado
> 8:8 Jesús arrodilla 3~inclinar
> 8:9 escribas sale~salíanse
> 8:11 +luz~condeno`);
historia('viudaofrenda', 'Las dos moneditas de la viuda', 'MAR 12:41-44', '¿Das de lo que te sobra?', 'Jesús/él=jesus; ricos/pueblo=hombre*2; viuda=mujer; discípulos=hombre*2', `
12:41 templo | Jesús@-1.8,.7, ricos@1.2,.6, viuda@.2,.9, discípulos@-3.2,.6 | cofre@.7,.9~arca, monedas@1.7,1.2~mucho | luz~viuda`);
historia('betania', 'María unge a Jesús', 'JOH 12:1-8', '¿Qué le darías a Jesús sin medir el costo?', 'Jesús=jesus; Lázaro=hombre; Marta/Martha=mujer; María=mujer; Judas=hombre', `
12:1 casa | Jesús@-.8,.7, Lázaro@.6,.5, Marta@2,.6, María@-1.8,1, Judas@3,.7 | mesa@.7,1.1~cena, copa@-1.3,1.3~ungüento | luz~olor
> 12:3 María arrodilla~ungió`);
grupo('La última semana');
historia('entrada', 'La entrada a Jerusalén', 'MAT 21:1-11', '¿Cómo recibirías a Jesús si llegara hoy?', 'Jesús=jesus; discípulos=hombre*2; gentes/compañía=siervo*5', `
21:1 camino | Jesús@-1.1,.7, discípulos@1,.7 | burro@2.8,.5~asna
21:7 ciudad | Jesús@-.4,.4^.5, discípulos@-2.2,.6, gentes@1.8,.9 | burro@-.3,.3~asna, palmera%60@3.6,.1~ramos | luz~Hosanna
> 21:9 gentes salta .3~Hosanna`);
historia('templojesus', 'Casa de oración', 'MAT 21:12-17', '¿Es tu corazón una casa de oración?', 'Jesús=jesus; vendían/cambiadores=siervo*3; ciegos/cojos=pobre*2; sacerdotes/escribas=fariseo*2; muchachos=nino*3', `
21:12 templo | Jesús@-1.2,.7, vendían@1.6,.7 | mesa%80@.7,1.1~mesas, paloma*2@2.4,-.2~palomas
> 21:12 mesa%80 cae~trastornó; vendían va @3.4,.4>~echó
21:14 templo | Jesús@-.9,.7, ciegos@.8,.8, sacerdotes@2.8,.6, muchachos@-2.6,1~muchachos | | luz~sanó`);
historia('lavapies', 'Jesús lava los pies', 'JOH 13:1-17', '¿A quién podrías servir en lo pequeño?', 'Jesús/Señor/Maestro=jesus; discípulos=hombre*4; Pedro/Simón=hombre', `
13:1 casa | Jesús@-1.2,.7, discípulos@2,.6, Pedro@.4,.8 | mesa@2.2,1.2~cena, jarras%60@-.3,1.2~agua | noche
> 13:5 Jesús arrodilla~lavar
> 13:12 Jesús levanta~tomado; +luz~tomado`);
historia('cena', 'La última cena', 'MAT 26:17-30', '¿Qué recuerdas cuando tomas el pan y la copa?', 'Jesús=jesus; discípulos=hombre*4; Judas=hombre', `
26:17 pueblo | discípulos@1.2,.7, Jesús@-1.2,.7 |
26:20 casa | Jesús@-.5,.4, discípulos@1.8,.4, Judas@-2.4,.6 | mesa%130@.1,1.1~mesa, panes%60@-.9,1.3~pan, copa@.6,1.4~vaso | noche, luz~cuerpo
26:30 monte | Jesús@-1,.7, discípulos@1.4,.7 | | noche`);
historia('getsemani', 'Getsemaní', 'MAT 26:36-56', '¿Le dices a Dios "no como yo quiero, sino como tú"?', 'Jesús=jesus; Pedro/discípulos/Zebedeo=hombre*3; Judas=hombre; gente=soldado*3', `
26:36 huerto | Jesús@-1.2,.7, Pedro@1.6,.7 | | noche
> 26:39 Jesús arrodilla 5~postró
> 26:40 Pedro arrodilla 4~durmiendo
> 26:42 Jesús arrodilla 4~oró
26:47 huerto | Judas@.6,.7, Jesús@-1,.7, gente@2.4,.7, Pedro@-2.8,.6 | | noche
> 26:56 Pedro sale~huyeron`);
historia('negacion', 'Pedro niega a Jesús', 'LUK 22:54-62', '¿Has tenido vergüenza de decir que lo sigues?', 'Pedro=hombre; Jesús/Señor=jesus; criada=mujer; otro=siervo; ellos=soldado*2', `
22:54 ciudad | Jesús@-2.8,.5, ellos@-1.8,.6, Pedro@-.6,.8, criada@1.2,.7, otro@2.4,.8 | fuego%80@.3,1~fuego, gallo@3.2,.5~gallo | noche
> 22:62 Pedro va @3.8,.9>~saliendo`);
historia('pilato', 'Jesús ante Pilato', 'MAT 27:11-31', '¿Te lavas las manos ante lo injusto?', 'Jesús=jesus; Pilato/presidente=rey; pueblo/ellos=siervo*4; Barrabás=pobre; mujer=reina; soldados=soldado*3', `
27:11 palacio | Pilato@-1.4,.6, Jesús@.4,.8, pueblo@2.4,.7 | trono@-2.6,-.4
27:19 palacio | Pilato@-1.4,.6, mujer@-2.8,.7, Jesús@.2,.8, pueblo@2.4,.7, Barrabás@1.2,1~Barrabás | jarras%60@-.7,1.2~agua | tarde
27:27 palacio | soldados@1.4,.6, Jesús@-.8,.8 | corona@-.1,1.3~corona | tinieblas`);
historia('cruz', 'La cruz', 'LUK 23:26-49', '¿Qué cambia en ti saber que lo hizo por amor?', 'Simón/Cireneo=hombre; pueblo/mujeres=mujer*3; centurión/soldados=soldado*2; Jesús=jesus', `
23:26 desierto | Simón@.7,.7, Jesús@-.6,.8, pueblo@-2.6,.7, centurión@2.2,.6 | | tarde
23:33 monte | pueblo@-2.4,.9, centurión@2.4,.8 | cruz@0,-.6, cruces@0,-1.1 | tarde
23:44 monte | pueblo@-2.4,.9, centurión@2,.8 | cruz@0,-.6, cruces@0,-1.1 | tinieblas
> 23:45 !derrumbe~rompió
> 23:46 +luz~espíritu
> 23:47 centurión arrodilla~Dios`);
historia('sepultura', 'El sepulcro sellado', 'MAT 27:57-66', '¿Cómo esperas cuando todo parece terminado?', 'José=hombre; Pilato=rey; María=mujer*2; Fariseos/príncipes=fariseo*2; guardia=soldado*2', `
27:57 palacio | José@1,.7, Pilato@-1.2,.6 | trono@-2.5,-.4 | tarde
27:59 huerto | José@-1,.7, María@-2.8,.9 | tumba@1.4,-1.1~sepulcro, piedra@2.9,-.6~piedra | tarde
> 27:60 piedra va @1.4,-.7~revuelta
27:62 palacio | Fariseos@1.1,.7, Pilato@-1.2,.6 | trono@-2.5,-.4
27:66 huerto | guardia@-.4,.7 | tumba@1.4,-1.1, piedra@1.4,-.7 | noche`);
grupo('¡Resucitó!');
historia('resurreccion', 'La tumba vacía', 'MAT 28:1-10', '¿A quién le vas a contar que vive?', 'mujeres/María=mujer*2; ángel=angel; guardas=soldado*2; Jesús=jesus', `
28:1 huerto | mujeres@-1.8,.8, guardas@2.8,.9, ángel@.6,-.2^.4 | tumba@1.4,-1.1, piedra@1.4,-.7~piedra | tarde, luz~ángel
> 28:2 !derrumbe~terremoto; piedra va @3.2,-.4~revuelto
> 28:4 guardas cae~muertos
28:8 huerto | mujeres@.8,.8, Jesús@-1,.7 | tumba@2.4,-1.3, solP@-1.6,-2.5 | luz
> 28:9 mujeres arrodilla 4~adoraron`);
historia('magdalena', 'María Magdalena y Jesús', 'JOH 20:1-18', '¿Has oído a Jesús decir tu nombre?', 'María=mujer; Pedro=hombre; otro_discípulo=joven; ángeles=angel*2; Jesús=jesus', `
20:1 huerto | María@-1.4,.8, Pedro@-2.8,.7, otro_discípulo@-3.6,.6 | tumba@1.4,-1.1, piedra@3,-.4 | tarde
> 20:4 otro_discípulo va @.4,.4~primero
> 20:6 Pedro va @1.2,.2~entró
20:11 huerto | María@-1,.8, ángeles@1.4,-.1~ángeles | tumba@1.4,-1.1, piedra@3,-.4 | luz~ángeles
20:14 huerto | María@.7,.8, Jesús@-1,.7 | tumba@2.6,-1.2 | luz~María
> 20:16 María arrodilla 3~Rabboni`);
historia('emaus', 'El camino a Emaús', 'LUK 24:13-35', '¿Has notado a Jesús caminando contigo?', 'dos/ellos/Cleofas/Cleophas=hombre*2; Jesús/él=jesus', `
24:13 camino | dos@1,.7, Jesús@-1,.7 | | tarde
24:28 casa | Jesús@-.6,.6, dos@1.2,.6 | mesa@.2,1.1~mesa, panes%60@-.3,1.3~pan | tarde, luz~abiertos
> 24:31 Jesús sale~desapareció
24:33 ciudad | dos@-.8,.7 | | noche, luz`);
historia('tomas', 'Tomás y las heridas', 'JOH 20:19-29', '¿Qué duda le quieres contar a Jesús?', 'Jesús=jesus; discípulos=hombre*3; Tomás=hombre', `
20:19 casa | discípulos@1.4,.7, Jesús@-1,.7 | | noche, luz~Jesús
20:24 casa | Tomás@-.7,.8, discípulos@1.4,.7 | | tarde
20:26 casa | Tomás@.5,.8, Jesús@-1.1,.7, discípulos@2.2,.6 | | luz
> 20:28 Tomás arrodilla~Señor`);
historia('playa', 'Desayuno en la playa', 'JOH 21:1-19', 'Si Jesús te preguntara "¿me amas?", ¿qué dirías?', 'Pedro/Simón=hombre; discípulos/ellos=hombre*3; Jesús/Señor=jesus', `
21:1 mar | Pedro@.4,.05^.55, discípulos@1.6,.05^.55, Jesús@-2,1.1 | barca%130@1.1,.15 | noche
> 21:4 -noche~mañana; +luz~mañana
21:6 mar | Jesús@-2.2,1.1, Pedro@.6,.05^.55, discípulos@1.7,.05^.55 | barca%130@1.2,.15, red%120@.2,1.2~red, fuego%50@-1.4,1.2
> 21:7 Pedro va @-1,1^0~echó
21:9 mar | Jesús@-1.2,1, discípulos@2,1, Pedro@.7,1 | fuego%50@-.2,1.2~ascuas, peces@.4,1.4~pez, panes%60@-.7,1.4~pan | luz
21:15 mar | Jesús@-1,1, Pedro@.8,1 | oveja*3@2.2,1.3~ovejas | luz`);
historia('comision', 'Vayan por todo el mundo', 'MAT 28:16-20', '¿A dónde te está enviando Jesús?', 'discípulos/ellos=hombre*5; Jesús=jesus', `
28:16 monte | discípulos@1.4,.8, Jesús@-1.2,.5 | | luz
> 28:17 discípulos arrodilla 3~adoraron`);
