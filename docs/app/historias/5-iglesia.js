// Historias de Hechos y Apocalipsis. Como se escriben: ver teatro.js
grupo('La iglesia nace');
historia('ascension', 'Jesús sube al cielo', 'ACT 1:1-11', '¿Cómo vivirías si supieras que Jesús vuelve pronto?', 'Jesús=jesus; apóstoles/ellos/discípulos=hombre*5; varones=angel*2', `
1:1 monte | Jesús@-1.2,.6, apóstoles@1.4,.8 | | luz
1:9 monte | apóstoles@1.3,.9, Jesús@-.8,.2, varones@-2.6,.5~varones | nube%130@-.8,-1.2~nube | luz
> 1:9 Jesús sube 2.6~alzado
> 1:10 Jesús sale .1`);
historia('pentecostes', 'Pentecostés', 'ACT 2:1-41', '¿Qué harías con más valor del Espíritu Santo?', 'todos/ellos/apóstoles=hombre*5; Pedro=hombre; multitud/varones/Judíos=siervo*4', `
2:1 casa | todos@0,.6 | fuego%35*5@0,.55^1.9~fuego | luz~lleno
> 2:2 !hoja~estruendo; !derrumbe~viento
2:5 ciudad | multitud@1.6,.8, todos@-1.8,.6 |
2:14 ciudad | Pedro@-1,.7, multitud@1.5,.8, todos@-3,.5 | | luz
2:37 rio | multitud@1.4,.7, Pedro@-1,.7 | paloma@0,-.4~Espíritu | luz
> 2:41 multitud arrodilla 2~bautizados`);
historia('cojo', 'El cojo que saltó', 'ACT 3:1-10', '¿Qué tienes tú para dar, aunque no sea dinero?', 'Pedro=hombre; Juan=joven; hombre/cojo=pobre; pueblo=siervo*3', `
3:1 templo | Pedro@-1.2,.7, Juan@-2.2,.6, hombre@.8,.9, pueblo@2.8,.6 | puerta%80@3,-1~puerta | luz~levántate
> 3:2 hombre arrodilla~cojo
> 3:7 hombre levanta~levantó
> 3:8 hombre salta .5~saltando`);
historia('ananias', 'Ananías y Safira', 'ACT 5:1-11', '¿Eres sincero con Dios?', 'Ananías=hombre; Safira/Sáfira/mujer=mujer; Pedro=hombre; mancebos=joven*2', `
5:1 casa | Pedro@-1.2,.7, Ananías@.9,.7, Safira@2.6,.6 | monedas@0,1.1~precio
> 5:5 Ananías cae~cayó
5:7 casa | Pedro@-1.2,.7, Safira@.9,.7, mancebos@2.8,.6 | monedas@0,1.1
> 5:10 Safira cae~cayó`);
historia('apostoles', 'El ángel abre la cárcel', 'ACT 5:17-32', '¿A quién obedeces cuando hay que elegir?', 'príncipe/Saduceos=fariseo*2; apóstoles/Pedro=hombre*3; ángel=angel; ministros/magistrado=soldado*2', `
5:17 carcel | príncipe@2.6,.5, apóstoles@-.8,.8, ángel@1,.4 | | noche, luz~ángel
5:21 templo | apóstoles@-1.2,.7, príncipe@2.8,.6, ministros@1.2,.8 |
5:27 palacio | apóstoles@.8,.8, príncipe@-1.4,.6, ministros@2.6,.6 | trono@-2.6,-.4 | luz~obedecer`);
historia('esteban', 'Esteban, el primer mártir', 'ACT 7:51-8:3', '¿Podrías perdonar a quien te hace daño?', 'él/Esteban=joven; ellos/varones/testigos=fariseo*3; Saulo=hombre', `
7:51 ciudad | él@-1,.8, ellos@1.4,.7 |
7:55 ciudad | él@-.8,.9, ellos@1.8,.7 | nube%120@-1.8,-2~cielos | luz~gloria
7:57 desierto | él@-1,.8, ellos@1.2,.7, Saulo@2.8,.5 | altar%50@.2,1~apedreaban | luz
> 7:60 él arrodilla~rodillas
8:1 pueblo | Saulo@1,.7 | | tarde`);
historia('etiope', 'Felipe y el etíope', 'ACT 8:26-40', '¿Podrías explicarle la Biblia a alguien?', 'Felipe=hombre; ángel=angel; Etíope/eunuco=etiope', `
8:26 camino | Felipe@-1.2,.7, ángel@1.2,.2^.4 | | luz
8:27 desierto | Etíope@1.2,.3^.4, Felipe@-1.4,.8 | caballo@2.4,.2~carro, palmera@-3.4,-.6
8:36 rio | Etíope@.8,.7, Felipe@-.8,.7 | caballo@3,.1 | luz~bautizóle
> 8:38 Etíope arrodilla 2~bautizóle
> 8:39 Felipe sale~arrebató`);
historia('saulo', 'Saulo se encuentra con Jesús', 'ACT 9:1-25', '¿Qué cambió en ti cuando conociste a Jesús?', 'Saulo=hombre; hombres/varones=soldado*2; Ananías=viejo; discípulos=hombre*2; Judíos=fariseo*2', `
9:1 desierto | Saulo@-.8,.7, hombres@-2.8,.6 | caballo@1.6,.3 | luz~resplandor
> 9:4 Saulo cae~cayendo; !derrumbe~cayendo
> 9:8 Saulo levanta~levantó
9:10 casa | Ananías@-1,.7 | | noche, luz~visión
9:17 casa | Ananías@-1,.7, Saulo@.9,.8 | | luz~escamas
> 9:17 Saulo arrodilla
9:19 templo | Saulo@-1,.7, discípulos@-2.8,.6, Judíos@1.4,.7 |
9:23 ciudad | Judíos@2.4,.7, Saulo@-.4,.2^1, discípulos@-1.6,.8 | muro%90@-.6,-1~muro, cesta@-.4,.25^.9~espuerta | noche
> 9:25 Saulo baja~bajaron; cesta baja~bajaron`);
historia('dorcas', 'Dorcas vuelve a vivir', 'ACT 9:32-43', '¿Qué dirían de ti por lo que haces por otros?', 'Pedro=hombre; Eneas=pobre; Tabita/Tabitha/Dorcas=mujer; viudas/discípulos=mujer*3', `
9:32 casa | Eneas@.6,.9, Pedro@-1,.7 | cama@.6,1 | luz~sana
> 9:33 Eneas cae .05
> 9:34 Eneas levanta~levántate
9:36 casa | Tabita@.5,.9, viudas@2.4,.6, Pedro@-1.2,.7 | cama@.5,1, cesta%80@-2.6,1.1~limosnas | luz~abrió
> 9:37 Tabita cae~murió
> 9:40 Pedro arrodilla 2~rodillas; Tabita levanta~abrió`);
historia('cornelio', 'Pedro y Cornelio', 'ACT 10:1-48', '¿A quién has dejado fuera sin darte cuenta?', 'Cornelio=soldado; ángel=angel; Pedro=hombre; varones/criados=siervo*3; todos/Gentiles=siervo*3', `
10:1 casa | Cornelio@-1,.7, ángel@1.2,.3^.3 | | luz
10:9 ciudad | Pedro@-1,.8 | cesta%150@1.2,.2^1~lienzo, vaca%50@1,.3^1.4~animales, paloma@1.8,.1~aves | luz~cielo
> 10:9 Pedro arrodilla 3~orar
10:17 pueblo | Pedro@-1.1,.7, varones@1.2,.7 | puerta%80@2.9,-.9~puerta
10:24 casa | Cornelio@.8,.7, Pedro@-1.1,.7, todos@2.6,.6 |
> 10:25 Cornelio arrodilla 3~derribándose
10:44 casa | Pedro@-1.1,.7, Cornelio@.8,.7, todos@2.6,.6 | paloma@.6,-.2~Espíritu | luz`);
historia('pedrolibre', 'Pedro escapa de la cárcel', 'ACT 12:1-19', '¿Oras creyendo que Dios sí va a responder?', 'Herodes=rey; Pedro=hombre; soldados/guardas=soldado*2; ángel=angel; Rode/Rhode/muchacha=mujer; muchos/ellos=siervo*3', `
12:1 palacio | Herodes@-1.2,.6 | trono@-2.5,-.4 | tarde
12:4 carcel | Pedro@-.4,.8, soldados@2.2,.6, ángel@.8,.3 | | noche, luz~ángel
> 12:6 Pedro cae~durmiendo; soldados arrodilla~soldados
> 12:7 Pedro levanta~despertó
12:10 ciudad | ángel@.6,.6, Pedro@-.7,.7 | puerta@2.4,-.9~puerta | noche
> 12:10 ángel sale~apartó
12:12 pueblo | Pedro@1.2,.8, Rode@-.4,.7, muchos@-2.6,.6 | puerta%90@.4,-.6~puerta | noche, luz~abrieron
12:18 carcel | soldados@1,.7, Herodes@-1.4,.6 | |`);
grupo('Los viajes de Pablo');
historia('listra', 'Los confundieron con dioses', 'ACT 14:8-20', '¿Le das a Dios el crédito de lo bueno?', 'hombre/él/cojo=pobre; Pablo=hombre; Bernabé=hombre; gentes=siervo*4; sacerdote=sacerdote; Judíos=fariseo*2', `
14:8 ciudad | Pablo@-1,.7, Bernabé@-2.2,.6, hombre@.8,.8, gentes@2.6,.7 | | luz~saltó
> 14:8 hombre arrodilla~sentado
> 14:10 hombre levanta~saltó; hombre salta .4~saltó
14:13 ciudad | sacerdote@1.2,.6, gentes@2.8,.7, Pablo@-1,.7, Bernabé@-2.2,.6 | vaca@.2,.3~toros
14:19 desierto | Judíos@1.6,.7, Pablo@-.8,.8 | | tarde
> 14:19 Pablo cae~apedreado
> 14:20 Pablo levanta~levantó`);
historia('lidia', 'Lidia abre su corazón', 'ACT 16:11-15', '¿Tu casa está abierta para Dios?', 'mujeres=mujer*2; Lidia/mujer=mujer; Pablo=hombre', `
16:11 rio | mujeres@2.2,.7, Pablo@-1.1,.7, Lidia@.7,.8 | cofre%80@1.4,1.2~púrpura | luz~abrió`);
historia('filipos', 'Cantar en la cárcel', 'ACT 16:16-40', '¿Puedes cantar cuando todo sale mal?', 'muchacha=mujer; Pablo=hombre; Silas=joven; amos=hombre*2; magistrados=hombre*2; carcelero=soldado; presos=pobre*2', `
16:16 ciudad | Pablo@-1,.7, Silas@-2.2,.6, muchacha@.9,.8, amos@2.6,.6 | monedas@1.8,1.2~ganancia
16:22 ciudad | magistrados@1.4,.6, Pablo@-.6,.8, Silas@-1.8,.7 | | tarde
16:25 carcel | Pablo@-.7,.8, Silas@.6,.8, presos@-2.8,.6, carcelero@2.6,.7~carcelero | | noche, luz~himnos
> 16:26 !derrumbe~terremoto; !piedra~abrieron
> 16:29 carcelero va @1.6,.8~entró; carcelero arrodilla 2.5~derribóse
16:32 casa | carcelero@.8,.7, Pablo@-1,.7, Silas@-2.1,.6 | mesa@.2,1.2~mesa | luz
16:35 ciudad | magistrados@1.4,.7, Pablo@-1,.7, Silas@-2.2,.6 |`);
historia('atenas', 'Pablo en Atenas', 'ACT 17:16-34', '¿Cómo le hablarías de Dios a alguien que no lo conoce?', 'Pablo=hombre; filósofos/Epicúreos/Estoicos=viejo*2; Atenienses/varones/algunos=hombre*3', `
17:16 ciudad | Pablo@-1.1,.7, filósofos@1.2,.7 | estatua%60@2.8,-.7~idolatría
17:22 monte | Pablo@-1,.5^.5, Atenienses@1.6,.8 | altar@.4,-.1~altar | luz~Dios`);
historia('efeso', 'El alboroto en Éfeso', 'ACT 19:23-40', '¿Te dejas llevar por la multitud?', 'Demetrio=hombre; artífices/oficiales=hombre*2; pueblo/ciudad/concurso=siervo*4; Pablo=hombre; Alejandro=joven; escribano=viejo', `
19:23 pueblo | Demetrio@-1,.7, artífices@1.1,.7 | templo%50@2.9,-1.2~templecillos, monedas@.1,1.1~ganancia
19:28 ciudad | pueblo@1.6,.8, Pablo@-3,.6, Alejandro@-.6,.7~Alejandro | estatua%60@0,-1~Diana | tarde
> 19:28 pueblo salta .25~grande
19:35 ciudad | escribano@-1,.6, pueblo@1.5,.8 | estatua%60@0,-1`);
historia('eutico', 'El joven que se durmió', 'ACT 20:7-12', '¿Qué te mantiene despierto en tu fe?', 'discípulos=siervo*3; Pablo=hombre; Eutico/Eutichô/mancebo=joven', `
20:7 casa | Pablo@-1.2,.7, discípulos@.8,.6, Eutico@2.8,.1^1.1 | lamparas%60@-.1,1.2~lámparas, panes%60@-.6,1.3~pan | noche
> 20:9 Eutico baja~cayó; Eutico cae~cayó
> 20:10 Pablo va @2,.7~descendió; Pablo arrodilla 2~derribó
> 20:12 Eutico levanta~vivo; +luz~vivo`);
historia('arresto', 'Pablo es arrestado en Jerusalén', 'ACT 21:27-40', '¿Seguirías hablando de Jesús aunque te cueste?', 'Judíos/pueblo=fariseo*3; Pablo=hombre; tribuno/centuriones/soldados=soldado*3', `
21:27 templo | Judíos@1.4,.7, Pablo@-.8,.8 | puerta%80@-3,-.9~puertas
21:31 ciudad | tribuno@-1.4,.6, Pablo@.2,.8, Judíos@2.2,.7 | | tarde
21:37 ciudad | Pablo@-.4,.5^.4, tribuno@-2.2,.6, Judíos@1.8,.8 |`);
historia('naufragio', 'El naufragio de Pablo', 'ACT 27:1-44', '¿Quién te da calma en medio de la tormenta?', 'Pablo=hombre; centurión/Julio=soldado; marineros/ellos/todos=siervo*3; ángel=angel; soldados=soldado*2', `
27:1 mar | Pablo@-.4,.05^.65, centurión@.9,.05^.65 | barca%140@.2,.15~nave
27:9 mar | Pablo@-.6,.05^.65, centurión@.4,.05^.65, marineros@1.5,.05^.65 | barca%140@.3,.15 | tarde
27:14 mar | marineros@.9,.05^.65, Pablo@-.6,.05^.65 | barca%140@.2,.15 | lluvia~viento, tinieblas~sol
> 27:14 !rayo~viento
27:21 mar | Pablo@-.6,.05^.65, marineros@1,.05^.65, ángel@-2.4,-.2^1.2~ángel | barca%140@.2,.15 | lluvia, noche, luz~ángel
27:27 mar | marineros@1,.05^.65, Pablo@-.6,.05^.65, soldados@-1.6,.05^.65 | barca%140@.2,.15, panes%50@.1,1.2~pan | noche
27:39 mar | Pablo@-.9,1, centurión@.4,1, marineros@1.8,1 | barca%140@2.8,-.6 | luz
> 27:41 barca%140 cae .22~abría; !derrumbe~abría`);
historia('malta', 'La víbora de Malta', 'ACT 28:1-10', '¿A quién podrías ayudar hoy a sanar?', 'Bárbaros/ellos=siervo*3; Pablo=hombre; Publio=hombre; padre=viejo', `
28:1 mar | Pablo@-.8,1, Bárbaros@1.4,1 | fuego@.2,.9~fuego, serpiente%60@-.2,1.2~víbora | lluvia
> 28:5 serpiente%60 sale~sacudiendo
28:7 casa | Publio@1.9,.6, Pablo@-1,.7, padre@.4,.9 | cama@.4,1 | luz~sanó
> 28:8 padre cae~cama
> 28:8 padre levanta~sanó`);
historia('roma', 'Pablo predica en Roma', 'ACT 28:16-31', '¿Qué puerta tienes abierta para hablar de Jesús?', 'Pablo=hombre; soldado=soldado; Judíos/ellos=fariseo*3', `
28:16 casa | Pablo@-1,.7, soldado@-2.6,.5, Judíos@1.4,.7 | rollo@.1,1.1~ley | luz~salud`);
grupo('Apocalipsis');
historia('patmos', 'Juan en Patmos', 'REV 1:9-20', '¿Cómo te imaginas a Jesús en su gloria?', 'yo/Juan=viejo; Hijo_del_hombre/él=jesus', `
1:9 mar | yo@-1.4,1.1 | rollo@-.6,1.4~libro | luz~voz
1:12 cielo | yo@-1.8,1, Hijo_del_hombre@.9,.1^.4 | lamparas*2@.9,.9~candeleros, estrella%60@2.4,-1~estrellas | noche, luz
> 1:17 yo arrodilla~muerto`);
historia('trono', 'El trono y el Cordero', 'REV 4:1-5:14', '¿Por qué es digno Jesús de tu adoración?', 'yo/Juan=viejo; ancianos=viejo*4; ángeles/ángel=angel*3', `
4:1 cielo | yo@-3,1 | puerta%80@.2,-1.4~puerta | luz
4:2 cielo | yo@-3,1.1, ancianos@1.8,.8~ancianos | trono%130@0,-.8~trono, arcoiris%60@0,-1.6~arco, lamparas%70@0,.6~lámparas | luz
> 4:10 ancianos arrodilla~postraban
5:1 cielo | yo@-3,1.1, ángeles@-1.6,.1^.7, ancianos@1.9,.8 | trono%130@0,-.8, rollo@.1,.2^.9~libro, cordero%130@.1,.9~Cordero | luz
> 5:8 ancianos arrodilla~postraron`);
historia('nuevajerusalen', 'La nueva Jerusalén', 'REV 21:1-22:5', '¿Qué lágrima quieres que Dios enjugue?', 'yo/Juan=viejo; ángel=angel', `
21:1 cielo | yo@-2.8,1 | muro%110@.8,-1~Jerusalén | luz
21:9 monte | yo@-2.2,.9, ángel@-.6,.4^.4 | muro%110@1.4,-1.2, puerta%80@1.4,-.6~puertas | luz
21:22 ciudad | yo@-2.4,.9 | muro%110@.6,-1.1, cordero@.6,.8~Cordero | luz
22:1 rio | yo@-2.2,.9, ángel@-3.2,.5 | arbolFruto%120@1.4,-.4~árbol, trono@0,-1~trono, cordero@.2,.8~Cordero | luz`);
